/**
 * US-02, US-08 y US-12 (revisión del 08-12; D2, parte 1, decidida el 17-12): él no sabe a qué
 * hora ni cuántas veces abre ella su app.
 *
 * - Un sobre al día como máximo: lo que ella cambie después va en el sobre del día siguiente,
 *   para que un segundo envío no delate un cambio (AM-09).
 * - La fecha de emisión lleva solo el día.
 * - El servidor intermediario publica a las 01:01 peninsulares; hasta entonces, el sobre
 *   queda pendiente y él sigue viendo el anterior.
 * - Dejar de compartir un alcance no espera: sale al momento y se publica al momento.
 * - Si ella cierra antes de las 01:01, el sobre pendiente no le llega nunca a él (US-12).
 *
 * Solo datos sintéticos.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { aBase64url } from '../protocolo/codificacion.js'
import { leerCabecera } from '../protocolo/sobre.js'
import { diaPublicacion, instantePublicacion } from '../rele-simulado/publicacion.js'
import { AHORA, MS_DIA, mundoEmparejado } from './ayudas-rele.js'

const HORA = 3_600_000
const buzon = (m) => m.rele.buzones.get(aBase64url(m.ella.d.referencia))
/** Pone el reloj de todo el mundo de prueba (también el del servidor intermediario) en `t`. */
const en = (m, t) => {
  m.reloj.ahora = t
  return t
}

// --- La hora de publicación ---------------------------------------------------

test('Publicación: 01:01 peninsulares en invierno (UTC+1) y en verano (UTC+2)', () => {
  assert.equal(new Date(instantePublicacion('2001-03-02')).toISOString(), '2001-03-02T00:01:00.000Z')
  assert.equal(new Date(instantePublicacion('2001-07-02')).toISOString(), '2001-07-01T23:01:00.000Z')
})

test('Publicación: los días del cambio de hora, las 01:01 existen y ocurren una sola vez', () => {
  // Último domingo de marzo (de 02:00 se pasa a 03:00) y de octubre (de 03:00 se vuelve a 02:00)
  assert.equal(new Date(instantePublicacion('2027-03-28')).toISOString(), '2027-03-28T00:01:00.000Z')
  assert.equal(new Date(instantePublicacion('2026-10-25')).toISOString(), '2026-10-24T23:01:00.000Z')
})

test('Publicación: un sobre que llega antes de las 01:01 sale ese día; después, al día siguiente', () => {
  const unaYCero = instantePublicacion('2001-03-02')
  assert.equal(diaPublicacion(unaYCero - 60_000), '2001-03-02')
  assert.equal(diaPublicacion(unaYCero), '2001-03-03')
  assert.equal(diaPublicacion(AHORA), '2001-03-02', 'a las 11:00 del 1 de marzo, se publica el 2 a las 01:01')
})

// --- Un sobre al día ----------------------------------------------------------

test('US-02: dos aperturas el mismo día envían un solo sobre; el cambio va en el de mañana', async () => {
  const m = await mundoEmparejado()
  assert.deepEqual(await m.ella.abrir(AHORA), { enviado: true, numero: 1 })

  // Ella apunta una regla nueva por la tarde: hoy no sale nada más
  await m.ella.registrarRegla({ inicio: '2001-03-01', duracion: 5 })
  assert.deepEqual(await m.ella.abrir(AHORA + 8 * HORA), { enviado: false, yaEnviadoHoy: true })
  assert.equal(buzon(m).ultimoNumero, 1, 'el servidor intermediario recibe un solo envío ese día')

  // Mañana, el primer envío ya lleva la regla
  assert.deepEqual(await m.ella.abrir(AHORA + MS_DIA), { enviado: true, numero: 2 })
  await m.el.abrir(AHORA + MS_DIA)
  assert.equal(m.el.d.lector.ultimoNumero, 2)
  assert.equal(m.el.d.lector.contenido.alcances.fase.dias[0].fase, 'menstruacion', 'él ve la regla que apuntó ayer')
})

test('US-02: si el envío del día no llegó, la siguiente apertura lo repite', async () => {
  const m = await mundoEmparejado()
  m.malicioso.modos.inaccesible = true
  assert.deepEqual(await m.ella.abrir(AHORA), { enviado: false, numero: 1 })
  m.malicioso.modos.inaccesible = false
  assert.deepEqual(await m.ella.abrir(AHORA + HORA), { enviado: true, numero: 2 })
})

test('US-08: la fecha de emisión lleva solo el día, sin la hora a la que ella abrió la app', async () => {
  for (const hora of [0, 7, 13, 23]) {
    const m = await mundoEmparejado()
    const momento = Date.parse('2001-03-01T00:00:00.000Z') + hora * HORA + 17 * 60_000
    await m.ella.abrir(momento)
    await m.el.abrir(momento)
    assert.equal(m.el.d.lector.contenido.emision, '2001-03-01T00:00:00.000Z', `a las ${hora}:17`)
    assert.equal(m.el.d.lector.contenido.vigencia, '2001-03-31T00:00:00.000Z')
  }
})

// --- Publicación a las 01:01 --------------------------------------------------

test('US-02: hasta las 01:01, él sigue viendo el sobre anterior; después, el nuevo', async () => {
  const m = await mundoEmparejado({ publicarAlMomento: false })
  await m.ella.abrir(en(m, AHORA))
  assert.equal((await m.el.abrir(en(m, AHORA + HORA))).vista, 'sin-datos', 'el primero aún no se ha publicado')

  const publicacion = instantePublicacion('2001-03-02')
  assert.equal((await m.el.abrir(en(m, publicacion - 60_000))).vista, 'sin-datos', 'a las 01:00, tampoco')
  assert.equal((await m.el.abrir(en(m, publicacion))).vista, 'mostrando', 'a las 01:01, sí')
  assert.equal(m.el.d.lector.ultimoNumero, 1)

  // El del día 2 espera a las 01:01 del día 3; mientras, él ve el del día 1
  await m.ella.abrir(en(m, AHORA + MS_DIA))
  await m.el.abrir(en(m, AHORA + MS_DIA + HORA))
  assert.equal(m.el.d.lector.ultimoNumero, 1)
  await m.el.abrir(en(m, instantePublicacion('2001-03-03')))
  assert.equal(m.el.d.lector.ultimoNumero, 2)
})

test('US-02: un sobre enviado a las 08:00 y otro a las 23:00 le llegan a él a la misma hora', async () => {
  const cuandoLoVe = async (hora) => {
    const m = await mundoEmparejado({ publicarAlMomento: false })
    const envio = Date.parse('2001-03-01T00:00:00.000Z') + (hora - 1) * HORA // hora peninsular, UTC+1
    await m.ella.abrir(en(m, envio))
    for (let t = envio; t < envio + 2 * MS_DIA; t += 60_000) {
      if ((await m.el.abrir(en(m, t))).vista === 'mostrando') return t
    }
    return null
  }
  const [manana, noche] = await Promise.all([cuandoLoVe(8), cuandoLoVe(23)])
  assert.equal(manana, instantePublicacion('2001-03-02'))
  assert.equal(noche, manana, 'él no distingue a qué hora lo envió ella')
})

test('US-08: el servidor intermediario guarda como mucho un sobre pendiente; uno más nuevo lo sustituye', async () => {
  const m = await mundoEmparejado({ publicarAlMomento: false })
  m.malicioso.modos.perderRespuestas.add('put_envelope')
  await m.ella.abrir(en(m, AHORA)) // llega, pero ella no se entera
  m.malicioso.modos.perderRespuestas.clear()
  await m.ella.abrir(en(m, AHORA + HORA)) // lo repite
  const b = buzon(m)
  assert.equal(leerCabecera(b.pendiente.sobre).numero, 2)
  assert.equal(b.pendiente.diaPublicacion, '2001-03-02')
  assert.equal(b.sobre, null, 'todavía no hay nada publicado')
})

// --- Retiradas, al momento ----------------------------------------------------

test('US-04: dejar de compartir un alcance sale al momento y él lo ve sin esperar a las 01:01', async () => {
  const m = await mundoEmparejado({ publicarAlMomento: false })
  await m.ella.compartir({ compartidos: { fase: true, calendario: true } })
  await m.ella.abrir(en(m, AHORA))
  const publicacion = instantePublicacion('2001-03-02')
  await m.el.abrir(en(m, publicacion))
  assert.ok(m.el.d.lector.contenido.alcances.calendario, 'él ve el calendario')

  // Ese mismo día ella ya envió; aun así, la retirada sale al momento
  const despues = publicacion + 9 * HORA
  await m.ella.abrir(en(m, despues))
  const r = await m.ella.compartir({ compartidos: { fase: true } })
  assert.equal(r.enviado, true)
  const vista = await m.el.abrir(en(m, despues + 60_000))
  assert.deepEqual(Object.keys(vista.alcances), ['fase'], 'el calendario desaparece al momento')
  assert.equal(buzon(m).pendiente, null, 'la retirada sustituye al pendiente')
})

test('US-04: una retirada sin conexión sale en la siguiente apertura, aunque ese día ya hubiera salido un sobre', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(AHORA)
  m.malicioso.modos.inaccesible = true
  const r = await m.ella.compartir({ compartidos: { fase: true } })
  assert.equal(r.enviado, false)
  assert.equal(m.ella.d.retiradaPendiente, true)
  m.malicioso.modos.inaccesible = false

  const otra = await m.ella.abrir(AHORA + HORA)
  assert.equal(otra.enviado, true, 'no espera a mañana')
  assert.equal(m.ella.d.retiradaPendiente, false)
  assert.deepEqual(Object.keys((await m.el.abrir(AHORA + HORA)).alcances), ['fase'])
})

test('Ampliar lo compartido no sale al momento: va en el sobre de mañana y se publica a las 01:01', async () => {
  const m = await mundoEmparejado({ publicarAlMomento: false })
  await m.ella.compartir({ compartidos: { fase: true } })
  await m.ella.abrir(en(m, AHORA))
  assert.equal(await m.ella.compartir({ compartidos: { fase: true, calendario: true } }), null, 'no envía nada')
  assert.equal(buzon(m).ultimoNumero, 1)
})

// --- US-12: abrir la app para dejar de compartir ------------------------------

test('US-12: si ella abre la app para dejar de compartir, el sobre de esa apertura no le llega a él', async () => {
  const m = await mundoEmparejado({ publicarAlMomento: false })
  await m.ella.abrir(en(m, AHORA))
  await m.el.abrir(en(m, instantePublicacion('2001-03-02')))
  assert.equal(m.el.d.lector.ultimoNumero, 1)

  // Al día siguiente ella abre la app (sale el sobre 2, pendiente) y deja de compartir
  const manana = AHORA + MS_DIA
  assert.deepEqual(await m.ella.abrir(en(m, manana)), { enviado: true, numero: 2 })
  const b = buzon(m)
  assert.equal(leerCabecera(b.pendiente.sobre).numero, 2)
  assert.deepEqual(await m.ella.dejarDeCompartir(), { enviado: true })
  assert.equal(b.pendiente, null, 'el cierre borra el pendiente')

  assert.equal((await m.el.abrir(en(m, manana + HORA))).vista, 'sin-vinculo')
  assert.equal(m.el.d.lector, undefined, 'él nunca recibió el sobre 2')
})
