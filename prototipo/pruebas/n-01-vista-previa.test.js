/**
 * N-01 (09-12, benchmarking de apps de pareja) y CON-030 §2.1, «Antes de consentir»:
 * antes de compartir, ella ve exactamente lo que le llegará a él.
 *
 * Resultado exigido: la vista previa con unos alcances coincide con lo que muestra
 * la app de él cuando ella los comparte, el mismo día. Se calcula en el móvil de
 * ella, sin red, sin passkey y sin cambiar nada, también antes de emparejar. Si
 * todavía no ha apuntado ninguna regla, usa reglas de ejemplo y lo dice.
 *
 * Solo datos sintéticos.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { AHORA, emparejarPorRele, mundo, reglasSinteticas } from './ayudas-rele.js'

const COMBINACIONES = [
  { fase: true },
  { fase: true, cuentaAtras: true },
  { fase: true, cuentaAtras: true, calendario: true },
  { calendario: true },
  { fase: true, franjaEdad: true },
  {},
]

for (const compartidos of COMBINACIONES) {
  test(`N-01: la vista previa es exactamente lo que le llega a él (${Object.keys(compartidos).join(', ') || 'nada'})`, async () => {
    const m = await mundo()
    await emparejarPorRele(m)
    await m.ella.compartir({ reglas: reglasSinteticas(), compartidos: {}, franjaEdad: 'sintética' })

    // Antes de decidir, mira qué vería él
    const previa = m.ella.vistaPrevia({ compartidos, ahoraMs: AHORA })
    assert.equal(previa.ejemplo, false)

    // Lo comparte; él abre el mismo día
    await m.ella.compartir({ compartidos })
    await m.ella.abrir(AHORA)
    const deEl = await m.el.abrir(AHORA)
    assert.equal(deEl.vista, 'mostrando')
    assert.deepEqual(previa.alcances, deEl.alcances)
  })
}

test('N-01: la vista previa no usa la red ni la passkey y no cambia nada', async () => {
  const m = await mundo()
  await emparejarPorRele(m)
  await m.ella.compartir({ reglas: reglasSinteticas(), compartidos: { fase: true } })
  const antes = JSON.stringify({ d: m.ella.d, datos: m.ella.datos, desde: m.ella.desde, registro: m.ella.registro })

  let peticiones = 0
  let desbloqueos = 0
  m.ella.red = () => {
    peticiones++
    throw new Error('sin red')
  }
  m.ella.desbloqueo.exigir = async () => {
    desbloqueos++
  }
  m.ella.vistaPrevia({ compartidos: { fase: true, calendario: true }, ahoraMs: AHORA })

  assert.equal(peticiones, 0)
  assert.equal(desbloqueos, 0)
  assert.equal(JSON.stringify({ d: m.ella.d, datos: m.ella.datos, desde: m.ella.desde, registro: m.ella.registro }), antes)
})

test('N-01: antes de emparejar también se puede ver, con sus datos', async () => {
  const m = await mundo()
  for (const regla of reglasSinteticas()) await m.ella.registrarRegla(regla)
  assert.equal(m.ella.d.estado, 'sin_vinculo')
  const previa = m.ella.vistaPrevia({ compartidos: { fase: true }, ahoraMs: AHORA })
  assert.equal(previa.ejemplo, false)
  assert.ok(previa.alcances.fase.dias.length > 0)
})

test('N-01: sin ninguna regla apuntada, la vista previa usa un ejemplo y lo dice', async () => {
  const m = await mundo()
  const previa = m.ella.vistaPrevia({ compartidos: { fase: true, cuentaAtras: true }, ahoraMs: AHORA })
  assert.equal(previa.ejemplo, true)
  assert.ok(previa.alcances.fase.dias.length > 0)
  assert.ok(previa.alcances.cuentaAtras)
  assert.deepEqual(m.ella.datos.reglas, [], 'el ejemplo no se guarda como si fueran sus datos')
})

test('N-01: sin alcances elegidos, la vista previa muestra que no le llega nada', async () => {
  const m = await mundo()
  for (const regla of reglasSinteticas()) await m.ella.registrarRegla(regla)
  assert.deepEqual(m.ella.vistaPrevia({ compartidos: {}, ahoraMs: AHORA }).alcances, {})
})
