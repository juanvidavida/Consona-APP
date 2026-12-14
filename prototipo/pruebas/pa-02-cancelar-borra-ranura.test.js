/**
 * PA-02 (AM-01, CON-030 §5.2), G-09 de la revisión del 08-12: «no coincide»
 * aborta y borra la ranura en el servidor intermediario, no solo en la app.
 *
 * Resultado exigido: al cancelar o al fallar, la app pide `pair_cancel` y la
 * ranura desaparece; la otra app ya no puede seguir. Sin red, cancelar no da
 * error: la ranura caduca sola a los 10 minutos.
 *
 * Prototipo con datos sintéticos (CON-030_PLAN_PROTOTIPO.md). No habilita datos reales.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { aleatorios } from '../protocolo/codificacion.js'
import { LONGITUD_RANURA } from '../protocolo/emparejamiento.js'
import { AHORA } from './ayudas.js'
import { mundo } from './ayudas-rele.js'
import { Rele } from '../rele-simulado/rele.js'

/** Las dos apps hasta mostrar el código de 6 cifras. */
async function hastaElCodigo(m) {
  const sElla = m.ella.nuevaSesion()
  const sEl = m.el.nuevaSesion()
  await sEl.unirse(await sElla.invitar())
  assert.equal(await sElla.avanzar(), 'esperando-revelacion')
  assert.equal(await sEl.avanzar(), 'codigo')
  assert.equal(await sElla.avanzar(), 'codigo')
  assert.equal(m.rele.ranuras.size, 1)
  return { sElla, sEl }
}

test('PA-02: «no coincide» en la app de él borra la ranura, y la app de ella ya no puede seguir', async () => {
  const m = await mundo()
  const { sElla } = await hastaElCodigo(m)
  await m.el.cancelarEmparejamiento()
  assert.equal(m.rele.ranuras.size, 0)
  await assert.rejects(m.ella.confirmarCodigo(), /rechaza pair_confirm/)
  assert.equal(sElla.paso, 'fallido')
})

test('PA-02: «no coincide» en la app de ella borra la ranura', async () => {
  const m = await mundo()
  const { sEl } = await hastaElCodigo(m)
  await m.ella.cancelarEmparejamiento()
  assert.equal(m.rele.ranuras.size, 0)
  await assert.rejects(sEl.confirmar())
  assert.equal(sEl.paso, 'fallido')
})

test('PA-02: una sesión que falla también borra la ranura', async () => {
  const m = await mundo()
  const sesion = m.ella.nuevaSesion()
  await sesion.invitar()
  assert.equal(m.rele.ranuras.size, 1)
  await sesion.fallar()
  assert.equal(m.rele.ranuras.size, 0)
})

test('PA-02: sin red, cancelar no da error; la ranura caduca sola', async () => {
  const m = await mundo()
  await hastaElCodigo(m)
  m.malicioso.modos.inaccesible = true
  await m.el.cancelarEmparejamiento()
  assert.equal(m.el.sesion, null)
  assert.equal(m.rele.ranuras.size, 1, 'no ha llegado al servidor intermediario')
  m.malicioso.modos.inaccesible = false
  m.reloj.ahora += 11 * 60 * 1000
  m.rele.mantenimiento()
  assert.equal(m.rele.ranuras.size, 0)
})

test('PA-02: cancelar dos veces pide el borrado una sola vez', async () => {
  const m = await mundo()
  const sesion = m.ella.nuevaSesion()
  await sesion.invitar()
  let cancelaciones = 0
  const red = sesion.red
  sesion.red = (op, campos) => {
    if (op === 'pair_cancel') cancelaciones++
    return red(op, campos)
  }
  await sesion.cancelar()
  await sesion.cancelar()
  await sesion.fallar()
  assert.equal(cancelaciones, 1)
})

test('PA-02: el servidor intermediario borra una ranura viva y da el error genérico con una ajena o caducada', () => {
  let ahora = AHORA
  const rele = new Rele({ reloj: () => ahora })
  const { ranura } = rele.op_pair_open({}, null)
  assert.deepEqual(rele.op_pair_cancel({ ranura: aleatorios(LONGITUD_RANURA) }), { estado: 'error' })
  assert.deepEqual(rele.op_pair_cancel({ ranura }), { estado: 'ok' })
  assert.equal(rele.ranuras.size, 0)
  assert.deepEqual(rele.op_pair_cancel({ ranura }), { estado: 'error' })

  const otra = rele.op_pair_open({}, null).ranura
  ahora += 11 * 60 * 1000
  assert.deepEqual(rele.op_pair_cancel({ ranura: otra }), { estado: 'error' })
})
