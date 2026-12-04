/**
 * RC-05 y RC-06 (revisión del código del 04-12, aprobadas el mismo día).
 *
 * RC-05: la app de él solo acepta un sobre si su vigencia es exactamente la
 * emisión más 30 días y la emisión no va más de 24 horas por delante de su
 * reloj. Así un reloj adelantado en el móvil de ella, o atrasado en el de él
 * antes de recibir nada, no alarga la cota de 30 días más que ese margen. La
 * app de ella avisa si su reloj ha ido hacia atrás, pero sigue enviando.
 *
 * RC-06: un retroceso del reloj de él de hasta 5 minutos no deja la vista en
 * neutro, y tampoco alarga nada.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { aceptarSobre, vistaActual } from '../protocolo/lector.js'
import { MARGEN_EMISION_MS, TOLERANCIA_RELOJ_MS, VIGENCIA_DIAS, evaluarEmision, evaluarVigencia } from '../protocolo/vigencia.js'
import { AHORA, ALCANCES_MINIMOS, MS_DIA, vinculo } from './ayudas.js'
import { mundoEmparejado } from './ayudas-rele.js'

const iso = (ms) => new Date(ms).toISOString()

test('RC-05: fechas incoherentes o emisión demasiado adelantada', () => {
  const emision = iso(AHORA)
  const vigencia = iso(AHORA + VIGENCIA_DIAS * MS_DIA)
  assert.equal(evaluarEmision({ emision, vigencia, ahoraMs: AHORA }).coherente, true)
  assert.equal(evaluarEmision({ emision, vigencia: iso(AHORA + 365 * MS_DIA), ahoraMs: AHORA }).motivo, 'fechas-incoherentes')
  assert.equal(evaluarEmision({ emision: 'ayer', vigencia, ahoraMs: AHORA }).motivo, 'fechas-incoherentes')
  assert.equal(evaluarEmision({ emision, vigencia, ahoraMs: AHORA - MARGEN_EMISION_MS }).coherente, true, 'justo en el margen')
  assert.equal(evaluarEmision({ emision, vigencia, ahoraMs: AHORA - MARGEN_EMISION_MS - 1 }).motivo, 'emision-futura')
})

test('RC-05: un sobre emitido con el reloj de ella dos días adelantado se descarta sin tocar el estado', async () => {
  const v = await vinculo()
  const opciones = { referencia: v.referencia, publicaFirma: v.publicaFirma, ahoraMs: AHORA }
  const { sobre } = await v.emisor.emitir({ alcances: ALCANCES_MINIMOS, ahora: AHORA + 2 * MS_DIA })
  const r = await aceptarSobre(v.lector, sobre, opciones)
  assert.deepEqual([r.aceptado, r.motivo], [false, 'emision-futura'])
  assert.equal(r.estado, v.lector)

  // Cuando el reloj de él llega a un día antes de esa emisión, ya entra
  const tarde = await aceptarSobre(v.lector, sobre, { ...opciones, ahoraMs: AHORA + MS_DIA })
  assert.equal(tarde.aceptado, true)
})

test('RC-05: con el reloj de él atrasado antes de recibir nada, la cota real se alarga como mucho 24 horas', async () => {
  const v = await vinculo()
  const opciones = { referencia: v.referencia, publicaFirma: v.publicaFirma }
  const { sobre } = await v.emisor.emitir({ alcances: ALCANCES_MINIMOS, ahora: AHORA })

  // Atrasado tres días: el sobre no entra
  assert.equal((await aceptarSobre(v.lector, sobre, { ...opciones, ahoraMs: AHORA - 3 * MS_DIA })).motivo, 'emision-futura')

  // Atrasado 20 horas: entra, y deja de verse cuando su reloj llega a la vigencia,
  // es decir, 20 horas reales después de la vigencia: dentro del margen
  const atraso = 20 * 3600 * 1000
  const r = await aceptarSobre(v.lector, sobre, { ...opciones, ahoraMs: AHORA - atraso })
  assert.equal(r.aceptado, true)
  const limiteReal = AHORA + VIGENCIA_DIAS * MS_DIA
  assert.equal(vistaActual(r.estado, limiteReal - atraso - 1).vista, 'mostrando')
  assert.equal(vistaActual(r.estado, limiteReal - atraso + atraso).vista, 'neutro')
})

test('RC-05: la app de ella avisa si su reloj va hacia atrás, pero sigue enviando', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(AHORA)
  assert.equal(m.ella.indicador().relojDudoso, undefined)

  const r = await m.ella.abrir(AHORA - 10 * 60 * 1000)
  assert.equal(r.enviado, true, 'no se bloquea: una retirada parcial tiene que poder llegar')
  assert.equal(m.ella.indicador().relojDudoso, true)

  await m.ella.abrir(AHORA + 60 * 60 * 1000)
  assert.equal(m.ella.indicador().relojDudoso, undefined, 'con la hora otra vez por delante, el aviso desaparece')
})

test('RC-06: un retroceso de hasta 5 minutos no deja la vista en neutro; uno mayor, sí', async () => {
  const v = await vinculo()
  const { sobre } = await v.emisor.emitir({ alcances: ALCANCES_MINIMOS, ahora: AHORA })
  const r = await aceptarSobre(v.lector, sobre, { referencia: v.referencia, publicaFirma: v.publicaFirma, ahoraMs: AHORA + 60_000 })
  assert.equal(vistaActual(r.estado, AHORA + 60_000 - TOLERANCIA_RELOJ_MS).vista, 'mostrando')
  assert.equal(vistaActual(r.estado, AHORA + 60_000 - TOLERANCIA_RELOJ_MS - 1).vista, 'neutro')
})

test('RC-06: retrasar el reloj dentro de la tolerancia no alarga la vigencia', () => {
  const vigencia = iso(AHORA)
  // Ya vio la hora de la vigencia; atrasar 2 minutos no la devuelve
  const r = evaluarVigencia({ vigencia, ahoraMs: AHORA - 2 * 60_000, maxVistoMs: AHORA })
  assert.deepEqual([r.vigente, r.motivo], [false, 'caducada'])
  assert.equal(r.maxVistoMs, AHORA, 'la fecha más alta vista no baja')
})
