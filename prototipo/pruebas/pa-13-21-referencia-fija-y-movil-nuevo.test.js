/**
 * PA-13 (AM-13, D-13): con 60 días de aperturas de ella, la referencia del
 * buzón no cambia y ninguna petición escribe en otra referencia.
 *
 * PA-21 (AM-02, D-10): él instala la app en un móvil nuevo. Solo puede recibir
 * datos de ella con un emparejamiento nuevo que ella confirma; hasta entonces,
 * nada.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { aleatorios } from '../protocolo/codificacion.js'
import { AHORA, emparejarPorRele, mundoEmparejado, nuevaAppEl } from './ayudas-rele.js'

test('PA-13: 60 días de aperturas, un solo buzón y la misma referencia', async () => {
  const m = await mundoEmparejado()
  const referencia = m.ella.d.referencia
  for (let d = 0; d < 60; d++) {
    assert.equal((await m.ella.abrir(m.reloj.ahora)).enviado, true)
    m.reloj.avanzar(1)
  }
  assert.equal(m.rele.buzones.size, 1)
  assert.deepEqual(m.ella.d.referencia, referencia)
  assert.equal(m.rele.buzones.values().next().value.ultimoNumero, 60)
})

test('PA-21: una app de él recién instalada no recibe nada sin un emparejamiento nuevo', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(AHORA)

  const nueva = await nuevaAppEl(m.red)
  assert.equal((await nueva.abrir(AHORA)).vista, 'sin-vinculo')
  // Ni adivinando: sin el secreto de lectura, el servidor intermediario no entrega el sobre
  assert.deepEqual(await m.red('get_envelope', { referencia: m.ella.d.referencia, lectura: aleatorios(32) }), { estado: 'not_available' })
})

test('PA-21: el emparejamiento nuevo exige que la app de ella participe y confirme', async () => {
  const m = await mundoEmparejado()
  const nueva = await nuevaAppEl(m.red)
  // La app de él puede invitar, pero sin la app de ella nadie confirma: la ranura caduca sin vínculo
  const sesion = nueva.nuevaSesion()
  await sesion.invitar()
  m.reloj.ahora += 11 * 60 * 1000
  await assert.rejects(sesion.avanzar(), /rechaza/)
  assert.equal(nueva.d.estado, 'emparejando')

  // Con la app de ella, sí: un vínculo nuevo, con otra referencia
  m.reloj.ahora = AHORA
  const ellaAntes = m.ella.d.referencia
  await m.ella.dejarDeCompartir() // un vínculo a la vez (§5.2): primero se cierra el actual
  await emparejarPorRele({ ella: m.ella, el: nueva })
  assert.notDeepEqual(m.ella.d.referencia, ellaAntes)
  assert.equal(nueva.d.estado, 'sin_datos')
})
