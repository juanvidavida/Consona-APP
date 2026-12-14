/**
 * PA-50 (AM-54). Sobres y mensajes de emparejamiento malformados o de otra versión.
 * Resultado exigido: se rechazan sin cambiar el estado autorizado.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { aleatorios, concatenar } from '../protocolo/codificacion.js'
import { claveDelSobre } from '../protocolo/claves.js'
import { LONGITUD_RANURA, completarEmparejamiento, crearParticipante, verificarCompromiso } from '../protocolo/emparejamiento.js'
import { aceptarSobre } from '../protocolo/lector.js'
import { TAMANO_SOBRE, crearSobre, validarContenido } from '../protocolo/sobre.js'
import { AHORA, ALCANCES_MINIMOS, vinculo } from './ayudas.js'

test('PA-50: sobres de tamaño, versión o número inválidos se descartan sin tocar el estado', async () => {
  const v = await vinculo()
  const { sobre } = await v.emisor.emitir({ alcances: ALCANCES_MINIMOS, ahora: AHORA })
  const opciones = { referencia: v.referencia, publicaFirma: v.publicaFirma, ahoraMs: AHORA }

  const otraVersion = new Uint8Array(sobre)
  otraVersion[0] = 2
  const numeroCero = new Uint8Array(sobre)
  numeroCero.fill(0, 1, 9)
  const casos = {
    vacío: new Uint8Array(0),
    corto: sobre.slice(0, TAMANO_SOBRE - 1),
    largo: concatenar(sobre, new Uint8Array(1)),
    'otra versión': otraVersion,
    'número cero': numeroCero,
    aleatorio: aleatorios(TAMANO_SOBRE),
  }
  for (const [nombre, caso] of Object.entries(casos)) {
    const r = await aceptarSobre(v.lector, caso, opciones)
    assert.equal(r.aceptado, false, nombre)
    assert.equal(r.estado, v.lector, nombre)
  }
})

test('PA-50: un alcance o un campo desconocido en el contenido se rechaza, incluso cifrado y firmado', async () => {
  const v = await vinculo()
  const claveSobre = await claveDelSobre(v.rElla.claves.claveSobreInicial, 0, 1)
  const base = { claveSobre, numero: 1, referencia: v.referencia, privadaFirma: v.ella.privadas.firma, emision: new Date(AHORA).toISOString() }
  // CON-007 §10.1: lo prohibido no viaja ni siquiera cifrado
  await assert.rejects(crearSobre({ ...base, alcances: { notas: { texto: 'prohibido' } } }), /Alcance desconocido/)
  assert.throws(() => validarContenido({ v: 1, numero: 1, emision: base.emision, vigencia: base.emision, alcances: {}, extra: 1 }, 1), /Campo inesperado/)
  assert.throws(() => validarContenido({ v: 1, numero: 2, emision: base.emision, vigencia: base.emision, alcances: {} }, 1), /no coincide/)
})

test('PA-50: mensajes de emparejamiento malformados se rechazan', async () => {
  const ella = await crearParticipante('ella')
  const ranura = aleatorios(LONGITUD_RANURA)
  assert.equal(await verificarCompromiso({ compromiso: aleatorios(32), ranura, publicasB: aleatorios(10), nonceB: aleatorios(32) }), false)
  assert.equal(await verificarCompromiso({ compromiso: aleatorios(32), ranura: aleatorios(3), publicasB: aleatorios(66), nonceB: aleatorios(32) }), false)
  await assert.rejects(completarEmparejamiento({ participante: ella, soyInvitante: false, ranura, publicasOtro: aleatorios(66), nonceB: aleatorios(32) }))
  await assert.rejects(completarEmparejamiento({ participante: ella, soyInvitante: false, ranura, publicasOtro: aleatorios(66), nonceB: aleatorios(5) }))
})

test('PA-50: un sobre con la firma de ella que no se descifra con la clave de su número se descarta sin tocar el estado', async () => {
  const v = await vinculo()
  const opciones = { referencia: v.referencia, publicaFirma: v.publicaFirma, ahoraMs: AHORA }
  // Firmado por ella, pero cifrado con otra clave (una app de ella con el estado del emisor estropeado)
  const sobre = await crearSobre({
    claveSobre: aleatorios(32),
    numero: 1,
    referencia: v.referencia,
    privadaFirma: v.ella.privadas.firma,
    emision: new Date(AHORA).toISOString(),
    alcances: ALCANCES_MINIMOS,
  })
  const r = await aceptarSobre(v.lector, sobre, opciones)
  assert.equal(r.aceptado, false)
  assert.equal(r.motivo, 'cifrado-o-contenido')
  assert.equal(r.estado, v.lector, 'el estado no cambia')

  // El sobre bueno con el mismo número sigue entrando después
  const bueno = await v.emisor.emitir({ alcances: ALCANCES_MINIMOS, ahora: AHORA })
  assert.equal((await aceptarSobre(v.lector, bueno.sobre, opciones)).aceptado, true)
})
