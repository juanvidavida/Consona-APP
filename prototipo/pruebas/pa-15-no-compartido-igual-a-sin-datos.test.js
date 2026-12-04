/**
 * PA-15 (AM-14, D-B). Dos estados: un alcance que ella no comparte y un
 * alcance compartido sin datos.
 * Resultado exigido: el contenido que recibe él es idéntico en los dos casos.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { aceptarSobre } from '../protocolo/lector.js'
import { calcularAlcances } from '../protocolo/resultado.js'
import { AHORA, HOY, vinculo } from './ayudas.js'

test('PA-15: «no comparte el calendario» y «comparte el calendario sin reglas» dan el mismo contenido', () => {
  const noComparte = calcularAlcances({ hoy: HOY, reglas: [], compartidos: { fase: false, calendario: false, franjaEdad: true }, franjaEdad: 'sintética' })
  const sinDatos = calcularAlcances({ hoy: HOY, reglas: [], compartidos: { fase: true, calendario: true, franjaEdad: true }, franjaEdad: 'sintética' })
  assert.deepEqual(noComparte, sinDatos)
  assert.deepEqual(Object.keys(sinDatos), ['franjaEdad'])
})

test('PA-15: la franja de edad no compartida y la compartida sin valor también son iguales', () => {
  assert.deepEqual(calcularAlcances({ hoy: HOY, compartidos: { franjaEdad: false }, franjaEdad: 'x' }), calcularAlcances({ hoy: HOY, compartidos: { franjaEdad: true } }))
})

test('PA-15: descifrados, los dos sobres llevan los mismos alcances', async () => {
  const v = await vinculo()
  const opciones = { referencia: v.referencia, publicaFirma: v.publicaFirma, ahoraMs: AHORA }
  const a = calcularAlcances({ hoy: HOY, compartidos: { calendario: false, franjaEdad: true }, franjaEdad: 'sintética' })
  const b = calcularAlcances({ hoy: HOY, compartidos: { calendario: true, franjaEdad: true }, franjaEdad: 'sintética' })
  const r1 = await aceptarSobre(v.lector, (await v.emisor.emitir({ alcances: a, ahora: AHORA })).sobre, opciones)
  const r2 = await aceptarSobre(r1.estado, (await v.emisor.emitir({ alcances: b, ahora: AHORA })).sobre, opciones)
  assert.deepEqual(r1.estado.contenido.alcances, r2.estado.contenido.alcances)
})
