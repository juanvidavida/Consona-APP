/**
 * Vigencia (CON-030 §5.3, D-11) y pruebas de posesión ante el servidor intermediario (§5.4).
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { aleatorios } from '../protocolo/codificacion.js'
import { firmarCierre, firmarEscritura, hashLectura, verificarCierre, verificarEscritura, verificarLectura } from '../protocolo/pruebas-posesion.js'
import { VIGENCIA_DIAS, calcularVigencia, evaluarVigencia } from '../protocolo/vigencia.js'
import { AHORA, MS_DIA, emparejar } from './ayudas.js'

test('la vigencia es de 30 días desde la emisión', () => {
  const emision = new Date(AHORA).toISOString()
  assert.equal(Date.parse(calcularVigencia(emision)) - AHORA, VIGENCIA_DIAS * MS_DIA)
})

test('evaluarVigencia: vigente, caducada y reloj atrasado', () => {
  const vigencia = calcularVigencia(new Date(AHORA).toISOString())
  assert.deepEqual(evaluarVigencia({ vigencia, ahoraMs: AHORA + MS_DIA }), { vigente: true, motivo: 'vigente', maxVistoMs: AHORA + MS_DIA })
  assert.equal(evaluarVigencia({ vigencia, ahoraMs: AHORA + 31 * MS_DIA }).motivo, 'caducada')
  assert.equal(evaluarVigencia({ vigencia, ahoraMs: AHORA, maxVistoMs: AHORA + MS_DIA }).motivo, 'reloj-atrasado')
  assert.equal(evaluarVigencia({ vigencia: 'no es una fecha', ahoraMs: AHORA }).vigente, false)
})

test('write_proof: vale para ese sobre, ese número y ese buzón, y nada más', async () => {
  const e = await emparejar()
  const datos = { referencia: e.rElla.claves.referenciaBuzon, numero: 3, sobre: aleatorios(100) }
  const prueba = await firmarEscritura(e.ella.privadas.escritura, datos)
  assert.equal(await verificarEscritura(e.ella.publicas.escritura, prueba, datos), true)
  assert.equal(await verificarEscritura(e.ella.publicas.escritura, prueba, { ...datos, numero: 4 }), false)
  assert.equal(await verificarEscritura(e.ella.publicas.escritura, prueba, { ...datos, sobre: aleatorios(100) }), false)
  assert.equal(await verificarEscritura(e.ella.publicas.escritura, prueba, { ...datos, referencia: aleatorios(32) }), false)
  assert.equal(await verificarEscritura(e.ella.publicas.firma, prueba, datos), false, 'la clave de firma de sobres no sirve como de escritura')
})

test('read_proof: el servidor intermediario solo guarda el hash y reconoce el secreto correcto', async () => {
  const e = await emparejar()
  const hash = await hashLectura(e.rEl.claves.secretoLectura)
  assert.notDeepEqual(hash, e.rEl.claves.secretoLectura)
  assert.equal(await verificarLectura(hash, e.rEl.claves.secretoLectura), true)
  assert.equal(await verificarLectura(hash, aleatorios(32)), false)
})

test('close_proof: cualquiera de los dos puede cerrar, cada uno con su clave', async () => {
  const e = await emparejar()
  const referencia = e.rElla.claves.referenciaBuzon
  const deElla = await firmarCierre(e.ella.privadas.cierre, referencia)
  const deEl = await firmarCierre(e.el.privadas.cierre, referencia)
  assert.equal(await verificarCierre(e.ella.publicas.cierre, deElla, referencia), true)
  assert.equal(await verificarCierre(e.el.publicas.cierre, deEl, referencia), true)
  assert.equal(await verificarCierre(e.el.publicas.cierre, deElla, referencia), false)
  assert.equal(await verificarCierre(e.ella.publicas.cierre, deElla, aleatorios(32)), false)
})
