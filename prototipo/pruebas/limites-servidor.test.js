/**
 * Límites del servidor intermediario frente al abuso (CON-030 §10.1; revisión del 08-12).
 *
 * - Una petición más grande que el máximo se rechaza sin leerla.
 * - Como mucho 1 000 ranuras de emparejamiento abiertas a la vez.
 * - Como mucho 10 `pair_open` cada 10 minutos por origen (opaco; en el servidor real,
 *   un hash de la IP con una sal diaria, solo en memoria).
 * - Lo caducado se limpia como mucho una vez por minuto, no en cada petición.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { LIMITES, PLAZOS, Rele } from '../rele-simulado/rele.js'
import { TAMANO_RESPUESTA } from '../rele-simulado/esquema.js'
import { AHORA, mundoEmparejado } from './ayudas-rele.js'

const estado = (texto) => JSON.parse(texto).estado

test('Una petición más grande que el máximo se rechaza sin leerla, con el error de tamaño fijo', async () => {
  const rele = new Rele({ reloj: () => AHORA })
  const error = await rele.atender('{"op":"no-existe"}')
  const parse = JSON.parse
  let leidas = 0
  JSON.parse = (...a) => {
    leidas++
    return parse(...a)
  }
  try {
    const grande = `{"op":"pair_open","x":"${'A'.repeat(4 * 1024 * 1024)}"}`
    assert.equal(await rele.atender(grande), error)
  } finally {
    JSON.parse = parse
  }
  assert.equal(leidas, 0, 'no se interpreta')
  assert.equal(error.length, TAMANO_RESPUESTA)
})

test('El máximo deja pasar la petición más grande legítima: un put_envelope', async () => {
  const m = await mundoEmparejado()
  let mayor = 0
  const atender = m.rele.atender.bind(m.rele)
  m.rele.atender = (texto, origen) => {
    mayor = Math.max(mayor, texto.length)
    return atender(texto, origen)
  }
  assert.equal((await m.ella.abrir(AHORA)).enviado, true)
  assert.ok(mayor > 11_000 && mayor <= LIMITES.tamanoPeticion, `${mayor} caracteres`)
})

test('Como mucho 1 000 ranuras abiertas a la vez; las caducadas dejan sitio', async () => {
  let ahora = AHORA
  const rele = new Rele({ reloj: () => ahora })
  for (let i = 0; i < LIMITES.ranurasAbiertas; i++) assert.equal(estado(await rele.atender('{"op":"pair_open"}')), 'ok')
  assert.equal(estado(await rele.atender('{"op":"pair_open"}')), 'error', 'la 1 001 no se abre')
  ahora += PLAZOS.ranuraMs
  assert.equal(estado(await rele.atender('{"op":"pair_open"}')), 'ok', 'pasados 10 minutos, sí')
})

test('Como mucho 10 pair_open cada 10 minutos por origen; otro origen no se ve afectado', async () => {
  let ahora = AHORA
  const rele = new Rele({ reloj: () => ahora })
  for (let i = 0; i < LIMITES.pairOpenPorOrigen; i++) assert.equal(estado(await rele.atender('{"op":"pair_open"}', 'origen-a')), 'ok')
  assert.equal(estado(await rele.atender('{"op":"pair_open"}', 'origen-a')), 'error')
  assert.equal(estado(await rele.atender('{"op":"pair_open"}', 'origen-b')), 'ok')
  ahora += LIMITES.ventanaOrigenMs
  assert.equal(estado(await rele.atender('{"op":"pair_open"}', 'origen-a')), 'ok', 'en la ventana siguiente, sí')
  // El contador del origen se borra al limpiar: no queda nada de él
  ahora += LIMITES.ventanaOrigenMs
  rele.mantenimiento()
  assert.equal(rele.aperturasPorOrigen.size, 0)
})

test('Lo caducado se limpia como mucho una vez por minuto, no en cada petición', async () => {
  let ahora = AHORA
  const rele = new Rele({ reloj: () => ahora })
  let limpiezas = 0
  const mantenimiento = rele.mantenimiento.bind(rele)
  rele.mantenimiento = () => {
    limpiezas++
    mantenimiento()
  }
  for (let i = 0; i < 100; i++) await rele.atender('{"op":"pair_poll","ranura":"AAAAAAAAAAAAAAAAAAAAAA"}')
  assert.equal(limpiezas, 1)
  ahora += LIMITES.mantenimientoCadaMs
  await rele.atender('{"op":"pair_open"}')
  assert.equal(limpiezas, 2)
})
