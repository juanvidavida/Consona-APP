/**
 * PA-37 (AM-09, H-09). Un buzón en cada estado posible: con sobre, vacío,
 * cerrado, inexistente; y un error.
 * Resultado exigido: todas las respuestas miden lo mismo.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { aBase64url, aleatorios } from '../protocolo/codificacion.js'
import { firmarCierre } from '../protocolo/pruebas-posesion.js'
import { peticion, validarPeticion } from '../rele-simulado/esquema.js'
import { TAMANO_RESPUESTA } from '../rele-simulado/esquema.js'
import { AHORA, mundoEmparejado } from './ayudas-rele.js'

test('PA-37: sobre, vacío, cerrado, not_available, error y ok tienen el mismo tamaño', async () => {
  const m = await mundoEmparejado()
  const lectura = () => peticion('get_envelope', { referencia: m.el.d.referencia, lectura: m.el.d.secretoLectura })
  const tamanos = {}

  tamanos.vacio = (await m.rele.atender(lectura())).length
  await m.ella.abrir(AHORA)
  tamanos.sobre = (await m.rele.atender(lectura())).length
  tamanos.inexistente = (await m.rele.atender(peticion('get_envelope', { referencia: aleatorios(32), lectura: aleatorios(32) }))).length
  tamanos.error = (await m.rele.atender('{"op":"no-existe"}')).length
  tamanos.malformada = (await m.rele.atender('no es json')).length
  const consultaAntesDeCerrar = lectura()
  await m.ella.dejarDeCompartir()
  tamanos.cerrado = (await m.rele.atender(consultaAntesDeCerrar)).length
  tamanos.ok = (await m.rele.atender(peticion('pair_open'))).length

  for (const [estado, tamano] of Object.entries(tamanos)) assert.equal(tamano, TAMANO_RESPUESTA, estado)
})

// --- Campos con nombre de propiedad heredada (revisión del 08-12) ---

test('PA-37 y PA-50: un campo llamado __proto__, constructor o toString se rechaza con el error de tamaño fijo, sin excepción', async () => {
  const m = await mundoEmparejado()
  const referencia = m.ella.d.referencia
  const antes = JSON.stringify(m.rele.volcar(), (_, v) => (v instanceof Uint8Array ? [...v] : v))
  const error = await m.rele.atender('{"op":"no-existe"}')
  for (const nombre of ['__proto__', 'constructor', 'toString', 'hasOwnProperty', 'valueOf']) {
    // Mismo número de campos que get_envelope, con uno cambiado por el nombre heredado.
    // El texto se escribe a mano: JSON.stringify no conserva una clave `__proto__`
    const texto = `{"op":"get_envelope","referencia":"${aBase64url(referencia)}","${nombre}":"${aBase64url(aleatorios(32))}"}`
    assert.equal(validarPeticion(texto), null, nombre)
    const r = await m.rele.atender(texto)
    assert.equal(r, error, `${nombre}: el mismo error de tamaño fijo`)
    assert.equal(r.length, TAMANO_RESPUESTA)
  }
  assert.equal(JSON.stringify(m.rele.volcar(), (_, v) => (v instanceof Uint8Array ? [...v] : v)), antes, 'el estado no cambia')
  assert.equal(Object.hasOwn(Object.prototype, 'referencia'), false, 'el prototipo de los objetos no se toca')
})

test('PA-37 y PA-50: una operación que no es texto, como ["close"], se rechaza y no se ejecuta', async () => {
  const m = await mundoEmparejado()
  const referencia = aBase64url(m.ella.d.referencia)
  const pruebaCierre = aBase64url(await firmarCierre(m.ella.d.privadas.cierre, m.ella.d.referencia))
  const error = await m.rele.atender('{"op":"no-existe"}')
  for (const op of ['["close"]', '[["close"]]', '{"toString":"close"}', '1']) {
    const texto = `{"op":${op},"referencia":"${referencia}","pruebaCierre":"${pruebaCierre}"}`
    assert.equal(validarPeticion(texto), null, op)
    assert.equal(await m.rele.atender(texto), error, `${op}: el mismo error de tamaño fijo`)
  }
  const [buzon] = m.rele.buzones.values()
  assert.equal(buzon.diaCierre, null, 'el buzón sigue abierto')
  // Con la operación en texto, el mismo cierre sí se acepta
  assert.equal(JSON.parse(await m.rele.atender(`{"op":"close","referencia":"${referencia}","pruebaCierre":"${pruebaCierre}"}`)).estado, 'ok')
})
