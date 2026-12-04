/**
 * PA-48 (AM-48, D-12, X-10). Ella comparte la fase, no el calendario.
 * Resultado exigido: el sobre descifrado contiene la fase y la previsión con
 * sus rótulos, y ninguna fecha ni duración de reglas anteriores.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { aceptarSobre } from '../protocolo/lector.js'
import { DIAS_PREVISION, calcularAlcances } from '../protocolo/resultado.js'
import { diasEntre, sumarDias } from '../../src/motor/fechas.js'
import { AHORA, HOY, vinculo } from './ayudas.js'

test('PA-48: con fase y cuenta atrás, el sobre descifrado no lleva fechas ni duraciones anteriores', async () => {
  const v = await vinculo()
  const reglas = [0, 28, 57, 85].map((d) => ({ inicio: sumarDias(HOY, d - 95), duracion: 4 }))
  const alcances = calcularAlcances({ hoy: HOY, reglas, compartidos: { fase: true, cuentaAtras: true } })

  const { sobre } = await v.emisor.emitir({ alcances, ahora: AHORA })
  const r = await aceptarSobre(v.lector, sobre, { referencia: v.referencia, publicaFirma: v.publicaFirma, ahoraMs: AHORA })
  assert.equal(r.aceptado, true)
  const recibido = r.estado.contenido.alcances

  assert.deepEqual(Object.keys(recibido).sort(), ['cuentaAtras', 'fase'])
  assert.equal(recibido.fase.dias.length, DIAS_PREVISION)
  const texto = JSON.stringify(recibido)
  for (const regla of reglas) assert.equal(texto.includes(regla.inicio), false, `no viaja ${regla.inicio}`)
  assert.equal(texto.includes('duracion'), false)
  assert.equal(texto.includes('inicio'), false)
  // Todas las fechas que viajan son de hoy en adelante
  for (const d of recibido.fase.dias) assert.ok(diasEntre(HOY, d.fecha) >= 0)
})

test('PA-48: la previsión cubre 35 días y cada día lleva su rótulo', () => {
  const reglas = [{ inicio: sumarDias(HOY, -10) }]
  const { fase } = calcularAlcances({ hoy: HOY, reglas, compartidos: { fase: true } })
  assert.equal(fase.dias.length, 35)
  assert.equal(fase.dias[0].fecha, HOY)
  assert.equal(fase.dias[34].fecha, sumarDias(HOY, 34))
  for (const d of fase.dias) assert.ok(['normal', 'sin-fecha-reciente', 'datos-antiguos'].includes(d.rotulo))
})
