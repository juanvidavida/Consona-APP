/**
 * PA-11 (AM-09, AM-10, AM-12) y PA-12 (AM-12).
 *
 * PA-11: semana sintética con envíos, lecturas y un cierre. En el relé, por
 * buzón solo existe el día de la última actividad; los totales semanales no
 * llevan referencias ni cierres; los cierres solo suman en el total del piloto.
 * No hay IP ni horas.
 *
 * PA-12: con menos de 10 buzones, las métricas no devuelven cifras.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { AHORA, emparejarPorRele, mundo, reglasSinteticas } from './ayudas-rele.js'
import { AppEl } from '../apps-simuladas/app-el.js'
import { AppElla } from '../apps-simuladas/app-ella.js'

test('PA-11: por buzón, solo verificadores, último número, sobre o cierre y el día de actividad', async () => {
  const m = mundo()
  await emparejarPorRele(m)
  m.ella.compartir({ reglas: reglasSinteticas(), compartidos: { fase: true } })
  for (let d = 0; d < 7; d++) {
    await m.ella.abrir(m.reloj.ahora)
    await m.el.abrir(m.reloj.ahora)
    m.reloj.avanzar(1)
  }
  const volcado = m.rele.volcar()
  const [buzon] = Object.values(volcado.buzones)
  assert.deepEqual(Object.keys(buzon).sort(), ['cerradoMs', 'cierres', 'diaActividad', 'hashLectura', 'publicaEscritura', 'sobre', 'ultimoNumero'])
  assert.match(buzon.diaActividad, /^\d{4}-\d{2}-\d{2}$/, 'solo el día, sin hora')
  const texto = JSON.stringify(volcado)
  for (const prohibido of ['ip', 'IP', 'hora', 'userAgent', 'cabecera']) assert.equal(texto.includes(`"${prohibido}`), false, prohibido)
})

test('PA-11: los totales semanales no llevan referencias ni cierres; los cierres solo van en el total', async () => {
  const m = mundo()
  await emparejarPorRele(m)
  m.ella.compartir({ reglas: reglasSinteticas(), compartidos: { fase: true } })
  await m.ella.abrir(AHORA)
  await m.el.abrir(AHORA)
  await m.ella.dejarDeCompartir()
  m.rele.cerrarSemana()

  const { semanales, totales } = m.rele.volcar()
  for (const semana of Object.values(semanales)) {
    assert.deepEqual(Object.keys(semana).sort(), ['activos30', 'buzonesExistentes', 'emparejamientos', 'sobresConsultados', 'sobresEnviados'])
  }
  assert.deepEqual(totales, { cierres: 1, borradosInactividad: 0 })
  const referencia = m.rele.buzones.keys().next().value
  assert.equal(JSON.stringify(semanales).includes(referencia), false)
})

test('PA-12: con 9 buzones no hay cifras; con 10, sí', async () => {
  const m = mundo()
  for (let i = 0; i < 10; i++) {
    if (i === 9) assert.equal(m.rele.consultarMetricas(), null, 'con 9 buzones, nada')
    await emparejarPorRele({ ella: new AppElla({ red: m.red }), el: new AppEl({ red: m.red }) })
  }
  const metricas = m.rele.consultarMetricas()
  assert.ok(metricas)
  assert.equal(Object.values(metricas.semanales)[0].emparejamientos, 10)
})
