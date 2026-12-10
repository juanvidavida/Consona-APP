/**
 * PA-01 y PA-02 de extremo a extremo (AM-01, CON-030 §5.2), con las dos apps y
 * un servidor intermediario que altera el emparejamiento (`alterarEmparejamiento`).
 *
 * Resultado exigido: cada app fija lo que recibe antes de enviar lo que depende
 * de ello, y no lo vuelve a leer. Si el servidor intermediario responde «error» después de un
 * envío, la sesión termina y cuenta como fallo (H-07). Si solo se pierde la
 * respuesta, el reintento reenvía los mismos bytes y el emparejamiento sigue
 * con los valores fijados. Dos llamadas a la vez a avanzar() hacen una sola
 * consulta.
 *
 * Prototipo con datos sintéticos (CON-030_PLAN_PROTOTIPO.md). No habilita datos reales.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { aBase64url, aleatorios } from '../protocolo/codificacion.js'
import { codificarPublicas, crearParticipante } from '../protocolo/emparejamiento.js'
import { mundo } from './ayudas-rele.js'

/** Ella invita y él se une; ella ya ha enviado sus claves. */
async function hastaClavesDeElla(m) {
  const sElla = m.ella.nuevaSesion()
  const sEl = m.el.nuevaSesion()
  await sEl.unirse(await sElla.invitar())
  assert.equal(await sElla.avanzar(), 'esperando-revelacion')
  return { sElla, sEl }
}

/** Claves públicas de otra app «ella», en base64url, como las pondría el servidor intermediario. */
async function clavesAjenas() {
  return aBase64url(codificarPublicas((await crearParticipante('ella')).publicas))
}

test('PA-01 con el servidor intermediario: tras un «error» después de revelar, la app invitada no acepta otras claves', async () => {
  const m = await mundo()
  const { sEl } = await hastaClavesDeElla(m)
  const ajenas = await clavesAjenas()
  let revelaciones = 0
  m.malicioso.modos.alterarEmparejamiento = (op, _peticion, datos) => {
    if (op === 'pair_reveal' && revelaciones++ === 0) return { estado: 'error' }
    if (op === 'pair_poll' && revelaciones > 0) return { ...datos, publicasA: ajenas }
    return undefined
  }

  await assert.rejects(sEl.avanzar())
  await assert.rejects(sEl.avanzar(), /ha fallado/)
  assert.equal(sEl.codigo, null)
  assert.equal(m.el.sesion, null, 'la sesión fallida ya cuenta como intento (H-07)')
})

test('PA-01 con el servidor intermediario: si se pierde la respuesta a la revelación, el reintento sigue con las claves ya fijadas', async () => {
  const m = await mundo()
  const { sElla, sEl } = await hastaClavesDeElla(m)
  const ajenas = await clavesAjenas()

  m.malicioso.modos.perderRespuestas.add('pair_reveal')
  await assert.rejects(sEl.avanzar(), /Respuesta perdida/)
  m.malicioso.modos.perderRespuestas.clear()

  // Aunque el servidor intermediario sirva ahora otras claves, el reintento no vuelve a leerlas
  m.malicioso.modos.alterarEmparejamiento = (op, _peticion, datos) => (op === 'pair_poll' ? { ...datos, publicasA: ajenas } : undefined)
  assert.equal(await sEl.avanzar(), 'codigo')
  m.malicioso.modos.alterarEmparejamiento = null

  assert.equal(await sElla.avanzar(), 'codigo')
  assert.equal(sEl.codigo, sElla.codigo)
})

test('PA-02 con el servidor intermediario: tras un «error» después de enviar sus claves, la app que invita no acepta otro compromiso', async () => {
  const m = await mundo()
  const sElla = m.ella.nuevaSesion()
  const sEl = m.el.nuevaSesion()
  await sEl.unirse(await sElla.invitar())
  let envios = 0
  m.malicioso.modos.alterarEmparejamiento = (op, _peticion, datos) => {
    if (op === 'pair_key' && envios++ === 0) return { estado: 'error' }
    if (op === 'pair_poll' && envios > 0) return { ...datos, compromiso: aBase64url(aleatorios(32)) }
    return undefined
  }

  await assert.rejects(sElla.avanzar())
  await assert.rejects(sElla.avanzar(), /ha fallado/)
  assert.equal(sElla.codigo, null)
  assert.equal(m.ella.sesion, null, 'la sesión fallida ya cuenta como intento (H-07)')
})

test('PA-01 con el servidor intermediario: dos llamadas a la vez en la app invitada hacen una sola consulta', async () => {
  const m = await mundo()
  const { sElla, sEl } = await hastaClavesDeElla(m)
  const ajenas = await clavesAjenas()
  let consultas = 0
  m.malicioso.modos.alterarEmparejamiento = (op, _peticion, datos) => {
    if (op !== 'pair_poll') return undefined
    return consultas++ === 0 ? undefined : { ...datos, publicasA: ajenas }
  }

  const pasos = await Promise.all([sEl.avanzar(), sEl.avanzar()])
  m.malicioso.modos.alterarEmparejamiento = null
  assert.equal(consultas, 1)
  assert.deepEqual(pasos, ['codigo', 'codigo'])

  assert.equal(await sElla.avanzar(), 'codigo')
  assert.equal(sEl.codigo, sElla.codigo)
})

test('PA-02 con el servidor intermediario: dos llamadas a la vez en la app que invita hacen una sola consulta', async () => {
  const m = await mundo()
  const sElla = m.ella.nuevaSesion()
  const sEl = m.el.nuevaSesion()
  await sEl.unirse(await sElla.invitar())
  let consultas = 0
  m.malicioso.modos.alterarEmparejamiento = (op, _peticion, datos) => {
    if (op !== 'pair_poll') return undefined
    return consultas++ === 0 ? undefined : { ...datos, compromiso: aBase64url(aleatorios(32)) }
  }

  const pasos = await Promise.all([sElla.avanzar(), sElla.avanzar()])
  m.malicioso.modos.alterarEmparejamiento = null
  assert.equal(consultas, 1)
  assert.deepEqual(pasos, ['esperando-revelacion', 'esperando-revelacion'])

  assert.equal(await sEl.avanzar(), 'codigo')
  assert.equal(await sElla.avanzar(), 'codigo')
  assert.equal(sEl.codigo, sElla.codigo)
})
