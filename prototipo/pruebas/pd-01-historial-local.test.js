/**
 * Historial local de 6 ciclos en el móvil de ella (revisión del 08-12, PD-01).
 *
 * La documentación promete 6 ciclos, pero la app guardaba todas las fechas para siempre.
 * Ahora guarda solo los últimos REGLAS_GUARDADAS inicios (6 ciclos completos), tanto al
 * apuntar una regla como al cambiar sus datos, y lo que se calcula no cambia.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { REGLAS_GUARDADAS } from '../apps-simuladas/app-ella.js'
import { calcularAlcances } from '../protocolo/resultado.js'
import { sumarDias } from '../../src/motor/fechas.js'
import { HOY, mundo } from './ayudas-rele.js'

/** n reglas sintéticas, cada 28 a 31 días, la última hace 10 días; de la más antigua a la más reciente. */
function reglas(n) {
  const lista = []
  let inicio = sumarDias(HOY, -10)
  for (let i = 0; i < n; i++) {
    lista.unshift({ inicio, duracion: 5 })
    inicio = sumarDias(inicio, -(28 + (i % 4)))
  }
  return lista
}

test('PD-01: son 7 inicios, es decir, 6 ciclos completos', () => {
  assert.equal(REGLAS_GUARDADAS, 7)
})

test('PD-01: al apuntar reglas, solo quedan las 7 más recientes', async () => {
  const m = await mundo()
  const todas = reglas(12)
  for (const r of todas) await m.ella.registrarRegla(r)
  assert.deepEqual(m.ella.datos.reglas, todas.slice(-7))
})

test('PD-01: al cambiar sus datos de golpe, también se recorta, y en orden', async () => {
  const m = await mundo()
  const todas = reglas(10)
  await m.ella.compartir({ reglas: [...todas].reverse(), compartidos: { fase: true } })
  assert.deepEqual(m.ella.datos.reglas, todas.slice(-7))
})

test('PD-01: una regla más antigua que las 7 guardadas no se queda', async () => {
  const m = await mundo()
  const todas = reglas(8)
  for (const r of todas.slice(1)) await m.ella.registrarRegla(r)
  await m.ella.registrarRegla(todas[0])
  assert.deepEqual(m.ella.datos.reglas, todas.slice(1))
})

test('PD-01: recortar no cambia lo que se calcula ni lo que se envía', async () => {
  const todas = reglas(12)
  const compartidos = { fase: true, cuentaAtras: true, calendario: true }
  const conTodas = calcularAlcances({ hoy: HOY, reglas: todas, compartidos })
  const m = await mundo()
  await m.ella.compartir({ reglas: todas, compartidos })
  assert.deepEqual(calcularAlcances({ hoy: HOY, ...m.ella.datos }), conTodas)
})
