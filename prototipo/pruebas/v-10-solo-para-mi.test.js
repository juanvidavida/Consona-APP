/**
 * V-10 (CON-013, revisión de la persona experta del 17-12): registrar sin compartir. Una regla
 * «solo para mí» cuenta para la estimación de ella, pero no para lo que le llega a él: para él
 * es igual que si no la hubiera apuntado. La otra forma de V-10, la pausa, es V-08 (PA-53).
 *
 * Solo datos sintéticos.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { calcularAlcances } from '../protocolo/resultado.js'
import { AHORA, HOY, MS_DIA, mundoEmparejado, nuevaAppElla, reglasSinteticas } from './ayudas-rele.js'

const TODO = { fase: true, cuentaAtras: true, calendario: true }
const MANANA = AHORA + MS_DIA

/** Una pareja que comparte todo; `apunta` decide qué hace ella hoy antes de abrir su app. */
async function pareja(apunta) {
  const m = await mundoEmparejado()
  await m.ella.compartir({ compartidos: TODO })
  await apunta(m.ella)
  await m.ella.abrir(AHORA)
  await m.el.abrir(AHORA)
  return m
}

test('V-10: una regla «solo para mí» no cambia nada de lo que le llega a él: es como no apuntarla', async () => {
  const conPrivada = await pareja((ella) => ella.registrarRegla({ inicio: HOY, duracion: 4, soloParaMi: true }))
  const sinApuntar = await pareja(async () => {})
  assert.deepEqual(conPrivada.el.d.lector.contenido.alcances, sinApuntar.el.d.lector.contenido.alcances)
  assert.equal(JSON.stringify(conPrivada.el.d.lector.contenido).includes(`"inicio":"${HOY}"`), false)

  // Si la hubiera compartido, él la vería
  const compartida = await pareja((ella) => ella.registrarRegla({ inicio: HOY, duracion: 4 }))
  assert.notDeepEqual(compartida.el.d.lector.contenido.alcances, sinApuntar.el.d.lector.contenido.alcances)
})

test('V-10: ella la conserva, marcada, en su lista', async () => {
  const m = await pareja((ella) => ella.registrarRegla({ inicio: HOY, duracion: 4, soloParaMi: true }))
  assert.deepEqual(m.ella.datos.reglas.at(-1), { inicio: HOY, duracion: 4, soloParaMi: true })
})

test('V-10: calcularAlcances ignora las reglas «solo para mí»', () => {
  const reglas = reglasSinteticas()
  const con = calcularAlcances({ hoy: HOY, reglas: [...reglas, { inicio: HOY, duracion: 5, soloParaMi: true }], compartidos: TODO })
  assert.deepEqual(con, calcularAlcances({ hoy: HOY, reglas, compartidos: TODO }))
})

test('V-10: la vista previa tampoco la cuenta; si todas son «solo para mí», no hay ejemplo', async () => {
  const ella = await nuevaAppElla(null, () => AHORA)
  await ella.registrarRegla({ inicio: '2001-02-20', duracion: 5, soloParaMi: true })
  assert.deepEqual(ella.vistaPrevia({ compartidos: TODO, ahoraMs: AHORA }), { ejemplo: false, alcances: {} }, 'él no vería nada')
})

test('V-10: marcar como «solo para mí» una regla ya compartida le llega a él con el sobre de mañana', async () => {
  const m = await pareja(async () => {})
  const inicio = m.ella.datos.reglas.at(-1).inicio
  const anteriores = () => m.el.d.lector.contenido.alcances.calendario.anteriores.map((r) => r.inicio)
  assert.ok(anteriores().includes(inicio))

  await m.ella.marcarSoloParaMi(inicio)
  assert.equal(m.ella.datos.reglas.at(-1).soloParaMi, true)
  assert.deepEqual(await m.ella.abrir(AHORA), { enviado: false, yaEnviadoHoy: true })
  await m.ella.abrir(MANANA)
  await m.el.abrir(MANANA)
  assert.equal(anteriores().includes(inicio), false, 'ya no la ve')

  // Y vuelve a compartirla
  await m.ella.marcarSoloParaMi(inicio, false)
  assert.equal('soloParaMi' in m.ella.datos.reglas.at(-1), false)
  await m.ella.abrir(MANANA + MS_DIA)
  await m.el.abrir(MANANA + MS_DIA)
  assert.ok(anteriores().includes(inicio))
})

test('V-10: apuntar o marcar una regla «solo para mí» pide passkey', async () => {
  const m = await mundoEmparejado()
  const inicio = m.ella.datos.reglas.at(-1).inicio
  m.ella.desbloqueo.autenticador.alteracion = 'cancelar'
  await assert.rejects(m.ella.registrarRegla({ inicio: HOY, duracion: 4, soloParaMi: true }))
  await assert.rejects(m.ella.marcarSoloParaMi(inicio))
  assert.equal(m.ella.datos.reglas.some((r) => r.soloParaMi), false)
})
