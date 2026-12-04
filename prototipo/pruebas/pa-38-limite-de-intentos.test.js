/**
 * PA-38 (AM-01, H-07, X-04). Un relé que corta el emparejamiento una y otra vez.
 * Resultado exigido: tras el segundo fallo seguido, aviso; tras el tercero, no
 * se puede abrir otra ranura durante una hora. Un emparejamiento correcto
 * reinicia la cuenta.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { INTENTOS, evaluarIntentos, intentosIniciales, registrarExito, registrarFallo } from '../protocolo/emparejamiento.js'
import { AHORA } from './ayudas.js'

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
