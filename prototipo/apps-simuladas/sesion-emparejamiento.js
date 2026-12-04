/**
 * Un emparejamiento a través del relé, desde una de las dos apps (CON-030 §5.2).
 *
 * Pasos, invite quien invite (D-07):
 *   invitar() o unirse(ranura) → avanzar() hasta tener el código → la persona
 *   compara el código y confirma → confirmar() → verificarOtro().
 * Después, la app de ella crea el buzón y las dos guardan el vínculo (app-ella.js, app-el.js).
 *
 * Todo vive en memoria: las claves X25519 no se guardan nunca (CON-030 §5.1).
 * Si la app se cierra a mitad, el emparejamiento empieza de nuevo.
 *
 * Prototipo con datos sintéticos (CON-030_PLAN_PROTOTIPO.md). No habilita datos reales.
 */

import { deBase64url } from '../protocolo/codificacion.js'
import {
  codificarPublicas,
  completarEmparejamiento,
  crearParticipante,
  prepararCompromiso,
  verificarPrueba,
} from '../protocolo/emparejamiento.js'

export class SesionEmparejamiento {
  constructor({ papel, red }) {
    this.papel = papel
    this.red = red
    this.paso = 'inicio'
    this.resultado = null
  }

  get otroPapel() {
    return this.papel === 'ella' ? 'el' : 'ella'
  }

  get codigo() {
    return this.resultado?.codigo ?? null
  }

  async exigirOk(op, campos) {
    const r = await this.red(op, campos)
    if (r.estado !== 'ok') throw new Error(`El relé rechaza ${op}`)
    return r
  }

  /** La app que invita (A): abre la ranura. Devuelve la ranura, que se comparte como código de invitación. */
  async invitar() {
    this.participante = await crearParticipante(this.papel)
    this.ranura = deBase64url((await this.exigirOk('pair_open')).ranura)
    this.soyInvitante = true
    this.paso = 'esperando-compromiso'
    return this.ranura
  }

  /** La app invitada (B): se compromete en la ranura. */
  async unirse(ranura) {
    this.participante = await crearParticipante(this.papel)
    this.ranura = ranura
    const c = await prepararCompromiso(this.participante, ranura)
    this.nonce = c.nonce
    this.publicasPropias = c.publicas
    await this.exigirOk('pair_commit', { ranura, compromiso: c.compromiso })
    this.soyInvitante = false
    this.paso = 'esperando-claves'
  }

  /** Consulta la ranura y da el siguiente paso que se pueda. Devuelve el paso en que queda. */
  async avanzar() {
    const e = await this.exigirOk('pair_poll', { ranura: this.ranura })
    if (this.soyInvitante) {
      if (this.paso === 'esperando-compromiso' && e.compromiso) {
        this.compromiso = deBase64url(e.compromiso)
        await this.exigirOk('pair_key', { ranura: this.ranura, publicas: codificarPublicas(this.participante.publicas) })
        this.paso = 'esperando-revelacion'
      } else if (this.paso === 'esperando-revelacion' && e.publicasB) {
        this.resultado = await completarEmparejamiento({
          participante: this.participante,
          soyInvitante: true,
          ranura: this.ranura,
          publicasOtro: deBase64url(e.publicasB),
          nonceB: deBase64url(e.nonce),
          compromiso: this.compromiso,
        })
        this.paso = 'codigo'
      }
    } else if (this.paso === 'esperando-claves' && e.publicasA) {
      await this.exigirOk('pair_reveal', { ranura: this.ranura, publicas: this.publicasPropias, nonce: this.nonce })
      this.resultado = await completarEmparejamiento({
        participante: this.participante,
        soyInvitante: false,
        ranura: this.ranura,
        publicasOtro: deBase64url(e.publicasA),
        nonceB: this.nonce,
      })
      this.paso = 'codigo'
    }
    return this.paso
  }

  /** La persona ha comprobado que el código coincide. En la app de ella, tras el desbloqueo. */
  async confirmar() {
    if (this.paso !== 'codigo') throw new Error('Todavía no hay código que confirmar')
    await this.exigirOk('pair_confirm', { ranura: this.ranura, papel: this.papel, prueba: this.resultado.prueba })
    this.paso = 'confirmado'
  }

  /** El código no coincide, o la persona cancela: se descarta todo. */
  cancelar() {
    this.participante = null
    this.resultado = null
    this.paso = 'cancelado'
  }

  /** Comprueba la prueba de posesión de la otra app. Devuelve false si aún no ha llegado. */
  async verificarOtro() {
    if (this.paso !== 'confirmado') throw new Error('Primero hay que confirmar el código')
    const e = await this.exigirOk('pair_poll', { ranura: this.ranura })
    const prueba = e[`prueba_${this.otroPapel}`]
    if (!prueba) return false
    const valida = await verificarPrueba({
      confirmacion: this.resultado.claves.confirmacion,
      hashRegistro: this.resultado.hashRegistro,
      papelOtro: this.otroPapel,
      prueba: deBase64url(prueba),
    })
    if (!valida) {
      this.cancelar()
      throw new Error('La prueba de posesión de la otra app no es válida')
    }
    this.paso = 'verificado'
    return true
  }
}
