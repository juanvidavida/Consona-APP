/**
 * Pruebas de la verificación local de passkeys (CON-030 §8) y de la clave en
 * reposo derivada con PRF (§4.2).
 *
 * Es la parte automática de PA-20: con aserciones sintéticas, cualquier
 * aserción inválida se rechaza. La parte con passkeys de verdad se hace en el
 * banco de dispositivos (PA-19, PA-20, PA-39).
 *
 * Un «autenticador sintético» genera claves y firma igual que un móvil, para
 * poder fabricar aserciones válidas y alterarlas campo a campo.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { aBase64url, aBytes, aleatorios, concatenar, sha256, utf8 } from '../protocolo/codificacion.js'
import {
  ALGORITMOS,
  derARaw,
  derivarClaveReposo,
  importarClavePublica,
  verificarAsercion,
} from '../protocolo/webauthn.js'

const ORIGEN = 'https://pruebas-ella.consonaapp.com'
const RP_ID = 'pruebas-ella.consonaapp.com'

/** Firma r‖s de 64 bytes a DER, como la entregan los autenticadores ES256. */
function rawADer(raw) {
  const entero = (bytes) => {
    let v = bytes
    while (v.length > 1 && v[0] === 0 && v[1] < 0x80) v = v.slice(1)
    if (v[0] >= 0x80) v = concatenar(new Uint8Array([0]), v)
    return concatenar(new Uint8Array([0x02, v.length]), v)
  }
  const cuerpo = concatenar(entero(raw.slice(0, 32)), entero(raw.slice(32)))
  return concatenar(new Uint8Array([0x30, cuerpo.length]), cuerpo)
}

async function nuevoAutenticador(algoritmo) {
  const parametros = algoritmo === ALGORITMOS.ES256 ? { name: 'ECDSA', namedCurve: 'P-256' } : { name: 'Ed25519' }
  const par = await crypto.subtle.generateKey(parametros, true, ['sign', 'verify'])
  const spki = new Uint8Array(await crypto.subtle.exportKey('spki', par.publicKey))
  return { algoritmo, par, spki, idCredencial: aleatorios(16), contador: 0 }
}

/** Fabrica una aserción; `cambios` altera campos para las pruebas negativas. */
async function asercion(autenticador, desafio, cambios = {}) {
  const banderas = cambios.banderas ?? 0x05 // UP + UV
  autenticador.contador += 1
  const contador = new Uint8Array(4)
  new DataView(contador.buffer).setUint32(0, autenticador.contador)
  const datosAutenticador = concatenar(
    await sha256(utf8(cambios.rpId ?? RP_ID)),
    new Uint8Array([banderas]),
    contador,
  )
  const datosCliente = utf8(
    JSON.stringify({
      type: cambios.tipo ?? 'webauthn.get',
      challenge: aBase64url(cambios.desafio ?? desafio),
      origin: cambios.origen ?? ORIGEN,
      crossOrigin: cambios.crossOrigin ?? false,
    }),
  )
  const firmado = concatenar(datosAutenticador, await sha256(datosCliente))
  let firma
  if (autenticador.algoritmo === ALGORITMOS.ES256) {
    const raw = new Uint8Array(
      await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, autenticador.par.privateKey, firmado),
    )
    firma = rawADer(raw)
  } else {
    firma = new Uint8Array(await crypto.subtle.sign({ name: 'Ed25519' }, autenticador.par.privateKey, firmado))
  }
  return { idCredencial: cambios.idCredencial ?? autenticador.idCredencial, datosAutenticador, datosCliente, firma }
}

async function verificar(autenticador, desafio, a) {
  return verificarAsercion({
    asercion: a,
    desafioEsperado: desafio,
    origenEsperado: ORIGEN,
    rpId: RP_ID,
    idCredencial: autenticador.idCredencial,
    clavePublica: await importarClavePublica(autenticador.spki, autenticador.algoritmo),
    algoritmo: autenticador.algoritmo,
  })
}

for (const [nombre, algoritmo] of [
  ['ES256', ALGORITMOS.ES256],
  ['Ed25519', ALGORITMOS.ED25519],
]) {
  test(`${nombre}: una aserción válida se acepta y devuelve el contador`, async () => {
    const aut = await nuevoAutenticador(algoritmo)
    const desafio = aleatorios(32)
    const r = await verificar(aut, desafio, await asercion(aut, desafio))
    assert.deepEqual(r, { ok: true, contador: 1 })
  })

  const negativas = [
    ['otra credencial', { idCredencial: aleatorios(16) }, 'credencial'],
    ['otro desafío', { desafio: aleatorios(32) }, 'desafio'],
    ['tipo de registro, no de aserción', { tipo: 'webauthn.create' }, 'tipo'],
    ['otro origen', { origen: 'https://pruebas-el.consonaapp.com' }, 'origen'],
    ['incrustada desde otro origen', { crossOrigin: true }, 'origen'],
    ['otro identificador del sitio', { rpId: 'pruebas-el.consonaapp.com' }, 'rp'],
    ['sin presencia del usuario', { banderas: 0x04 }, 'presencia'],
    ['sin verificación del usuario', { banderas: 0x01 }, 'verificacion'],
  ]
  for (const [caso, cambios, motivo] of negativas) {
    test(`${nombre}: se rechaza una aserción: ${caso}`, async () => {
      const aut = await nuevoAutenticador(algoritmo)
      const desafio = aleatorios(32)
      const r = await verificar(aut, desafio, await asercion(aut, desafio, cambios))
      assert.deepEqual(r, { ok: false, motivo })
    })
  }

  test(`${nombre}: se rechaza una aserción con un byte cambiado en la firma o en los datos`, async () => {
    const aut = await nuevoAutenticador(algoritmo)
    const desafio = aleatorios(32)
    const original = await asercion(aut, desafio)

    const firma = new Uint8Array(original.firma)
    firma[firma.length - 1] ^= 0x01
    assert.equal((await verificar(aut, desafio, { ...original, firma })).ok, false)

    const datosAutenticador = new Uint8Array(original.datosAutenticador)
    datosAutenticador[36] ^= 0x01 // un bit del contador
    assert.deepEqual(await verificar(aut, desafio, { ...original, datosAutenticador }), { ok: false, motivo: 'firma' })
  })

  test(`${nombre}: se rechaza una aserción firmada con otra passkey`, async () => {
    const aut = await nuevoAutenticador(algoritmo)
    const intrusa = await nuevoAutenticador(algoritmo)
    intrusa.idCredencial = aut.idCredencial
    const desafio = aleatorios(32)
    assert.deepEqual(await verificar(aut, desafio, await asercion(intrusa, desafio)), { ok: false, motivo: 'firma' })
  })
}

test('datos malformados no lanzan excepciones: se rechazan', async () => {
  const aut = await nuevoAutenticador(ALGORITMOS.ES256)
  const desafio = aleatorios(32)
  const buena = await asercion(aut, desafio)
  const casos = [
    { ...buena, datosCliente: utf8('esto no es JSON') },
    { ...buena, datosCliente: new Uint8Array([0xff, 0xfe]) },
    { ...buena, datosAutenticador: new Uint8Array(10) },
    { ...buena, firma: new Uint8Array([0x30, 0x02, 0x02, 0x00]) },
  ]
  for (const a of casos) assert.equal((await verificar(aut, desafio, a)).ok, false)
})

test('derARaw convierte una firma DER y rechaza DER mal formado', () => {
  const raw = aleatorios(64)
  raw[0] |= 0x80 // fuerza el cero de relleno en DER
  assert.deepEqual(derARaw(rawADer(raw)), raw)
  assert.throws(() => derARaw(new Uint8Array([0x30, 0x01, 0x00])))
  assert.throws(() => derARaw(concatenar(rawADer(raw), new Uint8Array([0]))))
})

test('la clave en reposo derivada de PRF descifra solo con la misma salida de PRF', async () => {
  const salidaPrf = aleatorios(32)
  const registro = utf8('fecha sintética 2001-01-01')
  const nonce = aleatorios(12)

  const clave = await derivarClaveReposo(salidaPrf)
  assert.equal(clave.extractable, false)
  const cifrado = await crypto.subtle.encrypt({ name: 'AES-GCM', iv: nonce }, clave, registro)

  // Otro desbloqueo con la misma passkey da la misma salida y la misma clave
  const otraVez = await derivarClaveReposo(new Uint8Array(salidaPrf))
  const claro = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: nonce }, otraVez, cifrado)
  assert.deepEqual(aBytes(claro), registro)

  // Con otra salida de PRF (otra passkey, o sin desbloqueo) no se descifra
  const ajena = await derivarClaveReposo(aleatorios(32))
  await assert.rejects(crypto.subtle.decrypt({ name: 'AES-GCM', iv: nonce }, ajena, cifrado))
})
