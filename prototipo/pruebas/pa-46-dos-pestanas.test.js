/**
 * PA-46 (AM-49). La app de ella abierta en dos pestañas emite a la vez.
 * Resultado exigido: números distintos y consecutivos; ninguna clave cifra dos sobres.
 *
 * Se prueba con la cola local; Web Locks hace lo mismo entre pestañas reales.
 * Además, con la app de ella: el estado del emisor se lee y se guarda dentro
 * del bloqueo (RC-01). Antes, dos aperturas a la vez emitían el sobre 1 dos veces.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { crearBloqueo } from '../protocolo/bloqueo.js'
import { leerCabecera } from '../protocolo/sobre.js'
import { AppElla } from '../apps-simuladas/app-ella.js'
import { AHORA, ALCANCES_MINIMOS, vinculo } from './ayudas.js'
import { mundoEmparejado } from './ayudas-rele.js'

test('PA-46: diez emisiones simultáneas salen con los números 1 a 10, sin repetir', async () => {
  const v = await vinculo()
  v.emisor.bloqueo = crearBloqueo('consona-emisor', { forzarLocal: true })
  const resultados = await Promise.all(Array.from({ length: 10 }, () => v.emisor.emitir({ alcances: ALCANCES_MINIMOS, ahora: AHORA })))
  const numeros = resultados.map((r) => leerCabecera(r.sobre).numero).sort((a, b) => a - b)
  assert.deepEqual(numeros, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10])
  assert.equal(v.emisor.estado.numero, 10)
})

test('PA-46: sin bloqueo, dos emisiones simultáneas podrían repetir número (la prueba detecta el fallo)', async () => {
  const v = await vinculo()
  v.emisor.bloqueo = (tarea) => tarea() // sin serializar
  const resultados = await Promise.all([1, 2].map(() => v.emisor.emitir({ alcances: ALCANCES_MINIMOS, ahora: AHORA })))
  const numeros = resultados.map((r) => leerCabecera(r.sobre).numero)
  assert.deepEqual(numeros, [1, 1], 'sin el bloqueo, las dos pestañas usarían el número 1 y la misma clave')
})

test('PA-46: con Web Locks del entorno (si existe) también se serializa', async (t) => {
  if (!globalThis.navigator?.locks) return t.skip('Este entorno no tiene Web Locks')
  const v = await vinculo()
  v.emisor.bloqueo = crearBloqueo('consona-emisor-prueba')
  const resultados = await Promise.all(Array.from({ length: 5 }, () => v.emisor.emitir({ alcances: ALCANCES_MINIMOS, ahora: AHORA })))
  assert.deepEqual(resultados.map((r) => leerCabecera(r.sobre).numero).sort((a, b) => a - b), [1, 2, 3, 4, 5])
})

// --- Con la app de ella (revisión del código del 04-12, RC-01) ---

test('PA-46 con la app: dos aperturas a la vez el mismo día envían un solo sobre (D2, parte 1)', async () => {
  const m = await mundoEmparejado()
  const r = await Promise.all([m.ella.abrir(AHORA), m.ella.abrir(AHORA)])
  assert.deepEqual(r, [{ enviado: true, numero: 1 }, { enviado: false, yaEnviadoHoy: true }])
  assert.equal(m.ella.d.emisor.numero, 1)
})

// Dos envíos a la vez solo se dan en días distintos (un reloj que cambia en medio) o con una retirada
const DIA = 86_400_000

test('PA-46 con la app: dos aperturas a la vez envían los sobres 1 y 2, y él acepta el último', async () => {
  const m = await mundoEmparejado()
  const r = await Promise.all([m.ella.abrir(AHORA), m.ella.abrir(AHORA + DIA)])
  assert.deepEqual(r.map((x) => x.numero).sort(), [1, 2])
  assert.ok(r.every((x) => x.enviado), 'el servidor intermediario acepta los dos')
  assert.equal(m.ella.d.emisor.numero, 2)
  assert.equal(m.ella.indicador().noActualizado, false)
  await m.el.abrir(AHORA + DIA)
  assert.equal(m.el.d.lector.ultimoNumero, 2)
})

test('PA-46 con la app: dos pestañas que comparten almacenamiento y bloqueo no repiten número ni clave', async () => {
  const m = await mundoEmparejado()
  const pestanaB = new AppElla({ red: m.red, desbloqueo: m.ella.desbloqueo, bloqueo: m.ella.bloqueo, reloj: m.ella.reloj })
  pestanaB.d = m.ella.d // el mismo almacenamiento persistente
  pestanaB.datos = m.ella.datos
  const r = await Promise.all([m.ella.abrir(AHORA), pestanaB.abrir(AHORA + DIA), m.ella.abrir(AHORA + 2 * DIA), pestanaB.abrir(AHORA + 3 * DIA)])
  assert.deepEqual(r.map((x) => x.numero).sort(), [1, 2, 3, 4])
  assert.equal(m.ella.d.emisor.numero, 4)
})

test('PA-46 con la app: si ella deja de compartir mientras se emite, el sobre no sale', async () => {
  const m = await mundoEmparejado()
  // Ella deja de compartir justo cuando la emisión entra en el bloqueo
  const bloqueo = m.ella.bloqueo
  m.ella.bloqueo = (tarea) => bloqueo(async () => {
    await m.ella.dejarDeCompartir()
    return tarea()
  })
  assert.equal(await m.ella.abrir(AHORA), null)
  assert.equal(m.ella.d.estado, 'sin_vinculo')
  assert.equal(m.rele.volcar().buzones[Object.keys(m.rele.volcar().buzones)[0]].ultimoNumero, 0, 'ningún sobre llegó al servidor intermediario')
  assert.equal((await m.el.abrir(AHORA)).vista, 'sin-vinculo')
})

test('PA-46 y X-01: dos reintentos de cierre a la vez no rompen la máquina de estados', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(AHORA)
  await Promise.all([m.ella.dejarDeCompartir(), m.ella.abrir(AHORA)])
  assert.equal(m.ella.d.estado, 'sin_vinculo')
  await m.el.abrir(AHORA)
  await m.el.cerrar() // sin vínculo: no hace nada
  assert.equal(m.el.d.estado, 'sin_vinculo')
})
