/**
 * Autenticador sintético para las pruebas: crea una passkey ES256 y firma
 * aserciones como lo haría un móvil. Con `alteracion` se estropea a propósito,
 * para comprobar que la app rechaza cada caso (PA-20).
 *
 * Alteraciones: 'desafio', 'origen', 'rp', 'credencial', 'sin-uv', 'firma', 'cancelar', o null.
 */

import { aBase64url, aleatorios, concatenar, sha256, utf8 } from '../protocolo/codificacion.js'
import { ALGORITMOS } from '../protocolo/webauthn.js'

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

export async function crearAutenticadorSintetico({ origen, rpId }) {
  const par = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify'])
  const spki = new Uint8Array(await crypto.subtle.exportKey('spki', par.publicKey))
  const idCredencial = aleatorios(16)
  let contador = 0

  return {
    alteracion: null,
    registro: () => ({ idCredencial, spki, algoritmo: ALGORITMOS.ES256 }),
    async obtenerAsercion(desafio) {
      const a = this.alteracion
      if (a === 'cancelar') throw new Error('La persona cancela')
      contador += 1
      const c = new Uint8Array(4)
      new DataView(c.buffer).setUint32(0, contador)
      const datosAutenticador = concatenar(await sha256(utf8(a === 'rp' ? 'otro.example' : rpId)), new Uint8Array([a === 'sin-uv' ? 0x01 : 0x05]), c)
      const datosCliente = utf8(
        JSON.stringify({ type: 'webauthn.get', challenge: aBase64url(a === 'desafio' ? aleatorios(32) : desafio), origin: a === 'origen' ? 'https://otro.example' : origen }),
      )
      const firmado = concatenar(datosAutenticador, await sha256(datosCliente))
      const raw = new Uint8Array(await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, par.privateKey, firmado))
      if (a === 'firma') raw[10] ^= 0x01
      return { idCredencial: a === 'credencial' ? aleatorios(16) : idCredencial, datosAutenticador, datosCliente, firma: rawADer(raw) }
    },
  }
}
