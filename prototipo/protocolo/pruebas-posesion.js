/**
 * Pruebas de posesión ante el servidor intermediario (CON-030 §5.4, X-11).
 *
 * - write_proof: la app de ella firma, con su clave de escritura, la operación,
 *   la referencia del buzón, el número del sobre y el hash del sobre. El servidor intermediario lo
 *   comprueba con la clave pública registrada al emparejar y solo acepta un
 *   número mayor que el último (eso lo hace el servidor intermediario, fase 3).
 * - read_proof: un secreto de 256 bits que solo tiene la app de él. El servidor intermediario
 *   guarda solo su hash. Leer no cambia nada en el buzón.
 * - close_proof: firma, con la clave de cierre de quien cierra, de la operación
 *   y la referencia del buzón. Cerrar es idempotente.
 * - Prueba de creación (RC-07): al crear el buzón, la app de ella firma con su
 *   clave de escritura la ranura, la referencia, el hash de lectura y las dos
 *   claves de cierre. Quien solo conoce la ranura no puede crearlo.
 *
 * No hay operación para sustituir estas credenciales (D-10).
 *
 * Pruebas: PA-07 y prototipo/pruebas/pruebas-posesion.test.js.
 *
 * Prototipo con datos sintéticos (CON-030_PLAN_PROTOTIPO.md). No habilita datos reales.
 */

import { aBytes, concatenar, iguales, sha256, utf8 } from './codificacion.js'

const ETIQUETA_ESCRITURA = utf8('consona/v1/escritura')
const ETIQUETA_CIERRE = utf8('consona/v1/cierre')
const ETIQUETA_CREACION = utf8('consona/v1/crear-buzon')

function numeroABytes(numero) {
  const b = new Uint8Array(8)
  new DataView(b.buffer).setBigUint64(0, BigInt(numero))
  return b
}

async function mensajeEscritura({ referencia, numero, sobre }) {
  return concatenar(ETIQUETA_ESCRITURA, referencia, numeroABytes(numero), await sha256(sobre))
}

async function verificarEd25519(publicaRaw, firma, mensaje) {
  try {
    const clave = await crypto.subtle.importKey('raw', aBytes(publicaRaw), { name: 'Ed25519' }, false, ['verify'])
    return await crypto.subtle.verify('Ed25519', clave, aBytes(firma), mensaje)
  } catch {
    return false
  }
}

/** write_proof de un put_envelope. */
export async function firmarEscritura(privadaEscritura, datos) {
  return new Uint8Array(await crypto.subtle.sign('Ed25519', privadaEscritura, await mensajeEscritura(datos)))
}

/** Lo que comprueba el servidor intermediario en un put_envelope. */
export async function verificarEscritura(publicaEscritura, firma, datos) {
  return verificarEd25519(publicaEscritura, firma, await mensajeEscritura(datos))
}

/** Lo que guarda el servidor intermediario para comprobar read_proof: solo el hash. */
export function hashLectura(secretoLectura) {
  return sha256(secretoLectura)
}

/** Lo que comprueba el servidor intermediario en un get_envelope. */
export async function verificarLectura(hashGuardado, secretoLectura) {
  return iguales(await sha256(secretoLectura), hashGuardado)
}

function mensajeCreacion({ ranura, referencia, hashLectura, cierreElla, cierreEl }) {
  return concatenar(ETIQUETA_CREACION, ranura, referencia, hashLectura, cierreElla, cierreEl)
}

/** Prueba de creación del buzón, firmada por la app de ella (RC-07). */
export async function firmarCreacion(privadaEscritura, datos) {
  return new Uint8Array(await crypto.subtle.sign('Ed25519', privadaEscritura, mensajeCreacion(datos)))
}

/** Lo que comprueba el servidor intermediario en un crear_buzon. */
export function verificarCreacion(publicaEscritura, firma, datos) {
  return verificarEd25519(publicaEscritura, firma, mensajeCreacion(datos))
}

/** close_proof. */
export async function firmarCierre(privadaCierre, referencia) {
  return new Uint8Array(await crypto.subtle.sign('Ed25519', privadaCierre, concatenar(ETIQUETA_CIERRE, referencia)))
}

/** Lo que comprueba el servidor intermediario en un close, con cada una de las dos claves públicas de cierre. */
export function verificarCierre(publicaCierre, firma, referencia) {
  return verificarEd25519(publicaCierre, firma, concatenar(ETIQUETA_CIERRE, referencia))
}
