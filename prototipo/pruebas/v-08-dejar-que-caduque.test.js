/**
 * V-08 (CON-013, revisión de la persona experta del 17-12): dos formas de dejar de compartir.
 * «Dejar de compartir ya» es el cierre de siempre (M-05, PA-40). Estas pruebas son de la otra,
 * «dejar que caduque»: una pausa sin passkey en la que no sale ningún envío más, salvo una
 * retirada; él ve lo último hasta su vigencia y después, nada. Ella sigue apuntando. Reanudar
 * pide passkey. Tras 90 días sin envíos, el vínculo queda cerrado.
 *
 * Solo datos sintéticos.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { aBase64url } from '../protocolo/codificacion.js'
import { AHORA, MS_DIA, mundoEmparejado } from './ayudas-rele.js'

const buzon = (m, referencia = m.ella.d.referencia) => m.rele.buzones.get(aBase64url(referencia))
/** Pone el reloj de todo el mundo de prueba en `t` y lo devuelve. */
const en = (m, t) => {
  m.reloj.ahora = t
  return t
}

test('V-08: dejar que caduque no pide passkey, no envía nada más y el indicador lo dice', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(AHORA)
  const hasta = m.ella.indicador().hasta

  m.ella.desbloqueo.autenticador.alteracion = 'cancelar' // cualquier passkey fallaría
  assert.deepEqual(m.ella.dejarQueCaduque(), { pausado: true, hasta })
  assert.equal(m.ella.d.estado, 'compartiendo', 'el vínculo sigue')
  assert.equal(m.ella.indicador().pausado, true)
  assert.equal(m.ella.indicador().hasta, hasta, '«tu pareja ve lo último hasta el {fecha}»')
  assert.equal(m.ella.cambiosRecientes()[0].tipo, 'pausa')

  for (let d = 1; d <= 5; d++) assert.deepEqual(await m.ella.abrir(en(m, AHORA + d * MS_DIA)), { enviado: false, pausado: true })
  assert.equal(buzon(m).ultimoNumero, 1, 'el servidor intermediario no recibe nada más')
})

test('V-08: él sigue viendo lo último hasta la vigencia; después, nada', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(AHORA)
  await m.el.abrir(AHORA)
  m.ella.dejarQueCaduque()

  const vigencia = Date.parse(m.ella.indicador().hasta)
  assert.equal((await m.el.abrir(en(m, vigencia - MS_DIA))).vista, 'mostrando')
  assert.equal((await m.ella.abrir(en(m, vigencia - MS_DIA))).pausado, true)
  assert.equal((await m.el.abrir(en(m, vigencia))).vista, 'neutro', '«No hay datos para mostrar»')
})

test('V-08: en pausa ella sigue apuntando, y a él no le llega', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(AHORA)
  m.ella.dejarQueCaduque()
  await m.ella.registrarRegla({ inicio: '2001-03-01', duracion: 5 })
  assert.equal(m.ella.datos.reglas.at(-1).inicio, '2001-03-01')
  await m.ella.abrir(en(m, AHORA + MS_DIA))
  assert.equal(buzon(m).ultimoNumero, 1)
  assert.notEqual(m.el.d.lector.contenido?.alcances?.fase?.dias?.[0]?.fase, 'menstruacion')
})

test('V-08: una retirada sale aunque esté en pausa: él no sigue viendo lo que ella quitó', async () => {
  const m = await mundoEmparejado()
  await m.ella.compartir({ compartidos: { fase: true, calendario: true } })
  await m.ella.abrir(AHORA)
  await m.el.abrir(AHORA)
  assert.ok(m.el.d.lector.contenido.alcances.calendario)

  m.ella.dejarQueCaduque()
  const r = await m.ella.compartir({ compartidos: { fase: true } })
  assert.equal(r.enviado, true)
  assert.deepEqual(Object.keys((await m.el.abrir(AHORA)).alcances), ['fase'])
  assert.equal(m.ella.indicador().pausado, true, 'sigue en pausa')
  assert.deepEqual(await m.ella.abrir(en(m, AHORA + MS_DIA)), { enviado: false, pausado: true })
})

test('V-08: reanudar pide passkey y envía al momento, aunque hoy ya hubiera salido un sobre', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(AHORA)
  m.ella.dejarQueCaduque()

  m.ella.desbloqueo.autenticador.alteracion = 'cancelar'
  await assert.rejects(m.ella.reanudar())
  assert.equal(m.ella.indicador().pausado, true, 'sin passkey, sigue en pausa')

  m.ella.desbloqueo.autenticador.alteracion = null
  assert.deepEqual(await m.ella.reanudar(), { enviado: true, numero: 2 })
  assert.equal(m.ella.indicador().pausado, undefined)
  assert.equal(m.ella.cambiosRecientes()[0].tipo, 'reanuda')
  await m.el.abrir(AHORA)
  assert.equal(m.el.d.lector.ultimoNumero, 2)
})

test('V-08: desde la pausa, «dejar de compartir ya» cierra el vínculo y él lo borra todo', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(AHORA)
  await m.el.abrir(AHORA)
  m.ella.dejarQueCaduque()
  assert.deepEqual(await m.ella.dejarDeCompartir(), { enviado: true })
  assert.equal(m.ella.d.estado, 'sin_vinculo')
  assert.equal((await m.el.abrir(AHORA)).vista, 'sin-vinculo')
})

test('V-08: una pausa de más de 90 días cierra el vínculo; al reanudar, ella lo ve', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(AHORA)
  const referencia = m.ella.d.referencia
  m.ella.dejarQueCaduque()

  en(m, AHORA + 91 * MS_DIA)
  m.rele.mantenimiento()
  assert.equal(buzon(m, referencia), undefined, 'el servidor intermediario borra el buzón por inactividad')

  assert.deepEqual(await m.ella.reanudar(), { enviado: false, cerrado: true })
  assert.equal(m.ella.d.estado, 'sin_vinculo')
  assert.ok(m.ella.datos.reglas.length > 0, 'conserva sus datos')
})
