/**
 * Entrega del código (revisión del 08-12, CE-01; CON-030 §9.3; PA-22, PA-23, PA-24).
 *
 * - Las cabeceras salen de una sola fuente y la CSP no admite código en línea ni otros orígenes.
 * - La comprobación de la construcción rechaza lo que la CSP bloquearía o lo que la debilita.
 * - La comparación con lo servido detecta un archivo cambiado y una cabecera que falta o se repite.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

import { CABECERAS, CSP, CSP_META, htaccess, nginx } from './cabeceras.js'
import { archivos, comprobarConstruccion, huellas, leerHuellas } from './comprobar.js'
import { comprobarServido } from './comprobar-servido.js'

const metaCsp = `<meta http-equiv="Content-Security-Policy" content="${CSP_META.replaceAll("'", '&#39;')}">`
const htmlBueno = `<!doctype html><html><head>${metaCsp}<meta charset="UTF-8"><script type="module" src="/assets/a.js"></script><link rel="stylesheet" href="/assets/a.css"></head><body><div id="root"></div></body></html>`

async function carpeta(archivos) {
  const dir = await mkdtemp(join(tmpdir(), 'consona-entrega-'))
  for (const [ruta, contenido] of Object.entries(archivos)) {
    await mkdir(join(dir, ruta, '..'), { recursive: true })
    await writeFile(join(dir, ruta), contenido)
  }
  return dir
}

const construccion = (cambios = {}) =>
  carpeta({ 'index.html': htmlBueno, 'assets/a.js': 'console.log(1)', 'assets/a.css': 'p{}', '.htaccess': htaccess(), ...cambios })

test('CE-01: la CSP no admite código en línea, eval ni otros orígenes, y prohíbe que la app vaya en un marco', () => {
  assert.doesNotMatch(CSP, /unsafe-inline|unsafe-eval|\*|https?:|data:/)
  assert.match(CSP, /frame-ancestors 'none'/)
  assert.match(CSP, /connect-src 'self'(;|$)/, 'conexiones solo con el propio origen')
  assert.doesNotMatch(CSP_META, /frame-ancestors/, 'en <meta> no vale y el navegador avisa')
  for (const [k, v] of Object.entries(CABECERAS)) {
    assert.ok(htaccess().includes(`Header always set ${k} "${v}"`), `.htaccess: ${k}`)
    assert.ok(nginx().includes(`add_header ${k} "${v}" always;`), `nginx: ${k}`)
  }
})

test('CE-01: una construcción correcta pasa la comprobación', async () => {
  const dir = await construccion()
  try {
    assert.deepEqual(await comprobarConstruccion(dir), [])
  } finally {
    await rm(dir, { recursive: true })
  }
})

for (const [caso, cambios, esperado] of [
  ['sin CSP en la página', { 'index.html': htmlBueno.replace(metaCsp, '') }, 'index.html: falta la CSP'],
  ['con otra CSP', { 'index.html': htmlBueno.replace("script-src &#39;self&#39;", "script-src &#39;self&#39; &#39;unsafe-inline&#39;") }, 'index.html: la CSP no es la de cabeceras.js'],
  ['con la CSP después de un script', { 'index.html': htmlBueno.replace(metaCsp, '').replace('</head>', `${metaCsp}</head>`) }, 'index.html: la CSP va después de un script o un enlace'],
  ['con un script en línea', { 'index.html': htmlBueno.replace('</head>', '<script>alert(1)</script></head>') }, 'index.html: script en línea'],
  ['con un script en línea en mayúsculas', { 'index.html': htmlBueno.replace('</head>', '<SCRIPT>alert(1)</SCRIPT></head>') }, 'index.html: script en línea'],
  ['con un estilo en línea', { 'index.html': htmlBueno.replace('</head>', '<style>p{}</style></head>') }, 'index.html: estilo en línea'],
  ['con un atributo style', { 'index.html': htmlBueno.replace('<div id="root">', '<div id="root" style="color:red">') }, 'index.html: atributo style'],
  ['con un manejador en línea', { 'index.html': htmlBueno.replace('<div id="root">', '<div id="root" onclick="x()">') }, 'index.html: manejador de eventos en línea'],
  ['con el .htaccess sin HSTS', { '.htaccess': htaccess().replace(/.*Strict-Transport-Security.*\n/, '') }, '.htaccess: falta Strict-Transport-Security'],
]) {
  test(`CE-01: la comprobación rechaza una construcción ${caso}`, async () => {
    const dir = await construccion(cambios)
    try {
      assert.ok((await comprobarConstruccion(dir)).includes(esperado), esperado)
    } finally {
      await rm(dir, { recursive: true })
    }
  })
}

test('PA-22: las huellas cubren todos los archivos, en orden, y se leen de vuelta', async () => {
  const dir = await construccion()
  try {
    const texto = await huellas(dir)
    const leidas = leerHuellas(texto)
    assert.deepEqual(Object.keys(leidas), ['.htaccess', 'assets/a.css', 'assets/a.js', 'index.html'])
    assert.equal(texto, await huellas(dir), 'mismo contenido, mismas huellas')
    assert.throws(() => leerHuellas('no es una huella'), /no válida/)
  } finally {
    await rm(dir, { recursive: true })
  }
})

/** Un alojamiento de prueba que sirve una carpeta con las cabeceras dadas. */
async function servir(dir, cabeceras) {
  // Solo sirve los archivos de la carpeta: la URL no se usa para construir rutas
  const servibles = new Set(await archivos(dir))
  const servidor = createServer(async (req, res) => {
    const pedida = req.url === '/' ? 'index.html' : req.url.slice(1)
    const ruta = [...servibles].find((r) => r === pedida)
    if (!ruta) {
      res.writeHead(404)
      res.end()
      return
    }
    res.writeHead(200, cabeceras)
    res.end(await readFile(join(dir, ruta)))
  })
  await new Promise((ok) => servidor.listen(0, '127.0.0.1', ok))
  return { base: `http://127.0.0.1:${servidor.address().port}`, cerrar: () => new Promise((ok) => servidor.close(ok)) }
}

test('PA-24: lo servido coincide con lo publicado; un archivo cambiado o una cabecera que falta o se repite se detectan', async () => {
  const dir = await construccion()
  const publicadas = leerHuellas(await huellas(dir))
  const sinHsts = Object.fromEntries(Object.entries(CABECERAS).filter(([k]) => k !== 'Strict-Transport-Security'))
  const s = await servir(dir, sinHsts)
  try {
    assert.deepEqual(await comprobarServido({ base: s.base, huellas: publicadas }), [], 'en HTTP no se exige HSTS')

    await writeFile(join(dir, 'assets/a.js'), 'fetch("https://otro.ejemplo")')
    assert.deepEqual(await comprobarServido({ base: s.base, huellas: publicadas }), ['assets/a.js: la huella no coincide'])
  } finally {
    await s.cerrar()
  }

  // Sin CSP, y con Referrer-Policy repetida (Apache y nginx a la vez)
  const sinCsp = Object.fromEntries(Object.entries(sinHsts).filter(([k]) => k !== 'Content-Security-Policy'))
  const s2 = await servir(dir, { ...sinCsp, 'Referrer-Policy': ['no-referrer', 'no-referrer'] })
  try {
    const problemas = await comprobarServido({ base: s2.base, huellas: publicadas })
    assert.ok(problemas.includes('cabecera Content-Security-Policy: falta'))
    assert.ok(problemas.includes('cabecera Referrer-Policy: «no-referrer, no-referrer»'))
  } finally {
    await s2.cerrar()
    await rm(dir, { recursive: true })
  }
})
