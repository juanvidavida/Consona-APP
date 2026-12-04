/**
 * Desbloqueo con passkey antes de cada acción sensible (CON-030 §8, X-08) y
 * sesión de visualización (D-C, X-15).
 *
 * Al dar de alta la app se guarda la clave pública de su passkey. Antes de una
 * acción sensible se pide una aserción con un desafío nuevo y se comprueba
 * entera en local (webauthn.js). En el navegador, el autenticador es
 * navigator.credentials; en las pruebas, uno sintético.
 *
 * Prototipo con datos sintéticos (CON-030_PLAN_PROTOTIPO.md). No habilita datos reales.
 */

import { aleatorios } from '../protocolo/codificacion.js'
import { importarClavePublica, verificarAsercion } from '../protocolo/webauthn.js'

/** Minutos que se muestran los datos de ella tras desbloquear (D-C). Provisional: lo fija el prototipo. */
export const MINUTOS_VISTA = 5

export class ErrorDesbloqueo extends Error {
  constructor(motivo) {
    super(`Desbloqueo no válido: ${motivo}`)
    this.name = 'ErrorDesbloqueo'
    this.motivo = motivo
  }
}

export class Desbloqueo {
  /**
   * @param {object} p
   * @param {{ registro(): {idCredencial, spki, algoritmo}, obtenerAsercion(desafio): Promise<object> }} p.autenticador
   * @param {string} p.origen el origen de la app
   * @param {string} p.rpId el identificador de sitio de la app
   */
  constructor({ autenticador, origen, rpId }) {
    this.autenticador = autenticador
    this.origen = origen
    this.rpId = rpId
    this.registro = null
  }

  /** Alta: guarda la credencial y la clave pública de la passkey. */
  async alta() {
    const { idCredencial, spki, algoritmo } = this.autenticador.registro()
    this.registro = { idCredencial, algoritmo, clavePublica: await importarClavePublica(spki, algoritmo) }
  }

  /** Pide una aserción y la comprueba entera. Lanza ErrorDesbloqueo si no vale. */
  async exigir() {
    if (!this.registro) throw new ErrorDesbloqueo('sin-passkey')
    const desafio = aleatorios(32)
    let asercion
    try {
      asercion = await this.autenticador.obtenerAsercion(desafio)
    } catch {
      throw new ErrorDesbloqueo('cancelado')
    }
    const r = await verificarAsercion({
      asercion,
      desafioEsperado: desafio,
      origenEsperado: this.origen,
      rpId: this.rpId,
      idCredencial: this.registro.idCredencial,
      clavePublica: this.registro.clavePublica,
      algoritmo: this.registro.algoritmo,
    })
    if (!r.ok) throw new ErrorDesbloqueo(r.motivo)
  }
}
