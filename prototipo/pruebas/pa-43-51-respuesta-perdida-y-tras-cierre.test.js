/**
 * PA-43 (D-13): el servidor intermediario aplica un put_envelope y pierde la respuesta. El
 * indicador dice «No se ha podido actualizar» con la fecha del sobre que pudo
 * salir, la más lejana que él puede ver (peor caso, actualizado el 09-12). En la
 * siguiente apertura sale un sobre con un número mayor y el estado queda coherente.
 *
 * PA-51 (AM-49): tras un cierre, el servidor intermediario solo devuelve el marcador y rechaza
 * escrituras; cerrar otra vez no cambia nada. Nada reactiva el vínculo.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { firmarEscritura } from '../protocolo/pruebas-posesion.js'
import { HOY, MS_DIA, mundoEmparejado } from './ayudas-rele.js'

test('PA-43: respuesta perdida; el indicador avisa con la fecha más lejana; la siguiente apertura lo arregla', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(m.reloj.ahora)
  const hastaAnterior = m.ella.indicador().hasta

  m.reloj.avanzar(1)
  m.malicioso.modos.perderRespuestas.add('put_envelope')
  assert.deepEqual(await m.ella.abrir(m.reloj.ahora), { enviado: false, numero: 2 })
  const peorCaso = new Date(Date.parse(hastaAnterior) + MS_DIA).toISOString()
  assert.deepEqual(m.ella.indicador(), { compartes: ['fase', 'cuentaAtras'], desde: { fase: HOY, cuentaAtras: HOY }, hasta: peorCaso, noActualizado: true })
  assert.equal(m.rele.buzones.values().next().value.ultimoNumero, 2, 'el servidor intermediario sí lo aplicó')

  m.malicioso.modos.perderRespuestas.clear()
  m.reloj.avanzar(1)
  assert.deepEqual(await m.ella.abrir(m.reloj.ahora), { enviado: true, numero: 3 })
  assert.equal(m.ella.indicador().noActualizado, false)
  assert.equal((await m.el.abrir(m.reloj.ahora)).vista, 'mostrando')
  assert.equal(m.el.d.lector.ultimoNumero, 3)
})

test('PA-43: con una respuesta perdida, al dejar de compartir el indicador da la fecha más lejana que él puede ver', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(m.reloj.ahora)

  // El servidor intermediario guarda el sobre, pero ella no recibe la respuesta; él sí lo recoge
  m.reloj.avanzar(1)
  m.malicioso.modos.perderRespuestas.add('put_envelope')
  assert.equal((await m.ella.abrir(m.reloj.ahora)).enviado, false)
  assert.equal((await m.el.abrir(m.reloj.ahora)).vista, 'mostrando')
  const vigenciaDeEl = m.el.d.lector.contenido.vigencia

  // Ella deja de compartir sin conexión: el aviso de «sin actualizar» desaparece
  m.malicioso.modos.inaccesible = true
  await m.ella.dejarDeCompartir()
  const indicador = m.ella.indicador()
  assert.equal(indicador.cierrePendiente, true)
  assert.ok(indicador.hasta >= vigenciaDeEl, `«como máximo hasta» ${indicador.hasta} no puede ser anterior a lo que él ve (${vigenciaDeEl})`)
})

test('PA-51: tras el cierre, el servidor intermediario solo devuelve el marcador, rechaza escrituras y cerrar es idempotente', async () => {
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
  assert.deepEqual(await m.red('put_envelope', { referencia, numero: 99, sobre, pruebaEscritura, inmediato: false }), { estado: 'cerrado' })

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

test('§6.5: solo cuentan como actividad los envíos de ella; las lecturas de él no mantienen vivo el buzón', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(m.reloj.ahora)

  // Ella deja de usar la app sin cerrar el vínculo; él sigue consultando cada día
  for (let d = 0; d < 90; d++) {
    m.reloj.avanzar(1)
    await m.el.abrir(m.reloj.ahora)
  }
  m.rele.mantenimiento()
  assert.equal(m.rele.buzones.size, 0, 'a los 90 días sin envíos de ella, el buzón se borra')
  assert.equal(m.rele.totales.borradosInactividad, 1)
  assert.equal((await m.el.abrir(m.reloj.ahora)).vista, 'sin-vinculo', 'y la app de él lo borra todo')
})
