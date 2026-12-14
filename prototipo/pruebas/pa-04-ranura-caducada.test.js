/**
 * PA-04 (AM-03). Usar la ranura a los 11 minutos; reutilizar el código de
 * invitación después de emparejar.
 * Resultado exigido: error genérico en los dos casos, y la ranura ya no existe.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { aleatorios } from '../protocolo/codificacion.js'
import { LONGITUD_RANURA } from '../protocolo/emparejamiento.js'
import { emparejarPorRele, mundo } from './ayudas-rele.js'

test('PA-04: una ranura de más de 10 minutos ya no admite el compromiso', async () => {
  const m = await mundo()
  const sesion = m.ella.nuevaSesion()
  await sesion.invitar()
  const { ranura } = sesion
  m.reloj.ahora += 11 * 60 * 1000
  assert.deepEqual(await m.red('pair_commit', { ranura, compromiso: aleatorios(32) }), { estado: 'error' })
  assert.equal(m.rele.ranuras.size, 0)
})

test('PA-04: el código de invitación no sirve después de emparejar', async () => {
  const m = await mundo()
  const sElla = m.ella.nuevaSesion()
  const sEl = m.el.nuevaSesion()
  const codigoInvitacion = await sElla.invitar()
  const { ranura } = sElla
  m.ella.sesion = sElla
  m.el.sesion = sEl
  await sEl.unirse(codigoInvitacion)
  await sElla.avanzar()
  await sEl.avanzar()
  await sElla.avanzar()
  await m.ella.confirmarCodigo()
  await sEl.confirmar()
  await sElla.verificarOtro()
  await sEl.verificarOtro()
  await m.ella.completarVinculo()

  for (const [op, campos] of [
    ['pair_poll', { ranura }],
    ['pair_commit', { ranura, compromiso: aleatorios(32) }],
  ]) {
    assert.deepEqual(await m.red(op, campos), { estado: 'error' }, op)
  }
  assert.equal(m.rele.ranuras.size, 0, 'la ranura se borró al crear el buzón')
})

test('PA-04: una ranura ajena o inventada da el mismo error genérico', async () => {
  const m = await mundo()
  await emparejarPorRele(m)
  assert.deepEqual(await m.red('pair_poll', { ranura: aleatorios(LONGITUD_RANURA) }), { estado: 'error' })
})
