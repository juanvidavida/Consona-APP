/**
 * Emparejamiento (CON-030 §5.2): el caso correcto y las validaciones básicas.
 * Los ataques están en PA-01, PA-02 y PA-38.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { aBytes, aleatorios, concatenar } from '../protocolo/codificacion.js'
import {
  LONGITUD_RANURA,
  codificarPublicas,
  completarEmparejamiento,
  crearParticipante,
  decodificarPublicas,
  verificarPrueba,
} from '../protocolo/emparejamiento.js'
import { emparejar } from './ayudas.js'

test('emparejamiento correcto: mismo código, mismas claves y pruebas de posesión válidas', async () => {
  const e = await emparejar()
  assert.equal(e.compromisoValido, true)
  assert.match(e.rElla.codigo, /^\d{6}$/)
  assert.equal(e.rElla.codigo, e.rEl.codigo)
  for (const nombre of ['confirmacion', 'claveSobreInicial', 'referenciaBuzon', 'secretoLectura']) {
    assert.deepEqual(e.rElla.claves[nombre], e.rEl.claves[nombre], nombre)
    assert.equal(e.rElla.claves[nombre].length, 32)
  }
  assert.equal(await verificarPrueba({ confirmacion: e.rElla.claves.confirmacion, hashRegistro: e.rElla.hashRegistro, papelOtro: 'el', prueba: e.rEl.prueba }), true)
  assert.equal(await verificarPrueba({ confirmacion: e.rEl.claves.confirmacion, hashRegistro: e.rEl.hashRegistro, papelOtro: 'ella', prueba: e.rElla.prueba }), true)
})

test('la prueba de posesión de una app no sirve como la de la otra', async () => {
  const e = await emparejar()
  // La prueba de ella, presentada como si fuera la de él
  assert.equal(await verificarPrueba({ confirmacion: e.rElla.claves.confirmacion, hashRegistro: e.rElla.hashRegistro, papelOtro: 'el', prueba: e.rElla.prueba }), false)
})

test('él recibe las claves públicas de firma y escritura de ella; ella no recibe ninguna de él', async () => {
  const e = await emparejar()
  assert.deepEqual(e.rEl.otro.firma, e.ella.publicas.firma)
  assert.deepEqual(e.rEl.otro.escritura, e.ella.publicas.escritura)
  assert.equal(e.rElla.otro.firma, undefined)
  assert.equal(e.rElla.otro.escritura, undefined)
})

test('cada intento crea claves nuevas', async () => {
  const a = await crearParticipante('ella')
  const b = await crearParticipante('ella')
  assert.notDeepEqual(a.publicas.intercambio, b.publicas.intercambio)
  assert.notDeepEqual(a.publicas.firma, b.publicas.firma)
})

test('las claves privadas no son extraíbles', async () => {
  const ella = await crearParticipante('ella')
  for (const clave of Object.values(ella.privadas)) assert.equal(clave.extractable, false)
})

test('dos apps con el mismo papel no se pueden emparejar', async () => {
  const una = await crearParticipante('ella')
  const otra = await crearParticipante('ella')
  await assert.rejects(
    completarEmparejamiento({ participante: una, soyInvitante: false, ranura: aleatorios(LONGITUD_RANURA), publicasOtro: codificarPublicas(otra.publicas), nonceB: aleatorios(32) }),
    /mismo papel/,
  )
})

test('la codificación de las claves públicas es reversible y rechaza formas inesperadas', async () => {
  const ella = await crearParticipante('ella')
  const el = await crearParticipante('el')
  assert.deepEqual(decodificarPublicas(codificarPublicas(ella.publicas)), ella.publicas)
  assert.deepEqual(decodificarPublicas(codificarPublicas(el.publicas)), el.publicas)

  const buena = codificarPublicas(ella.publicas)
  assert.throws(() => decodificarPublicas(concatenar(new Uint8Array([2]), buena.slice(1))), /Versión/)
  assert.throws(() => decodificarPublicas(concatenar(buena.slice(0, 1), new Uint8Array([9]), buena.slice(2))), /Papel/)
  assert.throws(() => decodificarPublicas(buena.slice(0, -1)), /Longitud/)
  assert.throws(() => codificarPublicas({ ...el.publicas, firma: new Uint8Array(32) }), /no tiene claves de firma/)
})

test('una clave de intercambio de orden pequeño se rechaza (RFC 7748 §6.1)', async () => {
  const ella = await crearParticipante('ella')
  const el = await crearParticipante('el')
  const maliciosa = codificarPublicas({ ...el.publicas, intercambio: new Uint8Array(32) }) // el punto 0
  // Como app invitada, para llegar al cálculo del secreto (la que invita se detendría antes, en el compromiso)
  await assert.rejects(completarEmparejamiento({ participante: ella, soyInvitante: false, ranura: aleatorios(LONGITUD_RANURA), publicasOtro: maliciosa, nonceB: aleatorios(32) }))
  assert.equal(aBytes(maliciosa).length, 66)
})
