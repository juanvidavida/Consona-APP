/**
 * Sirve el laboratorio del protocolo en el ordenador:
 *
 *   http://localhost:4310
 *
 * Solo entrega archivos de prototipo/ y de src/motor/ (el cálculo de fechas que
 * usa el prototipo), con una política de seguridad de contenido estricta. Solo
 * escucha en las direcciones locales (127.0.0.1 y ::1).
 *
 * Uso, desde la carpeta del proyecto y sin instalar dependencias:
 *   node prototipo/laboratorio/servir.mjs   (o npm run laboratorio)
 */

import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { dirname, extname, join, normalize, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const RAIZ = normalize(join(dirname(fileURLToPath(import.meta.url)), '..', '..'))
const PERMITIDAS = [join(RAIZ, 'prototipo') + sep, join(RAIZ, 'src', 'motor') + sep]
const PUERTO = 4310
const TIPOS = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
}
const CABECERAS = {
  'Content-Security-Policy': "default-src 'none'; script-src 'self'; style-src 'self'; connect-src 'self'; img-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'Cache-Control': 'no-store',
}

async function atender(peticion, respuesta) {
  try {
    const ruta = decodeURIComponent(new URL(peticion.url, 'http://localhost').pathname)
    if (ruta === '/') {
      respuesta.writeHead(302, { ...CABECERAS, Location: '/prototipo/laboratorio/' })
      return respuesta.end()
    }
    const archivo = normalize(join(RAIZ, ruta.endsWith('/') ? `${ruta}index.html` : ruta))
    if (!PERMITIDAS.some((p) => archivo.startsWith(p)) || !TIPOS[extname(archivo)]) throw new Error('fuera')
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
for (const direccion of ['127.0.0.1', '::1']) createServer(atender).listen(PUERTO, direccion)
console.log(`Laboratorio del protocolo: http://localhost:${PUERTO}`)
