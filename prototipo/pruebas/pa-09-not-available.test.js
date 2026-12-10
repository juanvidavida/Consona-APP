/**
 * PA-09 (AM-07). Él tiene datos de ella y el servidor intermediario responde `not_available`.
 * Resultado exigido: la app de él borra los datos de ella y las claves, y no
 * vuelve a mostrarlos.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { AHORA, mundoEmparejado } from './ayudas-rele.js'

test('PA-09: not_available tras haber visto el buzón borra los datos de ella y las claves', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(AHORA)
  assert.equal((await m.el.abrir(AHORA)).vista, 'mostrando')

  m.malicioso.modos.noDisponible = true
  assert.equal((await m.el.abrir(AHORA)).vista, 'sin-vinculo')
  assert.deepEqual(m.el.d, { estado: 'sin_vinculo', cierresPendientes: [] })

  m.malicioso.modos.noDisponible = false
  assert.equal((await m.el.abrir(AHORA)).vista, 'sin-vinculo', 'no vuelve a mostrarlos aunque el servidor intermediario se arregle')
})

test('PA-09: antes de ver el buzón por primera vez, not_available no borra el vínculo (no hay datos de ella)', async () => {
  const m = await mundoEmparejado()
  m.malicioso.modos.noDisponible = true
  assert.equal((await m.el.abrir(AHORA)).vista, 'sin-datos')
  assert.equal(m.el.d.estado, 'sin_datos')
})
