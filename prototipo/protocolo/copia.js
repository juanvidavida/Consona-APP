/**
 * Copia de seguridad (CON-030 §7, D-10, X-20).
 *
 * La copia restaura datos propios, nunca el vínculo: no lleva consentimientos,
 * claves, referencia del buzón ni número de sobre. La de ella lleva sus fechas,
 * duraciones, franja de edad y preferencias; la de él, solo sus ajustes.
 *
 * Formato:
 *   cabecera (47 bytes) = «CONSONA-COPIA» (13) ‖ versión (1) ‖ papel (1) ‖ sal (16) ‖ iteraciones (4) ‖ nonce (12)
 *   cifrado            = AES-256-GCM del JSON, con la cabecera entera como datos asociados
 *
 * La clave sale del código de recuperación con PBKDF2-HMAC-SHA-256 y 600 000
 * iteraciones (aprobado el 03-12). El código lo genera la app: 128 bits
 * aleatorios en grupos legibles; nunca lo elige la persona. Al restaurar se
 * comprueban la versión, la estructura y un tamaño máximo antes de usar nada.
 *
 * Límite: una copia guardada fuera de la app no se puede borrar a distancia.
 *
 * Pruebas: PA-06, PA-26, PA-32, PA-41, PA-42 y prototipo/pruebas/copia.test.js.
 *
 * Prototipo con datos sintéticos (CON-030_PLAN_PROTOTIPO.md). No habilita datos reales.
 */

import { aBytes, aleatorios, concatenar, deUtf8, iguales, utf8 } from './codificacion.js'

export const VERSION_COPIA = 1
export const ITERACIONES = 600_000
export const TAMANO_MAXIMO = 256 * 1024
const MARCA = utf8('CONSONA-COPIA')
const LONGITUD_CABECERA = MARCA.length + 1 + 1 + 16 + 4 + 12
const PAPELES = { ella: 1, el: 2 }
const ITERACIONES_ADMITIDAS = [100_000, 10_000_000]

/** Campos que puede llevar la copia de cada papel. Nada del vínculo ni del consentimiento. */
const CAMPOS = Object.freeze({
  ella: ['reglas', 'franjaEdad', 'preferencias'],
  el: ['ajustes'],
})

// Base32 de Crockford: sin I, L, O ni U, para que no se confundan al apuntarlo
const ALFABETO = '0123456789ABCDEFGHJKMNPQRSTVWXYZ'

/** Código de recuperación nuevo: 128 bits aleatorios, en 26 caracteres agrupados de 4 en 4. */
export function generarCodigo() {
  const bytes = aleatorios(16)
  let numero = 0n
  for (const b of bytes) numero = (numero << 8n) | BigInt(b)
  let texto = ''
  for (let i = 0; i < 26; i++) {
    texto = ALFABETO[Number(numero & 31n)] + texto
    numero >>= 5n
  }
  return texto.match(/.{1,4}/g).join('-')
}

/** Código de recuperación a sus 16 bytes. Admite minúsculas, espacios y las confusiones habituales (O por 0, I y L por 1). */
export function codigoABytes(codigo) {
  const limpio = String(codigo).toUpperCase().replace(/[\s-]/g, '').replace(/O/g, '0').replace(/[IL]/g, '1')
  if (limpio.length !== 26) throw new Error('Código de recuperación no válido')
  let numero = 0n
  for (const c of limpio) {
    const valor = ALFABETO.indexOf(c)
    if (valor < 0) throw new Error('Código de recuperación no válido')
    numero = (numero << 5n) | BigInt(valor)
  }
  if (numero >> 128n) throw new Error('Código de recuperación no válido')
  const bytes = new Uint8Array(16)
  for (let i = 15; i >= 0; i--) {
    bytes[i] = Number(numero & 255n)
    numero >>= 8n
  }
  return bytes
}

async function claveDeCodigo(codigo, sal, iteraciones) {
  const base = await crypto.subtle.importKey('raw', codigoABytes(codigo), 'PBKDF2', false, ['deriveKey'])
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', hash: 'SHA-256', salt: sal, iterations: iteraciones },
    base,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt'],
  )
}

function validarDatos(papel, datos) {
  if (!datos || typeof datos !== 'object' || Array.isArray(datos)) throw new Error('Datos de la copia no válidos')
  for (const campo of Object.keys(datos)) {
    if (!CAMPOS[papel].includes(campo)) throw new Error(`La copia no puede llevar «${campo}»`)
  }
  if (datos.reglas !== undefined) {
    if (!Array.isArray(datos.reglas) || datos.reglas.length > 1000) throw new Error('Reglas no válidas')
    for (const r of datos.reglas) {
      if (!r || typeof r.inicio !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(r.inicio)) throw new Error('Regla no válida')
      if (Object.keys(r).some((k) => k !== 'inicio' && k !== 'duracion')) throw new Error('Regla no válida')
    }
  }
}

/** Crea una copia cifrada. Lanza un error si los datos llevan algo que no debe ir. */
export async function crearCopia({ papel, datos, codigo, ahora, iteraciones = ITERACIONES }) {
  if (!(papel in PAPELES)) throw new Error('Papel desconocido')
  validarDatos(papel, datos)
  const sal = aleatorios(16)
  const nonce = aleatorios(12)
  const iter = new Uint8Array(4)
  new DataView(iter.buffer).setUint32(0, iteraciones)
  const cabecera = concatenar(MARCA, new Uint8Array([VERSION_COPIA, PAPELES[papel]]), sal, iter, nonce)
  const claro = utf8(JSON.stringify({ v: VERSION_COPIA, papel, creada: new Date(ahora).toISOString(), datos }))
  const cifrado = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv: nonce, additionalData: cabecera },
    await claveDeCodigo(codigo, sal, iteraciones),
    claro,
  )
  const copia = concatenar(cabecera, new Uint8Array(cifrado))
  if (copia.length > TAMANO_MAXIMO) throw new Error('Copia demasiado grande')
  return copia
}

/**
 * Abre una copia. Comprueba forma, versión y tamaño antes de derivar la clave,
 * y la estructura después de descifrar. Lanza un error genérico si algo falla.
 */
export async function abrirCopia(copia, codigo) {
  const b = aBytes(copia)
  if (b.length < LONGITUD_CABECERA + 16 || b.length > TAMANO_MAXIMO) throw new Error('Copia no válida')
  if (!iguales(b.slice(0, MARCA.length), MARCA)) throw new Error('Copia no válida')
  let i = MARCA.length
  const version = b[i++]
  const papelByte = b[i++]
  if (version !== VERSION_COPIA) throw new Error('Versión de copia no admitida')
  const papel = Object.keys(PAPELES).find((p) => PAPELES[p] === papelByte)
  if (!papel) throw new Error('Copia no válida')
  const sal = b.slice(i, (i += 16))
  const iteraciones = new DataView(b.buffer, b.byteOffset + i, 4).getUint32(0)
  i += 4
  const nonce = b.slice(i, i + 12)
  if (iteraciones < ITERACIONES_ADMITIDAS[0] || iteraciones > ITERACIONES_ADMITIDAS[1]) throw new Error('Copia no válida')

  let contenido
  try {
    const claro = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: nonce, additionalData: b.slice(0, LONGITUD_CABECERA) },
      await claveDeCodigo(codigo, sal, iteraciones),
      b.slice(LONGITUD_CABECERA),
    )
    contenido = JSON.parse(deUtf8(claro))
  } catch {
    throw new Error('Código incorrecto o copia alterada')
  }
  if (contenido?.v !== VERSION_COPIA || contenido.papel !== papel) throw new Error('Copia no válida')
  validarDatos(papel, contenido.datos)
  return { papel, creada: contenido.creada, datos: contenido.datos }
}
