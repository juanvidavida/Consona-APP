/**
 * PA-38 (AM-01, H-07, X-04). Un servidor intermediario que corta el emparejamiento una y otra vez.
 * Resultado exigido: tras el segundo fallo seguido, aviso; tras el tercero, no
 * se puede abrir otra ranura durante una hora. Un emparejamiento correcto
 * reinicia la cuenta.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { INTENTOS, evaluarIntentos, intentosIniciales, registrarExito, registrarFallo } from '../protocolo/emparejamiento.js'
import { aHex } from '../protocolo/codificacion.js'
import { AHORA } from './ayudas.js'
import { emparejarPorRele, mundo, nuevaAppEl, nuevaAppElla } from './ayudas-rele.js'

test('PA-38: aviso tras dos fallos, bloqueo de una hora tras tres', () => {
  let estado = intentosIniciales()
  assert.deepEqual(evaluarIntentos(estado, AHORA), { permitido: true, aviso: false, bloqueadoHasta: null })

  estado = registrarFallo(estado, AHORA)
  assert.equal(evaluarIntentos(estado, AHORA).aviso, false)

  estado = registrarFallo(estado, AHORA + 1000)
  assert.deepEqual(evaluarIntentos(estado, AHORA + 1000), { permitido: true, aviso: true, bloqueadoHasta: null })

  estado = registrarFallo(estado, AHORA + 2000)
  const bloqueado = evaluarIntentos(estado, AHORA + 2000)
  assert.equal(bloqueado.permitido, false)
  assert.equal(bloqueado.bloqueadoHasta, AHORA + 2000 + INTENTOS.bloqueoMs)

  assert.equal(evaluarIntentos(estado, AHORA + 2000 + INTENTOS.bloqueoMs - 1).permitido, false)
  assert.equal(evaluarIntentos(estado, AHORA + 2000 + INTENTOS.bloqueoMs).permitido, true)
})

test('PA-38: un emparejamiento correcto reinicia la cuenta', () => {
  let estado = registrarFallo(registrarFallo(intentosIniciales(), AHORA), AHORA)
  estado = registrarExito(estado)
  assert.deepEqual(evaluarIntentos(estado, AHORA), { permitido: true, aviso: false, bloqueadoHasta: null })
})

test('PA-38: el estado es serializable (se guarda tal cual en el móvil)', () => {
  const estado = registrarFallo(registrarFallo(registrarFallo(intentosIniciales(), AHORA), AHORA), AHORA)
  assert.deepEqual(JSON.parse(JSON.stringify(estado)), estado)
})

// --- Con las apps y un servidor intermediario que corta el emparejamiento (revisión del código del 04-12, RC-02) ---

test('PA-38 con las apps: el servidor intermediario corta cuatro veces; aviso tras dos fallos y bloqueo de una hora tras tres', async () => {
  const m = await mundo()
  m.malicioso.modos.inaccesible = true
  const sesiones = []

  for (const avisoEsperado of [false, false, true]) {
    const s = m.ella.nuevaSesion()
    assert.equal(s.aviso, avisoEsperado)
    await assert.rejects(s.invitar())
    sesiones.push(s)
  }
  // Cada intento usa claves nuevas
  const claves = new Set(sesiones.map((s) => aHex(s.participante.publicas.intercambio)))
  assert.equal(claves.size, 3)

  // Cuarto intento: el tercero ha quedado a medias y es el tercer fallo seguido
  assert.throws(() => m.ella.nuevaSesion(), /espera una hora/)
  assert.equal(m.ella.d.estado, 'sin_vinculo')
  m.reloj.ahora += INTENTOS.bloqueoMs - 1
  assert.throws(() => m.ella.nuevaSesion(), /espera una hora/)

  // Pasada la hora, con el servidor intermediario ya bien, empareja y la cuenta vuelve a cero
  m.reloj.ahora += 1
  m.malicioso.modos.inaccesible = false
  await emparejarPorRele(m)
  assert.deepEqual(m.ella.intentos, intentosIniciales())
})

test('PA-38 con las apps: cancelar porque el código no coincide también cuenta, en las dos apps', async () => {
  const m = await mundo()
  for (let i = 0; i < 3; i++) {
    m.ella.nuevaSesion()
    m.el.nuevaSesion()
    m.ella.cancelarEmparejamiento()
    m.el.cancelarEmparejamiento()
  }
  assert.throws(() => m.ella.nuevaSesion(), /espera una hora/)
  assert.throws(() => m.el.nuevaSesion(), /espera una hora/)
})

// --- Recargar la app no reinicia la cuenta (revisión del 08-12) ---

test('PA-38 con las apps: recargar la app entre intentos no reinicia la cuenta, en las dos apps', async () => {
  const m = await mundo()
  const ahora = () => m.reloj.ahora
  let ella = m.ella
  let el = m.el
  for (let i = 0; i < 3; i++) {
    const s = ella.nuevaSesion()
    await s.invitar()
    el.nuevaSesion()
    // Las dos apps se recargan con la sesión a medias: solo queda lo persistente
    const [deElla, deEl] = [ella.intentos, el.intentos]
    ella = await nuevaAppElla(m.red, ahora)
    el = await nuevaAppEl(m.red, ahora)
    ella.intentos = deElla
    el.intentos = deEl
  }
  assert.throws(() => ella.nuevaSesion(), /espera una hora/, 'tres sesiones abandonadas: bloqueo')
  assert.throws(() => el.nuevaSesion(), /espera una hora/, 'también en la app de él')
})
