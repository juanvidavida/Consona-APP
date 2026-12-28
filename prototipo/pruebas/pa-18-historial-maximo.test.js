/**
 * PA-18 (AM-18). Siete ciclos sintéticos; historial compartido y, en otra
 * prueba, no compartido.
 * Resultado exigido: con historial, el sobre lleva solo los 6 últimos; sin
 * historial, ninguna fecha anterior. Como mucho la próxima regla prevista (PRV-08); la que pasó no
 * aparecen (V-03).
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { HISTORIAL_MAX, calcularAlcances } from '../protocolo/resultado.js'
import { sumarDias } from '../../src/motor/fechas.js'
import { HOY } from './ayudas.js'

const siete = [0, 29, 58, 87, 116, 145, 174].map((d, i) => ({ inicio: sumarDias(HOY, d - 180), ...(i % 2 ? { duracion: 4 } : {}) }))

test('PA-18: con calendario, solo las 6 últimas reglas, de la más reciente a la más antigua', () => {
  const { calendario } = calcularAlcances({ hoy: HOY, reglas: siete, compartidos: { calendario: true } })
  assert.equal(calendario.anteriores.length, HISTORIAL_MAX)
  assert.deepEqual(
    calendario.anteriores.map((r) => r.inicio),
    siete.slice(1).map((r) => r.inicio).reverse(),
  )
  assert.equal(calendario.anteriores.some((r) => r.inicio === siete[0].inicio), false, 'la más antigua desaparece')
})

test('PA-18: sin duración declarada, 5 días marcados como referencia', () => {
  const { calendario } = calcularAlcances({ hoy: HOY, reglas: siete, compartidos: { calendario: true } })
  for (const r of calendario.anteriores) {
    if (r.referencia) assert.equal(r.duracion, 5)
    else assert.equal(r.duracion, 4)
  }
})

test('PA-18: sin calendario, el resultado no lleva ninguna regla anterior', () => {
  const alcances = calcularAlcances({ hoy: HOY, reglas: siete, compartidos: { fase: true, cuentaAtras: true } })
  assert.equal(alcances.calendario, undefined)
  assert.equal(JSON.stringify(alcances).includes('inicio'), false)
})

test('PA-18: con la ventana pasada, la regla prevista que no llegó no aparece (V-03)', () => {
  const tarde = siete.map((r) => ({ inicio: sumarDias(r.inicio, -15) }))
  const { calendario } = calcularAlcances({ hoy: HOY, reglas: tarde, compartidos: { calendario: true } })
  for (const p of calendario.previstas) assert.ok(p.hasta >= HOY, JSON.stringify(p))
  assert.ok(calendario.previstas.length <= 1, 'como mucho la próxima regla (PRV-08, revisión clínica de JUA-16)')
})
