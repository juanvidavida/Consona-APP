/**
 * Un servidor intermediario que se porta mal (CON-015 §8.1). Envuelve al servidor intermediario honesto y altera lo
 * que pasa por él, sin poder descifrar ni firmar nada: es lo que podría hacer
 * quien opera el servidor intermediario, el proveedor o un atacante que lo controle.
 *
 * Modos, que se pueden activar y desactivar en cualquier momento:
 * - `inaccesible`: no responde a nada (sin conexión).
 * - `perderRespuestas`: un conjunto de operaciones que el servidor intermediario aplica, pero cuya
 *   respuesta se pierde por el camino.
 * - `ilegibles`: un conjunto de operaciones a las que responde con algo que no es JSON
 *   (como la página de un portal cautivo).
 * - `noDisponible`: responde `not_available` a toda lectura.
 * - `repetirSobre`: entrega siempre el primer sobre que vio, aunque haya otros.
 * - `ocultarCierre`: tras un cierre, sigue entregando el último sobre que vio.
 * - `alterarEmparejamiento`: una función `(op, peticion, datos) => datos | undefined`
 *   que puede cambiar la respuesta de cualquier operación `pair_*`: devolver
 *   «error», o sustituir claves, compromiso o revelación por otros. `undefined`
 *   deja pasar la respuesta real. Sirve para probar que una app no acepta valores
 *   nuevos después de enviar algo que depende de los anteriores (CON-030 §5.2).
 *
 * Prototipo con datos sintéticos (CON-030_PLAN_PROTOTIPO.md). No habilita datos reales.
 */

import { leerRespuesta, respuesta } from './esquema.js'
import { ErrorDeRed } from './red.js'

export class ReleMalicioso {
  constructor(rele, modos = {}) {
    this.rele = rele
    this.modos = {
      inaccesible: false,
      perderRespuestas: new Set(),
      ilegibles: new Set(),
      noDisponible: false,
      repetirSobre: false,
      ocultarCierre: false,
      alterarEmparejamiento: null,
      ...modos,
    }
    this.primerSobre = null
    this.ultimoSobre = null
  }

  async atender(texto, origen = null) {
    if (this.modos.inaccesible) throw new ErrorDeRed()
    const op = JSON.parse(texto).op
    const real = await this.rele.atender(texto, origen)
    if (this.modos.perderRespuestas.has(op)) throw new ErrorDeRed('Respuesta perdida')
    if (this.modos.ilegibles.has(op)) return '<html>Inicia sesión en la red wifi</html>'
    if (this.modos.alterarEmparejamiento && typeof op === 'string' && op.startsWith('pair_')) {
      const alterada = this.modos.alterarEmparejamiento(op, JSON.parse(texto), leerRespuesta(real))
      return alterada === undefined ? real : respuesta(alterada)
    }
    if (op !== 'get_envelope') return real

    const datos = leerRespuesta(real)
    if (datos.estado === 'sobre') {
      this.primerSobre ??= real
      this.ultimoSobre = real
    }
    if (this.modos.noDisponible) return respuesta({ estado: 'not_available' })
    if (this.modos.repetirSobre && this.primerSobre) return this.primerSobre
    if (this.modos.ocultarCierre && this.ultimoSobre && (datos.estado === 'cerrado' || datos.estado === 'not_available')) return this.ultimoSobre
    return real
  }
}
