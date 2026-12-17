/**
 * La vigencia de 30 días a través del servidor intermediario (D-11).
 *
 * PA-29 (AM-35): servidor intermediario inaccesible; al llegar la vigencia del último sobre, la
 * app de él pasa al estado neutro. Antes, lo muestra.
 *
 * PA-31 (AM-35, AM-45): ella no abre su app en 45 días. Él consulta cada día:
 * neutro el día 30, aunque el servidor intermediario responda. El día 45 ella abre, él vuelve a
 * ver lo que comparte y el indicador de ella muestra la fecha nueva.
 *
 * PA-44 (AM-45): el servidor intermediario entrega siempre el mismo sobre auténtico. El día de
 * la vigencia, la app de él pasa al estado neutro: las consultas no la renuevan.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { mundoEmparejado } from './ayudas-rele.js'

test('PA-29: con el servidor intermediario inaccesible, se muestra hasta la vigencia y luego neutro', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(m.reloj.ahora)
  assert.equal((await m.el.abrir(m.reloj.ahora)).vista, 'mostrando')

  m.malicioso.modos.inaccesible = true
  m.reloj.avanzar(29)
  assert.equal((await m.el.abrir(m.reloj.ahora)).vista, 'mostrando')
  m.reloj.avanzar(1)
  assert.equal((await m.el.abrir(m.reloj.ahora)).vista, 'neutro')
  assert.equal(m.el.d.lector.contenido, null, 'el resultado de ella se borra')
  assert.ok(m.el.d.referencia, 'el vínculo sigue')
})

test('PA-31: ella no abre en 45 días; él, neutro el día 30; ella abre el 45 y él vuelve a ver', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(m.reloj.ahora)
  const vistas = []
  for (let d = 1; d <= 45; d++) {
    m.reloj.avanzar(1)
    vistas.push((await m.el.abrir(m.reloj.ahora)).vista)
  }
  assert.equal(vistas[28], 'mostrando', 'día 29')
  assert.equal(vistas[29], 'neutro', 'día 30')
  assert.ok(vistas.slice(29).every((v) => v === 'neutro'), 'del 30 al 45, neutro aunque el servidor intermediario responde')

  await m.ella.abrir(m.reloj.ahora)
  // La emisión lleva solo el día (D2, parte 1): 30 días desde el inicio de ese día
  const inicioDelDia = Math.floor(m.reloj.ahora / 86_400_000) * 86_400_000
  assert.equal(m.ella.indicador().hasta, new Date(inicioDelDia + 30 * 86_400_000).toISOString())
  assert.equal((await m.el.abrir(m.reloj.ahora)).vista, 'mostrando')
})

test('PA-44: un servidor intermediario que repite siempre el mismo sobre no alarga la vigencia', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(m.reloj.ahora)
  m.malicioso.modos.repetirSobre = true
  await m.el.abrir(m.reloj.ahora)

  // Ella sigue abriendo su app, pero el servidor intermediario le oculta a él los sobres nuevos
  let ultima
  for (let d = 1; d <= 31; d++) {
    m.reloj.avanzar(1)
    await m.ella.abrir(m.reloj.ahora)
    ultima = await m.el.abrir(m.reloj.ahora)
    if (d === 29) assert.equal(ultima.vista, 'mostrando')
  }
  assert.equal(ultima.vista, 'neutro', 'pasados 30 días, el sobre repetido ya no vale')
  assert.equal(m.el.d.lector.ultimoNumero, 1, 'nunca aceptó otro')
})
