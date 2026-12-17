/**
 * V-12 (CON-013, revisión de la persona experta del 17-12): antes de retirar algo que ya
 * comparte, ella ve qué deja de ver él y cómo lo verá a partir de entonces, con la opción de
 * dejar de compartir del todo. antesDeRetirar() da lo que la interfaz necesita: sin red, sin
 * passkey y sin cambiar nada.
 *
 * Solo datos sintéticos.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { AHORA, mundoEmparejado } from './ayudas-rele.js'

const TODO = { fase: true, cuentaAtras: true, calendario: true }

test('V-12: dice qué deja de ver él y cómo lo verá, exactamente como le llegará', async () => {
  const m = await mundoEmparejado()
  await m.ella.compartir({ compartidos: TODO })
  await m.ella.abrir(AHORA)

  const nuevo = { fase: true, cuentaAtras: true }
  const aviso = m.ella.antesDeRetirar({ compartidos: nuevo, ahoraMs: AHORA })
  assert.deepEqual(aviso.retiras, ['calendario'])
  assert.equal(aviso.ejemplo, false)
  assert.deepEqual(Object.keys(aviso.alcances).sort(), ['cuentaAtras', 'fase'])

  // Lo que le llega a él tras retirarlo es exactamente lo que enseñó el aviso
  await m.ella.compartir({ compartidos: nuevo })
  assert.deepEqual((await m.el.abrir(AHORA)).alcances, aviso.alcances)
})

test('V-12: no cambia nada, no usa la red ni pide passkey', async () => {
  const m = await mundoEmparejado()
  await m.ella.compartir({ compartidos: TODO })
  await m.ella.abrir(AHORA)
  const antes = structuredClone({ d: m.ella.d, datos: m.ella.datos, registro: m.ella.registro })

  m.malicioso.modos.inaccesible = true
  m.ella.desbloqueo.autenticador.alteracion = 'cancelar'
  const aviso = m.ella.antesDeRetirar({ compartidos: { fase: true }, ahoraMs: AHORA })
  assert.deepEqual(aviso.retiras, ['cuentaAtras', 'calendario'])
  assert.deepEqual(structuredClone({ d: m.ella.d, datos: m.ella.datos, registro: m.ella.registro }), antes)
})

test('V-12: si no retira nada, no hay aviso', async () => {
  const m = await mundoEmparejado() // comparte fase y cuenta atrás
  assert.equal(m.ella.antesDeRetirar({ compartidos: { fase: true, cuentaAtras: true } }), null)
  assert.equal(m.ella.antesDeRetirar({ compartidos: TODO }), null, 'ampliar no es retirar')
})

test('V-12: retirarlo todo deja la vista de él vacía; es la misma vista que tras dejar de compartir', async () => {
  const m = await mundoEmparejado()
  const aviso = m.ella.antesDeRetirar({ compartidos: {}, ahoraMs: AHORA })
  assert.deepEqual(aviso.retiras, ['fase', 'cuentaAtras'])
  assert.deepEqual(aviso.alcances, {})
})
