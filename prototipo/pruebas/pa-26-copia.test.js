/**
 * PA-26 (AM-31, AM-54). Copia de ella con datos sintéticos.
 * Resultado exigido: códigos de 128 bits generados por la app, sin campo para
 * elegirlos; la copia no se abre sin el código correcto, con la cabecera
 * alterada o con otra versión. Además: la copia no puede llevar nada del vínculo.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { abrirCopia, codigoABytes, crearCopia, generarCodigo } from '../protocolo/copia.js'
import { AHORA } from './ayudas.js'

const DATOS = { reglas: [{ inicio: '2001-02-01', duracion: 5 }, { inicio: '2001-03-02' }], preferencias: {} }

test('PA-26: el código lo genera la app, tiene 128 bits y no se repite', () => {
  const codigos = new Set()
  for (let i = 0; i < 200; i++) {
    const c = generarCodigo()
    assert.match(c, /^[0-9A-HJKMNP-TV-Z]{4}(-[0-9A-HJKMNP-TV-Z]{4}){5}-[0-9A-HJKMNP-TV-Z]{2}$/)
    assert.equal(codigoABytes(c).length, 16)
    codigos.add(c)
  }
  assert.equal(codigos.size, 200)
})

test('PA-26: el código admite minúsculas, espacios y O por 0, pero no uno inventado', () => {
  const c = generarCodigo()
  assert.deepEqual(codigoABytes(c.toLowerCase().replaceAll('-', ' ')), codigoABytes(c))
  assert.deepEqual(codigoABytes(c.replaceAll('0', 'O')), codigoABytes(c))
  for (const malo of ['', '1234', 'mi-contraseña', c + 'X', 'ZZZZ-ZZZZ-ZZZZ-ZZZZ-ZZZZ-ZZZZ-ZZ']) assert.throws(() => codigoABytes(malo), malo)
})

test('PA-26: con el código correcto se recupera; sin él, con la cabecera alterada o con otra versión, no', async () => {
  const codigo = generarCodigo()
  const copia = await crearCopia({ papel: 'ella', datos: DATOS, codigo, ahora: AHORA })
  assert.deepEqual((await abrirCopia(copia, codigo)).datos, DATOS)

  await assert.rejects(abrirCopia(copia, generarCodigo()), /incorrecto/)
  for (const posicion of [13, 15, 31, 40, copia.length - 1]) {
    const alterada = new Uint8Array(copia)
    alterada[posicion] ^= 0x01
    await assert.rejects(abrirCopia(alterada, codigo), undefined, `byte ${posicion}`)
  }
  const otraVersion = new Uint8Array(copia)
  otraVersion[13] = 2
  await assert.rejects(abrirCopia(otraVersion, codigo), /Versión/)
  await assert.rejects(abrirCopia(copia.slice(0, 20), codigo))
})

test('PA-26 y D-10: la copia no admite consentimientos, claves ni nada del vínculo', async () => {
  const codigo = generarCodigo()
  for (const campo of ['compartidos', 'referencia', 'claves', 'emisor', 'secretoLectura']) {
    await assert.rejects(crearCopia({ papel: 'ella', datos: { ...DATOS, [campo]: 'x' }, codigo, ahora: AHORA }), new RegExp(campo))
  }
  await assert.rejects(crearCopia({ papel: 'el', datos: { ajustes: {}, reglas: [] }, codigo, ahora: AHORA }), /reglas/)
})
