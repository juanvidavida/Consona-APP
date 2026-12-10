/**
 * PA-05 (AM-04). Él ha aceptado el sobre 5. El servidor intermediario devuelve el sobre 4 y
 * luego otra vez el 5.
 * Resultado exigido: los dos se descartan y los datos de él no cambian.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { aceptarSobre } from '../protocolo/lector.js'
import { AHORA, ALCANCES_MINIMOS, vinculo } from './ayudas.js'

test('PA-05: tras aceptar el 5, el 4 y el 5 repetido se descartan sin cambiar nada', async () => {
  const v = await vinculo()
  const sobres = []
  for (let i = 0; i < 5; i++) sobres.push((await v.emisor.emitir({ alcances: ALCANCES_MINIMOS, ahora: AHORA })).sobre)

  const opciones = { referencia: v.referencia, publicaFirma: v.publicaFirma, ahoraMs: AHORA }
  const r5 = await aceptarSobre(v.lector, sobres[4], opciones)
  assert.equal(r5.aceptado, true)
  assert.equal(r5.estado.ultimoNumero, 5)

  const r4 = await aceptarSobre(r5.estado, sobres[3], opciones)
  assert.deepEqual([r4.aceptado, r4.motivo], [false, 'repetido-o-antiguo'])
  assert.equal(r4.estado, r5.estado)

  const otra5 = await aceptarSobre(r5.estado, sobres[4], opciones)
  assert.deepEqual([otra5.aceptado, otra5.motivo], [false, 'repetido-o-antiguo'])
  assert.equal(otra5.estado, r5.estado)
})

test('PA-05: se puede saltar sobres intermedios (el servidor intermediario solo guarda el último)', async () => {
  const v = await vinculo()
  let ultimo
  for (let i = 0; i < 7; i++) ultimo = (await v.emisor.emitir({ alcances: ALCANCES_MINIMOS, ahora: AHORA })).sobre
  const r = await aceptarSobre(v.lector, ultimo, { referencia: v.referencia, publicaFirma: v.publicaFirma, ahoraMs: AHORA })
  assert.equal(r.aceptado, true)
  assert.equal(r.estado.ultimoNumero, 7)
})
