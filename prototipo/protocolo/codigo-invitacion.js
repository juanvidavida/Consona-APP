/**
 * Código de invitación (CON-030 §5.2, decidido el 14-12, revisión del 08-12).
 *
 * El código de invitación es la ranura de emparejamiento: 40 bits al azar que
 * reparte el servidor intermediario. Se muestra como 8 caracteres en base 32 de
 * Crockford, en dos bloques de cuatro («K7QM-4TXR»), con un botón «Copiar»: sin
 * enlace ni QR. No es secreto: solo localiza la ranura. Lo que protege es la
 * comparación del código de 6 cifras.
 *
 * Al leerlo se admiten minúsculas, espacios y guiones, y las letras que se
 * confunden con cifras: I y L se leen como 1, y O como 0. La U no está en el
 * alfabeto, así que se rechaza.
 *
 * Prototipo con datos sintéticos (CON-030_PLAN_PROTOTIPO.md). No habilita datos reales.
 */

import { aBytes } from './codificacion.js'
import { LONGITUD_RANURA } from './emparejamiento.js'

const ALFABETO = '0123456789ABCDEFGHJKMNPQRSTVWXYZ'
const ALIAS = Object.freeze({ I: '1', L: '1', O: '0' })
const CARACTERES = (LONGITUD_RANURA * 8) / 5 // 8

/** Ranura (5 bytes) → «XXXX-XXXX». */
export function aCodigoInvitacion(ranura) {
  const bytes = aBytes(ranura)
  if (bytes.length !== LONGITUD_RANURA) throw new Error('Ranura de longitud inesperada')
  // 40 bits caben de sobra en un número de JavaScript (53 bits exactos)
  let valor = 0
  for (const b of bytes) valor = valor * 256 + b
  let texto = ''
  for (let i = CARACTERES - 1; i >= 0; i--) texto += ALFABETO[Math.floor(valor / 32 ** i) % 32]
  return `${texto.slice(0, 4)}-${texto.slice(4)}`
}

/** Texto tecleado o pegado → ranura (5 bytes). Lanza un error si no es un código. */
export function deCodigoInvitacion(texto) {
  const invalido = () => new TypeError('Código de invitación no válido')
  if (typeof texto !== 'string') throw invalido()
  const limpio = texto.toUpperCase().replace(/[\s-]/g, '')
  if (limpio.length !== CARACTERES) throw invalido()
  let valor = 0
  for (const c of limpio) {
    const i = ALFABETO.indexOf(ALIAS[c] ?? c)
    if (i < 0) throw invalido()
    valor = valor * 32 + i
  }
  const bytes = new Uint8Array(LONGITUD_RANURA)
  for (let i = LONGITUD_RANURA - 1; i >= 0; i--) {
    bytes[i] = valor % 256
    valor = Math.floor(valor / 256)
  }
  return bytes
}
