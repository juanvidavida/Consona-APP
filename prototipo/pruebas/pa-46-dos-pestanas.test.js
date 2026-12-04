/**
 * PA-46 (AM-49). La app de ella abierta en dos pestañas emite a la vez.
 * Resultado exigido: números distintos y consecutivos; ninguna clave cifra dos sobres.
 *
 * Se prueba con la cola local; Web Locks hace lo mismo entre pestañas reales.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { crearBloqueo } from '../protocolo/bloqueo.js'
import { leerCabecera } from '../protocolo/sobre.js'
import { AHORA, ALCANCES_MINIMOS, vinculo } from './ayudas.js'

test('PA-46: diez emisiones simultáneas salen con los números 1 a 10, sin repetir', async () => {
  const v = await vinculo()
  v.emisor.bloqueo = crearBloqueo('consona-emisor', { forzarLocal: true })
  const resultados = await Promise.all(Array.from({ length: 10 }, () => v.emisor.emitir({ alcances: ALCANCES_MINIMOS, ahora: AHORA })))
  const numeros = resultados.map((r) => leerCabecera(r.sobre).numero).sort((a, b) => a - b)
  assert.deepEqual(numeros, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10])
  assert.equal(v.emisor.estado.numero, 10)
})

test('PA-46: sin bloqueo, dos emisiones simultáneas podrían repetir número (la prueba detecta el fallo)', async () => {
  const v = await vinculo()
  v.emisor.bloqueo = (tarea) => tarea() // sin serializar
  const resultados = await Promise.all([1, 2].map(() => v.emisor.emitir({ alcances: ALCANCES_MINIMOS, ahora: AHORA })))
  const numeros = resultados.map((r) => leerCabecera(r.sobre).numero)
  assert.deepEqual(numeros, [1, 1], 'sin el bloqueo, las dos pestañas usarían el número 1 y la misma clave')
})

test('PA-46: con Web Locks del entorno (si existe) también se serializa', async (t) => {
  if (!globalThis.navigator?.locks) return t.skip('Este entorno no tiene Web Locks')
  const v = await vinculo()
  v.emisor.bloqueo = crearBloqueo('consona-emisor-prueba')
  const resultados = await Promise.all(Array.from({ length: 5 }, () => v.emisor.emitir({ alcances: ALCANCES_MINIMOS, ahora: AHORA })))
  assert.deepEqual(resultados.map((r) => leerCabecera(r.sobre).numero).sort((a, b) => a - b), [1, 2, 3, 4, 5])
})
