/**
 * Máquina de estados del vínculo (CON-007 §10.3): las transiciones prohibidas lanzan un error.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { TRANSICIONES, exigirTransicion } from '../protocolo/estados.js'

test('las transiciones prohibidas de CON-007 §10.3 no están permitidas', () => {
  const prohibidas = [
    ['ella', 'cierre_pendiente', 'compartiendo'],
    ['ella', 'sin_vinculo', 'compartiendo'],
    ['el', 'cierre_pendiente', 'mostrando'],
    ['el', 'sin_vinculo', 'mostrando'],
    ['el', 'sin_vinculo', 'sin_datos'],
  ]
  for (const [papel, desde, hacia] of prohibidas) {
    assert.throws(() => exigirTransicion(papel, desde, hacia), /prohibida/, `${papel}: ${desde} → ${hacia}`)
  }
})

test('desde cierre_pendiente solo se va a sin_vinculo', () => {
  assert.deepEqual(TRANSICIONES.ella.cierre_pendiente, ['sin_vinculo'])
  assert.deepEqual(TRANSICIONES.el.cierre_pendiente, ['sin_vinculo'])
})

test('un vínculo solo empieza pasando por un emparejamiento', () => {
  assert.deepEqual(TRANSICIONES.ella.sin_vinculo, ['emparejando'])
  assert.deepEqual(TRANSICIONES.el.sin_vinculo, ['emparejando'])
})

test('un estado desconocido o un papel desconocido se rechazan', () => {
  assert.throws(() => exigirTransicion('ella', 'inventado', 'sin_vinculo'))
  assert.throws(() => exigirTransicion('otro', 'sin_vinculo', 'emparejando'))
})
