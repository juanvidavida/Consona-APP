/**
 * Código de invitación (CON-030 §5.2, decidido el 14-12, revisión del 08-12).
 *
 * La ranura mide 40 bits y se muestra como 8 caracteres en base 32 de Crockford,
 * en dos bloques («K7QM-4TXR»), con un botón «Copiar»: sin enlace ni QR. Se lee
 * en voz alta, se teclea o se pega en un mensaje. Al leerlo se admiten
 * minúsculas, espacios y guiones, y las letras que se confunden con cifras.
 * Un código mal tecleado no envía nada ni gasta un intento.
 *
 * Solo datos sintéticos.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { aCodigoInvitacion, deCodigoInvitacion } from '../protocolo/codigo-invitacion.js'
import { LONGITUD_RANURA } from '../protocolo/emparejamiento.js'
import { Rele } from '../rele-simulado/rele.js'
import { AHORA, emparejarPorRele, mundo } from './ayudas-rele.js'

const FORMATO = /^[0-9A-HJKMNP-TV-Z]{4}-[0-9A-HJKMNP-TV-Z]{4}$/

test('Código de invitación: la ranura mide 40 bits', () => {
  assert.equal(LONGITUD_RANURA, 5)
})

test('Código de invitación: 8 caracteres en dos bloques, sin I, L, O ni U', async () => {
  const m = await mundo()
  const sesion = m.ella.nuevaSesion()
  const codigo = await sesion.invitar()
  assert.match(codigo, FORMATO)
  assert.deepEqual(deCodigoInvitacion(codigo), sesion.ranura, 'el código es la ranura, sin tabla aparte')

  const rele = new Rele({ reloj: () => AHORA })
  for (let i = 0; i < 200; i++) {
    const { ranura } = rele.op_pair_open({}, null)
    assert.match(aCodigoInvitacion(ranura), FORMATO)
    assert.deepEqual(deCodigoInvitacion(aCodigoInvitacion(ranura)), ranura)
  }
})

test('Código de invitación: valores conocidos de base 32 de Crockford', () => {
  assert.equal(aCodigoInvitacion(new Uint8Array([0, 0, 0, 0, 0])), '0000-0000')
  assert.equal(aCodigoInvitacion(new Uint8Array([0, 0, 0, 0, 1])), '0000-0001')
  assert.equal(aCodigoInvitacion(new Uint8Array([0, 0, 0, 0, 32])), '0000-0010')
  assert.equal(aCodigoInvitacion(new Uint8Array([255, 255, 255, 255, 255])), 'ZZZZ-ZZZZ')
  assert.equal(aCodigoInvitacion(new Uint8Array([0x84, 0x21, 0x08, 0x42, 0x10])), 'GGGG-GGGG')
  assert.throws(() => aCodigoInvitacion(new Uint8Array(16)), /longitud/)
})

test('Código de invitación: se lee igual en minúsculas, con espacios o sin guion', () => {
  const bytes = deCodigoInvitacion('K7QM-4TXR')
  for (const variante of ['k7qm-4txr', 'K7QM4TXR', ' k7qm 4txr ', 'K7QM - 4TXR', 'K7QM 4TXR']) {
    assert.deepEqual(deCodigoInvitacion(variante), bytes, variante)
  }
  assert.equal(aCodigoInvitacion(bytes), 'K7QM-4TXR')
})

test('Código de invitación: I y L se leen como 1, y O como 0', () => {
  assert.deepEqual(deCodigoInvitacion('IL10-OoiL'), deCodigoInvitacion('1110-0011'))
})

test('Código de invitación: se rechaza lo que no es un código', () => {
  for (const malo of ['K7QM-4TXU', 'K7QM-4TX', 'K7QM-4TXRR', '', 'K7QM-4TXÑ', 'K7QM_4TXR', null, 12345678]) {
    assert.throws(() => deCodigoInvitacion(malo), /Código de invitación no válido/, String(malo))
  }
})

test('Código de invitación: un código mal tecleado no envía nada y deja volver a escribirlo', async () => {
  const m = await mundo()
  const sElla = m.ella.nuevaSesion()
  const codigo = await sElla.invitar()
  const sEl = m.el.nuevaSesion()
  let peticiones = 0
  const redOriginal = sEl.red
  sEl.red = (...args) => {
    peticiones++
    return redOriginal(...args)
  }
  await assert.rejects(sEl.unirse(codigo.replace(/.$/, 'U')), /Código de invitación no válido/)
  assert.equal(peticiones, 0)
  assert.equal(sEl.paso, 'inicio', 'no cuenta como intento fallido')
  await sEl.unirse(codigo.toLowerCase().replace('-', ' '))
  assert.equal(peticiones, 1)
  assert.equal(sEl.paso, 'esperando-claves')
})

test('Código de invitación: el emparejamiento completo funciona con el código tecleado a mano', async () => {
  const m = await mundo()
  const { codigoElla, codigoEl } = await emparejarPorRele(m, {
    pasarInvitacion: (codigo) => codigo.toLowerCase().replace('-', ''),
  })
  assert.equal(codigoElla, codigoEl)
})

test('Código de invitación: el servidor intermediario no reparte un código que está en uso', async () => {
  const repetido = new Uint8Array([1, 2, 3, 4, 5])
  const otro = new Uint8Array([6, 7, 8, 9, 10])
  const cola = [repetido, repetido, otro]
  const rele = new Rele({ reloj: () => AHORA, azar: () => cola.shift() })
  const primera = rele.op_pair_open({}, null)
  const segunda = rele.op_pair_open({}, null)
  assert.deepEqual(primera.ranura, repetido)
  assert.deepEqual(segunda.ranura, otro)
  assert.equal(rele.ranuras.size, 2)
})

test('Código de invitación: una ranura caducada sí puede volver a repartirse', async () => {
  const reloj = { ahora: AHORA }
  const repetido = new Uint8Array([1, 2, 3, 4, 5])
  const rele = new Rele({ reloj: () => reloj.ahora, azar: () => repetido })
  rele.op_pair_open({}, null)
  reloj.ahora += 11 * 60 * 1000
  assert.deepEqual(rele.op_pair_open({}, null).ranura, repetido)
  assert.equal(rele.ranuras.size, 1)
})
