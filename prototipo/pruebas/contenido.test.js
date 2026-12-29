/**
 * El contenido que lee él, y que ella puede ver entero (BIE-06, B-07), es letra por letra el de
 * los documentos revisados. La comparación no usa el generador: lee los documentos por su cuenta
 * y comprueba los dos sentidos, que no sobre ni falte ninguna línea.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile, readdir } from 'node:fs/promises'

import { generar } from '../../scripts/contenido/generar.mjs'
import { BIENVENIDA, COMO_FUNCIONA, DOCUMENTOS, PANTALLAS, TARJETAS } from '../contenido/contenido.js'
import { PARA_ELLA } from '../contenido/lectura.js'
import { NOMBRE_FASE } from '../demo-el/presentacion.js'

const EDUCACION = new URL('../../docs/education/', import.meta.url)
const leer = (nombre) => readFile(new URL(nombre, EDUCACION), 'utf8')

/** Todas las cadenas visibles de una parte del módulo, sin identificadores ni tipos. */
const textos = (x) => (typeof x === 'string' ? [x] : Array.isArray(x) ? x.flatMap(textos) : x && typeof x === 'object' ? Object.entries(x).flatMap(([k, v]) => (['id', 'tipo', 'url'].includes(k) ? [] : textos(v))) : [])

/** Una línea de Markdown sin sus marcas. Lo único que se quita del texto son las remisiones a identificadores. */
const llano = (l) => l
  .replace(/^> ?/, '').replace(/^- /, '')
  .replace(/ \(ver (?:DER-01|DER-02|sección \d)\)/g, '')
  .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
  .replaceAll('*', '').trim()

/** Las líneas de un documento entre dos títulos de nivel 2. */
function entre(texto, desde, hasta) {
  const i = texto.search(desde)
  const resto = texto.slice(i)
  const j = resto.slice(4).search(hasta)
  assert.ok(i >= 0 && j >= 0, `${desde} … ${hasta}`)
  return resto.slice(0, j + 4).split('\n').slice(1)
}

const iguales = (delModulo, delDocumento, que) => assert.deepEqual([...new Set(delModulo.map(llano))].sort(), [...new Set(delDocumento.map(llano).filter(Boolean))].sort(), que)

test('contenido: el módulo está al día con los documentos (node scripts/contenido/generar.mjs)', async () => {
  assert.equal(await readFile(new URL('../contenido/contenido.js', import.meta.url), 'utf8'), await generar())
})

test('contenido: sale de la última versión de cada documento', async () => {
  const archivos = await readdir(EDUCACION)
  for (const nombre of Object.values(DOCUMENTOS)) {
    const raiz = nombre.replace(/-v[\d.]+\.md$/, '')
    const ultima = archivos.filter((a) => a.startsWith(`${raiz}-v`)).sort((a, b) => a.localeCompare(b, 'en', { numeric: true })).at(-1)
    assert.equal(nombre, ultima)
  }
})

for (const [clave, p] of Object.entries(PANTALLAS)) {
  test(`contenido: «${p.titulo}» es, letra por letra, la del documento, sin que sobre ni falte nada`, async () => {
    const doc = await leer(DOCUMENTOS[clave])
    const pantalla = entre(doc, /^## \d+\. Texto de la pantalla/m, /^## /m)
      .filter((l) => l !== 'Los identificadores no se muestran en la interfaz.' && !l.startsWith('Cada bloque lleva un identificador'))
      .filter((l) => !/^### (DER-|\w+-00 |\w+-01 )/.test(l))
      .map((l) => l.replace(/^### \w+-\w+ · /, ''))
    const derivacion = entre(doc, /^## \d+\. Mensajes? de derivación/m, /^## /m).filter((l) => l.startsWith('>'))
    iguales(textos([p.titulo, p.subtitulo ?? [], p.bloques]), [...pantalla, ...derivacion], clave)

    // El orden de los bloques es el del documento
    const ids = entre(doc, /^## \d+\. Texto de la pantalla/m, /^## /m).flatMap((l) => l.match(/^### (\w+-\w+)/)?.[1] ?? [])
    assert.deepEqual(p.bloques.map((b) => b.id), ids.filter((id) => !id.endsWith('-00')))

    // Referencias: todas, con su enlace (pantalla 2.4)
    const refs = doc.slice(doc.search(/^## Referencias/m)).split('\n').filter((l) => /^(\d+\. |\[\d+\]: )/.test(l))
    assert.equal(p.referencias.length, refs.length)
    p.referencias.forEach((r, i) => {
      assert.ok(refs[i].replaceAll('*', '').includes(r.texto) || refs[i].includes('(= S-'), r.texto)
      assert.equal(/https:/.test(refs[i]), r.url !== null)
      if (r.url) assert.ok(refs[i].includes(r.url), r.url)
    })
  })
}

test('contenido: la bienvenida y el bloque para ella son, letra por letra, BIE-01 a BIE-06', async () => {
  const doc = entre(await leer(DOCUMENTOS.bienvenida), /^## 2\. Texto/m, /^## /m).filter((l) => l.startsWith('>'))
  iguales(textos(BIENVENIDA), doc, 'bienvenida')
  assert.deepEqual(BIENVENIDA.pasos.map((p) => p.id), ['BIE-01', 'BIE-02', 'BIE-03', 'BIE-04'])
})

test('contenido: «Cómo funciona» es, letra por letra, RUE-04 a RUE-09', async () => {
  const doc = entre(await leer(DOCUMENTOS.comoFunciona), /^### RUE-04/m, /^## /m).filter((l) => l.startsWith('>'))
  iguales(textos(COMO_FUNCIONA.map((b) => b.piezas)), doc, 'cómo funciona')
  assert.deepEqual(COMO_FUNCIONA.map((b) => b.id), ['RUE-04', 'RUE-05', 'RUE-06', 'RUE-07', 'RUE-08', 'RUE-09'])
})

test('contenido: las tarjetas son, letra por letra, las de cada fase tras la revisión clínica', async () => {
  for (const [fase, tarjetas] of Object.entries(TARJETAS)) {
    const doc = await leer(DOCUMENTOS[`tarjetas${fase[0].toUpperCase()}${fase.slice(1)}`])
    const lineas = entre(doc, /^## 2\. Texto de las tarjetas/m, /^## /m)
      .filter((l) => /^(>|### |\*\*Antetítulo)/.test(l)).map((l) => l.replace(/^### /, '').replace('**Antetítulo:** ', ''))
    iguales(textos(tarjetas), lineas, NOMBRE_FASE[fase])
    assert.deepEqual(tarjetas.map((t) => t[1]), ['Qué pasa en su cuerpo', 'Qué no asumir', 'Cómo acompañar'])
  }
})

test('contenido: las dos frases que se lo presentan a ella son las de CON-033 §4.7', async () => {
  const con033 = await readFile(new URL('../../docs/product/consentimiento-ella-v0.1.8.md', import.meta.url), 'utf8')
  for (const t of PARA_ELLA) assert.ok(con033.includes(`> ES: ${t}`), t)
})

test('contenido: ningún identificador interno llega a la pantalla', () => {
  for (const t of textos([BIENVENIDA, COMO_FUNCIONA, PANTALLAS, TARJETAS])) assert.doesNotMatch(t, /\b(SPM|MEN|FOL|OVU|LUT|DER|BIE|RUE|JUA|PRV|[FOL]?S)-\d/, t)
})

test('contenido: la ayuda urgente va antes que el resto de la pantalla (R-04), y los enlaces internos existen', () => {
  for (const k of ['menstruacion', 'lutea', 'antes']) assert.equal(PANTALLAS[k].bloques.findIndex((b) => b.id === 'DER-02'), 1, k)
  const enlaces = textos(PANTALLAS).flatMap((t) => [...t.matchAll(/\]\(([^)]+)\)/g)].map((m) => m[1]))
  assert.deepEqual(enlaces, ['antes'], 'solo LUT-05 enlaza «Antes de la regla» (U-01)')
})

test('contenido: antes de las fuentes se avisa del historial y de que puede sincronizarse', async () => {
  const lectura = await readFile(new URL('../contenido/lectura.js', import.meta.url), 'utf8')
  const mapa = await readFile(new URL('../../docs/product/mapa-de-pantallas.md', import.meta.url), 'utf8')
  const aviso = lectura.match(/'(Los enlaces abren páginas de fuera de Consona\.[^']*)'/)?.[1]
  assert.match(aviso ?? '', /historial del navegador, que puede sincronizarse con otros dispositivos\.$/)
  assert.ok(mapa.includes(`> ES: ${aviso}`), 'el mismo texto que el mapa de pantallas (2.4)')
})
