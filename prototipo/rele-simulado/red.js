/**
 * La «red» entre las apps simuladas y el servidor intermediario: convierte cada llamada en el
 * texto que viajaría por HTTPS y lee la respuesta. Así las pruebas pasan por el
 * mismo esquema cerrado que el servidor intermediario real.
 *
 * Prototipo con datos sintéticos (CON-030_PLAN_PROTOTIPO.md). No habilita datos reales.
 */

import { leerRespuesta, peticion } from './esquema.js'

/**
 * Un fallo de red: sin conexión, la respuesta se perdió por el camino o no se puede leer
 * (por ejemplo, la página de un portal cautivo). Una respuesta ilegible no da a nadie más
 * poder que cortar la conexión, que ya lo tiene quien está en medio.
 */
export class ErrorDeRed extends Error {
  constructor(mensaje = 'Sin conexión') {
    super(mensaje)
    this.name = 'ErrorDeRed'
  }
}

/**
 * Crea la función con la que una app llama al servidor intermediario.
 * @param {{ atender: (texto: string, origen?: string | null) => Promise<string> }} servidor el servidor intermediario, o un servidor intermediario malicioso que lo envuelve
 * @param {string | null} [origen] opaco, para el límite de ritmo (§10.1): en el servidor real, un hash de la IP con sal diaria
 * @returns {(op: string, campos?: object) => Promise<object>}
 */
export function crearRed(servidor, origen = null) {
  return async (op, campos = {}) => {
    const texto = await servidor.atender(peticion(op, campos), origen)
    // Ilegible: se trata como un fallo de red, para que no interrumpa una apertura entera
    // ni deje un cierre pendiente sin reintentar (revisión del 08-12)
    try {
      const datos = leerRespuesta(texto)
      if (typeof datos?.estado !== 'string') throw new TypeError('Sin estado')
      return datos
    } catch {
      throw new ErrorDeRed('Respuesta ilegible')
    }
  }
}
