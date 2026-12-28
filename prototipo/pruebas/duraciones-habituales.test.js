/**
 * Duraciones habituales de ella (panel DA-01, DA-06 y DA-07; CON-033 §6, D-02).
 * Resultado exigido: son datos de ella, sin alcance. Declararlas pide passkey, se quedan en su
 * móvil, sobreviven a los cambios de lo que comparte y se borran con «Borrar todo». A él solo
 * le llega el resultado, que cambia con ellas, sin ningún campo que las nombre. La estimación
 * dice de dónde sale cada duración: calculada, declarada o de referencia.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { ErrorDesbloqueo } from '../apps-simuladas/desbloqueo.js'
import { calcularAlcances, duracionesUsadas } from '../protocolo/resultado.js'
import { sumarDias } from '../../src/motor/fechas.js'
import { AHORA, HOY, mundo, mundoEmparejado } from './ayudas-rele.js'

const hace = (n, duracion) => ({ inicio: sumarDias(HOY, -n), ...(duracion ? { duracion } : {}) })

test('duraciones: el ciclo sale de sus ciclos con dos o más; si no, del declarado o de la referencia', () => {
  assert.deepEqual(duracionesUsadas([hace(10)]).ciclo, { dias: 29, origen: 'referencia' })
  assert.deepEqual(duracionesUsadas([hace(10)], 33).ciclo, { dias: 33, origen: 'declarado' })
  assert.deepEqual(duracionesUsadas([hace(40), hace(10)], 33).ciclo, { dias: 33, origen: 'declarado' }, 'con un solo ciclo, manda el declarado')
  assert.deepEqual(duracionesUsadas([hace(70), hace(40), hace(10)], 33).ciclo, { dias: 30, origen: 'calculado', ciclos: 2, declarado: 33 }, 'con dos, el calculado, y ella ve el que declaró')
  assert.deepEqual(duracionesUsadas([hace(70), hace(40), hace(10)]).ciclo, { dias: 30, origen: 'calculado', ciclos: 2 })
})

test('duraciones: la regla dura lo apuntado en la última; si no, lo declarado o 5 días', () => {
  assert.deepEqual(duracionesUsadas([hace(10, 4)], undefined, 7).sangrado, { dias: 4, origen: 'apuntado' })
  assert.deepEqual(duracionesUsadas([hace(40, 4), hace(10)], undefined, 7).sangrado, { dias: 7, origen: 'declarado' })
  assert.deepEqual(duracionesUsadas([hace(10)]).sangrado, { dias: 5, origen: 'referencia' })
})

test('duraciones: las declaradas cambian la fase y el calendario que le llegan a él', () => {
  const reglas = [{ inicio: HOY }]
  const sin = calcularAlcances({ hoy: HOY, reglas, compartidos: { fase: true } })
  const con = calcularAlcances({ hoy: HOY, reglas, compartidos: { fase: true, calendario: true }, cicloDeclarado: 35, sangradoDeclarado: 7 })
  assert.equal(sin.fase.dias[6].fase, 'folicular')
  assert.equal(con.fase.dias[6].fase, 'menstruacion', 'siete días de regla')
  assert.equal(con.fase.dias[7].fase, 'folicular')
  assert.equal(sin.fase.dias[17].fase, 'lutea', 'con 29 días, la fase lútea empieza el día 18')
  assert.equal(con.fase.dias[22].fase, 'ovulatoria', 'con 35, todavía no')
  assert.equal(con.fase.dias[23].fase, 'lutea')
  assert.deepEqual(con.calendario.anteriores, [{ inicio: HOY, duracion: 7, referencia: true }], 'sin duración apuntada, la habitual, marcada como referencia')
})

test('duraciones: declararlas pide passkey, y sin ella nada cambia', async () => {
  const m = await mundoEmparejado()
  const antes = structuredClone(m.ella.datos)
  m.ella.desbloqueo.autenticador.alteracion = 'firma'
  await assert.rejects(m.ella.declararDuraciones({ ciclo: 30 }), ErrorDesbloqueo)
  assert.deepEqual(m.ella.datos, antes)
})

test('duraciones: fuera de 15–60 y 1–10 días, o sin ser enteras, se rechazan antes de pedir la passkey', async () => {
  const { ella } = await mundo()
  ella.desbloqueo.autenticador.alteracion = 'firma'
  for (const d of [{ ciclo: 14 }, { ciclo: 61 }, { ciclo: 28.5 }, { sangrado: 0 }, { sangrado: 11 }, { ciclo: '28' }]) {
    await assert.rejects(ella.declararDuraciones(d), RangeError, JSON.stringify(d))
  }
  ella.desbloqueo.autenticador.alteracion = null
  await ella.declararDuraciones({ ciclo: 15, sangrado: 10 })
  await ella.declararDuraciones({ ciclo: 60, sangrado: 1 })
  assert.equal(ella.datos.cicloDeclarado, 60)
  assert.equal(ella.datos.sangradoDeclarado, 1)
})

test('duraciones: «No lo sé» las retira; cambiar lo que comparte no las borra; «Borrar todo», sí', async () => {
  const m = await mundoEmparejado()
  await m.ella.declararDuraciones({ ciclo: 31, sangrado: 6 })
  await m.ella.compartir({ compartidos: { calendario: true } })
  await m.ella.registrarRegla({ inicio: HOY })
  assert.equal(m.ella.datos.cicloDeclarado, 31)
  assert.equal(m.ella.datos.sangradoDeclarado, 6)

  await m.ella.declararDuraciones({ ciclo: 31 })
  assert.equal(m.ella.datos.cicloDeclarado, 31)
  assert.equal('sangradoDeclarado' in m.ella.datos, false)

  await m.ella.borrarTodo()
  assert.equal('cicloDeclarado' in m.ella.datos, false)
})

test('duraciones: a él le llega el resultado con ellas, sin ningún campo que las nombre', async () => {
  const m = await mundoEmparejado()
  await m.ella.compartir({ reglas: [hace(3)] })
  await m.ella.declararDuraciones({ ciclo: 40, sangrado: 2 })
  await m.ella.abrir(AHORA)
  await m.el.abrir(AHORA)
  const { alcances } = m.el.vista(AHORA)
  assert.equal(alcances.fase.dias[0].fase, 'folicular', 'con dos días de regla, el cuarto día ya es folicular')
  assert.equal(/eclarad|habitual/.test(JSON.stringify(alcances)), false)
})
