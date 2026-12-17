/**
 * PA-08 (AM-06). El servidor intermediario solo debe ver bytes opacos, y cualquier alteración
 * del sobre, de sus datos asociados o de su firma debe descartarse.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { aBase64url, aleatorios, utf8 } from '../protocolo/codificacion.js'
import { aceptarSobre } from '../protocolo/lector.js'
import { TAMANO_SOBRE } from '../protocolo/sobre.js'
import { AHORA, vinculo } from './ayudas.js'
import { emparejarPorRele, mundoEmparejado, nuevaAppEl, nuevaAppElla, reglasSinteticas } from './ayudas-rele.js'

const MARCA = 'Fase-lutea-sintetica-dia-18'

function contiene(bytes, buscado) {
  const aguja = typeof buscado === 'string' ? utf8(buscado) : buscado
  outer: for (let i = 0; i + aguja.length <= bytes.length; i++) {
    for (let j = 0; j < aguja.length; j++) if (bytes[i + j] !== aguja[j]) continue outer
    return true
  }
  return false
}

test('PA-08: el sobre no contiene en claro ningún dato, ni la referencia del buzón', async () => {
  const v = await vinculo()
  const { sobre } = await v.emisor.emitir({ alcances: { fase: { dias: [{ fecha: MARCA }] } }, ahora: AHORA })
  assert.equal(sobre.length, TAMANO_SOBRE)
  for (const texto of [MARCA, 'dias', 'alcances', 'vigencia', '2001-']) assert.equal(contiene(sobre, texto), false, texto)
  assert.equal(contiene(sobre, v.referencia.slice(0, 8)), false, 'referencia del buzón')
})

test('PA-08: un byte cambiado en cualquier parte del sobre hace que se descarte', async () => {
  const v = await vinculo()
  const { sobre } = await v.emisor.emitir({ alcances: { fase: { dias: [{ fecha: MARCA }] } }, ahora: AHORA })
  const opciones = { referencia: v.referencia, publicaFirma: v.publicaFirma, ahoraMs: AHORA }
  assert.equal((await aceptarSobre(v.lector, sobre, opciones)).aceptado, true)

  const posiciones = {
    'número (cabecera)': 8,
    nonce: 15,
    'contenido cifrado': 500,
    'etiqueta de autenticación': TAMANO_SOBRE - 64 - 1,
    firma: TAMANO_SOBRE - 1,
  }
  for (const [parte, posicion] of Object.entries(posiciones)) {
    const alterado = new Uint8Array(sobre)
    alterado[posicion] ^= 0x01
    const r = await aceptarSobre(v.lector, alterado, opciones)
    assert.equal(r.aceptado, false, parte)
    assert.equal(r.estado, v.lector, parte)
  }
})

test('PA-08: un sobre de otro buzón (otra referencia en los datos asociados) se descarta', async () => {
  const v = await vinculo()
  const { sobre } = await v.emisor.emitir({ alcances: { fase: { dias: [{ fecha: MARCA }] } }, ahora: AHORA })
  const r = await aceptarSobre(v.lector, sobre, { referencia: aleatorios(32), publicaFirma: v.publicaFirma, ahoraMs: AHORA })
  assert.equal(r.aceptado, false)
})

// --- Con el servidor intermediario: todo lo que guarda (10-12-2026) ---

test('PA-08: al volcar todo lo que guarda el servidor intermediario, solo hay bytes opacos de tamaño fijo y verificadores', async () => {
  const m = await mundoEmparejado()
  const parejas = [{ ella: m.ella, el: m.el }]
  for (let i = 0; i < 2; i++) {
    const p = { ella: await nuevaAppElla(m.red, () => m.reloj.ahora), el: await nuevaAppEl(m.red, () => m.reloj.ahora) }
    await emparejarPorRele(p)
    await p.ella.compartir({ reglas: reglasSinteticas(), compartidos: { fase: true, cuentaAtras: true, calendario: true } })
    parejas.push(p)
  }
  for (const p of parejas) {
    await p.ella.abrir(m.reloj.ahora)
    await p.el.abrir(m.reloj.ahora)
  }

  const CAMPOS = ['cierres', 'diaActividad', 'diaCierre', 'diaCreacion', 'hashLectura', 'pendiente', 'publicaEscritura', 'sobre', 'ultimoNumero']
  assert.equal(m.rele.buzones.size, 3)
  for (const b of m.rele.buzones.values()) {
    assert.deepEqual(Object.keys(b).sort(), CAMPOS, 'solo los campos previstos (G-18)')
    assert.equal(b.sobre.length, TAMANO_SOBRE)
  }
  assert.equal(m.rele.ranuras.size, 0, 'las ranuras se borran al crear el buzón')

  // Ningún dato de ella ni ninguna clave secreta, en ningún formato
  // Sin los días de actividad, cierre y creación, que son fechas y no datos de ella
  const DIAS = ['diaActividad', 'diaCierre', 'diaCreacion']
  const buzones = [...m.rele.buzones.values()].map((b) => Object.fromEntries(Object.entries(b).filter(([k]) => !DIAS.includes(k))))
  const volcado = JSON.stringify({ buzones, totales: m.rele.totales }, (_, v) => (v instanceof Uint8Array ? aBase64url(v) : v))
  // Las palabras se buscan en los bytes y en los campos de texto, no en el base64: en unos
  // 33 000 caracteres de base64 aleatorio, «fase» aparece por azar unas 2 veces de cada 1 000
  const bytes = buzones.flatMap((b) => Object.values(b).flatMap((v) => (v instanceof Uint8Array ? [v] : Array.isArray(v) ? v : [])))
  const texto = JSON.stringify({ buzones, totales: m.rele.totales }, (_, v) => (v instanceof Uint8Array ? null : v))
  for (const palabra of ['fase', 'cuentaAtras', 'calendario', 'menstruacion', 'lutea', ...reglasSinteticas().map((r) => r.inicio)]) {
    assert.equal(texto.includes(palabra), false, `«${palabra}» no aparece en los campos`)
    assert.equal(bytes.some((b) => contiene(b, palabra)), false, `«${palabra}» no aparece en los bytes`)
  }
  for (const p of parejas) {
    for (const secreto of [p.el.d.secretoLectura, p.el.d.lector.clave, p.ella.d.emisor.clave]) {
      assert.equal(volcado.includes(aBase64url(secreto)), false, 'ni el secreto de lectura ni las claves de los sobres')
    }
  }
})
