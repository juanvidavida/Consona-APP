/**
 * Codificación de bytes para el prototipo del protocolo del modelo E.
 *
 * Funciones pequeñas y sin dependencias, iguales en el navegador y en Node.
 * Todo el protocolo trabaja con Uint8Array; aquí se convierten textos,
 * base64url y hexadecimal.
 *
 * Prototipo con datos sintéticos (CON-030_PLAN_PROTOTIPO.md). No habilita datos reales.
 */

const codificador = new TextEncoder()
const decodificador = new TextDecoder('utf-8', { fatal: true })

/** Normaliza ArrayBuffer, vistas tipadas o DataView a Uint8Array, sin copiar. */
export function aBytes(valor) {
  if (valor instanceof Uint8Array) return valor
  if (valor instanceof ArrayBuffer) return new Uint8Array(valor)
  if (ArrayBuffer.isView(valor)) return new Uint8Array(valor.buffer, valor.byteOffset, valor.byteLength)
  throw new TypeError('Se esperaban bytes (ArrayBuffer o vista tipada)')
}

/** Texto a bytes UTF-8. */
export function utf8(texto) {
  return codificador.encode(texto)
}

/** Bytes UTF-8 a texto. Lanza un error si los bytes no son UTF-8 válido. */
export function deUtf8(bytes) {
  return decodificador.decode(aBytes(bytes))
}

/** Une varios bloques de bytes en uno. */
export function concatenar(...bloques) {
  const partes = bloques.map(aBytes)
  const total = partes.reduce((suma, p) => suma + p.length, 0)
  const salida = new Uint8Array(total)
  let posicion = 0
  for (const p of partes) {
    salida.set(p, posicion)
    posicion += p.length
  }
  return salida
}

/** Bytes a base64url sin relleno (RFC 4648 §5), como usa WebAuthn. */
export function aBase64url(bytes) {
  let binario = ''
  for (const b of aBytes(bytes)) binario += String.fromCharCode(b)
  return btoa(binario).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '')
}

/** base64url, con o sin relleno, a bytes. Rechaza caracteres fuera del alfabeto. */
export function deBase64url(texto) {
  if (typeof texto !== 'string' || !/^[A-Za-z0-9_-]*={0,2}$/.test(texto)) {
    throw new TypeError('base64url no válido')
  }
  const base64 = texto.replace(/=+$/, '').replaceAll('-', '+').replaceAll('_', '/')
  const relleno = base64 + '='.repeat((4 - (base64.length % 4)) % 4)
  const binario = atob(relleno)
  const salida = new Uint8Array(binario.length)
  for (let i = 0; i < binario.length; i++) salida[i] = binario.charCodeAt(i)
  return salida
}

/** Bytes a hexadecimal en minúsculas. */
export function aHex(bytes) {
  return Array.from(aBytes(bytes), (b) => b.toString(16).padStart(2, '0')).join('')
}

/**
 * Compara dos bloques de bytes recorriéndolos enteros, sin salir en la primera
 * diferencia. En JavaScript no hay garantía de tiempo constante, pero así no se
 * filtra en qué posición difieren.
 */
export function iguales(a, b) {
  const x = aBytes(a)
  const y = aBytes(b)
  if (x.length !== y.length) return false
  let diferencia = 0
  for (let i = 0; i < x.length; i++) diferencia |= x[i] ^ y[i]
  return diferencia === 0
}

/** SHA-256 de unos bytes. */
export async function sha256(bytes) {
  return new Uint8Array(await crypto.subtle.digest('SHA-256', aBytes(bytes)))
}

/**
 * Huella corta para mostrar en pantalla: los 8 primeros bytes del SHA-256, en
 * hexadecimal. Sirve para comparar dos valores sin enseñar el valor.
 */
export async function huella(bytes) {
  return aHex((await sha256(bytes)).slice(0, 8))
}

/** Bytes aleatorios del generador del sistema. */
export function aleatorios(longitud) {
  return crypto.getRandomValues(new Uint8Array(longitud))
}
