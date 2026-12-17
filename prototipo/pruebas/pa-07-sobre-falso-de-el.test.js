/**
 * PA-07 (AM-05). Él intenta escribir un sobre en nombre de ella: lo firma con
 * una clave suya y presenta una write_proof inventada.
 * Resultado exigido: el servidor intermediario lo rechaza por la prueba de escritura y, si
 * llegara, la app de él lo rechazaría por la firma.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { aleatorios } from '../protocolo/codificacion.js'
import { claveDelSobre } from '../protocolo/claves.js'
import { aceptarSobre } from '../protocolo/lector.js'
import { firmarEscritura, verificarEscritura } from '../protocolo/pruebas-posesion.js'
import { crearSobre } from '../protocolo/sobre.js'
import { AHORA, ALCANCES_MINIMOS, vinculo } from './ayudas.js'

test('PA-07: un sobre firmado por él no pasa ni el servidor intermediario ni su propia app', async () => {
  const v = await vinculo()
  // Él conoce la clave de los sobres (la necesita para leer), así que puede cifrar uno.
  // Lo que no tiene es la clave de firma ni la de escritura de ella: usa las suyas.
  const claveSobre = await claveDelSobre(v.rEl.claves.claveSobreInicial, 0, 1)
  const falso = await crearSobre({
    claveSobre,
    numero: 1,
    referencia: v.referencia,
    privadaFirma: v.el.privadas.cierre,
    emision: new Date(AHORA).toISOString(),
    alcances: { fase: { dias: [{ fecha: 'inventada por él' }] } },
  })

  // El servidor intermediario: la write_proof no verifica con la clave de escritura de ella
  const pruebaInventada = aleatorios(64)
  assert.equal(await verificarEscritura(v.ella.publicas.escritura, pruebaInventada, { referencia: v.referencia, numero: 1, sobre: falso }), false)
  const firmadaPorEl = await firmarEscritura(v.el.privadas.cierre, { referencia: v.referencia, numero: 1, sobre: falso })
  assert.equal(await verificarEscritura(v.ella.publicas.escritura, firmadaPorEl, { referencia: v.referencia, numero: 1, sobre: falso }), false)

  // Su propia app: la firma no es la de ella
  const r = await aceptarSobre(v.lector, falso, { referencia: v.referencia, publicaFirma: v.publicaFirma, ahoraMs: AHORA })
  assert.deepEqual([r.aceptado, r.motivo], [false, 'firma'])
})

test('PA-07: un sobre legítimo de ella sí pasa las dos comprobaciones', async () => {
  const v = await vinculo()
  const { sobre, numero } = await v.emisor.emitir({ alcances: ALCANCES_MINIMOS, ahora: AHORA })
  const prueba = await firmarEscritura(v.ella.privadas.escritura, { referencia: v.referencia, numero, sobre })
  assert.equal(await verificarEscritura(v.ella.publicas.escritura, prueba, { referencia: v.referencia, numero, sobre }), true)
  const r = await aceptarSobre(v.lector, sobre, { referencia: v.referencia, publicaFirma: v.publicaFirma, ahoraMs: AHORA })
  assert.equal(r.aceptado, true)
})
