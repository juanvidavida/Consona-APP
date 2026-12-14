/**
 * Emparejamiento verificado (CON-030 §5.2, X-04).
 *
 * Flujo entre la app que invita (A) y la invitada (B), a través del servidor intermediario:
 *
 *   1. B se compromete: envía SHA-256(etiqueta ‖ ranura ‖ nonce ‖ claves públicas de B).
 *   2. A envía sus claves públicas.
 *   3. B revela sus claves públicas y el nonce. A comprueba el compromiso.
 *   4. Los dos construyen el mismo registro (versión, ranura, papeles, todas las
 *      claves públicas y el nonce), calculan el secreto X25519 y derivan de él
 *      las claves del vínculo, con el hash del registro como sal.
 *   5. Los dos muestran el código de 6 cifras derivado del hash del registro. Las
 *      personas lo comparan fuera del servidor intermediario y lo confirman en las dos apps.
 *   6. Cada app envía su prueba de posesión (HMAC del registro con la clave de
 *      confirmación) y comprueba la del otro.
 *
 * Las claves X25519 solo existen en memoria durante el emparejamiento: Safari
 * no sabe guardarlas en IndexedDB y el diseño no las guarda nunca (CON-030 §5.1).
 *
 * Pruebas: PA-01, PA-02, PA-38 y PA-50.
 *
 * Prototipo con datos sintéticos (CON-030_PLAN_PROTOTIPO.md). No habilita datos reales.
 */

import { aBytes, aleatorios, concatenar, iguales, sha256, utf8 } from './codificacion.js'
import { ETIQUETAS, claveHmac, derivarBits, derivarDelSecretoCompartido } from './claves.js'

export const VERSION_PROTOCOLO = 1
export const PAPELES = Object.freeze({ ella: 1, el: 2 })
/** La ranura es también el código de invitación: 40 bits, 8 caracteres (codigo-invitacion.js, 14-12). */
export const LONGITUD_RANURA = 5
export const LONGITUD_NONCE = 32

const LONGITUD_CLAVE_PUBLICA = 32
const ETIQUETA_COMPROMISO = utf8('consona/v1/compromiso')
const ETIQUETA_REGISTRO = utf8('consona/v1/registro')
const ETIQUETA_POSESION = utf8('consona/v1/posesion')

/** Límite de intentos (H-07, X-04): aviso tras dos fallos seguidos; bloqueo tras tres. */
export const INTENTOS = Object.freeze({ avisoTras: 2, bloqueoTras: 3, bloqueoMs: 60 * 60 * 1000 })

function papelDeByte(byte) {
  const papel = Object.keys(PAPELES).find((p) => PAPELES[p] === byte)
  if (!papel) throw new Error('Papel desconocido')
  return papel
}

async function exportarPublica(clave) {
  return new Uint8Array(await crypto.subtle.exportKey('raw', clave))
}

/**
 * Crea las claves de una app para un intento de emparejamiento. Cada intento
 * usa claves nuevas (X-04). Las privadas son no extraíbles.
 *
 * - Las dos apps: par de intercambio X25519 y par de cierre Ed25519.
 * - La app de ella, además: par de firma de los sobres y par de escritura (Ed25519).
 */
export async function crearParticipante(papel) {
  if (!(papel in PAPELES)) throw new Error('Papel desconocido')
  const s = crypto.subtle
  const intercambio = await s.generateKey({ name: 'X25519' }, false, ['deriveBits'])
  const cierre = await s.generateKey({ name: 'Ed25519' }, false, ['sign', 'verify'])
  const privadas = { intercambio: intercambio.privateKey, cierre: cierre.privateKey }
  const publicas = {
    papel,
    intercambio: await exportarPublica(intercambio.publicKey),
    cierre: await exportarPublica(cierre.publicKey),
  }
  if (papel === 'ella') {
    const firma = await s.generateKey({ name: 'Ed25519' }, false, ['sign', 'verify'])
    const escritura = await s.generateKey({ name: 'Ed25519' }, false, ['sign', 'verify'])
    privadas.firma = firma.privateKey
    privadas.escritura = escritura.privateKey
    publicas.firma = await exportarPublica(firma.publicKey)
    publicas.escritura = await exportarPublica(escritura.publicKey)
  }
  return { papel, publicas, privadas }
}

/**
 * Codificación canónica de las claves públicas de una app:
 * versión (1) ‖ papel (1) ‖ intercambio (32) ‖ cierre (32) [‖ firma (32) ‖ escritura (32), solo ella].
 */
export function codificarPublicas(publicas) {
  const campos = [publicas.intercambio, publicas.cierre]
  if (publicas.papel === 'ella') campos.push(publicas.firma, publicas.escritura)
  else if (publicas.firma || publicas.escritura) throw new Error('La app de él no tiene claves de firma ni de escritura')
  for (const campo of campos) {
    if (!campo || aBytes(campo).length !== LONGITUD_CLAVE_PUBLICA) throw new Error('Clave pública de longitud inesperada')
  }
  return concatenar(new Uint8Array([VERSION_PROTOCOLO, PAPELES[publicas.papel]]), ...campos)
}

/** Inversa de codificarPublicas. Rechaza versiones, papeles o longitudes inesperados. */
export function decodificarPublicas(bytes) {
  const b = aBytes(bytes)
  if (b.length < 2 || b[0] !== VERSION_PROTOCOLO) throw new Error('Versión del protocolo inesperada')
  const papel = papelDeByte(b[1])
  const esperada = 2 + LONGITUD_CLAVE_PUBLICA * (papel === 'ella' ? 4 : 2)
  if (b.length !== esperada) throw new Error('Longitud de las claves públicas inesperada')
  const campo = (i) => b.slice(2 + i * LONGITUD_CLAVE_PUBLICA, 2 + (i + 1) * LONGITUD_CLAVE_PUBLICA)
  const publicas = { papel, intercambio: campo(0), cierre: campo(1) }
  if (papel === 'ella') {
    publicas.firma = campo(2)
    publicas.escritura = campo(3)
  }
  return publicas
}

function exigirLongitud(bytes, longitud, nombre) {
  if (aBytes(bytes).length !== longitud) throw new Error(`${nombre} de longitud inesperada`)
}

async function calcularCompromiso(ranura, nonce, publicasCodificadas) {
  return sha256(concatenar(ETIQUETA_COMPROMISO, ranura, nonce, publicasCodificadas))
}

/** Paso 1, en la app invitada (B): el compromiso que envía y el nonce que guarda hasta revelarlo. */
export async function prepararCompromiso(participante, ranura) {
  exigirLongitud(ranura, LONGITUD_RANURA, 'Ranura')
  const nonce = aleatorios(LONGITUD_NONCE)
  const publicas = codificarPublicas(participante.publicas)
  return { compromiso: await calcularCompromiso(ranura, nonce, publicas), nonce, publicas }
}

/** Paso 3, en la app que invita (A): ¿lo que revela B coincide con su compromiso? */
export async function verificarCompromiso({ compromiso, ranura, publicasB, nonceB }) {
  try {
    exigirLongitud(ranura, LONGITUD_RANURA, 'Ranura')
    exigirLongitud(nonceB, LONGITUD_NONCE, 'Nonce')
    decodificarPublicas(publicasB)
    return iguales(await calcularCompromiso(ranura, nonceB, publicasB), compromiso)
  } catch {
    return false
  }
}

/**
 * Registro del emparejamiento. Todo lo que viaja entra en él, en un orden fijo:
 * etiqueta ‖ ranura ‖ nonce de B ‖ longitud de A (1) ‖ públicas de A ‖ públicas de B.
 */
export function construirRegistro({ ranura, nonceB, publicasA, publicasB }) {
  const a = aBytes(publicasA)
  return concatenar(ETIQUETA_REGISTRO, ranura, nonceB, new Uint8Array([a.length]), a, publicasB)
}

/** Código de 6 cifras: 64 bits derivados del hash del registro, reducidos módulo un millón. */
export async function codigoCorto(hashRegistro) {
  const bits = await derivarBits(hashRegistro, ETIQUETAS.codigo, 64)
  const numero = new DataView(bits.buffer, bits.byteOffset, 8).getBigUint64(0)
  return (numero % 1_000_000n).toString().padStart(6, '0')
}

function mensajePosesion(papel, hashRegistro) {
  return concatenar(ETIQUETA_POSESION, new Uint8Array([PAPELES[papel]]), hashRegistro)
}

/**
 * Pasos 3 a 6, en cualquiera de las dos apps. Devuelve el código para mostrar,
 * la prueba de posesión propia y las claves del vínculo. El secreto compartido
 * no se devuelve ni se guarda.
 *
 * La app que invita (A) tiene que pasar el compromiso que recibió de B: se
 * comprueba aquí, para que no se pueda olvidar (PA-01).
 */
export async function completarEmparejamiento({ participante, soyInvitante, ranura, publicasOtro, nonceB, compromiso }) {
  exigirLongitud(ranura, LONGITUD_RANURA, 'Ranura')
  exigirLongitud(nonceB, LONGITUD_NONCE, 'Nonce')
  if (soyInvitante && !(compromiso && (await verificarCompromiso({ compromiso, ranura, publicasB: publicasOtro, nonceB })))) {
    throw new Error('Lo que revela la app invitada no coincide con su compromiso')
  }
  const otro = decodificarPublicas(publicasOtro)
  if (otro.papel === participante.papel) throw new Error('Las dos apps tienen el mismo papel')

  const propias = codificarPublicas(participante.publicas)
  const registro = construirRegistro({
    ranura,
    nonceB,
    publicasA: soyInvitante ? propias : publicasOtro,
    publicasB: soyInvitante ? publicasOtro : propias,
  })
  const hashRegistro = await sha256(registro)

  const publicaIntercambio = await crypto.subtle.importKey('raw', otro.intercambio, { name: 'X25519' }, true, [])
  const secreto = new Uint8Array(
    await crypto.subtle.deriveBits({ name: 'X25519', public: publicaIntercambio }, participante.privadas.intercambio, 256),
  )
  // RFC 7748 §6.1: un secreto nulo delata una clave pública de orden pequeño
  if (secreto.every((b) => b === 0)) throw new Error('Secreto X25519 nulo')
  const claves = await derivarDelSecretoCompartido(secreto, hashRegistro)
  secreto.fill(0)

  const confirmacion = await claveHmac(claves.confirmacion)
  const prueba = new Uint8Array(await crypto.subtle.sign('HMAC', confirmacion, mensajePosesion(participante.papel, hashRegistro)))

  return {
    codigo: await codigoCorto(hashRegistro),
    hashRegistro,
    prueba,
    otro,
    claves: {
      confirmacion: claves.confirmacion,
      claveSobreInicial: claves.claveSobreInicial,
      referenciaBuzon: claves.referenciaBuzon,
      secretoLectura: claves.secretoLectura,
    },
  }
}

/** Paso 6: comprueba la prueba de posesión de la otra app. */
export async function verificarPrueba({ confirmacion, hashRegistro, papelOtro, prueba }) {
  try {
    const clave = await claveHmac(confirmacion)
    return await crypto.subtle.verify('HMAC', clave, aBytes(prueba), mensajePosesion(papelOtro, hashRegistro))
  } catch {
    return false
  }
}

// ---------------------------------------------------------------------------
// Límite de intentos (H-07, X-04). Estado puro y serializable; el reloj se inyecta.
// ---------------------------------------------------------------------------

export const intentosIniciales = () => ({ fallosSeguidos: 0, bloqueadoHasta: null, enCurso: false })

/** ¿Se puede abrir otra ranura ahora? ¿Hay que avisar de un posible problema? */
export function evaluarIntentos(estado, ahoraMs) {
  const bloqueado = estado.bloqueadoHasta !== null && ahoraMs < estado.bloqueadoHasta
  return {
    permitido: !bloqueado,
    aviso: estado.fallosSeguidos >= INTENTOS.avisoTras,
    bloqueadoHasta: bloqueado ? estado.bloqueadoHasta : null,
  }
}

/**
 * Se abre una sesión. Queda apuntada en el estado persistente, así que una sesión
 * que no termina cuenta como fallo al abrir la siguiente aunque la app se haya
 * recargado entre medias.
 */
export function registrarInicio(estado) {
  return { ...estado, enCurso: true }
}

/** Un emparejamiento fallido, cancelado o abandonado. */
export function registrarFallo(estado, ahoraMs) {
  const fallosSeguidos = estado.fallosSeguidos + 1
  const bloqueadoHasta = fallosSeguidos >= INTENTOS.bloqueoTras ? ahoraMs + INTENTOS.bloqueoMs : estado.bloqueadoHasta
  return { fallosSeguidos, bloqueadoHasta, enCurso: false }
}

/** Un emparejamiento completado: se reinicia la cuenta. */
export function registrarExito() {
  return intentosIniciales()
}
