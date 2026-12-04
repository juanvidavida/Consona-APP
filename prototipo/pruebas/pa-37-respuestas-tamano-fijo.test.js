/**
 * PA-37 (AM-09, H-09). Un buzón en cada estado posible: con sobre, vacío,
 * cerrado, inexistente; y un error.
 * Resultado exigido: todas las respuestas miden lo mismo.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { aleatorios } from '../protocolo/codificacion.js'
import { peticion } from '../rele-simulado/esquema.js'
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
