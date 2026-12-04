/**
 * Derivación de claves (CON-030 §5.1 y §5.3).
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { aleatorios } from '../protocolo/codificacion.js'
import { ETIQUETAS, MAX_SALTO, avanzarClave, claveDelSobre, derivarBits, derivarDelSecretoCompartido } from '../protocolo/claves.js'

test('cada etiqueta da una clave distinta del mismo material', async () => {
  const material = aleatorios(32)
  const claves = await Promise.all(Object.values(ETIQUETAS).map((e) => derivarBits(material, e)))
  assert.equal(new Set(claves.map((c) => c.join(','))).size, claves.length)
})

test('las claves del secreto compartido dependen del registro (la sal)', async () => {
  const secreto = aleatorios(32)
  const a = await derivarDelSecretoCompartido(secreto, aleatorios(32))
  const b = await derivarDelSecretoCompartido(secreto, aleatorios(32))
  assert.notDeepEqual(a.claveSobreInicial, b.claveSobreInicial)
  assert.notDeepEqual(a.referenciaBuzon, b.referenciaBuzon)
})

test('la cadena es determinista y claveDelSobre equivale a avanzar paso a paso', async () => {
  const k0 = aleatorios(32)
  let k = k0
  for (let i = 0; i < 5; i++) k = await avanzarClave(k)
  assert.deepEqual(await claveDelSobre(k0, 0, 5), k)
  assert.deepEqual(await claveDelSobre(await claveDelSobre(k0, 0, 2), 2, 5), k)
})

test('la cadena no retrocede ni da saltos desmesurados', async () => {
  const k = aleatorios(32)
  await assert.rejects(claveDelSobre(k, 5, 4), /solo avanza/)
  await assert.rejects(claveDelSobre(k, 0, MAX_SALTO + 1), /demasiado grande/)
})
