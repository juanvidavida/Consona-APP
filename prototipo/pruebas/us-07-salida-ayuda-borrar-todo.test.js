/**
 * Salida rápida, ayuda y «borrar todo» en la app de ella (revisión del 08-12, US-07; D-C).
 *
 * - La vista de sus datos se abre con passkey y dura unos minutos (D-C).
 * - La salida rápida la cierra al momento, sin red y sin anotar nada; volver pide passkey.
 * - La ayuda (016 y otros) está escrita en la app: abrirla no llama al servidor
 *   intermediario, no cambia nada guardado y no tiene enlaces a ninguna web.
 * - «Borrar todo», con passkey: cierra el vínculo y borra fechas, lo compartido y el
 *   registro. Sin conexión, solo queda lo necesario para el cierre; enviado, nada.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { MINUTOS_VISTA, ErrorDesbloqueo } from '../apps-simuladas/desbloqueo.js'
import { AHORA, emparejarPorRele, mundo, mundoEmparejado, nuevaAppElla } from './ayudas-rele.js'

/** Cuenta las llamadas de la app de ella al servidor intermediario. */
function contarLlamadas(app) {
  const llamadas = []
  const red = app.red
  app.red = (op, campos) => {
    llamadas.push(op)
    return red(op, campos)
  }
  return llamadas
}

const vacio = { reglas: [], compartidos: {}, franjaEdad: undefined }

test('D-C: sus datos solo se ven unos minutos tras desbloquear con passkey', async () => {
  const m = await mundoEmparejado()
  assert.deepEqual(m.ella.pantalla(AHORA), { vista: 'bloqueada' })
  m.ella.desbloqueo.autenticador.alteracion = 'cancelar'
  await assert.rejects(m.ella.desbloquearVista(AHORA), ErrorDesbloqueo)
  assert.equal(m.ella.pantalla(AHORA).vista, 'bloqueada')

  m.ella.desbloqueo.autenticador.alteracion = null
  const vista = await m.ella.desbloquearVista(AHORA)
  assert.equal(vista.vista, 'mostrando')
  assert.deepEqual(vista.indicador.compartes, ['fase', 'cuentaAtras'])
  assert.equal(m.ella.pantalla(AHORA + MINUTOS_VISTA * 60_000 - 1).vista, 'mostrando')
  assert.equal(m.ella.pantalla(AHORA + MINUTOS_VISTA * 60_000).vista, 'bloqueada')
})

test('US-07: la salida rápida cierra la vista al momento, sin red y sin dejar nada en el registro', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(AHORA)
  await m.ella.desbloquearVista(AHORA)
  const llamadas = contarLlamadas(m.ella)
  const guardado = structuredClone({ d: m.ella.d, datos: m.ella.datos, registro: m.ella.registro })

  const r = m.ella.salidaRapida()
  assert.equal(r instanceof Promise, false, 'no espera a nada')
  assert.deepEqual(m.ella.pantalla(AHORA), { vista: 'bloqueada' })
  assert.deepEqual(llamadas, [], 'no llama al servidor intermediario')
  assert.deepEqual({ d: m.ella.d, datos: m.ella.datos, registro: m.ella.registro }, guardado, 'no cambia nada guardado')

  m.ella.desbloqueo.autenticador.alteracion = 'firma'
  await assert.rejects(m.ella.desbloquearVista(AHORA), ErrorDesbloqueo, 'volver a ver pide passkey')
})

test('US-07: la ayuda está en la app; abrirla no llama a la red, no cambia nada y no enlaza a ninguna web', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(AHORA)
  const llamadas = contarLlamadas(m.ella)
  const guardado = structuredClone({ d: m.ella.d, datos: m.ella.datos, registro: m.ella.registro })

  const recursos = m.ella.ayuda()
  assert.deepEqual(recursos.map((r) => r.tel), ['112', '016', '900900120'])
  assert.deepEqual(llamadas, [])
  assert.deepEqual({ d: m.ella.d, datos: m.ella.datos, registro: m.ella.registro }, guardado)
  assert.equal(/https?:|www\./.test(JSON.stringify(recursos)), false, 'ningún enlace a una web')
  assert.ok(Object.isFrozen(recursos) && recursos.every(Object.isFrozen), 'no se puede cambiar desde fuera')
  assert.equal('ayuda' in m.el, false, 'la app de él no tiene esta pantalla')
})

test('US-07: «borrar todo» con conexión cierra el vínculo y no deja nada, ni el registro ni la fecha', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(AHORA)
  await m.el.abrir(AHORA)
  await m.ella.desbloquearVista(AHORA)
  assert.ok(m.ella.registro.length > 0)
  const intentos = structuredClone(m.ella.intentos)

  assert.deepEqual(await m.ella.borrarTodo(), { enviado: true })
  assert.deepEqual(m.ella.d, { estado: 'sin_vinculo' }, 'ni siquiera la fecha hasta la que él lo veía')
  assert.deepEqual(m.ella.datos, vacio)
  assert.deepEqual(m.ella.registro, [])
  assert.deepEqual(m.ella.desde, {})
  assert.equal(m.ella.indicador(), null)
  assert.equal(m.ella.pantalla(AHORA).vista, 'bloqueada')
  assert.deepEqual(m.ella.intentos, intentos, 'el límite de intentos se conserva (H-07)')
  assert.equal((await m.el.abrir(AHORA)).vista, 'sin-vinculo', 'él ve el cierre y lo borra todo')
})

test('US-07: «borrar todo» sin conexión deja solo lo necesario para el cierre; enviado, nada', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(AHORA)
  const hasta = m.ella.indicador().hasta

  m.malicioso.modos.inaccesible = true
  assert.deepEqual(await m.ella.borrarTodo(), { enviado: false, hasta })
  assert.deepEqual(Object.keys(m.ella.d).sort(), ['borrarAlCerrar', 'estado', 'privadaCierre', 'referencia', 'vigenciaHasta'])
  assert.deepEqual(m.ella.datos, vacio)
  assert.deepEqual(m.ella.registro, [])
  assert.deepEqual(m.ella.indicador(), { cierrePendiente: true, hasta }, '«Cerrando el vínculo: tu pareja lo ve como máximo hasta…»')

  // «Reinicio»: lo guardado basta para terminar el cierre
  const reiniciada = await nuevaAppElla(m.red, () => m.reloj.ahora)
  reiniciada.d = m.ella.d
  m.malicioso.modos.inaccesible = false
  assert.deepEqual(await reiniciada.abrir(AHORA), { enviado: true })
  assert.deepEqual(reiniciada.d, { estado: 'sin_vinculo' }, 'enviado el cierre, no queda nada')
  assert.equal((await m.el.abrir(AHORA)).vista, 'sin-vinculo')
})

test('US-07: «borrar todo» con un cierre ya pendiente lo conserva y borra el resto', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(AHORA)
  m.malicioso.modos.inaccesible = true
  const { hasta } = await m.ella.dejarDeCompartir()
  assert.ok(m.ella.registro.length > 0)

  assert.deepEqual(await m.ella.borrarTodo(), { enviado: false, hasta })
  assert.equal(m.ella.d.borrarAlCerrar, true)
  assert.deepEqual(m.ella.registro, [])
  m.malicioso.modos.inaccesible = false
  assert.deepEqual(await m.ella.abrir(AHORA), { enviado: true })
  assert.deepEqual(m.ella.d, { estado: 'sin_vinculo' })
})

test('US-07: «borrar todo» durante un emparejamiento lo cancela; sin vínculo, borra también la fecha del anterior', async () => {
  const m = await mundo()
  await emparejarPorRele(m)
  await m.ella.abrir(AHORA)
  await m.ella.dejarDeCompartir()
  assert.ok(m.ella.d.vigenciaHasta, 'tras cerrar, guarda la fecha hasta la que él pudo verlo')

  const sesion = m.ella.nuevaSesion()
  assert.equal(m.ella.d.estado, 'emparejando')
  assert.equal(await m.ella.borrarTodo(), null, 'no había cierre que enviar')
  assert.equal(m.ella.sesion, null)
  assert.equal(sesion.paso, 'cancelado')
  assert.deepEqual(m.ella.d, { estado: 'sin_vinculo' })
  assert.deepEqual(m.ella.registro, [])
})
