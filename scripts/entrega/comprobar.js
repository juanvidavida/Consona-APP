/**
 * Comprobaciones de la construcción y huellas de lo que se sirve (CON-030 §9.3; CE-01, PA-22, PA-23).
 */

import { createHash } from 'node:crypto'
import { readdir, readFile } from 'node:fs/promises'
import { join, relative, sep } from 'node:path'

import { CABECERAS, CSP_META } from './cabeceras.js'

/** Descodifica las entidades que usa Vite en los atributos. */
const entidades = (t) => t.replaceAll('&#39;', "'").replaceAll('&quot;', '"').replaceAll('&amp;', '&')

/** Todos los archivos de una carpeta, con su ruta relativa en formato web, en orden. */
export async function archivos(carpeta) {
  const entradas = await readdir(carpeta, { recursive: true, withFileTypes: true })
  return entradas
    .filter((e) => e.isFile())
    .map((e) => relative(carpeta, join(e.parentPath, e.name)).split(sep).join('/'))
    .sort()
}

/** Huellas SHA-256 de cada archivo, en el formato de `sha256sum`. */
export async function huellas(carpeta) {
  const lineas = []
  for (const ruta of await archivos(carpeta)) {
    const hash = createHash('sha256').update(await readFile(join(carpeta, ruta))).digest('hex')
    lineas.push(`${hash}  ${ruta}`)
  }
  return lineas.join('\n') + '\n'
}

/** Lee un archivo de huellas: { ruta: hash }. */
export function leerHuellas(texto) {
  return Object.fromEntries(
    texto
      .split('\n')
      .filter(Boolean)
      .map((l) => {
        const m = /^([0-9a-f]{64}) {2}(.+)$/.exec(l)
        if (!m) throw new Error(`Línea de huellas no válida: ${l}`)
        return [m[2], m[1]]
      }),
  )
}

/**
 * Lo que tiene que cumplir la carpeta construida. Devuelve la lista de problemas (vacía si
 * todo está bien): CSP en cada HTML, ningún script ni estilo en línea, y el .htaccess con
 * todas las cabeceras.
 */
export async function comprobarConstruccion(carpeta) {
  const problemas = []
  const todos = await archivos(carpeta)
  for (const ruta of todos.filter((r) => r.endsWith('.html'))) {
    const html = await readFile(join(carpeta, ruta), 'utf8')
    const meta = /<meta\s+http-equiv="Content-Security-Policy"\s+content="([^"]*)"/i.exec(html)
    if (!meta) problemas.push(`${ruta}: falta la CSP`)
    else {
      if (entidades(meta[1]) !== CSP_META) problemas.push(`${ruta}: la CSP no es la de cabeceras.js`)
      // En la página, la CSP solo se aplica a lo que viene después
      const primero = html.search(/<(script|link|style)\b/i)
      if (primero !== -1 && primero < meta.index) problemas.push(`${ruta}: la CSP va después de un script o un enlace`)
    }
    // Un <script> sin src es código en línea: la CSP lo bloquearía
    for (const s of html.matchAll(/<script\b([^>]*)>/gi)) {
      if (!/\ssrc\s*=/i.test(s[1])) problemas.push(`${ruta}: script en línea`)
    }
    if (/<style\b/i.test(html)) problemas.push(`${ruta}: estilo en línea`)
    if (/\sstyle\s*=/i.test(html)) problemas.push(`${ruta}: atributo style`)
    if (/\son[a-z]+\s*=/i.test(html)) problemas.push(`${ruta}: manejador de eventos en línea`)
  }
  if (!todos.includes('.htaccess')) problemas.push('falta .htaccess')
  else {
    const h = await readFile(join(carpeta, '.htaccess'), 'utf8')
    for (const [k, v] of Object.entries(CABECERAS)) {
      if (!h.includes(`Header always set ${k} "${v}"`)) problemas.push(`.htaccess: falta ${k}`)
    }
  }
  return problemas
}
