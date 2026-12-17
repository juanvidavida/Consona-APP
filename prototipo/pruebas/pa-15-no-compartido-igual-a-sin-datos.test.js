/**
 * PA-15 (AM-14, D-B). Dos estados: un alcance que ella no comparte y un
 * alcance compartido sin datos.
 * Resultado exigido: el contenido que recibe él es idéntico en los dos casos.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { aceptarSobre } from '../protocolo/lector.js'
import { calcularAlcances } from '../protocolo/resultado.js'
import { validarContenido } from '../protocolo/sobre.js'
import { AHORA, HOY, vinculo } from './ayudas.js'

test('PA-15: «no comparte el calendario» y «comparte el calendario sin reglas» dan el mismo contenido', () => {
  const noComparte = calcularAlcances({ hoy: HOY, reglas: [], compartidos: { fase: false, calendario: false } })
  const sinDatos = calcularAlcances({ hoy: HOY, reglas: [], compartidos: { fase: true, calendario: true } })
  assert.deepEqual(noComparte, sinDatos)
  assert.deepEqual(sinDatos, {})
})

// --- Sin franja de edad (revisión del 08-12, D4, aplicada el 17-12) ---

test('D4: la franja de edad no viaja, aunque llegue marcada como compartida', () => {
  const alcances = calcularAlcances({ hoy: HOY, compartidos: { franjaEdad: true }, franjaEdad: 'sintética' })
  assert.deepEqual(alcances, {})
})

test('D4: ni la app de ella crea un sobre con la franja de edad, ni la de él lo acepta', async () => {
  const v = await vinculo()
  await assert.rejects(v.emisor.emitir({ alcances: { franjaEdad: { franja: 'sintética' } }, ahora: AHORA }), /Alcance desconocido/)
  // La app de él comprueba el contenido descifrado con la misma función (lector.js → descifrarSobre)
  const emision = '2001-03-01T00:00:00.000Z'
  assert.throws(() => validarContenido({ v: 1, numero: 1, emision, vigencia: emision, alcances: { franjaEdad: { franja: 'x' } } }, 1), /Alcance desconocido/)
})

test('PA-15: descifrados, los dos sobres llevan los mismos alcances', async () => {
  const v = await vinculo()
  const opciones = { referencia: v.referencia, publicaFirma: v.publicaFirma, ahoraMs: AHORA }
  const a = calcularAlcances({ hoy: HOY, compartidos: { calendario: false } })
  const b = calcularAlcances({ hoy: HOY, compartidos: { calendario: true } })
  const r1 = await aceptarSobre(v.lector, (await v.emisor.emitir({ alcances: a, ahora: AHORA })).sobre, opciones)
  const r2 = await aceptarSobre(r1.estado, (await v.emisor.emitir({ alcances: b, ahora: AHORA })).sobre, opciones)
  assert.deepEqual(r1.estado.contenido.alcances, r2.estado.contenido.alcances)
})
