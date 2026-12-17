/**
 * El laboratorio del protocolo (prototipo/laboratorio/) usa el mismo código que
 * estas pruebas. Esta prueba ejecuta sus guiones y comprueba que cada uno acaba
 * como dice su explicación, para que el laboratorio no se desvíe del protocolo.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { GUIONES, Laboratorio, ejecutarGuion } from '../laboratorio/escenario.js'
import { TAMANO_SOBRE } from '../protocolo/sobre.js'

async function correr(nombre) {
  const lab = await Laboratorio.crear()
  const fotos = []
  await ejecutarGuion(lab, GUIONES.find((g) => g.nombre === nombre), (paso) => fotos.push({ paso, ...lab.instantanea() }))
  return { lab, fotos, final: fotos.at(-1) }
}

test('laboratorio: hay cinco guiones y todos terminan sin errores', async () => {
  assert.equal(GUIONES.length, 5)
  for (const g of GUIONES) await correr(g.nombre)
})

test('laboratorio, recorrido normal: él ve el resultado; el servidor intermediario solo guarda bytes de tamaño fijo', async () => {
  const { final, fotos } = await correr('Recorrido normal')
  assert.equal(fotos[0].ella.compartidos.length, 0, 'emparejar no es consentir')
  // Hasta las 01:01, él no ve nada; el sobre espera en el servidor intermediario (D2, parte 1)
  const antes = fotos.find((f) => f.paso.startsWith('Él abre su app (todavía'))
  assert.equal(antes.el.vista, 'sin-datos')
  assert.equal(antes.rele.buzones[0].pendiente.bytes, TAMANO_SOBRE)
  // Dos aperturas el mismo día, un solo sobre
  assert.equal(final.el.vista, 'mostrando')
  assert.ok(final.el.resumen.some((l) => l.startsWith('Fase de hoy')))
  assert.equal(final.rele.buzones[0].sobre.bytes, TAMANO_SOBRE)
  assert.equal(final.rele.buzones[0].ultimoNumero, 2)
})

test('laboratorio, sin conexión: él sigue viendo hasta que vuelve la red; luego lo borra todo', async () => {
  const { fotos, final } = await correr('Ella deja de compartir sin conexión')
  const sinRed = fotos.find((f) => f.paso.startsWith('Él abre su app (sin red'))
  assert.equal(sinRed.el.vista, 'mostrando')
  assert.equal(sinRed.ella.indicador.cierrePendiente, true)
  assert.equal(final.el.vista, 'sin-vinculo')
  assert.equal(final.ella.estado, 'sin_vinculo')
  assert.equal(final.rele.buzones[0].cerrado, true)
})

test('laboratorio, servidor intermediario que repite: el calendario retirado no vuelve', async () => {
  const { final, lab } = await correr('El servidor intermediario repite un sobre antiguo')
  assert.equal(final.el.vista, 'mostrando')
  assert.ok(!final.el.resumen.some((l) => l.startsWith('Calendario')))
  assert.equal(lab.el.d.ultimoMotivo, 'repetido-o-antiguo')
})

test('laboratorio, reloj atrasado: neutro mientras va atrasado; vuelve al ponerlo en hora', async () => {
  const { fotos, final } = await correr('Él atrasa su reloj')
  assert.equal(fotos.find((f) => f.paso === 'Él atrasa su reloj 5 días').el.vista, 'neutro')
  const futuro = fotos.find((f) => f.paso.startsWith('Él abre su app (el sobre nuevo'))
  assert.equal(futuro.el.vista, 'neutro')
  assert.match(futuro.el.ultimoMotivo, /24 horas/)
  assert.equal(final.el.vista, 'mostrando')
})

test('laboratorio, 35 días sin abrir: el día 29 aún ve; el 35, neutro', async () => {
  const { fotos, final } = await correr('Ella no abre su app en 35 días')
  assert.equal(fotos.find((f) => f.paso.startsWith('Pasan 28 días')).el.vista, 'mostrando')
  assert.equal(final.el.vista, 'neutro')
})
