/**
 * PA-34 (AM-41, H-05, X-12). Diez sobres guardados aparte por alguien que
 * después roba lo que conservan los dos móviles.
 * Resultado exigido: con eso no se descifra ninguno de los nueve primeros.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { claveDelSobre } from '../protocolo/claves.js'
import { aceptarSobre } from '../protocolo/lector.js'
import { descifrarSobre } from '../protocolo/sobre.js'
import { AHORA, ALCANCES_MINIMOS, vinculo } from './ayudas.js'
import { mundoEmparejado } from './ayudas-rele.js'

test('PA-34: con las claves actuales de los dos móviles no se leen los sobres anteriores', async () => {
  const v = await vinculo()
  const guardados = []
  let lector = v.lector
  for (let i = 0; i < 10; i++) {
    const { sobre } = await v.emisor.emitir({ alcances: ALCANCES_MINIMOS, ahora: AHORA })
    guardados.push(sobre)
    lector = (await aceptarSobre(lector, sobre, { referencia: v.referencia, publicaFirma: v.publicaFirma, ahoraMs: AHORA })).estado
  }
  assert.equal(lector.ultimoNumero, 10)

  // Lo que conserva cada móvil: la clave del sobre 10 y nada anterior
  const robadas = [v.emisor.estado.clave, lector.clave]
  for (const clave of robadas) {
    for (const sobre of guardados.slice(0, 9)) {
      await assert.rejects(descifrarSobre({ sobre, referencia: v.referencia, claveSobre: clave }))
    }
    // El último sí se descifra con su propia clave: la prueba distingue bien
    await descifrarSobre({ sobre: guardados[9], referencia: v.referencia, claveSobre: clave })
  }
})

test('PA-34: el resultado del emparejamiento no conserva el secreto compartido', async () => {
  const v = await vinculo()
  assert.deepEqual(Object.keys(v.rElla.claves).sort(), ['claveSobreInicial', 'confirmacion', 'referenciaBuzon', 'secretoLectura'])
  assert.equal('secreto' in v.rElla, false)
})

// --- Con las dos apps: todo lo que guardan (10-12-2026) ---

/** Todos los bytes que guarda una app, en cualquier campo. */
function todosLosBytes(valor, encontrados = []) {
  if (valor instanceof Uint8Array) encontrados.push(valor)
  else if (valor && typeof valor === 'object') for (const v of Object.values(valor)) todosLosBytes(v, encontrados)
  return encontrados
}

test('PA-34: con todo lo que guardan las dos apps no se descifra ninguno de los nueve sobres anteriores', async () => {
  const m = await mundoEmparejado()
  const guardados = []
  for (let i = 0; i < 10; i++) {
    m.reloj.avanzar(1)
    await m.ella.abrir(m.reloj.ahora)
    await m.el.abrir(m.reloj.ahora)
    guardados.push(m.rele.buzones.values().next().value.sobre) // alguien guarda cada sobre aparte
  }
  assert.equal(m.el.d.lector.ultimoNumero, 10)

  const referencia = m.ella.d.referencia
  const candidatas = [m.ella.d, m.ella.datos, m.el.d].flatMap((estado) => todosLosBytes(estado)).filter((b) => b.length === 32)
  const descifra = (sobre, clave) => descifrarSobre({ sobre, referencia, claveSobre: clave }).then(() => true, () => false)

  // Quien robe una clave puede usarla tal cual o derivar las siguientes de la cadena,
  // sin saber en qué posición está: se prueba todo
  let descifraElUltimo = false
  for (const clave of candidatas) {
    for (let posicion = 0; posicion <= 10; posicion++) {
      for (let n = 1; n <= 9; n++) {
        const derivada = n === posicion ? clave : n > posicion ? await claveDelSobre(clave, posicion, n) : null
        if (derivada) assert.equal(await descifra(guardados[n - 1], derivada), false, `el sobre ${n} no se descifra`)
      }
    }
    if (await descifra(guardados[9], clave)) descifraElUltimo = true
  }
  assert.ok(descifraElUltimo, 'la prueba distingue bien: la clave actual sí descifra el último')
})
