/**
 * PA-01 (AM-01). El servidor intermediario cambia, después del compromiso, cualquiera de las
 * claves públicas de B, incluida la de firma de ella.
 * Resultado exigido: A detecta que no coinciden con el compromiso y aborta.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { aleatorios } from '../protocolo/codificacion.js'
import { LONGITUD_RANURA, codificarPublicas, completarEmparejamiento, crearParticipante, prepararCompromiso, verificarCompromiso } from '../protocolo/emparejamiento.js'

for (const campo of ['intercambio', 'cierre', 'firma', 'escritura']) {
  test(`PA-01: cambiar la clave «${campo}» de B tras el compromiso se detecta`, async () => {
    const ella = await crearParticipante('ella') // aquí ella es la invitada (B)
    const ranura = aleatorios(LONGITUD_RANURA)
    const { compromiso, nonce } = await prepararCompromiso(ella, ranura)

    const intrusa = await crearParticipante('ella')
    const sustituidas = codificarPublicas({ ...ella.publicas, [campo]: intrusa.publicas[campo] })
    assert.equal(await verificarCompromiso({ compromiso, ranura, publicasB: sustituidas, nonceB: nonce }), false)
  })
}

test('PA-01: cambiar el nonce o la ranura tras el compromiso también se detecta', async () => {
  const el = await crearParticipante('el')
  const ranura = aleatorios(LONGITUD_RANURA)
  const { compromiso, nonce, publicas } = await prepararCompromiso(el, ranura)
  assert.equal(await verificarCompromiso({ compromiso, ranura, publicasB: publicas, nonceB: nonce }), true)
  assert.equal(await verificarCompromiso({ compromiso, ranura, publicasB: publicas, nonceB: aleatorios(32) }), false)
  assert.equal(await verificarCompromiso({ compromiso, ranura: aleatorios(LONGITUD_RANURA), publicasB: publicas, nonceB: nonce }), false)
})

test('PA-01: la app que invita no puede completar el emparejamiento sin un compromiso válido', async () => {
  const ella = await crearParticipante('ella')
  const el = await crearParticipante('el')
  const ranura = aleatorios(LONGITUD_RANURA)
  const { compromiso, nonce, publicas } = await prepararCompromiso(el, ranura)
  const base = { participante: ella, soyInvitante: true, ranura, nonceB: nonce }

  await assert.rejects(completarEmparejamiento({ ...base, publicasOtro: publicas }), /compromiso/)
  const intruso = await crearParticipante('el')
  await assert.rejects(completarEmparejamiento({ ...base, publicasOtro: codificarPublicas(intruso.publicas), compromiso }), /compromiso/)
  const bien = await completarEmparejamiento({ ...base, publicasOtro: publicas, compromiso })
  assert.match(bien.codigo, /^\d{6}$/)
})
