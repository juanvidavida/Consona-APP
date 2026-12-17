/**
 * El sobre (CON-030 §5.3, D-11, D-12).
 *
 * Formato, siempre del mismo tamaño (TAMANO_SOBRE bytes):
 *
 *   versión (1) ‖ número (8) ‖ nonce (12) ‖ contenido cifrado (TAMANO_CONTENIDO + 16) ‖ firma (64)
 *
 * - El contenido, antes de cifrar, es JSON: versión, número, emisión, vigencia y
 *   el resultado de cada alcance que ella comparte. Va precedido de su longitud
 *   (4 bytes) y relleno con ceros hasta TAMANO_CONTENIDO.
 * - Cifrado AES-256-GCM con la clave del sobre n de la cadena (claves.js). Cada
 *   clave cifra un solo sobre. Datos asociados: versión ‖ referencia del buzón ‖ número.
 * - Firma Ed25519 de ella sobre la etiqueta, la referencia del buzón y todo lo
 *   anterior a la firma.
 * - Solo se admiten los alcances conocidos: un campo inesperado se rechaza
 *   (CON-007 §10.1: nada fuera de los alcances, ni siquiera cifrado).
 *
 * El número va en claro: el servidor intermediario lo usa para rechazar repeticiones (§5.4).
 *
 * Pruebas: PA-07, PA-08, PA-10, PA-46 y PA-50.
 *
 * Prototipo con datos sintéticos (CON-030_PLAN_PROTOTIPO.md). No habilita datos reales.
 */

import { aBytes, aleatorios, concatenar, deUtf8, utf8 } from './codificacion.js'
import { avanzarClave, claveAes } from './claves.js'
import { calcularVigencia } from './vigencia.js'

export const VERSION_SOBRE = 1
/** Tamaño del contenido sin cifrar, con su prefijo de longitud. Provisional: lo fija el esquema del protocolo. */
export const TAMANO_CONTENIDO = 8192
export const TAMANO_SOBRE = 1 + 8 + 12 + (TAMANO_CONTENIDO + 16) + 64
// Sin franja de edad desde el 17-12 (revisión del 08-12, D4): un sobre que la traiga se descarta
export const ALCANCES = Object.freeze(['fase', 'cuentaAtras', 'calendario'])

const ETIQUETA_FIRMA = utf8('consona/v1/firma-sobre')
const CAMPOS_CONTENIDO = new Set(['v', 'numero', 'emision', 'vigencia', 'alcances'])

function numeroABytes(numero) {
  if (!Number.isSafeInteger(numero) || numero < 1) throw new RangeError('Número de sobre no válido')
  const b = new Uint8Array(8)
  new DataView(b.buffer).setBigUint64(0, BigInt(numero))
  return b
}

function bytesANumero(b) {
  const n = new DataView(b.buffer, b.byteOffset, 8).getBigUint64(0)
  if (n < 1n || n > BigInt(Number.MAX_SAFE_INTEGER)) throw new RangeError('Número de sobre no válido')
  return Number(n)
}

function datosAsociados(referencia, numeroBytes) {
  return concatenar(new Uint8Array([VERSION_SOBRE]), referencia, numeroBytes)
}

/** Comprueba la forma del contenido descifrado. Lanza un error si algo sobra o falta. */
export function validarContenido(c, numeroCabecera) {
  if (!c || typeof c !== 'object' || Array.isArray(c)) throw new Error('Contenido no válido')
  for (const campo of Object.keys(c)) if (!CAMPOS_CONTENIDO.has(campo)) throw new Error(`Campo inesperado: ${campo}`)
  if (c.v !== VERSION_SOBRE) throw new Error('Versión del contenido inesperada')
  if (c.numero !== numeroCabecera) throw new Error('El número del contenido no coincide con el de la cabecera')
  if (Number.isNaN(Date.parse(c.emision)) || Number.isNaN(Date.parse(c.vigencia))) throw new Error('Fechas no válidas')
  if (!c.alcances || typeof c.alcances !== 'object' || Array.isArray(c.alcances)) throw new Error('Alcances no válidos')
  for (const alcance of Object.keys(c.alcances)) {
    if (!ALCANCES.includes(alcance)) throw new Error(`Alcance desconocido: ${alcance}`)
  }
}

/** Solo la cabecera en claro: versión y número. Lanza un error si el sobre no tiene la forma esperada. */
export function leerCabecera(sobre) {
  const b = aBytes(sobre)
  if (b.length !== TAMANO_SOBRE) throw new Error('Tamaño de sobre inesperado')
  if (b[0] !== VERSION_SOBRE) throw new Error('Versión de sobre inesperada')
  return { numero: bytesANumero(b.slice(1, 9)) }
}

/**
 * Crea un sobre. `claveSobre` son los bytes de la clave del sobre `numero`.
 * Lanza un error si el contenido no cabe en el tamaño fijo.
 */
export async function crearSobre({ claveSobre, numero, referencia, privadaFirma, emision, alcances }) {
  const numeroBytes = numeroABytes(numero)
  const contenido = { v: VERSION_SOBRE, numero, emision, vigencia: calcularVigencia(emision), alcances }
  validarContenido(contenido, numero)

  const json = utf8(JSON.stringify(contenido))
  if (json.length + 4 > TAMANO_CONTENIDO) throw new Error('El contenido no cabe en el sobre')
  const claro = new Uint8Array(TAMANO_CONTENIDO)
  new DataView(claro.buffer).setUint32(0, json.length)
  claro.set(json, 4)

  const nonce = aleatorios(12)
  const cifrado = new Uint8Array(
    await crypto.subtle.encrypt(
      { name: 'AES-GCM', iv: nonce, additionalData: datosAsociados(referencia, numeroBytes) },
      await claveAes(claveSobre),
      claro,
    ),
  )
  const cuerpo = concatenar(new Uint8Array([VERSION_SOBRE]), numeroBytes, nonce, cifrado)
  const firma = new Uint8Array(await crypto.subtle.sign('Ed25519', privadaFirma, concatenar(ETIQUETA_FIRMA, referencia, cuerpo)))
  return concatenar(cuerpo, firma)
}

/** Comprueba solo la firma de ella. Se hace antes de tocar la cadena de claves. */
export async function verificarFirmaSobre({ sobre, referencia, publicaFirma }) {
  const b = aBytes(sobre)
  const cuerpo = b.slice(0, TAMANO_SOBRE - 64)
  const firma = b.slice(TAMANO_SOBRE - 64)
  const clave = await crypto.subtle.importKey('raw', aBytes(publicaFirma), { name: 'Ed25519' }, false, ['verify'])
  return crypto.subtle.verify('Ed25519', clave, firma, concatenar(ETIQUETA_FIRMA, referencia, cuerpo))
}

/**
 * Descifra un sobre ya verificado con la clave del sobre de su número.
 * Lanza un error si el cifrado, la estructura o el contenido no son válidos.
 */
export async function descifrarSobre({ sobre, referencia, claveSobre }) {
  const b = aBytes(sobre)
  const { numero } = leerCabecera(b)
  const nonce = b.slice(9, 21)
  const cifrado = b.slice(21, TAMANO_SOBRE - 64)
  const claro = new Uint8Array(
    await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: nonce, additionalData: datosAsociados(referencia, b.slice(1, 9)) },
      await claveAes(claveSobre),
      cifrado,
    ),
  )
  const longitud = new DataView(claro.buffer).getUint32(0)
  if (longitud > TAMANO_CONTENIDO - 4) throw new Error('Longitud de contenido inesperada')
  const contenido = JSON.parse(deUtf8(claro.slice(4, 4 + longitud)))
  validarContenido(contenido, numero)
  return contenido
}

/**
 * La app de ella: construye y numera los sobres, uno detrás de otro.
 *
 * El estado ({ numero, clave }) es el del último sobre emitido; la clave
 * anterior se descarta en cada emisión. `bloqueo` serializa las emisiones entre
 * pestañas (bloqueo.js, PA-46): dos envíos nunca usan el mismo número ni la
 * misma clave.
 *
 * Para que el bloqueo sirva, el estado se lee y se guarda **dentro** del
 * bloqueo, con `leerEstado` y `guardarEstado`: en el navegador, del
 * almacenamiento persistente que comparten las pestañas. Si cada pestaña
 * partiera de una copia leída antes de entrar, las dos emitirían el mismo
 * número con la misma clave (revisión del código del 04-12, RC-01).
 *
 * El estado nuevo se guarda antes de devolver el sobre, así que quien llama
 * solo envía sobres cuyo estado ya está guardado. Si la app se cerrara entre
 * emitir y guardar, al volver reutilizaría el número y la clave.
 *
 * Sin `leerEstado` ni `guardarEstado`, el estado vive en `this.estado` (pruebas).
 */
export class EmisorSobres {
  constructor({ estado, leerEstado, guardarEstado, referencia, privadaFirma, bloqueo }) {
    this.estado = estado ? { numero: estado.numero, clave: aBytes(estado.clave) } : null
    this.leerEstado = leerEstado ?? (() => this.estado)
    this.guardarEstado = guardarEstado ?? ((nuevo) => {
      this.estado = nuevo
    })
    this.referencia = aBytes(referencia)
    this.privadaFirma = privadaFirma
    this.bloqueo = bloqueo
  }

  /** Emite el siguiente sobre con los alcances dados. Devuelve { numero, sobre, vigencia }. */
  emitir({ alcances, ahora }) {
    return this.bloqueo(async () => {
      const actual = await this.leerEstado()
      const numero = actual.numero + 1
      const clave = await avanzarClave(actual.clave)
      // Solo el día, sin la hora: quien lea el sobre no sabe a qué hora lo envió ella (D2, parte 1)
      const emision = `${new Date(ahora).toISOString().slice(0, 10)}T00:00:00.000Z`
      const sobre = await crearSobre({ claveSobre: clave, numero, referencia: this.referencia, privadaFirma: this.privadaFirma, emision, alcances })
      await this.guardarEstado({ numero, clave })
      return { numero, sobre, vigencia: calcularVigencia(emision) }
    })
  }
}
