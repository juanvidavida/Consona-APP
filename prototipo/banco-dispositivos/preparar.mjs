/**
 * Genera las dos páginas del banco de dispositivos, una por origen:
 *
 *   prototipo/banco-dispositivos/salida/ella  →  pruebas-ella.consonaapp.com
 *   prototipo/banco-dispositivos/salida/el    →  pruebas-el.consonaapp.com
 *
 * Cada carpeta es autosuficiente: la plantilla, los módulos del protocolo que
 * usa (codificacion.js y webauthn.js, copiados sin cambios en lib/), los
 * iconos, el manifiesto, un .htaccess para Apache y la configuración de nginx
 * para pegar en Plesk. Sin dependencias ni paso de compilación.
 *
 * Uso: npm run banco:preparar
 */

import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { CABECERAS, HSTS } from './plantilla/cabeceras.js'

const AQUI = dirname(fileURLToPath(import.meta.url))
const RAIZ = join(AQUI, '..', '..')
const SALIDA = join(AQUI, 'salida')

export const ROLES = {
  ella: { titulo: 'Prueba Consona · ella', corto: 'Prueba ella', color: '#b45309', dominio: 'pruebas-ella.consonaapp.com' },
  el: { titulo: 'Prueba Consona · él', corto: 'Prueba él', color: '#1d4ed8', dominio: 'pruebas-el.consonaapp.com' },
}

function htaccess() {
  const lineas = [
    '# Generado por prototipo/banco-dispositivos/preparar.mjs. No editar a mano.',
    '# Cabeceras de CON-030 §9.3 para el banco de dispositivos.',
    '<IfModule mod_headers.c>',
    ...Object.entries(CABECERAS).map(([k, v]) => `  Header always set ${k} "${v}"`),
    `  Header always set Strict-Transport-Security "${HSTS}"`,
    '</IfModule>',
    'Options -Indexes',
    'AddType application/manifest+json .webmanifest',
    'AddType text/javascript .js',
  ]
  return lineas.join('\n') + '\n'
}

function nginx() {
  const lineas = [
    '# Generado por prototipo/banco-dispositivos/preparar.mjs.',
    '# Pegar en Plesk: Sitios web y dominios > (subdominio) > Configuración de Apache y nginx >',
    '# «Directivas adicionales de nginx». Necesario porque nginx sirve los archivos',
    '# estáticos sin pasar por Apache, y entonces el .htaccess no se aplica.',
    ...Object.entries(CABECERAS).map(([k, v]) => `add_header ${k} "${v}" always;`),
    `add_header Strict-Transport-Security "${HSTS}" always;`,
  ]
  return lineas.join('\n') + '\n'
}

async function preparar(rol, datos) {
  const destino = join(SALIDA, rol)
  await rm(destino, { recursive: true, force: true })
  await mkdir(join(destino, 'lib'), { recursive: true })

  const html = (await readFile(join(AQUI, 'plantilla', 'index.html'), 'utf8'))
    .replaceAll('{{TITULO}}', datos.titulo)
    .replaceAll('{{ROL}}', rol)
    .replaceAll('{{COLOR}}', datos.color)
  await writeFile(join(destino, 'index.html'), html)

  for (const archivo of ['app.js', 'almacen.js', 'estilo.css']) {
    await cp(join(AQUI, 'plantilla', archivo), join(destino, archivo))
  }
  for (const modulo of ['codificacion.js', 'webauthn.js']) {
    await cp(join(RAIZ, 'prototipo', 'protocolo', modulo), join(destino, 'lib', modulo))
  }
  await cp(join(RAIZ, 'public', 'icons', 'icon-192.png'), join(destino, 'icon-192.png'))
  await cp(join(RAIZ, 'public', 'icons', 'icon-512.png'), join(destino, 'icon-512.png'))
  await cp(join(RAIZ, 'public', 'apple-touch-icon.png'), join(destino, 'apple-touch-icon.png'))

  const manifiesto = {
    name: datos.titulo,
    short_name: datos.corto,
    description: 'Banco de dispositivos del prototipo de Consona. Solo datos inventados.',
    start_url: './',
    scope: './',
    display: 'standalone',
    theme_color: datos.color,
    background_color: '#f8fafc',
    icons: [
      { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  }
  await writeFile(join(destino, 'manifest.webmanifest'), JSON.stringify(manifiesto, null, 2) + '\n')
  await writeFile(join(destino, '.htaccess'), htaccess())
  await writeFile(join(SALIDA, `nginx-${rol}.conf`), nginx())
  return destino
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  await mkdir(SALIDA, { recursive: true })
  for (const [rol, datos] of Object.entries(ROLES)) {
    const destino = await preparar(rol, datos)
    console.log(`${rol}: ${destino}  →  https://${datos.dominio}`)
  }
  console.log(`Configuración de nginx para Plesk: ${join(SALIDA, 'nginx-*.conf')}`)
}
