/**
 * PA-02 (AM-01). Un servidor intermediario malicioso se pone en medio antes del compromiso: a
 * cada app le da sus propias claves en lugar de las de la otra.
 * Resultado exigido: los códigos de 6 cifras de las dos apps son distintos
 * (salvo una probabilidad de uno entre un millón, que no se exige descartar),
 * y la prueba de posesión del otro no verifica. Cambiar solo el papel o la
 * versión también cambia el código.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { aleatorios, concatenar } from '../protocolo/codificacion.js'
import {
  LONGITUD_RANURA,
  codificarPublicas,
  codigoCorto,
  completarEmparejamiento,
  construirRegistro,
  crearParticipante,
  prepararCompromiso,
  verificarCompromiso,
  verificarPrueba,
} from '../protocolo/emparejamiento.js'
import { sha256 } from '../protocolo/codificacion.js'

test('PA-02: con un servidor intermediario en medio, los dos códigos difieren y las pruebas de posesión no verifican', async () => {
  const ella = await crearParticipante('ella') // A, invita
  const el = await crearParticipante('el') // B, invitado
  const ranura = aleatorios(LONGITUD_RANURA)

  // El servidor intermediario suplanta a cada una con claves suyas
  const relComoEl = await crearParticipante('el')
  const relComoElla = await crearParticipante('ella')

  // Lado de ella: cree hablar con él, pero habla con relComoEl
  const cRel = await prepararCompromiso(relComoEl, ranura)
  assert.equal(await verificarCompromiso({ compromiso: cRel.compromiso, ranura, publicasB: cRel.publicas, nonceB: cRel.nonce }), true)
  const ladoElla = await completarEmparejamiento({ participante: ella, soyInvitante: true, ranura, publicasOtro: cRel.publicas, nonceB: cRel.nonce, compromiso: cRel.compromiso })

  // Lado de él: cree hablar con ella, pero habla con relComoElla
  const cEl = await prepararCompromiso(el, ranura)
  const ladoEl = await completarEmparejamiento({
    participante: el,
    soyInvitante: false,
    ranura,
    publicasOtro: codificarPublicas(relComoElla.publicas),
    nonceB: cEl.nonce,
  })

  assert.notEqual(ladoElla.codigo, ladoEl.codigo)
  // Ni la prueba de él verifica con las claves de ella, ni al revés
  assert.equal(await verificarPrueba({ confirmacion: ladoElla.claves.confirmacion, hashRegistro: ladoElla.hashRegistro, papelOtro: 'el', prueba: ladoEl.prueba }), false)
  assert.equal(await verificarPrueba({ confirmacion: ladoEl.claves.confirmacion, hashRegistro: ladoEl.hashRegistro, papelOtro: 'ella', prueba: ladoElla.prueba }), false)
})

test('PA-02: el código cambia si cambia el papel o la versión en el registro', async () => {
  const ella = await crearParticipante('ella')
  const el = await crearParticipante('el')
  const ranura = aleatorios(LONGITUD_RANURA)
  const nonceB = aleatorios(32)
  const publicasA = codificarPublicas(ella.publicas)
  const publicasB = codificarPublicas(el.publicas)
  const base = await codigoCorto(await sha256(construirRegistro({ ranura, nonceB, publicasA, publicasB })))

  const otraVersion = concatenar(new Uint8Array([2]), publicasB.slice(1))
  const otroPapel = concatenar(publicasB.slice(0, 1), new Uint8Array([1]), publicasB.slice(2))
  for (const cambiada of [otraVersion, otroPapel]) {
    const codigo = await codigoCorto(await sha256(construirRegistro({ ranura, nonceB, publicasA, publicasB: cambiada })))
    assert.notEqual(codigo, base)
  }
})

test('PA-02: el código es uniforme en forma: siempre 6 cifras, con ceros a la izquierda si hace falta', async () => {
  const vistos = new Set()
  for (let i = 0; i < 200; i++) {
    const codigo = await codigoCorto(aleatorios(32))
    assert.match(codigo, /^\d{6}$/)
    vistos.add(codigo)
  }
  assert.ok(vistos.size > 190, 'Los códigos casi nunca se repiten')
})
