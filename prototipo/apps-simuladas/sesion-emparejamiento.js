/**
 * Un emparejamiento a través del servidor intermediario, desde una de las dos apps (CON-030 §5.2).
 *
 * Pasos, invite quien invite (D-07):
 *   invitar() o unirse(códigoDeInvitación) → avanzar() hasta tener el código → la persona
 *   compara el código y confirma → confirmar() → verificarOtro().
 * Después, la app de ella crea el buzón y las dos guardan el vínculo (app-ella.js, app-el.js).
 *
 * Todo vive en memoria: las claves X25519 no se guardan nunca (CON-030 §5.1).
 * Si la app se cierra a mitad, el emparejamiento empieza de nuevo.
 *
 * Prototipo con datos sintéticos (CON-030_PLAN_PROTOTIPO.md). No habilita datos reales.
 */

import { deBase64url } from '../protocolo/codificacion.js'
import { aCodigoInvitacion, deCodigoInvitacion } from '../protocolo/codigo-invitacion.js'
import { ErrorDeRed } from '../rele-simulado/red.js'
import {
  codificarPublicas,
  completarEmparejamiento,
  crearParticipante,
  prepararCompromiso,
  verificarPrueba,
} from '../protocolo/emparejamiento.js'

export class SesionEmparejamiento {
  /**
   * @param {object} p
   * @param {'ella'|'el'} p.papel
   * @param {Function} p.red
   * @param {() => void} [p.alFallar] la app cuenta el fallo (H-07) en cuanto la sesión falla (CON-030 §5.2)
   */
  constructor({ papel, red, alFallar = () => {} }) {
    this.papel = papel
    this.red = red
    this.alFallar = alFallar
    this.paso = 'inicio'
    this.resultado = null
    this.enCurso = null
  }

  get otroPapel() {
    return this.papel === 'ella' ? 'el' : 'ella'
  }

  get codigo() {
    return this.resultado?.codigo ?? null
  }

  async exigirOk(op, campos) {
    const r = await this.red(op, campos)
    if (r.estado !== 'ok') throw new Error(`El servidor intermediario rechaza ${op}`)
    return r
  }

  /**
   * CON-030 §5.2: después de fijar un valor recibido o de enviar algo que depende de él, cualquier
   * error termina la sesión y cuenta como fallo. Solo un fallo de red (ErrorDeRed) deja
   * reintentar, y el reintento reenvía los mismos bytes: nunca vuelve a leer lo ya fijado.
   */
  async sinVueltaAtras(fn, { reintentableSiRed = false } = {}) {
    try {
      return await fn()
    } catch (error) {
      if (!(reintentableSiRed && error instanceof ErrorDeRed)) this.fallar()
      throw error
    }
  }

  /** Termina la sesión y cuenta como fallo. Devuelve la promesa del borrado de la ranura. */
  fallar() {
    if (this.paso === 'fallido') return this.borrado ?? Promise.resolve()
    this.participante = null
    this.resultado = null
    this.resultadoPendiente = null
    this.paso = 'fallido'
    this.alFallar()
    return this.borrarRanura()
  }

  /**
   * Pide al servidor intermediario que borre la ranura (CON-030 §5.2, G-09), una sola vez.
   * Sin red o con la ranura ya borrada no pasa nada: caduca sola a los 10 minutos.
   */
  borrarRanura() {
    this.borrado ??= this.ranura
      ? this.red('pair_cancel', { ranura: this.ranura }).then(
          () => {},
          () => {},
        )
      : Promise.resolve()
    return this.borrado
  }

  /**
   * La app que invita (A): abre la ranura. Devuelve el código de invitación («K7QM-4TXR»), que
   * la app muestra con un botón «Copiar» (CON-030 §5.2).
   */
  async invitar() {
    this.participante = await crearParticipante(this.papel)
    this.ranura = deBase64url((await this.exigirOk('pair_open')).ranura)
    this.soyInvitante = true
    this.paso = 'esperando-compromiso'
    return aCodigoInvitacion(this.ranura)
  }

  /**
   * La app invitada (B): se compromete en la ranura del código de invitación, tecleado o pegado.
   * Un código mal escrito da error sin enviar nada: se puede volver a escribir.
   */
  async unirse(codigoInvitacion) {
    const ranura = deCodigoInvitacion(codigoInvitacion)
    this.participante = await crearParticipante(this.papel)
    this.ranura = ranura
    const c = await prepararCompromiso(this.participante, ranura)
    this.nonce = c.nonce
    this.publicasPropias = c.publicas
    await this.exigirOk('pair_commit', { ranura, compromiso: c.compromiso })
    this.soyInvitante = false
    this.paso = 'esperando-claves'
  }

  /**
   * Consulta la ranura y da el siguiente paso que se pueda. Devuelve el paso en que queda.
   * Dos llamadas a la vez comparten la misma ejecución: nunca se leen dos
   * valores distintos para el mismo paso.
   */
  avanzar() {
    this.enCurso ??= this.avanzarUnaVez().finally(() => {
      this.enCurso = null
    })
    return this.enCurso
  }

  async avanzarUnaVez() {
    if (this.paso === 'fallido' || this.paso === 'cancelado') throw new Error('El emparejamiento ha fallado: hay que empezar otro')
    // Pasos que solo reenvían bytes ya fijados: no se vuelve a leer la ranura
    if (this.paso === 'enviando-claves') return this.enviarClaves()
    if (this.paso === 'revelando') return this.revelar()

    const e = await this.exigirOk('pair_poll', { ranura: this.ranura })
    if (this.soyInvitante) {
      if (this.paso === 'esperando-compromiso' && e.compromiso) {
        // El compromiso se fija ANTES de enviar las claves, y una sola vez
        this.compromiso = await this.sinVueltaAtras(async () => {
          const c = deBase64url(e.compromiso)
          if (c.length !== 32) throw new Error('Compromiso de longitud inesperada')
          return c
        })
        this.mensajeClaves = { ranura: this.ranura, publicas: codificarPublicas(this.participante.publicas) }
        this.paso = 'enviando-claves'
        return this.enviarClaves()
      } else if (this.paso === 'esperando-revelacion' && e.publicasB) {
        // Las claves de A ya salieron: cualquier error aquí termina la sesión
        this.resultado = await this.sinVueltaAtras(() =>
          completarEmparejamiento({
            participante: this.participante,
            soyInvitante: true,
            ranura: this.ranura,
            publicasOtro: deBase64url(e.publicasB),
            nonceB: deBase64url(e.nonce),
            compromiso: this.compromiso,
          }),
        )
        this.paso = 'codigo'
      }
    } else if (this.paso === 'esperando-claves' && e.publicasA) {
      // Las claves de A se fijan y se validan ANTES de revelar el nonce: el resultado se
      // calcula entero aquí (formato, papel, secreto X25519 no nulo) y se guarda hasta revelar
      this.resultadoPendiente = await this.sinVueltaAtras(() =>
        completarEmparejamiento({
          participante: this.participante,
          soyInvitante: false,
          ranura: this.ranura,
          publicasOtro: deBase64url(e.publicasA),
          nonceB: this.nonce,
        }),
      )
      this.mensajeRevelacion = { ranura: this.ranura, publicas: this.publicasPropias, nonce: this.nonce }
      this.paso = 'revelando'
      return this.revelar()
    }
    return this.paso
  }

  async enviarClaves() {
    await this.sinVueltaAtras(() => this.exigirOk('pair_key', this.mensajeClaves), { reintentableSiRed: true })
    this.paso = 'esperando-revelacion'
    return this.paso
  }

  async revelar() {
    await this.sinVueltaAtras(() => this.exigirOk('pair_reveal', this.mensajeRevelacion), { reintentableSiRed: true })
    this.resultado = this.resultadoPendiente
    this.resultadoPendiente = null
    this.paso = 'codigo'
    return this.paso
  }

  /** La persona ha comprobado que el código coincide. En la app de ella, tras el desbloqueo. */
  async confirmar() {
    if (this.paso !== 'codigo') throw new Error('Todavía no hay código que confirmar')
    // La prueba es fija: un reintento por red reenvía los mismos bytes
    await this.sinVueltaAtras(() => this.exigirOk('pair_confirm', { ranura: this.ranura, papel: this.papel, prueba: this.resultado.prueba }), {
      reintentableSiRed: true,
    })
    this.paso = 'confirmado'
  }

  /** El código no coincide, o la persona cancela: se descarta todo, también la ranura. */
  cancelar() {
    this.participante = null
    this.resultado = null
    this.resultadoPendiente = null
    if (this.paso !== 'fallido') this.paso = 'cancelado'
    return this.borrarRanura()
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
      this.fallar()
      throw new Error('La prueba de posesión de la otra app no es válida')
    }
    this.paso = 'verificado'
    return true
  }
}
