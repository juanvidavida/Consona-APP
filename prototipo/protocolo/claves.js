/**
 * Derivación de claves del vínculo (CON-030 §5.1 y §5.3).
 *
 * Todas las claves simétricas salen de HKDF-SHA-256 con una etiqueta propia,
 * para que una no pueda usarse en lugar de otra. Las claves de los sobres
 * forman una cadena: la del sobre n se deriva de la del sobre n−1 y la
 * anterior se descarta (secreto hacia delante, H-05, X-12).
 *
 * Las claves de la cadena se manejan como bytes: Web Crypto no deja derivar una
 * clave HKDF de otra sin pasar por bytes. Solo existen en memoria mientras se
 * usan; para cifrar se importan como clave AES-GCM no extraíble.
 *
 * Pruebas: prototipo/pruebas/claves.test.js y PA-34.
 *
 * Prototipo con datos sintéticos (CON-030_PLAN_PROTOTIPO.md). No habilita datos reales.
 */

import { aBytes, utf8 } from './codificacion.js'

/** Etiquetas HKDF (campo info). Una por uso. */
export const ETIQUETAS = Object.freeze({
  confirmacion: 'consona/v1/confirmacion',
  sobreInicial: 'consona/v1/sobre/0',
  cadenaSobre: 'consona/v1/sobre/cadena',
  buzon: 'consona/v1/buzon',
  lectura: 'consona/v1/lectura',
  codigo: 'consona/v1/codigo',
})

/** Longitud, en bytes, de las claves simétricas y de la referencia del buzón. */
export const LONGITUD_CLAVE = 32

/** Salto máximo de la cadena que acepta la app de él de una vez (lector.js). */
export const MAX_SALTO = 10_000

const SAL_CERO = new Uint8Array(32)

/** HKDF-SHA-256: devuelve `bits` bits derivados de `material` con la etiqueta `info`. */
export async function derivarBits(material, info, bits = LONGITUD_CLAVE * 8, sal = SAL_CERO) {
  const base = await crypto.subtle.importKey('raw', aBytes(material), 'HKDF', false, ['deriveBits'])
  const salida = await crypto.subtle.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt: aBytes(sal), info: utf8(info) }, base, bits)
  return new Uint8Array(salida)
}

/**
 * Las cuatro claves que salen del secreto compartido al emparejar (§5.1). La
 * sal es el hash del registro del emparejamiento, así que las claves quedan
 * ligadas a ese emparejamiento concreto.
 */
export async function derivarDelSecretoCompartido(secreto, hashRegistro) {
  const [confirmacion, claveSobreInicial, referenciaBuzon, secretoLectura] = await Promise.all([
    derivarBits(secreto, ETIQUETAS.confirmacion, 256, hashRegistro),
    derivarBits(secreto, ETIQUETAS.sobreInicial, 256, hashRegistro),
    derivarBits(secreto, ETIQUETAS.buzon, 256, hashRegistro),
    derivarBits(secreto, ETIQUETAS.lectura, 256, hashRegistro),
  ])
  return { confirmacion, claveSobreInicial, referenciaBuzon, secretoLectura }
}

/** Siguiente eslabón de la cadena: clave del sobre n+1 a partir de la del sobre n. */
export function avanzarClave(clave) {
  return derivarBits(clave, ETIQUETAS.cadenaSobre)
}

/**
 * Avanza la cadena desde la clave del sobre `desde` hasta la del sobre `hasta`.
 * Solo hacia delante: no hay forma de volver a una clave anterior.
 */
export async function claveDelSobre(clave, desde, hasta) {
  if (!Number.isSafeInteger(desde) || !Number.isSafeInteger(hasta) || hasta < desde) {
    throw new RangeError('La cadena de claves solo avanza')
  }
  if (hasta - desde > MAX_SALTO) throw new RangeError('Salto de la cadena demasiado grande')
  let actual = aBytes(clave)
  for (let n = desde; n < hasta; n++) actual = await avanzarClave(actual)
  return actual
}

/** Importa unos bytes como clave AES-256-GCM no extraíble, para cifrar o descifrar. */
export function claveAes(bytes) {
  return crypto.subtle.importKey('raw', aBytes(bytes), { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt'])
}

/** Importa la clave de confirmación como HMAC-SHA-256 no extraíble. */
export function claveHmac(bytes) {
  return crypto.subtle.importKey('raw', aBytes(bytes), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify'])
}
