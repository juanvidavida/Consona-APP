/**
 * Protecciones que ninguna prueba vigilaba (revisión de las pruebas con
 * mutaciones, 10-12-2026). Cada prueba falla si se quita la protección que nombra.
 *
 * - G-20: el servidor intermediario exige la prueba de escritura, un número mayor
 *   y la prueba de cierre, y no crea el buzón sin las dos pruebas de posesión.
 * - G-04: cada app comprueba la prueba de posesión de la otra.
 * - G-01: la app que invita usa el compromiso que guardó, no el que le dé el
 *   servidor intermediario al revelar.
 * - G-10: la app de él no conserva la clave inicial de la cadena.
 * - H-07: un emparejamiento correcto reinicia la cuenta de intentos de él.
 *
 * Prototipo con datos sintéticos (CON-030_PLAN_PROTOTIPO.md). No habilita datos reales.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { aBase64url, aleatorios, iguales } from '../protocolo/codificacion.js'
import { crearParticipante, evaluarIntentos, intentosIniciales, prepararCompromiso, registrarFallo } from '../protocolo/emparejamiento.js'
import { firmarCierre, firmarEscritura } from '../protocolo/pruebas-posesion.js'
import { emparejarPorRele, mundo, mundoEmparejado } from './ayudas-rele.js'

const buzonDe = (m) => m.rele.buzones.values().next().value

// --- G-20: el buzón solo lo escribe ella, en orden, y solo lo cierran ellos dos ---

test('G-20: el servidor intermediario rechaza un sobre con un número que no es mayor que el último', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(m.reloj.ahora)
  const b = buzonDe(m)
  const { referencia, privadas } = m.ella.d
  const numero = b.ultimoNumero
  const sobre = b.sobre

  for (const repetido of [numero, numero - 1]) {
    if (repetido < 1) continue
    const pruebaEscritura = await firmarEscritura(privadas.escritura, { referencia, numero: repetido, sobre })
    assert.deepEqual(await m.red('put_envelope', { referencia, numero: repetido, sobre, pruebaEscritura, inmediato: false }), { estado: 'error' })
  }
  assert.equal(b.ultimoNumero, numero, 'el número no cambia')
})

test('G-20: el servidor intermediario rechaza un sobre sin la prueba de escritura de ella', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(m.reloj.ahora)
  const b = buzonDe(m)
  const { referencia } = m.ella.d
  const numero = b.ultimoNumero + 1
  const sobre = b.sobre
  const otra = await crearParticipante('ella')
  const pruebaEscritura = await firmarEscritura(otra.privadas.escritura, { referencia, numero, sobre })

  assert.deepEqual(await m.red('put_envelope', { referencia, numero, sobre, pruebaEscritura, inmediato: false }), { estado: 'error' })
  assert.equal(b.ultimoNumero, numero - 1, 'el buzón no cambia')
})

test('G-20: el servidor intermediario no cierra el buzón sin una prueba de cierre válida', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(m.reloj.ahora)
  const { referencia } = m.ella.d
  const otra = await crearParticipante('ella')
  const pruebaCierre = await firmarCierre(otra.privadas.cierre, referencia)

  assert.notDeepEqual(await m.red('close', { referencia, pruebaCierre }), { estado: 'ok' })
  assert.equal(buzonDe(m).diaCierre, null, 'el buzón sigue abierto')
  assert.equal((await m.el.abrir(m.reloj.ahora)).vista, 'mostrando')
})

test('G-20: el servidor intermediario no crea el buzón si falta la prueba de posesión de él', async () => {
  const m = await mundo()
  const sElla = m.ella.nuevaSesion()
  const sEl = m.el.nuevaSesion()
  await sEl.unirse(await sElla.invitar())
  await sElla.avanzar()
  await sEl.avanzar()
  await sElla.avanzar()
  await m.ella.confirmarCodigo() // solo ella confirma; él no
  sElla.paso = 'verificado' // la app de ella, modificada, se salta la comprobación

  await assert.rejects(m.ella.completarVinculo(), /no crea el buzón/)
  assert.equal(m.rele.buzones.size, 0)
})

// --- G-04: cada app comprueba la prueba de posesión de la otra ---

test('G-04: si el servidor intermediario cambia la prueba de posesión de él, la app de ella lo rechaza', async () => {
  const m = await mundo()
  const sElla = m.ella.nuevaSesion()
  const sEl = m.el.nuevaSesion()
  await sEl.unirse(await sElla.invitar())
  await sElla.avanzar()
  await sEl.avanzar()
  await sElla.avanzar()
  await m.ella.confirmarCodigo()
  await sEl.confirmar()

  m.malicioso.modos.alterarEmparejamiento = (op, _peticion, datos) =>
    op === 'pair_poll' && datos.prueba_el ? { ...datos, prueba_el: aBase64url(aleatorios(32)) } : undefined
  await assert.rejects(sElla.verificarOtro(), /no es válida/)
  assert.equal(sElla.paso, 'fallido')
  assert.equal(m.ella.sesion, null, 'cuenta como intento fallido (H-07)')
})

// --- G-01: la app que invita usa el compromiso que guardó ---

test('G-01: la app que invita no acepta una revelación con el compromiso que le dé ahora el servidor intermediario', async () => {
  const m = await mundo()
  const sElla = m.ella.nuevaSesion()
  const sEl = m.el.nuevaSesion()
  await sEl.unirse(await sElla.invitar())
  const { ranura } = sElla
  assert.equal(await sElla.avanzar(), 'esperando-revelacion') // guarda el compromiso de él

  // El servidor intermediario responde con claves suyas y un compromiso nuevo que encaja con ellas
  const intruso = await prepararCompromiso(await crearParticipante('el'), ranura)
  m.malicioso.modos.alterarEmparejamiento = (op, _peticion, datos) =>
    op === 'pair_poll'
      ? { ...datos, compromiso: aBase64url(intruso.compromiso), publicasB: aBase64url(intruso.publicas), nonce: aBase64url(intruso.nonce) }
      : undefined
  await assert.rejects(sElla.avanzar(), /compromiso/)
  assert.equal(sElla.codigo, null)
})

// --- G-10: la app de él no conserva la clave inicial ---

/** ¿Aparecen estos bytes en algún sitio de lo que guarda la app? */
function contiene(valor, bytes) {
  if (valor instanceof Uint8Array) return valor.length === bytes.length && iguales(valor, bytes)
  if (valor && typeof valor === 'object') return Object.values(valor).some((v) => contiene(v, bytes))
  return false
}

test('G-10: tras aceptar un sobre, la app de él ya no guarda la clave inicial de la cadena', async () => {
  const m = await mundo()
  await emparejarPorRele(m)
  const claveInicial = new Uint8Array(m.el.d.lector.clave)
  await m.ella.compartir({ compartidos: { fase: true } })
  await m.ella.abrir(m.reloj.ahora)
  await m.el.abrir(m.reloj.ahora)

  assert.equal(m.el.d.lector.ultimoNumero, 1)
  assert.equal(contiene(m.el.d, claveInicial), false, 'quien robe el móvil de él después no puede descifrar el primer sobre')
})

// --- H-07: un emparejamiento correcto reinicia la cuenta de intentos ---

test('H-07: un emparejamiento correcto reinicia la cuenta de intentos de la app de él', async () => {
  const m = await mundo()
  m.el.intentos = registrarFallo(registrarFallo(intentosIniciales(), m.reloj.ahora), m.reloj.ahora)
  assert.equal(evaluarIntentos(m.el.intentos, m.reloj.ahora).aviso, true, 'dos fallos: aviso')

  await emparejarPorRele(m)
  assert.deepEqual(evaluarIntentos(m.el.intentos, m.reloj.ahora), { permitido: true, aviso: false, bloqueadoHasta: null })
})
