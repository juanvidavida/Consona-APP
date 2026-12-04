/**
 * PA-43 (D-13): el relé aplica un put_envelope y pierde la respuesta. El
 * indicador dice «No se ha podido actualizar» con la fecha anterior. En la
 * siguiente apertura sale un sobre con un número mayor y el estado queda coherente.
 *
 * PA-51 (AM-49): tras un cierre, el relé solo devuelve el marcador y rechaza
 * escrituras; cerrar otra vez no cambia nada. Nada reactiva el vínculo.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { firmarEscritura } from '../protocolo/pruebas-posesion.js'
import { mundoEmparejado } from './ayudas-rele.js'

test('PA-43: respuesta perdida; el indicador no se renueva; la siguiente apertura lo arregla', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(m.reloj.ahora)
  const hastaAnterior = m.ella.indicador().hasta

  m.reloj.avanzar(1)
  m.malicioso.modos.perderRespuestas.add('put_envelope')
  assert.deepEqual(await m.ella.abrir(m.reloj.ahora), { enviado: false, numero: 2 })
  assert.deepEqual(m.ella.indicador(), { compartes: ['fase', 'cuentaAtras'], hasta: hastaAnterior, noActualizado: true })
  assert.equal(m.rele.buzones.values().next().value.ultimoNumero, 2, 'el relé sí lo aplicó')

  m.malicioso.modos.perderRespuestas.clear()
  m.reloj.avanzar(1)
  assert.deepEqual(await m.ella.abrir(m.reloj.ahora), { enviado: true, numero: 3 })
  assert.equal(m.ella.indicador().noActualizado, false)
  assert.equal((await m.el.abrir(m.reloj.ahora)).vista, 'mostrando')
  assert.equal(m.el.d.lector.ultimoNumero, 3)
})

test('PA-51: tras el cierre, el relé solo devuelve el marcador, rechaza escrituras y cerrar es idempotente', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(m.reloj.ahora)
  const { referencia, privadas } = m.ella.d
  const lecturaEl = { referencia: m.el.d.referencia, lectura: m.el.d.secretoLectura }

  await m.ella.dejarDeCompartir()
  assert.deepEqual(await m.red('get_envelope', lecturaEl), { estado: 'cerrado' })
  assert.equal(m.rele.buzones.values().next().value.sobre, null, 'el sobre se borra al cerrar')

  // Aunque alguien conservara la clave de escritura, el buzón no vuelve a aceptar sobres
  const sobre = new Uint8Array(8293)
  const pruebaEscritura = await firmarEscritura(privadas.escritura, { referencia, numero: 99, sobre })
  assert.deepEqual(await m.red('put_envelope', { referencia, numero: 99, sobre, pruebaEscritura }), { estado: 'cerrado' })

  assert.deepEqual(await m.el.cerrar(), { enviado: true }, 'cerrar otra vez no da error')
  assert.equal(m.rele.totales.cierres, 1, 'y no cuenta dos cierres')

  // A los 30 días, el marcador desaparece y el buzón deja de existir
  m.reloj.avanzar(30)
  assert.deepEqual(await m.red('get_envelope', lecturaEl), { estado: 'not_available' })
  assert.equal(m.rele.buzones.size, 0)
})

test('PA-51 y §6.5: un buzón sin actividad en 90 días se borra y cuenta en el total del piloto', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(m.reloj.ahora)
  m.reloj.avanzar(90)
  m.rele.mantenimiento()
  assert.equal(m.rele.buzones.size, 0)
  assert.equal(m.rele.totales.borradosInactividad, 1)
})
