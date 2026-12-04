/**
 * PA-17 (AM-17). Última regla con la ventana prevista ya pasada y sin regla nueva.
 * Resultado exigido: sin números negativos ni días de más; un estado neutro
 * «sin fecha reciente», sin día del ciclo; y, al final, datos antiguos.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { calcularAlcances } from '../protocolo/resultado.js'
import { sumarDias } from '../../src/motor/fechas.js'
import { HOY } from './ayudas.js'

const COMPARTIDOS = { fase: true, cuentaAtras: true }
const reglas = (diasDesdeUltima) => [{ inicio: sumarDias(HOY, -diasDesdeUltima - 58) }, { inicio: sumarDias(HOY, -diasDesdeUltima - 29) }, { inicio: sumarDias(HOY, -diasDesdeUltima) }]

function sinNegativos(valor) {
  if (typeof valor === 'number') return valor >= 0
  if (Array.isArray(valor)) return valor.every(sinNegativos)
  if (valor && typeof valor === 'object') return Object.values(valor).every(sinNegativos)
  return true
}

for (const dias of [3, 20, 33, 36, 50, 70, 100, 140]) {
  test(`PA-17: ${dias} días después de la última regla, ningún número negativo`, () => {
    const alcances = calcularAlcances({ hoy: HOY, reglas: reglas(dias), compartidos: COMPARTIDOS })
    assert.ok(sinNegativos(alcances))
    for (const d of alcances.cuentaAtras?.dias ?? []) {
      if (!d.estosDias) assert.ok(d.desde > 0 && d.hasta >= d.desde, JSON.stringify(d))
    }
  })
}

test('PA-17: pasada la ventana, «sin fecha reciente» y sin día del ciclo', () => {
  const alcances = calcularAlcances({ hoy: HOY, reglas: reglas(40), compartidos: COMPARTIDOS })
  const hoy = alcances.fase.dias[0]
  assert.equal(hoy.rotulo, 'sin-fecha-reciente')
  assert.equal(hoy.dia, undefined)
  assert.ok(hoy.fase)
})

test('PA-17: justo después de la ventana, menstruación estimada sin fecha reciente (CA-04)', () => {
  // ciclo de 29 días y margen de 5: la ventana termina el día 34; el 35 empieza la estimada
  const alcances = calcularAlcances({ hoy: HOY, reglas: reglas(35), compartidos: COMPARTIDOS })
  assert.deepEqual([alcances.fase.dias[0].fase, alcances.fase.dias[0].rotulo], ['menstruacion', 'sin-fecha-reciente'])
})

test('PA-17: con más de tres ciclos encadenados, datos antiguos y sin cuenta atrás', () => {
  const alcances = calcularAlcances({ hoy: HOY, reglas: reglas(140), compartidos: COMPARTIDOS })
  assert.deepEqual(alcances.fase.dias[0], { fecha: HOY, rotulo: 'datos-antiguos' })
  assert.equal(alcances.cuentaAtras.dias.find((d) => d.fecha === HOY), undefined)
})

test('PA-17: dentro de la ventana, «estos días»; antes, un intervalo', () => {
  assert.deepEqual(calcularAlcances({ hoy: HOY, reglas: reglas(10), compartidos: COMPARTIDOS }).cuentaAtras.dias[0], { fecha: HOY, desde: 14, hasta: 24 })
  assert.deepEqual(calcularAlcances({ hoy: HOY, reglas: reglas(28), compartidos: COMPARTIDOS }).cuentaAtras.dias[0], { fecha: HOY, estosDias: true })
})
