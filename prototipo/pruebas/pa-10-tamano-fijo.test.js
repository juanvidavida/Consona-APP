/**
 * PA-10 (AM-09, AM-10). Sale un sobre en cada apertura, haya cambios o no, y
 * todos tienen exactamente el mismo tamaño, también con el contenido máximo.
 * Desde el 10-12, también todas las peticiones de las apps al servidor intermediario.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { calcularAlcances } from '../protocolo/resultado.js'
import { TAMANO_SOBRE } from '../protocolo/sobre.js'
import { sumarDias } from '../../src/motor/fechas.js'
import { AHORA, HOY, vinculo } from './ayudas.js'
import { emparejarPorRele, mundo, reglasSinteticas } from './ayudas-rele.js'
import { TAMANO_PETICION, validarPeticion } from '../rele-simulado/esquema.js'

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

// --- Peticiones de tamaño fijo (revisión del 08-12) ---

test('PA-10: todas las peticiones de las apps miden lo mismo: emparejar, enviar, consultar, cerrar', async () => {
  const m = await mundo()
  const tamanos = new Map()
  const atender = m.rele.atender.bind(m.rele)
  m.rele.atender = (texto, origen) => {
    const op = JSON.parse(texto).op
    tamanos.set(op, new Set([...(tamanos.get(op) ?? []), texto.length]))
    return atender(texto, origen)
  }
  // Un intento cancelado antes (G-09): también pide al servidor intermediario que borre la ranura
  await m.ella.nuevaSesion().invitar()
  await m.ella.cancelarEmparejamiento()
  await emparejarPorRele(m)
  await m.ella.compartir({ reglas: reglasSinteticas(), compartidos: { fase: true, cuentaAtras: true, calendario: true } })
  await m.ella.abrir(AHORA)
  await m.el.abrir(AHORA)
  await m.ella.dejarDeCompartir()

  for (const op of ['pair_open', 'pair_commit', 'pair_key', 'pair_reveal', 'pair_poll', 'pair_confirm', 'pair_cancel', 'crear_buzon', 'put_envelope', 'get_envelope', 'close']) {
    assert.ok(tamanos.has(op), `${op} se ha usado`)
  }
  const todos = new Set([...tamanos.values()].flatMap((s) => [...s]))
  assert.deepEqual([...todos], [TAMANO_PETICION], 'un único tamaño para todas las operaciones')
})

test('PA-10: el relleno de una petición tiene que ser texto, y no cuenta como campo', () => {
  const sinRelleno = '{"op":"pair_poll","ranura":"AAAAAAA"}'
  assert.ok(validarPeticion(sinRelleno), 'sin relleno, también vale')
  assert.ok(validarPeticion(sinRelleno.replace('}', ',"relleno":"..."}')))
  assert.equal(validarPeticion(sinRelleno.replace('}', ',"relleno":3}')), null)
  assert.equal(validarPeticion(sinRelleno.replace('}', ',"relleno":["."]}')), null)
})
