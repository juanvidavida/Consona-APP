/**
 * La app de él, simulada (CON-030 §5.2, §6.2, §6.4, §7, §8; CON-007 §10.3).
 *
 * Estados: sin_vinculo → emparejando → sin_datos → mostrando ⇄ neutro, y
 * cierre_pendiente si cierra él. Cada cambio se comprueba contra estados.js.
 *
 * - Al abrir o volver a la app, consulta el buzón y acepta un sobre solo si es
 *   más nuevo, lleva la firma de ella y está vigente (lector.js).
 * - Un marcador de cierre, o `not_available` cuando ya había visto el buzón,
 *   borra los datos de ella y las claves del vínculo. Antes de ver el buzón por
 *   primera vez, `not_available` no borra nada.
 * - Sin red, sigue con lo último que tiene mientras esté vigente; al caducar, neutro.
 * - Sesión de visualización (D-C, X-15): `pantalla()` solo muestra los datos de
 *   ella unos minutos tras desbloquear; desbloquear consulta el buzón.
 * - Cerrar el vínculo y crear una copia piden passkey (§8).
 * - Un emparejamiento nuevo cierra el vínculo anterior (§5.2).
 * - Límite de intentos (§5.2, H-07), igual que en la app de ella.
 * - La copia solo lleva sus ajustes (D-10).
 *
 * `this.d` es lo que la app guardaría de forma persistente.
 *
 * Prototipo con datos sintéticos (CON-030_PLAN_PROTOTIPO.md). No habilita datos reales.
 */

import { deBase64url } from '../protocolo/codificacion.js'
import { abrirCopia, crearCopia } from '../protocolo/copia.js'
import { evaluarIntentos, intentosIniciales, registrarExito, registrarFallo, registrarInicio } from '../protocolo/emparejamiento.js'
import { exigirTransicion } from '../protocolo/estados.js'
import { aceptarSobre, estadoLectorInicial, vistaActual } from '../protocolo/lector.js'
import { firmarCierre } from '../protocolo/pruebas-posesion.js'
import { ErrorDeRed } from '../rele-simulado/red.js'
import { MINUTOS_VISTA } from './desbloqueo.js'
import { SesionEmparejamiento } from './sesion-emparejamiento.js'

const ESTADO_DE_VISTA = { mostrando: 'mostrando', neutro: 'neutro', 'sin-datos': 'sin_datos' }

export class AppEl {
  constructor({ red, desbloqueo, reloj = () => Date.now() }) {
    this.red = red
    this.desbloqueo = desbloqueo
    this.reloj = reloj
    this.d = { estado: 'sin_vinculo', cierresPendientes: [] }
    this.intentos = intentosIniciales() // persistente, fuera del vínculo (H-07)
    this.ajustes = {}
    this.sesion = null
    this.vistaHastaMs = null // solo en memoria: al cerrar la app, hay que desbloquear otra vez
  }

  cambiar(nuevo) {
    exigirTransicion('el', this.d.estado, nuevo.estado)
    this.d = { cierresPendientes: this.d.cierresPendientes, ...nuevo }
  }

  // --- Emparejamiento -------------------------------------------------------

  /** Como en la app de ella: una sesión sin terminar cuenta como fallo; durante el bloqueo, error (H-07). */
  nuevaSesion() {
    // La sesión anterior sin terminar cuenta como fallo, aunque la app se haya recargado (MV-12)
    if (this.intentos.enCurso) this.intentos = registrarFallo(this.intentos, this.reloj())
    const intentos = evaluarIntentos(this.intentos, this.reloj())
    if (!intentos.permitido) {
      this.sesion = null
      if (this.d.estado === 'emparejando') this.cambiar({ estado: 'sin_vinculo' })
      throw new Error('Demasiados intentos de emparejamiento seguidos: espera una hora')
    }
    const sesion = new SesionEmparejamiento({
      papel: 'el',
      red: this.red,
      // Una sesión que falla después de enviar algo cuenta como fallo en ese momento (H-07)
      alFallar: () => {
        if (this.sesion !== sesion) return
        this.intentos = registrarFallo(this.intentos, this.reloj())
        this.sesion = null
        if (this.d.estado === 'emparejando') this.cambiar({ estado: 'sin_vinculo' })
      },
    })
    this.sesion = sesion
    this.sesion.aviso = intentos.aviso
    this.intentos = registrarInicio(this.intentos)
    if (this.d.estado === 'sin_vinculo') this.cambiar({ estado: 'emparejando' })
    return this.sesion
  }

  /** El código no coincide o él cancela: cuenta como fallo (H-07). */
  cancelarEmparejamiento() {
    if (this.intentos.enCurso) this.intentos = registrarFallo(this.intentos, this.reloj())
    this.sesion?.cancelar()
    this.sesion = null
    if (this.d.estado === 'emparejando') this.cambiar({ estado: 'sin_vinculo' })
  }

  /** Tras verificar la prueba de posesión de ella: guarda el vínculo nuevo y cierra el anterior. */
  async completarVinculo() {
    const s = this.sesion
    if (s?.paso !== 'verificado') throw new Error('El emparejamiento no está verificado')
    if (this.d.referencia) {
      this.d.cierresPendientes.push({ referencia: this.d.referencia, privadaCierre: this.d.privadaCierre })
      if (this.d.estado === 'cierre_pendiente') {
        this.cambiar({ estado: 'sin_vinculo' })
        this.cambiar({ estado: 'emparejando' })
      }
    }
    const { claves, otro } = s.resultado
    this.cambiar({
      estado: 'sin_datos',
      referencia: claves.referenciaBuzon,
      secretoLectura: claves.secretoLectura,
      publicaFirma: otro.firma,
      privadaCierre: s.participante.privadas.cierre,
      lector: estadoLectorInicial(claves.claveSobreInicial),
      buzonVisto: false,
    })
    this.sesion = null
    this.intentos = registrarExito()
    await this.enviarCierresPendientes()
  }

  // --- Lectura --------------------------------------------------------------

  /** Al abrir o volver a primer plano (AM-37). Devuelve lo que hay, sin la puerta de D-C. */
  async abrir(ahoraMs) {
    await this.enviarCierresPendientes()
    if (this.d.estado === 'cierre_pendiente') {
      await this.reintentarCierre()
      return this.vista(ahoraMs)
    }
    if (!this.d.referencia) return this.vista(ahoraMs)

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

  /** Lo que hay ahora, sin red. */
  vista(ahoraMs) {
    if (!this.d.lector) return { vista: 'sin-vinculo', alcances: null }
    const v = vistaActual(this.d.lector, ahoraMs)
    const estado = ESTADO_DE_VISTA[v.vista]
    exigirTransicion('el', this.d.estado, estado)
    this.d = { ...this.d, lector: v.estado, estado }
    return { vista: v.vista, alcances: v.alcances }
  }

  /** Lo que se ve en pantalla (D-C, X-15): solo durante unos minutos tras desbloquear. */
  pantalla(ahoraMs) {
    if (!this.d.lector) return { vista: 'sin-vinculo', alcances: null }
    if (this.vistaHastaMs === null || ahoraMs >= this.vistaHastaMs) return { vista: 'bloqueada', alcances: null }
    return this.vista(ahoraMs)
  }

  /** Desbloquear para ver: passkey, y una consulta al buzón. */
  async desbloquearVista(ahoraMs) {
    await this.desbloqueo.exigir()
    this.vistaHastaMs = ahoraMs + MINUTOS_VISTA * 60_000
    await this.abrir(ahoraMs)
    return this.pantalla(ahoraMs)
  }

  /** Datos de ella, derivados y claves del vínculo: fuera. */
  borrarTodo() {
    this.cambiar({ estado: 'sin_vinculo' })
    this.vistaHastaMs = null
  }

  // --- Cierre ---------------------------------------------------------------

  /** Él cierra el vínculo, con passkey. Borra los datos de ella antes de enviar nada. */
  async cerrar() {
    if (!this.d.referencia) return null
    // Ya pidió cerrar y el cierre no ha llegado: se reintenta, sin volver a pedir passkey (RC-14)
    if (this.d.estado === 'cierre_pendiente') return this.reintentarCierre()
    await this.desbloqueo.exigir()
    const { referencia, privadaCierre } = this.d
    this.cambiar({ estado: 'cierre_pendiente', referencia, privadaCierre })
    this.vistaHastaMs = null
    return this.reintentarCierre()
  }

  async enviarCierre(referencia, privadaCierre) {
    const pruebaCierre = await firmarCierre(privadaCierre, referencia)
    try {
      const r = await this.red('close', { referencia, pruebaCierre })
      return r.estado === 'ok' || r.estado === 'not_available'
    } catch (error) {
      if (!(error instanceof ErrorDeRed)) throw error
      return false
    }
  }

  async reintentarCierre() {
    const { referencia } = this.d
    if (await this.enviarCierre(referencia, this.d.privadaCierre)) {
      // Otro reintento a la vez pudo terminar antes (RC-03)
      if (this.d.estado === 'cierre_pendiente' && this.d.referencia === referencia) this.cambiar({ estado: 'sin_vinculo' })
      return { enviado: true }
    }
    return { enviado: false }
  }

  async enviarCierresPendientes() {
    const quedan = []
    for (const c of this.d.cierresPendientes) if (!(await this.enviarCierre(c.referencia, c.privadaCierre))) quedan.push(c)
    this.d.cierresPendientes = quedan
  }

  // --- Copia de seguridad (§7, D-10) ----------------------------------------

  /** Copia de sus ajustes. Con passkey. Nunca lleva nada de ella ni del vínculo. */
  async crearCopia({ codigo, ahora }) {
    await this.desbloqueo.exigir()
    return crearCopia({ papel: 'el', datos: { ajustes: this.ajustes }, codigo, ahora })
  }

  async restaurarCopia(copia, codigo) {
    if (this.d.estado !== 'sin_vinculo') throw new Error('Solo se restaura en una app vacía')
    const { papel, datos } = await abrirCopia(copia, codigo)
    if (papel !== 'el') throw new Error('Esta copia no es de la app de él')
    this.ajustes = datos.ajustes ?? {}
  }
}
