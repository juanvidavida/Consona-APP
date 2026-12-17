/**
 * Esquema cerrado de POST /v1/coordination (CON-030 §3 y §10.1).
 *
 * Cada operación admite exactamente unos campos, con su tipo y su longitud;
 * cualquier campo de más, de menos o con otra forma se rechaza con un error
 * genérico. Los bytes viajan en base64url. Todas las respuestas tienen el mismo
 * tamaño (H-09): un sobre, un marcador de cierre, `not_available` o un error no
 * se distinguen por su longitud. Las peticiones de las apps, también: llevan un campo
 * `relleno` hasta TAMANO_PETICION, que el servidor intermediario ignora (revisión del
 * 08-12): quien vea la red no distingue un envío de una consulta, un cierre o un
 * emparejamiento.
 *
 * Prototipo con datos sintéticos (CON-030_PLAN_PROTOTIPO.md). No habilita datos reales.
 */

import { aBase64url, deBase64url } from '../protocolo/codificacion.js'
import { LONGITUD_RANURA } from '../protocolo/emparejamiento.js'
import { TAMANO_SOBRE } from '../protocolo/sobre.js'

const b64 = (longitudes) => ({ tipo: 'bytes', longitudes: [].concat(longitudes) })
const ENTERO = { tipo: 'entero' }
const PAPEL = { tipo: 'papel' }
const BOOLEANO = { tipo: 'booleano' }

/** Campos de cada operación. Las claves públicas de una app miden 66 bytes (él) o 130 (ella). */
export const OPERACIONES = Object.freeze({
  pair_open: {},
  pair_commit: { ranura: b64(LONGITUD_RANURA), compromiso: b64(32) },
  pair_key: { ranura: b64(LONGITUD_RANURA), publicas: b64([66, 130]) },
  pair_reveal: { ranura: b64(LONGITUD_RANURA), publicas: b64([66, 130]), nonce: b64(32) },
  pair_poll: { ranura: b64(LONGITUD_RANURA) },
  pair_confirm: { ranura: b64(LONGITUD_RANURA), papel: PAPEL, prueba: b64(32) },
  pair_cancel: { ranura: b64(LONGITUD_RANURA) },
  crear_buzon: {
    ranura: b64(LONGITUD_RANURA),
    referencia: b64(32),
    publicaEscritura: b64(32),
    hashLectura: b64(32),
    cierreElla: b64(32),
    cierreEl: b64(32),
    pruebaCreacion: b64(64),
  },
  // `inmediato`: el sobre lleva una retirada y se publica al momento, no a las 01:01 (publicacion.js)
  put_envelope: { referencia: b64(32), numero: ENTERO, sobre: b64(TAMANO_SOBRE), pruebaEscritura: b64(64), inmediato: BOOLEANO },
  get_envelope: { referencia: b64(32), lectura: b64(32) },
  close: { referencia: b64(32), pruebaCierre: b64(64) },
})

/** Tamaño de toda respuesta, en caracteres ASCII: cabe un sobre en base64 con margen. */
export const TAMANO_RESPUESTA = Math.ceil((Math.ceil((TAMANO_SOBRE * 4) / 3) + 512) / 1024) * 1024

/** Tamaño de toda petición de las apps, en caracteres ASCII: el mismo, en el que cabe un put_envelope. */
export const TAMANO_PETICION = TAMANO_RESPUESTA

/**
 * Valida y decodifica una petición. Devuelve { op, campos } con los bytes ya
 * decodificados, o null si no cumple el esquema.
 */
export function validarPeticion(texto) {
  let peticion
  try {
    peticion = JSON.parse(texto)
  } catch {
    return null
  }
  if (!peticion || typeof peticion !== 'object' || Array.isArray(peticion)) return null
  // Solo texto: una lista como ["close"] se convertiría en «close» al buscarla y se ejecutaría (MV-19)
  if (typeof peticion.op !== 'string') return null
  const esquema = OPERACIONES[peticion.op]
  if (!esquema || !Object.hasOwn(OPERACIONES, peticion.op)) return null
  // El relleno no es un campo: solo iguala el tamaño, y se ignora
  if (Object.hasOwn(peticion, 'relleno') && typeof peticion.relleno !== 'string') return null
  const nombres = Object.keys(peticion).filter((k) => k !== 'op' && k !== 'relleno')
  if (nombres.length !== Object.keys(esquema).length) return null

  // Sin prototipo y con Object.hasOwn: un campo llamado `__proto__`, `constructor`
  // o `toString` no encuentra una regla heredada ni toca el prototipo (MV-13)
  const campos = Object.create(null)
  for (const nombre of nombres) {
    if (!Object.hasOwn(esquema, nombre)) return null
    const regla = esquema[nombre]
    const valor = peticion[nombre]
    if (regla.tipo === 'entero') {
      if (!Number.isSafeInteger(valor) || valor < 1) return null
      campos[nombre] = valor
    } else if (regla.tipo === 'booleano') {
      if (typeof valor !== 'boolean') return null
      campos[nombre] = valor
    } else if (regla.tipo === 'papel') {
      if (valor !== 'ella' && valor !== 'el') return null
      campos[nombre] = valor
    } else {
      if (typeof valor !== 'string') return null
      let bytes
      try {
        bytes = deBase64url(valor)
      } catch {
        return null
      }
      if (!regla.longitudes.includes(bytes.length)) return null
      campos[nombre] = bytes
    }
  }
  return { op: peticion.op, campos }
}

/** Respuesta de tamaño fijo: el JSON con un relleno hasta TAMANO_RESPUESTA caracteres. */
export function respuesta(datos) {
  const salida = {}
  for (const [k, v] of Object.entries(datos)) salida[k] = v instanceof Uint8Array ? aBase64url(v) : v
  const base = JSON.stringify({ ...salida, relleno: '' })
  const falta = TAMANO_RESPUESTA - base.length
  if (falta < 0) throw new Error('Respuesta demasiado grande')
  return JSON.stringify({ ...salida, relleno: '.'.repeat(falta) })
}

/** Lado del cliente: construye una petición en texto, con los bytes en base64url, rellena hasta TAMANO_PETICION. */
export function peticion(op, campos = {}) {
  const salida = { op }
  for (const [k, v] of Object.entries(campos)) salida[k] = v instanceof Uint8Array ? aBase64url(v) : v
  const base = JSON.stringify({ ...salida, relleno: '' })
  const falta = TAMANO_PETICION - base.length
  if (falta < 0) throw new Error('Petición demasiado grande')
  return JSON.stringify({ ...salida, relleno: '.'.repeat(falta) })
}

/** Lado del cliente: lee una respuesta y quita el relleno. */
export function leerRespuesta(texto) {
  const { relleno, ...datos } = JSON.parse(texto)
  void relleno
  return datos
}
