/**
 * PA-03 (AM-02, AM-23): confirmar el código sin una aserción válida se rechaza,
 * y la app de él no tiene ninguna forma de confirmar ni consentir por ella.
 *
 * PA-20 (AM-23, AM-51): con aserciones inválidas (ninguna, otro desafío, otro
 * origen, otro identificador de sitio, otra credencial, sin verificación del
 * usuario, firma alterada), se rechazan confirmar una regla, cambiar lo que
 * comparte, borrar una regla y borrar todo (US-07). Dejar de compartir funciona
 * sin aserción (D-15).
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { AppEl } from '../apps-simuladas/app-el.js'
import { ErrorDesbloqueo } from '../apps-simuladas/desbloqueo.js'
import { AHORA, mundo, mundoEmparejado } from './ayudas-rele.js'

const ALTERACIONES = ['cancelar', 'desafio', 'origen', 'rp', 'credencial', 'sin-uv', 'firma']

test('PA-03: sin una aserción válida, ella no puede confirmar el código del emparejamiento', async () => {
  const m = await mundo()
  const sElla = m.ella.nuevaSesion()
  const sEl = m.el.nuevaSesion()
  await sEl.unirse(await sElla.invitar())
  await sElla.avanzar()
  await sEl.avanzar()
  await sElla.avanzar()
  m.ella.desbloqueo.autenticador.alteracion = 'sin-uv'
  await assert.rejects(m.ella.confirmarCodigo(), ErrorDesbloqueo)
  assert.equal(sElla.paso, 'codigo', 'no se ha confirmado')
})

test('PA-03: la app de él no tiene ninguna acción para confirmar el código por ella ni para consentir', () => {
  const acciones = Object.getOwnPropertyNames(AppEl.prototype)
  for (const prohibida of ['confirmarCodigo', 'compartir', 'registrarRegla', 'borrarRegla', 'declararDuraciones', 'dejarDeCompartir']) {
    assert.equal(acciones.includes(prohibida), false, prohibida)
  }
})

for (const alteracion of ALTERACIONES) {
  test(`PA-20: con la aserción «${alteracion}», se rechazan las acciones sensibles`, async () => {
    const m = await mundoEmparejado()
    const antes = structuredClone(m.ella.datos)
    const registro = structuredClone(m.ella.registro)
    const estado = m.ella.d.estado
    m.ella.desbloqueo.autenticador.alteracion = alteracion

    await assert.rejects(m.ella.registrarRegla({ inicio: '2001-03-01' }), ErrorDesbloqueo)
    await assert.rejects(m.ella.compartir({ compartidos: { fase: true, calendario: true } }), ErrorDesbloqueo)
    await assert.rejects(m.ella.borrarRegla(antes.reglas[0].inicio), ErrorDesbloqueo)
    await assert.rejects(m.ella.borrarTodo(), ErrorDesbloqueo)
    assert.deepEqual(m.ella.datos, antes, 'nada ha cambiado')
    assert.deepEqual(m.ella.registro, registro, 'el registro de cambios sigue entero')
    assert.equal(m.ella.d.estado, estado, 'el vínculo sigue igual')
  })
}

test('PA-20 y D-15: dejar de compartir funciona aunque la passkey no sirva', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(AHORA)
  m.ella.desbloqueo.autenticador.alteracion = 'cancelar'
  assert.deepEqual(await m.ella.dejarDeCompartir(), { enviado: true })
  assert.equal(m.ella.d.estado, 'sin_vinculo')
})

test('PA-20: él necesita su passkey para cerrar el vínculo', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(AHORA)
  await m.el.abrir(AHORA)
  m.el.desbloqueo.autenticador.alteracion = 'firma'
  await assert.rejects(m.el.cerrar(), ErrorDesbloqueo)
  assert.equal(m.el.d.estado, 'mostrando')
})

test('PA-20: con una aserción válida, las acciones sensibles sí funcionan', async () => {
  const m = await mundoEmparejado()
  await m.ella.registrarRegla({ inicio: '2001-03-01', duracion: 4 })
  assert.ok(m.ella.datos.reglas.some((r) => r.inicio === '2001-03-01'))
  await m.ella.borrarRegla('2001-03-01')
  assert.equal(m.ella.datos.reglas.some((r) => r.inicio === '2001-03-01'), false)
})
