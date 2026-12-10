/**
 * La «red» entre las apps simuladas y el servidor intermediario: convierte cada llamada en el
 * texto que viajaría por HTTPS y lee la respuesta. Así las pruebas pasan por el
 * mismo esquema cerrado que el servidor intermediario real.
 *
 * Prototipo con datos sintéticos (CON-030_PLAN_PROTOTIPO.md). No habilita datos reales.
 */

import { leerRespuesta, peticion } from './esquema.js'

/** Un fallo de red: sin conexión, o la respuesta se perdió por el camino. */
export class ErrorDeRed extends Error {
  constructor(mensaje = 'Sin conexión') {
    super(mensaje)
    this.name = 'ErrorDeRed'
  }
}

/**
 * Crea la función con la que una app llama al servidor intermediario.
 * @param {{ atender: (texto: string) => Promise<string> }} servidor el servidor intermediario, o un servidor intermediario malicioso que lo envuelve
 * @returns {(op: string, campos?: object) => Promise<object>}
 */
export function crearRed(servidor) {
  return async (op, campos = {}) => leerRespuesta(await servidor.atender(peticion(op, campos)))
}
