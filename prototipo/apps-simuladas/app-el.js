/**
 * La app de él, simulada (CON-030 §6.2, §6.4; CON-007 §10.3).
 *
 * Estados: sin_vinculo → emparejando → sin_datos → mostrando ⇄ neutro, y
 * cierre_pendiente si cierra él.
 *
 * - Al abrir o volver a la app, consulta el buzón y acepta un sobre solo si es
 *   más nuevo, lleva la firma de ella y está vigente (lector.js).
 * - Un marcador de cierre, o `not_available` cuando ya había visto el buzón,
 *   borra los datos de ella y las claves del vínculo. Antes de ver el buzón por
 *   primera vez, `not_available` no borra nada: no hay nada de ella que proteger.
 * - Sin red, sigue con lo último que tiene mientras esté vigente; al caducar, neutro.
 *
 * `this.d` es lo que la app guardaría de forma persistente.
 *
 * Prototipo con datos sintéticos (CON-030_PLAN_PROTOTIPO.md). No habilita datos reales.
 */

import { deBase64url } from '../protocolo/codificacion.js'
import { aceptarSobre, estadoLectorInicial, vistaActual } from '../protocolo/lector.js'
import { firmarCierre } from '../protocolo/pruebas-posesion.js'
import { ErrorDeRed } from '../rele-simulado/red.js'
import { SesionEmparejamiento } from './sesion-emparejamiento.js'

export class AppEl {
  constructor({ red }) {
    this.red = red
    this.d = { estado: 'sin_vinculo' }
    this.sesion = null
  }

  nuevaSesion() {
    this.sesion = new SesionEmparejamiento({ papel: 'el', red: this.red })
    this.d = { estado: 'emparejando' }
    return this.sesion
  }

  /** Tras verificar la prueba de posesión de ella: guarda el vínculo. */
  completarVinculo() {
    const s = this.sesion
    if (s?.paso !== 'verificado') throw new Error('El emparejamiento no está verificado')
    const { claves, otro } = s.resultado
    this.d = {
      estado: 'sin_datos',
      referencia: claves.referenciaBuzon,
      secretoLectura: claves.secretoLectura,
      publicaFirma: otro.firma,
      privadaCierre: s.participante.privadas.cierre,
      lector: estadoLectorInicial(claves.claveSobreInicial),
      buzonVisto: false,
    }
    this.sesion = null
  }

  /** Al abrir o volver a primer plano (AM-37). Devuelve lo que muestra. */
  async abrir(ahoraMs) {
    if (this.d.estado === 'cierre_pendiente') {
      await this.reintentarCierre()
      return this.vista(ahoraMs)
    }
    if (this.d.estado === 'sin_vinculo' || this.d.estado === 'emparejando') return this.vista(ahoraMs)

    try {
      const r = await this.red('get_envelope', { referencia: this.d.referencia, lectura: this.d.secretoLectura })
      if (r.estado === 'sobre') {
        const res = await aceptarSobre(this.d.lector, deBase64url(r.sobre), { referencia: this.d.referencia, publicaFirma: this.d.publicaFirma, ahoraMs })
        this.d.lector = res.estado
        this.d.buzonVisto = true
        this.d.ultimoMotivo = res.motivo
      } else if (r.estado === 'vacio') {
        this.d.buzonVisto = true
      } else if (r.estado === 'cerrado' || (r.estado === 'not_available' && this.d.buzonVisto)) {
        this.borrarTodo()
      }
    } catch (error) {
      if (!(error instanceof ErrorDeRed)) throw error
    }
    return this.vista(ahoraMs)
  }

  /** Lo que muestra ahora, sin red. */
  vista(ahoraMs) {
    if (!this.d.lector) return { vista: 'sin-vinculo', alcances: null }
    const v = vistaActual(this.d.lector, ahoraMs)
    this.d.lector = v.estado
    this.d.estado = { mostrando: 'mostrando', neutro: 'neutro', 'sin-datos': 'sin_datos' }[v.vista]
    return { vista: v.vista, alcances: v.alcances }
  }

  /** Datos de ella, derivados y claves del vínculo: fuera. */
  borrarTodo() {
    this.d = { estado: 'sin_vinculo' }
  }

  /** Él cierra el vínculo (con passkey en la app real). Borra los datos de ella antes de enviar nada. */
  async cerrar() {
    if (!this.d.referencia) return null
    const { referencia, privadaCierre } = this.d
    this.d = { estado: 'cierre_pendiente', referencia, privadaCierre }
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
    return { enviado: false }
  }
}
