/**
 * RC-07 y RC-08 (revisión del código del 04-12, aprobadas el mismo día).
 *
 * RC-07: crear el buzón exige que las claves de escritura y de cierre sean las
 * publicadas en la ranura, y una firma con la clave de escritura de ella. Quien
 * conoce la ranura, como él o quien vea la invitación, no puede adelantarse.
 *
 * RC-08: si se pierde la respuesta a crear_buzon, repetir la misma petición
 * responde «ok» y el emparejamiento termina.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { aBase64url, aleatorios } from '../protocolo/codificacion.js'
import { crearParticipante } from '../protocolo/emparejamiento.js'
import { firmarCreacion, hashLectura } from '../protocolo/pruebas-posesion.js'
import { AHORA, mundo, reglasSinteticas } from './ayudas-rele.js'

/** Empareja hasta tener las dos pruebas de posesión verificadas, sin crear el buzón. */
async function hastaVerificado(m) {
  const sElla = m.ella.nuevaSesion()
  const sEl = m.el.nuevaSesion()
  await sEl.unirse(await sElla.invitar())
  await sElla.avanzar()
  await sEl.avanzar()
  await sElla.avanzar()
  await m.ella.confirmarCodigo()
  await sEl.confirmar()
  await sElla.verificarOtro()
  await sEl.verificarOtro()
  return { sElla, sEl }
}

test('RC-07: él no puede crear el buzón antes que ella, ni con sus claves ni con las de ella', async () => {
  const m = await mundo()
  const { sElla, sEl } = await hastaVerificado(m)
  const { claves, otro } = sEl.resultado // él conoce la referencia y las claves públicas de ella
  const intruso = await crearParticipante('ella')
  const datos = {
    ranura: sEl.ranura,
    referencia: claves.referenciaBuzon,
    hashLectura: await hashLectura(aleatorios(32)),
    cierreElla: sEl.participante.publicas.cierre,
    cierreEl: sEl.participante.publicas.cierre,
  }
  // Con su propia clave de escritura: no coincide con la publicada en la ranura
  const conSuClave = await m.red('crear_buzon', { ...datos, publicaEscritura: intruso.publicas.escritura, pruebaCreacion: await firmarCreacion(intruso.privadas.escritura, datos) })
  assert.equal(conSuClave.estado, 'error')
  // Con la clave pública de ella, pero sin poder firmar con su privada
  const conLaDeElla = await m.red('crear_buzon', { ...datos, cierreElla: otro.cierre, publicaEscritura: otro.escritura, pruebaCreacion: await firmarCreacion(intruso.privadas.escritura, { ...datos, cierreElla: otro.cierre }) })
  assert.equal(conLaDeElla.estado, 'error')

  // Ella crea el buzón con normalidad
  await m.ella.completarVinculo()
  await m.el.completarVinculo()
  await m.ella.compartir({ reglas: reglasSinteticas(), compartidos: { fase: true } })
  await m.ella.abrir(AHORA)
  assert.equal((await m.el.abrir(AHORA)).vista, 'mostrando')
  assert.ok(sElla)
})

test('RC-08: si se pierde la respuesta a crear_buzon, el reintento termina el emparejamiento', async () => {
  const m = await mundo()
  await hastaVerificado(m)
  m.malicioso.modos.perderRespuestas.add('crear_buzon')
  await assert.rejects(m.ella.completarVinculo(), /Respuesta perdida/)
  assert.equal(Object.keys(m.rele.volcar().buzones).length, 1, 'el servidor intermediario sí lo creó')

  m.malicioso.modos.perderRespuestas.clear()
  await m.ella.completarVinculo()
  assert.equal(m.ella.d.estado, 'compartiendo')
  assert.equal(Object.keys(m.rele.volcar().buzones).length, 1, 'el reintento no crea otro')

  await m.el.completarVinculo()
  await m.ella.compartir({ reglas: reglasSinteticas(), compartidos: { fase: true } })
  await m.ella.abrir(AHORA)
  assert.equal((await m.el.abrir(AHORA)).vista, 'mostrando')
})

test('RC-08: repetir crear_buzon con otros datos sobre un buzón que ya existe se rechaza', async () => {
  const m = await mundo()
  const { sElla } = await hastaVerificado(m)
  await m.ella.completarVinculo()
  const { claves, otro } = sElla.resultado
  const datos = {
    ranura: sElla.ranura,
    referencia: claves.referenciaBuzon,
    hashLectura: await hashLectura(aleatorios(32)), // otro secreto de lectura
    cierreElla: sElla.participante.publicas.cierre,
    cierreEl: otro.cierre,
  }
  const r = await m.red('crear_buzon', { ...datos, publicaEscritura: sElla.participante.publicas.escritura, pruebaCreacion: await firmarCreacion(sElla.participante.privadas.escritura, datos) })
  assert.equal(r.estado, 'error')
})

// --- Dos crear_buzon a la vez (revisión del 08-12) ---

test('RC-08: dos crear_buzon iguales a la vez no reabren ni reinician un buzón ya usado y cerrado', async () => {
  const m = await mundo()
  await hastaVerificado(m)

  // Se retiene la verificación de la firma de una de las dos copias (la segunda que llegue),
  // como haría una base de datos lenta, hasta que la otra ha terminado y el buzón se ha usado
  const verificar = crypto.subtle.verify
  let firmaCreacion = null
  let vecesVista = 0
  let soltar
  const retenida = new Promise((r) => (soltar = r))
  crypto.subtle.verify = async function (algoritmo, clave, firma, datos) {
    // Solo la firma de crear_buzon, y solo la segunda vez que llega
    if (firmaCreacion && aBase64url(new Uint8Array(firma)) === firmaCreacion && ++vecesVista === 2) await retenida
    return verificar.call(this, algoritmo, clave, firma, datos)
  }
  const atender = m.rele.atender.bind(m.rele)
  let otra
  m.rele.atender = (texto) => {
    if (JSON.parse(texto).op !== 'crear_buzon' || otra) return atender(texto)
    firmaCreacion = JSON.parse(texto).pruebaCreacion
    const una = atender(texto)
    const dos = atender(texto)
    // La app de ella recibe la primera respuesta; la otra queda en curso
    return new Promise((responder) => {
      una.then(responder)
      dos.then(responder)
      otra = Promise.all([una, dos])
    })
  }

  try {
    await m.ella.completarVinculo()
    await m.ella.compartir({ reglas: reglasSinteticas(), compartidos: { fase: true } })
    await m.ella.abrir(AHORA)
    await m.ella.dejarDeCompartir()
    const [buzon] = m.rele.buzones.values()
    assert.equal(buzon.ultimoNumero, 1)
    assert.notEqual(buzon.diaCierre, null)

    soltar()
    const respuestas = (await otra).map((r) => JSON.parse(r).estado)
    assert.ok(respuestas.includes('error'), 'la copia retenida se rechaza: el buzón ya existe y está cerrado')
    const [despues] = m.rele.buzones.values()
    assert.notEqual(despues.diaCierre, null, 'sigue cerrado')
    assert.equal(despues.ultimoNumero, 1, 'el número no vuelve a cero')
  } finally {
    crypto.subtle.verify = verificar
    soltar()
  }
})
