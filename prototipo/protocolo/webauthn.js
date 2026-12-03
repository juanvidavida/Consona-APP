/**
 * Verificación local de passkeys y clave en reposo derivada con PRF.
 *
 * Implementa CON-030 §8 (verificación completa de cada aserción, X-08) y §4.2
 * (clave de los datos derivada del desbloqueo, D-14). No hay servidor de
 * autenticación: cada app guarda la clave pública de su passkey y comprueba en
 * local cada aserción antes de una acción sensible.
 *
 * Pruebas: prototipo/pruebas/webauthn.test.js (parte automática de PA-20) y,
 * en dispositivos reales, el banco de dispositivos (PA-19, PA-20, PA-39).
 *
 * Prototipo con datos sintéticos (CON-030_PLAN_PROTOTIPO.md). No habilita datos reales.
 */

import { aBytes, concatenar, deBase64url, deUtf8, iguales, sha256, utf8 } from './codificacion.js'

/** Identificadores COSE de los algoritmos que se aceptan. */
export const ALGORITMOS = Object.freeze({ ED25519: -8, ES256: -7 })

/** Marcas del byte de banderas de los datos del autenticador (WebAuthn §6.1). */
const MARCA_PRESENCIA = 0x01 // UP: alguien tocó o miró el móvil
const MARCA_VERIFICACION = 0x04 // UV: huella, cara o código del móvil

/** Etiqueta HKDF de la clave en reposo derivada de PRF (CON-030 §5.1). */
const INFO_REPOSO = utf8('consona/v1/reposo-prf')

/** Sal fija que la app pasa a PRF. No es secreta: el secreto lo pone la passkey. */
export const SAL_PRF = utf8('consona/v1/prf-sal-reposo')

/**
 * Importa la clave pública de una passkey, tal como la da
 * `AuthenticatorAttestationResponse.getPublicKey()` (SPKI).
 */
export async function importarClavePublica(spki, algoritmo) {
  if (algoritmo === ALGORITMOS.ED25519) {
    return crypto.subtle.importKey('spki', aBytes(spki), { name: 'Ed25519' }, false, ['verify'])
  }
  if (algoritmo === ALGORITMOS.ES256) {
    return crypto.subtle.importKey('spki', aBytes(spki), { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify'])
  }
  throw new Error(`Algoritmo de passkey no admitido: ${algoritmo}`)
}

/**
 * Convierte una firma ECDSA en DER (como la da WebAuthn) al formato r‖s de 64
 * bytes que espera Web Crypto. Lanza un error si el DER no es válido.
 */
export function derARaw(der) {
  const d = aBytes(der)
  const fallo = () => {
    throw new Error('Firma ECDSA en DER no válida')
  }
  if (d.length < 8 || d[0] !== 0x30 || d[1] !== d.length - 2) fallo()
  let i = 2
  const entero = () => {
    if (d[i] !== 0x02) fallo()
    const largo = d[i + 1]
    const inicio = i + 2
    if (largo < 1 || inicio + largo > d.length) fallo()
    let valor = d.slice(inicio, inicio + largo)
    i = inicio + largo
    // Quita el cero inicial que DER añade cuando el bit alto está a 1
    while (valor.length > 32 && valor[0] === 0) valor = valor.slice(1)
    if (valor.length > 32) fallo()
    const salida = new Uint8Array(32)
    salida.set(valor, 32 - valor.length)
    return salida
  }
  const r = entero()
  const s = entero()
  if (i !== d.length) fallo()
  return concatenar(r, s)
}

/** Lee los campos fijos de los datos del autenticador (WebAuthn §6.1). */
export function leerDatosAutenticador(datos) {
  const d = aBytes(datos)
  if (d.length < 37) throw new Error('Datos del autenticador demasiado cortos')
  const banderas = d[32]
  return {
    hashRp: d.slice(0, 32),
    presencia: (banderas & MARCA_PRESENCIA) !== 0,
    verificacion: (banderas & MARCA_VERIFICACION) !== 0,
    contador: new DataView(d.buffer, d.byteOffset + 33, 4).getUint32(0),
  }
}

/**
 * Verifica una aserción entera, en local (CON-030 §8, X-08).
 *
 * Comprueba, en este orden: la credencial, el tipo y el desafío, el origen, el
 * identificador del sitio (RP ID), las marcas de presencia y verificación del
 * usuario y la firma. Devuelve `{ ok: true, contador }` o `{ ok: false, motivo }`
 * sin lanzar excepciones por datos de entrada malformados.
 *
 * @param {object} p
 * @param {{idCredencial, datosAutenticador, datosCliente, firma}} p.asercion bytes de la respuesta
 * @param {Uint8Array} p.desafioEsperado el desafío aleatorio que la app pidió firmar
 * @param {string} p.origenEsperado el origen de la app, por ejemplo https://pruebas-ella.consonaapp.com
 * @param {string} p.rpId el identificador del sitio, normalmente el nombre del servidor
 * @param {Uint8Array} p.idCredencial la credencial registrada al dar de alta la passkey
 * @param {CryptoKey} p.clavePublica la clave pública registrada (importarClavePublica)
 * @param {number} p.algoritmo ALGORITMOS.ED25519 o ALGORITMOS.ES256
 */
export async function verificarAsercion(p) {
  try {
    const { asercion } = p
    if (!iguales(asercion.idCredencial, p.idCredencial)) return { ok: false, motivo: 'credencial' }

    let cliente
    try {
      cliente = JSON.parse(deUtf8(asercion.datosCliente))
    } catch {
      return { ok: false, motivo: 'datos-cliente' }
    }
    if (cliente.type !== 'webauthn.get') return { ok: false, motivo: 'tipo' }
    let desafio
    try {
      desafio = deBase64url(cliente.challenge)
    } catch {
      return { ok: false, motivo: 'desafio' }
    }
    if (!iguales(desafio, p.desafioEsperado)) return { ok: false, motivo: 'desafio' }
    if (cliente.origin !== p.origenEsperado) return { ok: false, motivo: 'origen' }
    if (cliente.crossOrigin === true) return { ok: false, motivo: 'origen' }

    const autenticador = leerDatosAutenticador(asercion.datosAutenticador)
    if (!iguales(autenticador.hashRp, await sha256(utf8(p.rpId)))) return { ok: false, motivo: 'rp' }
    if (!autenticador.presencia) return { ok: false, motivo: 'presencia' }
    if (!autenticador.verificacion) return { ok: false, motivo: 'verificacion' }

    const firmado = concatenar(asercion.datosAutenticador, await sha256(asercion.datosCliente))
    let valida
    if (p.algoritmo === ALGORITMOS.ED25519) {
      valida = await crypto.subtle.verify({ name: 'Ed25519' }, p.clavePublica, aBytes(asercion.firma), firmado)
    } else if (p.algoritmo === ALGORITMOS.ES256) {
      let raw
      try {
        raw = derARaw(asercion.firma)
      } catch {
        return { ok: false, motivo: 'firma' }
      }
      valida = await crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, p.clavePublica, raw, firmado)
    } else {
      return { ok: false, motivo: 'algoritmo' }
    }
    if (!valida) return { ok: false, motivo: 'firma' }
    return { ok: true, contador: autenticador.contador }
  } catch {
    return { ok: false, motivo: 'malformada' }
  }
}

/**
 * Deriva la clave de los datos en reposo de la salida de PRF (CON-030 §4.2, D-14).
 *
 * La clave se crea no extraíble y solo existe mientras la app está
 * desbloqueada: no se guarda. Sin una nueva aserción con PRF, los datos
 * cifrados con ella no se pueden leer.
 */
export async function derivarClaveReposo(salidaPrf) {
  const base = await crypto.subtle.importKey('raw', aBytes(salidaPrf), 'HKDF', false, ['deriveKey'])
  return crypto.subtle.deriveKey(
    { name: 'HKDF', hash: 'SHA-256', salt: new Uint8Array(32), info: INFO_REPOSO },
    base,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt'],
  )
}
