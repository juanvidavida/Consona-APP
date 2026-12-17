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

import { MAX_SALTO } from '../protocolo/claves.js'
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

  // Un sobre al día (D2, parte 1): el reloj vuelve al día anterior, así que es otro día y envía
  const r = await m.ella.abrir(AHORA - MS_DIA)
  assert.equal(r.enviado, true, 'no se bloquea: una retirada parcial tiene que poder llegar')
  assert.equal(m.ella.indicador().relojDudoso, true)

  await m.ella.abrir(AHORA + MS_DIA)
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

// --- Reloj de él adelantado y salto máximo: fallan en el sentido prudente (revisión del 08-12) ---

test('Reloj de él adelantado una sola vez: su app no muestra nada hasta que la hora real alcanza esa fecha', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(m.reloj.ahora)
  assert.equal((await m.el.abrir(m.reloj.ahora)).vista, 'mostrando')
  // Una sola apertura con el reloj un año adelantado
  const adelantado = m.reloj.ahora + 365 * MS_DIA
  await m.el.abrir(adelantado)
  // De vuelta a la hora real, ella sigue enviando cada 30 días, y la app de él no muestra nada
  for (m.reloj.avanzar(30); m.reloj.ahora < adelantado; m.reloj.avanzar(30)) {
    await m.ella.abrir(m.reloj.ahora)
    assert.notEqual((await m.el.abrir(m.reloj.ahora)).vista, 'mostrando', 'no muestra nada hasta alcanzar esa fecha')
    assert.ok(m.ella.indicador().hasta, 'la app de ella sigue dando la fecha: no puede saberlo')
  }
  // Cuando la hora real alcanza la fecha que vio, vuelve a mostrar
  await m.ella.abrir(m.reloj.ahora)
  assert.equal((await m.el.abrir(m.reloj.ahora)).vista, 'mostrando')
})

test('Salto máximo: un sobre más de 10 000 números por delante del último aceptado se descarta', async () => {
  const v = await vinculo()
  const primero = (await v.emisor.emitir({ alcances: ALCANCES_MINIMOS, ahora: AHORA })).sobre
  let estado = (await aceptarSobre(v.lector, primero, { referencia: v.referencia, publicaFirma: v.publicaFirma, ahoraMs: AHORA })).estado
  // Ella emite 10 001 sobres sin que él lea ninguno. Basta con adelantar el número: la app de
  // él descarta el sobre por el salto antes de derivar ninguna clave
  v.emisor.estado = { ...v.emisor.estado, numero: v.emisor.estado.numero + MAX_SALTO }
  const lejano = (await v.emisor.emitir({ alcances: ALCANCES_MINIMOS, ahora: AHORA })).sobre
  const r = await aceptarSobre(estado, lejano, { referencia: v.referencia, publicaFirma: v.publicaFirma, ahoraMs: AHORA })
  assert.equal(r.aceptado, false)
  assert.equal(r.motivo, 'salto-excesivo')
  estado = r.estado
  assert.equal(vistaActual(estado, AHORA).vista, 'mostrando', 'sigue mostrando el último que aceptó, hasta su vigencia')
})

// --- Reloj que no es un número (revisión del 08-12) ---

test('Un reloj que no es un número finito no da nada por bueno ni estropea la fecha más alta vista', async () => {
  const fechas = { emision: new Date(AHORA).toISOString(), vigencia: new Date(AHORA + VIGENCIA_DIAS * MS_DIA).toISOString() }
  for (const ahoraMs of [NaN, Infinity, -Infinity, undefined, '1000']) {
    assert.deepEqual(evaluarEmision({ ...fechas, ahoraMs }), { coherente: false, motivo: 'reloj-no-valido' }, String(ahoraMs))
    assert.deepEqual(evaluarVigencia({ vigencia: fechas.vigencia, ahoraMs, maxVistoMs: AHORA }), { vigente: false, motivo: 'reloj-no-valido', maxVistoMs: AHORA })
  }
  // Con la app: un sobre recibido con el reloj roto se descarta, y con el reloj bien se acepta después
  const v = await vinculo()
  const { sobre } = await v.emisor.emitir({ alcances: ALCANCES_MINIMOS, ahora: AHORA })
  const roto = await aceptarSobre(v.lector, sobre, { referencia: v.referencia, publicaFirma: v.publicaFirma, ahoraMs: NaN })
  assert.equal(roto.aceptado, false)
  assert.equal(roto.motivo, 'reloj-no-valido')
  const bien = await aceptarSobre(roto.estado, sobre, { referencia: v.referencia, publicaFirma: v.publicaFirma, ahoraMs: AHORA })
  assert.equal(bien.aceptado, true)
  // Con el reloj roto no se muestra nada y el resultado se borra, como al caducar (falla en el sentido prudente),
  // pero la fecha más alta vista no se estropea: el siguiente sobre, con el reloj bien, se muestra
  const vista = vistaActual(bien.estado, NaN)
  assert.equal(vista.vista, 'neutro')
  assert.equal(vista.estado.maxVistoMs, AHORA)
  const siguiente = (await v.emisor.emitir({ alcances: ALCANCES_MINIMOS, ahora: AHORA })).sobre
  const otraVez = await aceptarSobre(vista.estado, siguiente, { referencia: v.referencia, publicaFirma: v.publicaFirma, ahoraMs: AHORA })
  assert.equal(otraVez.aceptado, true)
  assert.equal(vistaActual(otraVez.estado, AHORA).vista, 'mostrando')
})
