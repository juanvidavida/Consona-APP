/**
 * PA-10 (AM-09, AM-10). Sale un sobre en cada apertura, haya cambios o no, y
 * todos tienen exactamente el mismo tamaño, también con el contenido máximo.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { calcularAlcances } from '../protocolo/resultado.js'
import { TAMANO_SOBRE } from '../protocolo/sobre.js'
import { sumarDias } from '../../src/motor/fechas.js'
import { AHORA, HOY, vinculo } from './ayudas.js'

test('PA-10: un sobre vacío, uno mínimo y uno con todos los alcances miden lo mismo', async () => {
  const v = await vinculo()
  const reglas = [0, 29, 57, 86, 114, 143, 172].map((d) => ({ inicio: sumarDias('2000-08-10', d), duracion: 5 }))
  const maximo = calcularAlcances({
    hoy: HOY,
    reglas,
    compartidos: { fase: true, cuentaAtras: true, calendario: true, franjaEdad: true },
    franjaEdad: 'sintética',
  })
  assert.ok(maximo.fase && maximo.cuentaAtras && maximo.calendario && maximo.franjaEdad)

  const tamanos = []
  for (const alcances of [{}, { franjaEdad: { franja: 'x' } }, maximo, maximo]) {
    tamanos.push((await v.emisor.emitir({ alcances, ahora: AHORA })).sobre.length)
  }
  assert.deepEqual(tamanos, Array(4).fill(TAMANO_SOBRE))
})

test('PA-10: el contenido que no cabe se rechaza al crear el sobre, sin avanzar el número', async () => {
  const v = await vinculo()
  const enorme = { franjaEdad: { franja: 'x'.repeat(10_000) } }
  await assert.rejects(v.emisor.emitir({ alcances: enorme, ahora: AHORA }), /no cabe/)
  assert.equal(v.emisor.estado.numero, 0)
})
