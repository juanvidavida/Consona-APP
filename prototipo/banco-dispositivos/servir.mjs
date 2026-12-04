/**
 * Sirve las dos páginas del banco en el ordenador, con las mismas cabeceras
 * que en el alojamiento, para probarlas antes de subirlas:
 *
 *   http://localhost:4301  →  salida/ella
 *   http://localhost:4302  →  salida/el
 *
 * Dos puertos son dos orígenes, así que la separación de almacenamiento se
 * puede comprobar. Pero las passkeys de los dos usan el mismo identificador de
 * sitio («localhost»): la separación de passkeys (PA-35) solo se prueba con
 * los subdominios reales. Solo escucha en las direcciones locales (127.0.0.1 y ::1).
 *
 * Uso: npm run banco:preparar && npm run banco:servir
 */

import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { dirname, extname, join, normalize, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

import { CABECERAS } from './plantilla/cabeceras.js'

const AQUI = dirname(fileURLToPath(import.meta.url))
const TIPOS = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.png': 'image/png',
  '.webmanifest': 'application/manifest+json',
}

function servir(rol, puerto) {
  const raiz = join(AQUI, 'salida', rol)
  const atender = async (peticion, respuesta) => {
    try {
      const ruta = decodeURIComponent(new URL(peticion.url, 'http://localhost').pathname)
      const archivo = normalize(join(raiz, ruta.endsWith('/') ? `${ruta}index.html` : ruta))
      if (!archivo.startsWith(raiz + sep) || !TIPOS[extname(archivo)]) throw new Error('fuera')
      // Se lee directamente, sin comprobar antes si existe: así no hay carrera entre comprobar y leer
      const contenido = await readFile(archivo)
      respuesta.writeHead(200, { ...CABECERAS, 'Content-Type': TIPOS[extname(archivo)] })
      respuesta.end(contenido)
    } catch {
      respuesta.writeHead(404, CABECERAS)
      respuesta.end('No encontrado')
    }
  }
  // «localhost» puede resolverse a IPv4 o a IPv6: se escucha en las dos direcciones locales
  for (const direccion of ['127.0.0.1', '::1']) createServer(atender).listen(puerto, direccion)
  console.log(`${rol}: http://localhost:${puerto}`)
}

servir('ella', 4301)
servir('el', 4302)
