/**
 * Compara lo que sirve el alojamiento con lo publicado (CON-030 §9.3; CE-01). Es la base de la
 * vigilancia externa (PA-24): se ejecuta fuera del servidor de la app, a mano o programado.
 *
 * Descarga cada archivo de SHA256SUMS y compara su huella, y comprueba las cabeceras de la
 * página principal. No ve una versión distinta servida solo a una persona (AM-27).
 *
 * Uso: node scripts/entrega/comprobar-servido.js https://app.ejemplo SHA256SUMS
 */

import { Buffer } from 'node:buffer'
import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import process from 'node:process'
import { pathToFileURL } from 'node:url'

import { CABECERAS } from './cabeceras.js'
import { leerHuellas } from './comprobar.js'

// Apache no sirve el .htaccess: se comprueba por sus efectos, las cabeceras
const NO_SERVIDOS = new Set(['.htaccess'])

/** Devuelve la lista de diferencias (vacía si coincide todo). */
export async function comprobarServido({ base, huellas, fetch = globalThis.fetch }) {
  const problemas = []
  const raiz = base.replace(/\/+$/, '')
  const principal = await fetch(`${raiz}/`, { cache: 'no-store', redirect: 'error' })
  for (const [k, v] of Object.entries(CABECERAS)) {
    if (k === 'Strict-Transport-Security' && !raiz.startsWith('https:')) continue
    const servida = principal.headers.get(k)
    if (servida !== v) problemas.push(`cabecera ${k}: ${servida === null ? 'falta' : `«${servida}»`}`)
  }
  for (const [ruta, esperada] of Object.entries(huellas)) {
    if (NO_SERVIDOS.has(ruta)) continue
    const r = await fetch(`${raiz}/${ruta}`, { cache: 'no-store', redirect: 'error' })
    if (!r.ok) {
      problemas.push(`${ruta}: ${r.status}`)
      continue
    }
    const hash = createHash('sha256').update(Buffer.from(await r.arrayBuffer())).digest('hex')
    if (hash !== esperada) problemas.push(`${ruta}: la huella no coincide`)
  }
  return problemas
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const [base, archivo = 'salida-entrega/SHA256SUMS'] = process.argv.slice(2)
  if (!base) {
    console.error('Uso: node scripts/entrega/comprobar-servido.js https://app.ejemplo [SHA256SUMS]')
    process.exit(2)
  }
  const problemas = await comprobarServido({ base, huellas: leerHuellas(await readFile(archivo, 'utf8')) })
  if (problemas.length) {
    console.error(`Lo servido no coincide con lo publicado:\n- ${problemas.join('\n- ')}`)
    process.exit(1)
  }
  console.log('Lo servido coincide con lo publicado.')
}
