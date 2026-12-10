/**
 * Registro de cambios recientes y «desde» en el indicador de ella (revisión del 08-12, US-05; V-04).
 *
 * Escenario de la revisión: él tiene el móvil de ella y su código de desbloqueo. Activa el
 * calendario, abre la app (sale el historial) y lo vuelve a desactivar: el indicador queda
 * igual que antes, pero el registro lo cuenta. También quedan los emparejamientos, dejar de
 * compartir y los cierres que llegan de la otra app, de los últimos 90 días.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { REGISTRO_DIAS } from '../apps-simuladas/app-ella.js'
import { HOY, emparejarPorRele, mundo, reglasSinteticas } from './ayudas-rele.js'

const tipos = (ella) => ella.cambiosRecientes().map((e) => e.tipo)

test('US-05: activar y desactivar el calendario deja el indicador igual, pero queda en el registro', async () => {
  const m = await mundo()
  await emparejarPorRele(m)
  await m.ella.compartir({ reglas: reglasSinteticas(), compartidos: { fase: true } })
  await m.ella.abrir(m.reloj.ahora)
  const antes = m.ella.indicador()

  m.reloj.avanzar(3)
  await m.ella.compartir({ compartidos: { fase: true, calendario: true } })
  await m.ella.abrir(m.reloj.ahora)
  await m.ella.compartir({ compartidos: { fase: true } })

  const despues = m.ella.indicador()
  assert.deepEqual(despues.compartes, antes.compartes)
  assert.deepEqual(despues.desde, { fase: HOY }, 'la fase se comparte desde el primer día')
  const [quita, activa] = m.ella.cambiosRecientes()
  assert.deepEqual([activa.tipo, activa.alcances], ['empieza-a-compartir', ['calendario']])
  assert.deepEqual([quita.tipo, quita.alcances], ['deja-de-compartir-alcances', ['calendario']])
  assert.equal(activa.cuando, new Date(m.reloj.ahora).toISOString())
})

test('US-05: «desde» es el día en que empezó a compartir cada alcance', async () => {
  const m = await mundo()
  await emparejarPorRele(m)
  await m.ella.compartir({ compartidos: { fase: true } })
  m.reloj.avanzar(10)
  await m.ella.compartir({ compartidos: { fase: true, cuentaAtras: true } })
  const diez = new Date(m.reloj.ahora).toISOString().slice(0, 10)
  assert.deepEqual(m.ella.indicador().desde, { fase: HOY, cuentaAtras: diez })
})

test('US-05: emparejar, dejar de compartir y un cierre de la otra app quedan en el registro, también entre vínculos', async () => {
  const m = await mundo()
  await emparejarPorRele(m)
  await m.ella.compartir({ reglas: reglasSinteticas(), compartidos: { fase: true } })
  await m.ella.dejarDeCompartir()
  assert.deepEqual(m.ella.desde, {}, 'al dejar de compartir, «desde» se borra con lo compartido')

  await emparejarPorRele(m)
  await m.ella.compartir({ compartidos: { fase: true } })
  await m.el.cerrar()
  await m.ella.abrir(m.reloj.ahora) // se entera del cierre
  assert.deepEqual(tipos(m.ella), ['vinculo-cerrado', 'empieza-a-compartir', 'emparejamiento', 'deja-de-compartir', 'empieza-a-compartir', 'emparejamiento'])
})

test('US-05: el registro guarda solo los últimos 90 días', async () => {
  const m = await mundo()
  await emparejarPorRele(m)
  m.reloj.avanzar(REGISTRO_DIAS)
  assert.deepEqual(m.ella.cambiosRecientes(), [], 'pasados 90 días, no se muestra')
  await m.ella.compartir({ compartidos: { fase: true } })
  assert.deepEqual(m.ella.registro.map((e) => e.tipo), ['empieza-a-compartir'], 'y se borra al apuntar el siguiente')
})
