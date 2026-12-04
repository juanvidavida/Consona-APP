/**
 * Ayudas para las pruebas de extremo a extremo (fase 3): un reloj que se puede
 * adelantar, el relé simulado envuelto en un relé malicioso (con todos los modos
 * apagados salvo que la prueba los encienda) y las dos apps.
 *
 * Solo datos sintéticos. Las fechas son de 2001.
 */

import assert from 'node:assert/strict'

import { AppEl } from '../apps-simuladas/app-el.js'
import { AppElla } from '../apps-simuladas/app-ella.js'
import { ReleMalicioso } from '../rele-simulado/modos-maliciosos.js'
import { crearRed } from '../rele-simulado/red.js'
import { Rele } from '../rele-simulado/rele.js'
import { sumarDias } from '../../src/motor/fechas.js'
import { AHORA, HOY, MS_DIA } from './ayudas.js'

export { AHORA, HOY, MS_DIA }

/** Un mundo de prueba: reloj, relé, relé malicioso y las dos apps. */
export function mundo() {
  const reloj = { ahora: AHORA, avanzar(dias) { this.ahora += dias * MS_DIA } }
  const rele = new Rele({ reloj: () => reloj.ahora })
  const malicioso = new ReleMalicioso(rele)
  const red = crearRed(malicioso)
  return { reloj, rele, malicioso, red, ella: new AppElla({ red }), el: new AppEl({ red }) }
}

/** Emparejamiento completo a través del relé. Devuelve los dos códigos, que deben coincidir. */
export async function emparejarPorRele({ ella, el }, { invita = 'ella' } = {}) {
  const sElla = ella.nuevaSesion()
  const sEl = el.nuevaSesion()
  const [a, b] = invita === 'ella' ? [sElla, sEl] : [sEl, sElla]

  await b.unirse(await a.invitar())
  assert.equal(await a.avanzar(), 'esperando-revelacion')
  assert.equal(await b.avanzar(), 'codigo')
  assert.equal(await a.avanzar(), 'codigo')
  assert.equal(a.codigo, b.codigo, 'las dos apps muestran el mismo código')

  await a.confirmar()
  await b.confirmar()
  assert.equal(await a.verificarOtro(), true)
  assert.equal(await b.verificarOtro(), true)

  // La app de ella crea el buzón; después, él guarda el vínculo
  await ella.completarVinculo()
  el.completarVinculo()
  return { codigoElla: sElla.codigo, codigoEl: sEl.codigo }
}

/** Fechas sintéticas de reglas: cuatro ciclos de 29 días, la última hace `hace` días. */
export function reglasSinteticas(hace = 10) {
  return [87, 58, 29, 0].map((d) => ({ inicio: sumarDias(HOY, -hace - d), duracion: 5 }))
}

/** Mundo emparejado, con ella compartiendo fase y cuenta atrás. */
export async function mundoEmparejado(opciones) {
  const m = mundo()
  await emparejarPorRele(m, opciones)
  m.ella.compartir({ reglas: reglasSinteticas(), compartidos: { fase: true, cuentaAtras: true } })
  return m
}
