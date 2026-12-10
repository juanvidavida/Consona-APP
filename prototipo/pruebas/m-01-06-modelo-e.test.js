/**
 * Escenarios del modelo E de la matriz de CON-007 (M-01 a M-06), de extremo a
 * extremo con las dos apps y el servidor intermediario.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { ErrorDesbloqueo } from '../apps-simuladas/desbloqueo.js'
import { generarCodigo } from '../protocolo/copia.js'
import { AHORA, HOY, MS_DIA, emparejarPorRele, mundoEmparejado, nuevaAppEl, nuevaAppElla } from './ayudas-rele.js'
import { diasEntre } from '../../src/motor/fechas.js'

test('M-01: solo el resultado consentido; sin fechas anteriores ni marca de lo no compartido', async () => {
  const m = await mundoEmparejado() // comparte fase y cuenta atrás
  await m.ella.abrir(AHORA)
  const { alcances } = await m.el.abrir(AHORA)
  assert.deepEqual(Object.keys(alcances).sort(), ['cuentaAtras', 'fase'])
  const texto = JSON.stringify(alcances)
  for (const r of m.ella.datos.reglas) assert.equal(texto.includes(r.inicio), false)
  for (const d of alcances.fase.dias) assert.ok(diasEntre(HOY, d.fecha) >= 0)
  assert.equal(texto.includes('calendario'), false)
})

test('M-02: retirada parcial; el calendario se borra y un sobre anterior no lo devuelve', async () => {
  const m = await mundoEmparejado()
  await m.ella.compartir({ compartidos: { fase: true, calendario: true } })
  await m.ella.abrir(AHORA)
  assert.ok((await m.el.abrir(AHORA)).alcances.calendario)

  await m.ella.compartir({ compartidos: { fase: true } })
  await m.ella.abrir(AHORA)
  assert.equal((await m.el.abrir(AHORA)).alcances.calendario, undefined)

  m.malicioso.modos.repetirSobre = true // el servidor intermediario vuelve a entregar el primer sobre, con calendario
  const vista = await m.el.abrir(AHORA)
  assert.equal(vista.alcances.calendario, undefined)
  assert.equal(m.el.d.ultimoMotivo, 'repetido-o-antiguo')
})

test('M-03: cierre sin conexión; no promete la entrega; se envía al volver la red', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(AHORA)
  m.malicioso.modos.inaccesible = true
  const r = await m.ella.dejarDeCompartir()
  assert.equal(r.enviado, false)
  assert.ok(r.hasta)
  m.malicioso.modos.inaccesible = false
  assert.deepEqual(await m.ella.abrir(AHORA), { enviado: true })
  assert.equal((await m.el.abrir(AHORA)).vista, 'sin-vinculo')
})

test('M-04: vigencia; con el servidor intermediario repitiendo el sobre y el reloj atrasado, él pasa a neutro', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(m.reloj.ahora)
  await m.el.abrir(m.reloj.ahora)
  m.malicioso.modos.repetirSobre = true
  m.reloj.avanzar(10)
  assert.equal((await m.el.abrir(m.reloj.ahora)).vista, 'mostrando')
  m.reloj.ahora -= 5 * MS_DIA // atrasar el reloj del móvil
  assert.equal((await m.el.abrir(m.reloj.ahora)).vista, 'neutro')
})

test('M-05: salir sin barreras; dejar de compartir sin passkey, el resto con passkey', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(AHORA)
  m.ella.desbloqueo.autenticador.alteracion = 'cancelar'
  await assert.rejects(m.ella.compartir({ compartidos: { fase: true, calendario: true } }), ErrorDesbloqueo)
  assert.deepEqual(await m.ella.dejarDeCompartir(), { enviado: true })
})

test('M-06: nuevo consentimiento, nuevo vínculo; la copia no reactiva nada y el vínculo cerrado no vuelve', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(AHORA)
  const codigo = generarCodigo()
  const copia = await m.ella.crearCopia({ codigo, ahora: AHORA })
  await m.ella.dejarDeCompartir()

  const restaurada = await nuevaAppElla(m.red)
  await restaurada.restaurarCopia(copia, codigo)
  assert.equal(restaurada.d.estado, 'sin_vinculo')
  assert.deepEqual(restaurada.datos.compartidos, {})
  assert.equal((await m.el.abrir(AHORA)).vista, 'sin-vinculo', 'el vínculo cerrado no vuelve')

  const el = await nuevaAppEl(m.red)
  await emparejarPorRele({ ella: restaurada, el })
  assert.equal(restaurada.indicador().compartes.length, 0, 'emparejar no es consentir: no comparte nada todavía')
  await restaurada.compartir({ compartidos: { fase: true } })
  await restaurada.abrir(AHORA)
  assert.equal((await el.abrir(AHORA)).vista, 'mostrando')
})
