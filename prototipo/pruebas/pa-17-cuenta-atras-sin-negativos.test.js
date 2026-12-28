/**
 * PA-17 (AM-17). Última regla con la ventana prevista ya pasada y sin regla nueva.
 * Resultado exigido: sin números negativos ni días de más. Desde el día siguiente al final de
 * la ventana, ninguna estimación: ni fase, ni cuenta atrás, ni reglas previstas, solo el estado
 * neutro «sin fecha reciente» (rótulo «datos-antiguos»). Revisión clínica de JUA-16: no se
 * muestra la menstruación sin registro (PRV-04) ni fases de ciclos no confirmados (PRV-05);
 * CON-013 V-01, opción C.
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

const TODOS = { fase: true, cuentaAtras: true, calendario: true }

test('PA-17: el último día de la ventana todavía se estima; el siguiente, ya no (CA-04)', () => {
  // ciclo de 29 días y margen de 5: la ventana termina 34 días después del inicio
  const ultimoDia = calcularAlcances({ hoy: HOY, reglas: reglas(34), compartidos: TODOS })
  assert.equal(ultimoDia.fase.dias[0].rotulo, 'normal')
  assert.deepEqual(ultimoDia.cuentaAtras.dias[0], { fecha: HOY, estosDias: true })
  assert.ok(ultimoDia.calendario.previstas.length > 0)

  const siguiente = calcularAlcances({ hoy: HOY, reglas: reglas(35), compartidos: TODOS })
  assert.deepEqual(siguiente.fase.dias[0], { fecha: HOY, rotulo: 'datos-antiguos' }, 'ni «menstruación estimada» ni ninguna otra fase (PRV-04)')
  assert.deepEqual(siguiente.cuentaAtras.dias, [], 'sin cuenta atrás')
  assert.deepEqual(siguiente.calendario.previstas, [], 'sin reglas previstas de ciclos no confirmados (CL-04)')
  assert.equal(siguiente.calendario.anteriores.length, 3, 'las reglas anteriores sí, si comparte el calendario')
})

for (const dias of [40, 70, 140]) {
  test(`PA-17: ${dias} días después de la última regla, ningún día lleva fase (PRV-05)`, () => {
    const alcances = calcularAlcances({ hoy: HOY, reglas: reglas(dias), compartidos: TODOS })
    assert.ok(alcances.fase.dias.every((d) => d.rotulo === 'datos-antiguos' && !('fase' in d) && !('dia' in d)))
    assert.deepEqual(alcances.cuentaAtras.dias, [])
  })
}

test('PA-17: los días de la previsión que caen después de la ventana tampoco llevan fase', () => {
  const alcances = calcularAlcances({ hoy: HOY, reglas: reglas(10), compartidos: COMPARTIDOS })
  const rotulos = alcances.fase.dias.map((d) => d.rotulo)
  // Del día 10 al 34 de su ciclo, estimación; del 35 en adelante, nada
  assert.deepEqual(rotulos, [...Array(25).fill('normal'), ...Array(10).fill('datos-antiguos')])
})

test('PA-17: dentro de la ventana, «estos días»; antes, un intervalo', () => {
  assert.deepEqual(calcularAlcances({ hoy: HOY, reglas: reglas(10), compartidos: COMPARTIDOS }).cuentaAtras.dias[0], { fecha: HOY, desde: 14, hasta: 24 })
  assert.deepEqual(calcularAlcances({ hoy: HOY, reglas: reglas(28), compartidos: COMPARTIDOS }).cuentaAtras.dias[0], { fecha: HOY, estosDias: true })
})
