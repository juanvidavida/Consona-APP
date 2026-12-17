/**
 * Ayudas para las pruebas de extremo a extremo (fase 3): un reloj que se puede
 * adelantar, el servidor intermediario simulado envuelto en un servidor intermediario malicioso (con todos los modos
 * apagados salvo que la prueba los encienda) y las dos apps.
 *
 * Solo datos sintéticos. Las fechas son de 2001.
 */

import assert from 'node:assert/strict'

import { AppEl } from '../apps-simuladas/app-el.js'
import { AppElla } from '../apps-simuladas/app-ella.js'
import { Desbloqueo } from '../apps-simuladas/desbloqueo.js'
import { crearAutenticadorSintetico } from './autenticador-sintetico.js'
import { ReleMalicioso } from '../rele-simulado/modos-maliciosos.js'
import { crearRed } from '../rele-simulado/red.js'
import { Rele } from '../rele-simulado/rele.js'
import { sumarDias } from '../../src/motor/fechas.js'
import { AHORA, HOY, MS_DIA } from './ayudas.js'

export { AHORA, HOY, MS_DIA }

const ORIGENES = { ella: 'https://pruebas-ella.consonaapp.com', el: 'https://pruebas-el.consonaapp.com' }

/** Un desbloqueo con passkey sintética, ya dado de alta. `autenticador.alteracion` lo estropea a propósito. */
export async function crearDesbloqueo(papel) {
  const origen = ORIGENES[papel]
  const rpId = new URL(origen).hostname
  const autenticador = await crearAutenticadorSintetico({ origen, rpId })
  const desbloqueo = new Desbloqueo({ autenticador, origen, rpId })
  await desbloqueo.alta()
  return desbloqueo
}

export async function nuevaAppElla(red, reloj) {
  return new AppElla({ red, desbloqueo: await crearDesbloqueo('ella'), reloj })
}

export async function nuevaAppEl(red, reloj) {
  return new AppEl({ red, desbloqueo: await crearDesbloqueo('el'), reloj })
}

/**
 * Un mundo de prueba: reloj, servidor intermediario, servidor intermediario malicioso y las dos apps, cada una con su passkey.
 * `publicarAlMomento`: el servidor intermediario entrega cada sobre en cuanto llega, para las pruebas que no
 * tratan de la hora de publicación (D2, parte 1). Las que sí, y las generativas, lo ponen a `false`.
 */
export async function mundo({ publicarAlMomento = true } = {}) {
  const reloj = { ahora: AHORA, avanzar(dias) { this.ahora += dias * MS_DIA } }
  const rele = new Rele({ reloj: () => reloj.ahora, publicarAlMomento })
  const malicioso = new ReleMalicioso(rele)
  const red = crearRed(malicioso)
  const ahora = () => reloj.ahora
  return { reloj, rele, malicioso, red, ella: await nuevaAppElla(red, ahora), el: await nuevaAppEl(red, ahora) }
}

/**
 * Emparejamiento completo a través del servidor intermediario. Devuelve los dos códigos, que deben coincidir.
 * `pasarInvitacion` imita cómo llega el código de invitación a la otra persona (tecleado, pegado…).
 */
export async function emparejarPorRele({ ella, el }, { invita = 'ella', pasarInvitacion = (codigo) => codigo } = {}) {
  const sElla = ella.nuevaSesion()
  const sEl = el.nuevaSesion()
  const [a, b] = invita === 'ella' ? [sElla, sEl] : [sEl, sElla]

  await b.unirse(pasarInvitacion(await a.invitar()))
  assert.equal(await a.avanzar(), 'esperando-revelacion')
  assert.equal(await b.avanzar(), 'codigo')
  assert.equal(await a.avanzar(), 'codigo')
  assert.equal(a.codigo, b.codigo, 'las dos apps muestran el mismo código')

  // Ella confirma desde su app, con passkey; él, desde su sesión
  await ella.confirmarCodigo()
  await sEl.confirmar()
  assert.equal(await a.verificarOtro(), true)
  assert.equal(await b.verificarOtro(), true)

  // La app de ella crea el buzón; después, él guarda el vínculo
  await ella.completarVinculo()
  await el.completarVinculo()
  return { codigoElla: sElla.codigo, codigoEl: sEl.codigo }
}

/** Fechas sintéticas de reglas: cuatro ciclos de 29 días, la última hace `hace` días. */
export function reglasSinteticas(hace = 10) {
  return [87, 58, 29, 0].map((d) => ({ inicio: sumarDias(HOY, -hace - d), duracion: 5 }))
}

/** Mundo emparejado, con ella compartiendo fase y cuenta atrás. */
export async function mundoEmparejado(opciones = {}) {
  const m = await mundo(opciones)
  await emparejarPorRele(m, opciones)
  await m.ella.compartir({ reglas: reglasSinteticas(), compartidos: { fase: true, cuentaAtras: true } })
  return m
}
