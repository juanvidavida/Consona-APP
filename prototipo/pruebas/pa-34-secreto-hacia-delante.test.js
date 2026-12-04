/**
 * PA-34 (AM-41, H-05, X-12). Diez sobres guardados aparte por alguien que
 * después roba lo que conservan los dos móviles.
 * Resultado exigido: con eso no se descifra ninguno de los nueve primeros.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { aceptarSobre } from '../protocolo/lector.js'
import { descifrarSobre } from '../protocolo/sobre.js'
import { AHORA, ALCANCES_MINIMOS, vinculo } from './ayudas.js'

test('PA-34: con las claves actuales de los dos móviles no se leen los sobres anteriores', async () => {
  const v = await vinculo()
  const guardados = []
  let lector = v.lector
  for (let i = 0; i < 10; i++) {
    const { sobre } = await v.emisor.emitir({ alcances: ALCANCES_MINIMOS, ahora: AHORA })
    guardados.push(sobre)
    lector = (await aceptarSobre(lector, sobre, { referencia: v.referencia, publicaFirma: v.publicaFirma, ahoraMs: AHORA })).estado
  }
  assert.equal(lector.ultimoNumero, 10)

  // Lo que conserva cada móvil: la clave del sobre 10 y nada anterior
  const robadas = [v.emisor.estado.clave, lector.clave]
  for (const clave of robadas) {
    for (const sobre of guardados.slice(0, 9)) {
      await assert.rejects(descifrarSobre({ sobre, referencia: v.referencia, claveSobre: clave }))
    }
    // El último sí se descifra con su propia clave: la prueba distingue bien
    await descifrarSobre({ sobre: guardados[9], referencia: v.referencia, claveSobre: clave })
  }
})

test('PA-34: el resultado del emparejamiento no conserva el secreto compartido', async () => {
  const v = await vinculo()
  assert.deepEqual(Object.keys(v.rElla.claves).sort(), ['claveSobreInicial', 'confirmacion', 'referenciaBuzon', 'secretoLectura'])
  assert.equal('secreto' in v.rElla, false)
})
