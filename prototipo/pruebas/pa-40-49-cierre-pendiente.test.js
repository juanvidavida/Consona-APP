/**
 * El cierre sin conexión (X-01).
 *
 * PA-40 (AM-43): ella deja de compartir sin red y la app se reinicia. Mientras
 * no hay red, solo quedan la referencia y la clave de cierre, y no sale ni se
 * acepta ningún sobre. Con red, el cierre se envía y, aceptado, también se borran.
 *
 * PA-49 (AM-43): ella cierra sin red y desinstala antes de reconectar. Su app no
 * prometió la entrega: mostró la fecha máxima. La app de él pasa al estado
 * neutro en la fecha de vigencia.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { AHORA, mundoEmparejado, nuevaAppElla } from './ayudas-rele.js'

test('PA-40: cierre sin red; tras «reiniciar», solo referencia y clave de cierre; con red, se envía', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(m.reloj.ahora)
  const hasta = m.ella.indicador().hasta

  m.malicioso.modos.inaccesible = true
  assert.deepEqual(await m.ella.dejarDeCompartir(), { enviado: false, hasta })
  assert.deepEqual(Object.keys(m.ella.d).sort(), ['cierresPendientes', 'estado', 'privadaCierre', 'referencia', 'vigenciaHasta'])
  assert.equal(m.ella.d.estado, 'cierre_pendiente')

  // «Reinicio»: una app nueva que carga lo guardado
  const reiniciada = await nuevaAppElla(m.red)
  reiniciada.d = m.ella.d
  reiniciada.datos = m.ella.datos
  assert.deepEqual(await reiniciada.abrir(m.reloj.ahora), { enviado: false, hasta }, 'sin red, sigue pendiente y no emite sobres')
  assert.equal(m.rele.buzones.values().next().value.ultimoNumero, 1, 'ningún sobre nuevo')

  m.malicioso.modos.inaccesible = false
  assert.deepEqual(await reiniciada.abrir(m.reloj.ahora), { enviado: true })
  assert.deepEqual(reiniciada.d, { estado: 'sin_vinculo', cierresPendientes: [], vigenciaHasta: hasta }, 'solo guarda la fecha para el indicador')
  assert.equal((await m.el.abrir(m.reloj.ahora)).vista, 'sin-vinculo', 'él ve el cierre y lo borra todo')
})

test('PA-49: cierre sin red y desinstalación; él pasa a neutro en la fecha de vigencia', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(m.reloj.ahora)
  await m.el.abrir(m.reloj.ahora)

  m.malicioso.modos.inaccesible = true
  const r = await m.ella.dejarDeCompartir()
  assert.equal(r.enviado, false)
  assert.ok(r.hasta, 'la app de ella muestra la fecha máxima, no promete la entrega')
  m.ella = null // desinstalada antes de reconectar
  m.malicioso.modos.inaccesible = false

  m.reloj.avanzar(29)
  assert.equal((await m.el.abrir(m.reloj.ahora)).vista, 'mostrando')
  m.reloj.avanzar(1)
  assert.equal((await m.el.abrir(m.reloj.ahora)).vista, 'neutro')
})

test('RC-14: él pide cerrar dos veces sin conexión; la segunda reintenta y, con red, el cierre llega', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(AHORA)
  await m.el.abrir(AHORA)
  m.malicioso.modos.inaccesible = true
  assert.deepEqual(await m.el.cerrar(), { enviado: false })
  assert.deepEqual(await m.el.cerrar(), { enviado: false }, 'antes lanzaba un error de transición')
  assert.equal(m.el.d.estado, 'cierre_pendiente')
  m.malicioso.modos.inaccesible = false
  assert.deepEqual(await m.el.cerrar(), { enviado: true })
  assert.equal(m.el.d.estado, 'sin_vinculo')
})

test('Indicador tras un cierre aceptado: ella sigue viendo hasta cuándo pudo verlo él (CON-030 §2.2, RC-10)', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(m.reloj.ahora)
  await m.el.abrir(m.reloj.ahora)
  const hasta = m.ella.indicador().hasta

  // El servidor intermediario acepta el cierre, pero sigue entregando el último sobre
  m.malicioso.modos.ocultarCierre = true
  assert.deepEqual(await m.ella.dejarDeCompartir(), { enviado: true })
  assert.deepEqual(m.ella.indicador(), { cerrado: true, hasta }, '«pudo verlo como máximo hasta el {fecha}»')
  assert.equal((await m.el.abrir(m.reloj.ahora)).vista, 'mostrando', 'él puede seguir viéndolo hasta esa fecha')

  // Pasada la fecha, ni él lo ve ni el indicador dice nada
  m.reloj.ahora = Date.parse(hasta)
  assert.equal(m.ella.indicador(), null)
  assert.equal((await m.el.abrir(m.reloj.ahora)).vista, 'neutro')
})
