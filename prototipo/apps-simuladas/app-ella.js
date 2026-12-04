/**
 * La app de ella, simulada (CON-030 §2.2, §6.1, §6.4; CON-007 §10.3).
 *
 * Estados del vínculo: sin_vinculo → emparejando → compartiendo → cierre_pendiente → sin_vinculo.
 *
 * - Al abrir, calcula el resultado de lo que comparte, emite un sobre y lo envía.
 *   El estado del emisor se guarda antes de enviar (sobre.js).
 * - El indicador dice qué comparte y hasta cuándo lo ve él: la vigencia del
 *   último sobre que el relé aceptó (D-11). Si el envío falla, lo dice.
 * - Si el relé responde que el buzón está cerrado (lo cerró él) o ya no existe,
 *   pierde las claves del vínculo y conserva sus datos (§6.4).
 * - Dejar de compartir no pide passkey (D-15). Pasa a cierre pendiente: borra al
 *   momento lo que sirve para leer o escribir y conserva solo la referencia y la
 *   clave de cierre, que reintenta en cada apertura (X-01).
 *
 * `this.d` es lo que la app guardaría de forma persistente; las pruebas lo
 * inspeccionan para comprobar qué queda en cada estado.
 *
 * Prototipo con datos sintéticos (CON-030_PLAN_PROTOTIPO.md). No habilita datos reales.
 */

import { crearColaLocal } from '../protocolo/bloqueo.js'
import { firmarCierre, firmarEscritura, hashLectura } from '../protocolo/pruebas-posesion.js'
import { calcularAlcances } from '../protocolo/resultado.js'
import { EmisorSobres } from '../protocolo/sobre.js'
import { ErrorDeRed } from '../rele-simulado/red.js'
import { SesionEmparejamiento } from './sesion-emparejamiento.js'

const dia = (ms) => new Date(ms).toISOString().slice(0, 10)

export class AppElla {
  constructor({ red, bloqueo = crearColaLocal() }) {
    this.red = red
    this.bloqueo = bloqueo
    this.d = { estado: 'sin_vinculo' }
    // Sus datos propios: siguen en su móvil aunque cierre el vínculo
    this.datos = { reglas: [], compartidos: {}, franjaEdad: undefined }
    this.sesion = null
  }

  nuevaSesion() {
    this.sesion = new SesionEmparejamiento({ papel: 'ella', red: this.red })
    this.d = { estado: 'emparejando' }
    return this.sesion
  }

  /** Tras verificar la prueba de posesión de él: crea el buzón y guarda el vínculo. */
  async completarVinculo() {
    const s = this.sesion
    if (s?.paso !== 'verificado') throw new Error('El emparejamiento no está verificado')
    const { claves, otro } = s.resultado
    const r = await this.red('crear_buzon', {
      ranura: s.ranura,
      referencia: claves.referenciaBuzon,
      publicaEscritura: s.participante.publicas.escritura,
      hashLectura: await hashLectura(claves.secretoLectura),
      cierreElla: s.participante.publicas.cierre,
      cierreEl: otro.cierre,
    })
    if (r.estado !== 'ok') throw new Error('El relé no crea el buzón')
    const { firma, escritura, cierre } = s.participante.privadas
    // El secreto de lectura solo lo necesita él: aquí no se guarda
    this.d = {
      estado: 'compartiendo',
      referencia: claves.referenciaBuzon,
      privadas: { firma, escritura, cierre },
      emisor: { numero: 0, clave: claves.claveSobreInicial },
      vigenciaHasta: null,
      ultimoEnvioFallido: false,
    }
    this.sesion = null
  }

  /** Lo que ella decide compartir y sus fechas (en la app real, con passkey). */
  compartir({ reglas = this.datos.reglas, compartidos = this.datos.compartidos, franjaEdad = this.datos.franjaEdad } = {}) {
    this.datos = { reglas, compartidos, franjaEdad }
  }

  /** Cada apertura: un sobre con el estado completo, haya cambios o no (§6.1). */
  async abrir(ahoraMs) {
    if (this.d.estado === 'cierre_pendiente') return this.reintentarCierre()
    if (this.d.estado !== 'compartiendo') return null

    const alcances = calcularAlcances({ hoy: dia(ahoraMs), ...this.datos })
    const emisor = new EmisorSobres({ estado: this.d.emisor, referencia: this.d.referencia, privadaFirma: this.d.privadas.firma, bloqueo: this.bloqueo })
    const { numero, sobre, vigencia } = await emisor.emitir({ alcances, ahora: ahoraMs })
    this.d.emisor = emisor.estado // se guarda antes de enviar

    const pruebaEscritura = await firmarEscritura(this.d.privadas.escritura, { referencia: this.d.referencia, numero, sobre })
    try {
      const r = await this.red('put_envelope', { referencia: this.d.referencia, numero, sobre, pruebaEscritura })
      if (r.estado === 'ok') {
        this.d.vigenciaHasta = vigencia
        this.d.ultimoEnvioFallido = false
        return { enviado: true, numero }
      }
      if (r.estado === 'cerrado' || r.estado === 'not_available') {
        // Él cerró el vínculo, o el buzón ya no existe: pierde las claves del vínculo y conserva sus datos
        this.d = { estado: 'sin_vinculo' }
        return { enviado: false, cerrado: true }
      }
    } catch (error) {
      if (!(error instanceof ErrorDeRed)) throw error
    }
    this.d.ultimoEnvioFallido = true
    return { enviado: false, numero }
  }

  /** El indicador permanente (CON-030 §2.2): qué comparte y hasta cuándo lo ve él. */
  indicador() {
    if (this.d.estado === 'cierre_pendiente') return { cierrePendiente: true, hasta: this.d.vigenciaHasta }
    if (this.d.estado !== 'compartiendo') return null
    return {
      compartes: Object.keys(this.datos.compartidos).filter((k) => this.datos.compartidos[k]),
      hasta: this.d.vigenciaHasta,
      noActualizado: this.d.ultimoEnvioFallido,
    }
  }

  /** Dejar de compartir: sin passkey (D-15). Cierre pendiente hasta que el relé lo acepte (X-01). */
  async dejarDeCompartir() {
    if (this.d.estado !== 'compartiendo') return null
    const { referencia, privadas, vigenciaHasta } = this.d
    this.d = { estado: 'cierre_pendiente', referencia, privadaCierre: privadas.cierre, vigenciaHasta }
    return this.reintentarCierre()
  }

  async reintentarCierre() {
    const pruebaCierre = await firmarCierre(this.d.privadaCierre, this.d.referencia)
    try {
      const r = await this.red('close', { referencia: this.d.referencia, pruebaCierre })
      if (r.estado === 'ok' || r.estado === 'not_available') {
        this.d = { estado: 'sin_vinculo' }
        return { enviado: true }
      }
    } catch (error) {
      if (!(error instanceof ErrorDeRed)) throw error
    }
    // «Se enviará cuando tengas conexión. Hasta entonces, tu pareja lo ve como máximo hasta el {fecha}»
    return { enviado: false, hasta: this.d.vigenciaHasta }
  }
}
