/**
 * PA-33 (AM-40, H-03) y PA-29 (AM-35, D-11), la parte sin servidor intermediario.
 *
 * PA-33: él atrasa el reloj del móvil por debajo de la fecha más alta vista.
 * Resultado exigido: la app da la vigencia por cumplida.
 *
 * PA-29: sin poder consultar el buzón, al llegar la fecha de vigencia del
 * último sobre la app pasa al estado neutro y borra el resultado; antes, lo
 * muestra.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { aceptarSobre, vistaActual } from '../protocolo/lector.js'
import { VIGENCIA_DIAS } from '../protocolo/vigencia.js'
import { AHORA, ALCANCES_MINIMOS, MS_DIA, vinculo } from './ayudas.js'

async function aceptado() {
  const v = await vinculo()
  const { sobre } = await v.emisor.emitir({ alcances: ALCANCES_MINIMOS, ahora: AHORA })
  const r = await aceptarSobre(v.lector, sobre, { referencia: v.referencia, publicaFirma: v.publicaFirma, ahoraMs: AHORA })
  assert.equal(r.aceptado, true)
  return r.estado
}

// La emisión lleva solo el día (D2, parte 1): la vigencia cuenta desde el inicio de ese día
const INICIO_DEL_DIA = Math.floor(AHORA / MS_DIA) * MS_DIA

test('PA-29: se muestra mientras está vigente y pasa a neutro al cumplirse, sin red', async () => {
  let estado = await aceptado()
  const casiAlFinal = vistaActual(estado, INICIO_DEL_DIA + VIGENCIA_DIAS * MS_DIA - 1)
  assert.equal(casiAlFinal.vista, 'mostrando')
  estado = casiAlFinal.estado

  const cumplida = vistaActual(estado, INICIO_DEL_DIA + VIGENCIA_DIAS * MS_DIA)
  assert.equal(cumplida.vista, 'neutro')
  assert.equal(cumplida.alcances, null)
  assert.equal(cumplida.estado.contenido, null, 'el resultado se borra')
})

test('PA-33: atrasar el reloj por debajo de la fecha más alta vista da la vigencia por cumplida', async () => {
  let estado = await aceptado()
  estado = vistaActual(estado, AHORA + 10 * MS_DIA).estado // la app ha visto el día 10
  const atrasado = vistaActual(estado, AHORA + 2 * MS_DIA)
  assert.equal(atrasado.vista, 'neutro')
  assert.equal(atrasado.estado.contenido, null)
})

test('PA-33: un sobre recibido con el reloj atrasado tampoco se acepta', async () => {
  const v = await vinculo()
  const primero = (await v.emisor.emitir({ alcances: ALCANCES_MINIMOS, ahora: AHORA })).sobre
  const segundo = (await v.emisor.emitir({ alcances: ALCANCES_MINIMOS, ahora: AHORA })).sobre
  const opciones = { referencia: v.referencia, publicaFirma: v.publicaFirma }
  const r1 = await aceptarSobre(v.lector, primero, { ...opciones, ahoraMs: AHORA + 5 * MS_DIA })
  const r2 = await aceptarSobre(r1.estado, segundo, { ...opciones, ahoraMs: AHORA + 1 * MS_DIA })
  assert.deepEqual([r2.aceptado, r2.motivo], [false, 'reloj-atrasado'])
})

test('PA-29: tras caducar, sigue en neutro (no vuelve a «sin datos») hasta que llega un sobre nuevo', async () => {
  const v = await vinculo()
  const opciones = { referencia: v.referencia, publicaFirma: v.publicaFirma }
  const primero = await aceptarSobre(v.lector, (await v.emisor.emitir({ alcances: ALCANCES_MINIMOS, ahora: AHORA })).sobre, { ...opciones, ahoraMs: AHORA })
  const caducado = vistaActual(primero.estado, AHORA + 31 * MS_DIA)
  assert.equal(caducado.vista, 'neutro')
  assert.equal(vistaActual(caducado.estado, AHORA + 32 * MS_DIA).vista, 'neutro')

  const nuevo = (await v.emisor.emitir({ alcances: ALCANCES_MINIMOS, ahora: AHORA + 32 * MS_DIA })).sobre
  const r = await aceptarSobre(caducado.estado, nuevo, { ...opciones, ahoraMs: AHORA + 32 * MS_DIA })
  assert.equal(r.aceptado, true)
  assert.equal(vistaActual(r.estado, AHORA + 32 * MS_DIA).vista, 'mostrando')
})
