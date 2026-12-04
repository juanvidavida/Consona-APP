/**
 * PA-30 (AM-37, AM-52), la parte automática: él deja la app abierta en primer
 * plano sin parar.
 * Resultado exigido: la vista se cierra tras los minutos fijados; para volver a
 * verla hace falta desbloquear, y al desbloquear se consulta el buzón, así que
 * se entera de una retirada.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { MINUTOS_VISTA } from '../apps-simuladas/desbloqueo.js'
import { ErrorDesbloqueo } from '../apps-simuladas/desbloqueo.js'
import { AHORA, mundoEmparejado } from './ayudas-rele.js'

test('PA-30: sin desbloquear no se ve nada; tras desbloquear, unos minutos; luego se cierra', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(AHORA)
  assert.equal(m.el.pantalla(AHORA).vista, 'bloqueada')

  assert.equal((await m.el.desbloquearVista(AHORA)).vista, 'mostrando')
  assert.equal(m.el.pantalla(AHORA + MINUTOS_VISTA * 60_000 - 1).vista, 'mostrando')
  assert.equal(m.el.pantalla(AHORA + MINUTOS_VISTA * 60_000).vista, 'bloqueada')
})

test('PA-30: con la app abierta todo el rato, el desbloqueo siguiente consulta el buzón y ve la retirada', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(AHORA)
  await m.el.desbloquearVista(AHORA)

  await m.ella.dejarDeCompartir()
  // Él no ha cerrado la app ni ha vuelto desde segundo plano: la vista se cierra sola
  const despues = AHORA + MINUTOS_VISTA * 60_000
  assert.equal(m.el.pantalla(despues).vista, 'bloqueada')
  assert.equal((await m.el.desbloquearVista(despues)).vista, 'sin-vinculo', 'al desbloquear, se entera del cierre')
})

test('PA-30: sin una aserción válida no se puede desbloquear la vista', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(AHORA)
  m.el.desbloqueo.autenticador.alteracion = 'origen'
  await assert.rejects(m.el.desbloquearVista(AHORA), ErrorDesbloqueo)
  assert.equal(m.el.pantalla(AHORA).vista, 'bloqueada')
})
