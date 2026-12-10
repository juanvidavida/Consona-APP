/**
 * PA-08 (AM-06). El servidor intermediario solo debe ver bytes opacos, y cualquier alteración
 * del sobre, de sus datos asociados o de su firma debe descartarse.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { aleatorios, utf8 } from '../protocolo/codificacion.js'
import { aceptarSobre } from '../protocolo/lector.js'
import { TAMANO_SOBRE } from '../protocolo/sobre.js'
import { AHORA, vinculo } from './ayudas.js'

const MARCA = 'Fase-lutea-sintetica-dia-18'

function contiene(bytes, buscado) {
  const aguja = typeof buscado === 'string' ? utf8(buscado) : buscado
  outer: for (let i = 0; i + aguja.length <= bytes.length; i++) {
    for (let j = 0; j < aguja.length; j++) if (bytes[i + j] !== aguja[j]) continue outer
    return true
  }
  return false
}

test('PA-08: el sobre no contiene en claro ningún dato, ni la referencia del buzón', async () => {
  const v = await vinculo()
  const { sobre } = await v.emisor.emitir({ alcances: { franjaEdad: { franja: MARCA } }, ahora: AHORA })
  assert.equal(sobre.length, TAMANO_SOBRE)
  for (const texto of [MARCA, 'franjaEdad', 'alcances', 'vigencia', '2001-']) assert.equal(contiene(sobre, texto), false, texto)
  assert.equal(contiene(sobre, v.referencia.slice(0, 8)), false, 'referencia del buzón')
})

test('PA-08: un byte cambiado en cualquier parte del sobre hace que se descarte', async () => {
  const v = await vinculo()
  const { sobre } = await v.emisor.emitir({ alcances: { franjaEdad: { franja: MARCA } }, ahora: AHORA })
  const opciones = { referencia: v.referencia, publicaFirma: v.publicaFirma, ahoraMs: AHORA }
  assert.equal((await aceptarSobre(v.lector, sobre, opciones)).aceptado, true)

  const posiciones = {
    'número (cabecera)': 8,
    nonce: 15,
    'contenido cifrado': 500,
    'etiqueta de autenticación': TAMANO_SOBRE - 64 - 1,
    firma: TAMANO_SOBRE - 1,
  }
  for (const [parte, posicion] of Object.entries(posiciones)) {
    const alterado = new Uint8Array(sobre)
    alterado[posicion] ^= 0x01
    const r = await aceptarSobre(v.lector, alterado, opciones)
    assert.equal(r.aceptado, false, parte)
    assert.equal(r.estado, v.lector, parte)
  }
})

test('PA-08: un sobre de otro buzón (otra referencia en los datos asociados) se descarta', async () => {
  const v = await vinculo()
  const { sobre } = await v.emisor.emitir({ alcances: { franjaEdad: { franja: MARCA } }, ahora: AHORA })
  const r = await aceptarSobre(v.lector, sobre, { referencia: aleatorios(32), publicaFirma: v.publicaFirma, ahoraMs: AHORA })
  assert.equal(r.aceptado, false)
})
