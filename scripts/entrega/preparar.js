/**
 * Después de `vite build`: escribe el .htaccess en dist/, comprueba la construcción y deja,
 * fuera de dist/, las huellas (SHA256SUMS) y las directivas de nginx (CE-01).
 *
 * Uso: node scripts/entrega/preparar.js [dist] [salida]
 */

import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import process from 'node:process'

import { htaccess, nginx } from './cabeceras.js'
import { comprobarConstruccion, huellas } from './comprobar.js'

const [dist = 'dist', salida = 'salida-entrega'] = process.argv.slice(2)

await writeFile(join(dist, '.htaccess'), htaccess())
const problemas = await comprobarConstruccion(dist)
if (problemas.length) {
  console.error(`La construcción no cumple CON-030 §9.3:\n- ${problemas.join('\n- ')}`)
  process.exit(1)
}
await mkdir(salida, { recursive: true })
await writeFile(join(salida, 'SHA256SUMS'), await huellas(dist))
await writeFile(join(salida, 'nginx.conf'), nginx())
console.log(`Construcción comprobada. Huellas en ${join(salida, 'SHA256SUMS')}; nginx en ${join(salida, 'nginx.conf')}.`)
