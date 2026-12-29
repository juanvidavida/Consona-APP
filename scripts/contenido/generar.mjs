/**
 * Genera prototipo/contenido/contenido.js: el contenido educativo que lee él, tomado de los
 * documentos de docs/education/ sin cambiar una letra. Lo usan las dos demostraciones: la de él,
 * para sus pantallas, y la de ella, para «Ver todo lo que lee tu pareja» (BIE-06).
 *
 * Uso, desde la carpeta del proyecto y sin instalar dependencias:
 *   node scripts/contenido/generar.mjs
 *
 * Al publicar una versión nueva de un documento, se cambia aquí su nombre y se vuelve a ejecutar.
 * La prueba prototipo/pruebas/contenido.test.js falla si el módulo no está al día.
 *
 * Lo único que no pasa a las pantallas son las marcas de trabajo de los documentos: los
 * identificadores de bloque («SPM-03»), las remisiones a ellos («(ver DER-01)», «(ver sección 5)»)
 * y los códigos de las fichas de investigación en las referencias.
 */

import { readFile, writeFile } from 'node:fs/promises'
import { argv } from 'node:process'
import { fileURLToPath } from 'node:url'

const RAIZ = new URL('../../', import.meta.url)
const SALIDA = new URL('prototipo/contenido/contenido.js', RAIZ)

export const DOCUMENTOS = {
  bienvenida: 'bienvenida-v0.1.3.md',
  comoFunciona: 'rueda-ciclo-v0.1.3.md',
  antes: 'spm-tdpm-v0.8.4.md',
  menstruacion: 'menstruacion-v0.3.4.md',
  folicular: 'folicular-v0.3.4.md',
  ovulatoria: 'ovulatoria-v0.2.4.md',
  lutea: 'lutea-v0.4.4.md',
  tarjetasMenstruacion: 'home-cards-menstruation-v0.7.0.md',
  tarjetasFolicular: 'home-cards-follicular-v0.7.0.md',
  tarjetasOvulatoria: 'home-cards-ovulatory-v0.7.0.md',
  tarjetasLutea: 'home-cards-luteal-v0.6.0.md',
}

const PANTALLAS = ['menstruacion', 'folicular', 'ovulatoria', 'lutea', 'antes']

/** El apartado cuyo título de nivel 2 cumple `titulo`, sin el título. */
function apartado(texto, titulo) {
  const partes = texto.split(/^## /m).slice(1)
  const parte = partes.find((p) => titulo.test(p.slice(0, p.indexOf('\n'))))
  if (!parte) throw new Error(`Falta el apartado ${titulo}`)
  return parte.slice(parte.indexOf('\n') + 1)
}

/** Los bloques «### título» de un apartado: [{ cabecera, lineas }]. */
function subapartados(texto) {
  return texto.split(/^### /m).slice(1).map((p) => {
    const [cabecera, ...lineas] = p.split('\n')
    return { cabecera: cabecera.trim(), lineas }
  })
}

const citadas = (lineas) => lineas.filter((l) => l.startsWith('>')).map((l) => l.replace(/^> ?/, ''))

/** Quita las remisiones a identificadores y cambia los enlaces a documentos por el nombre de la pantalla. */
const limpiar = (t) => t
  .replace(/ \(ver (DER-\d+|sección \d+)\)/g, '')
  .replace(/\]\(\.\/spm-tdpm-[^)]+\)/g, '](antes)')
  .trim()

/** Líneas de Markdown a piezas: { t } rótulo en negrita, { p } párrafo, { ul } lista. */
function piezas(lineas) {
  const r = []
  for (const linea of lineas.map(limpiar)) {
    if (!linea) continue
    const rotulo = linea.match(/^\*\*([^*]+)\*\*$/)
    if (linea.startsWith('- ')) {
      if (!r.at(-1)?.ul) r.push({ ul: [] })
      r.at(-1).ul.push(linea.slice(2))
    } else r.push(rotulo ? { t: rotulo[1] } : { p: linea })
  }
  return r
}

/** Un bloque citado cuya primera línea en negrita es su título. */
function conTitulo(lineas) {
  const [primera, ...resto] = piezas(citadas(lineas))
  if (!primera?.t) throw new Error('Se esperaba un título en negrita')
  return { titulo: primera.t, piezas: resto }
}

function pantalla(texto) {
  const derivacion = Object.fromEntries(subapartados(apartado(texto, /Mensajes? de derivación/)).map((s) => [s.cabecera.slice(0, 6), s.lineas]))
  const r = { titulo: '', subtitulo: null, bloques: [] }
  for (const { cabecera, lineas } of subapartados(apartado(texto, /Texto de la pantalla/))) {
    const [id, titulo] = limpiar(cabecera).split(' · ')
    if (id.startsWith('DER-')) r.bloques.push({ id, tipo: id === 'DER-02' ? 'urgente' : 'profesional', ...conTitulo(derivacion[id]) })
    else if (id.endsWith('-00')) {
      const [nombre, sub] = piezas(lineas)
      r.titulo = nombre.t
      r.subtitulo = sub?.p ?? null
    } else if (id.endsWith('-01')) r.bloques.push({ id, tipo: 'nota', titulo: null, piezas: piezas(citadas(lineas)) })
    else r.bloques.push({ id, tipo: titulo === 'Fuentes' ? 'fuentes' : 'texto', titulo, piezas: piezas(lineas) })
  }
  r.referencias = referencias(apartado(texto, /^Referencias/))
  return r
}

/** Lista numerada (pantallas de fase) o enlaces de Markdown («Antes de la regla»). */
function referencias(texto) {
  return texto.split('\n').flatMap((linea) => {
    const enlace = linea.match(/^\[\d+\]: (\S+) "(.+)"$/)
    if (enlace) return [{ texto: enlace[2], url: enlace[1] }]
    const numerada = linea.match(/^\d+\. (.+)$/)
    if (!numerada) return []
    const url = numerada[1].match(/<(https:[^>]+)>/)?.[1] ?? null
    return [{ texto: numerada[1].replace(/ ?<https:[^>]+>/, '').replace(/ \*\([^)]+\)\*$/, '').replace(/ \(= S-\d+ [^)]+\)/, '').replaceAll('*', '').trim(), url }]
  })
}

function bienvenida(texto) {
  const b = Object.fromEntries(subapartados(apartado(texto, /^2\. Texto/)).map((s) => [s.cabecera.slice(0, 6), s.lineas]))
  /** La última línea del bloque es el texto del enlace. */
  const conEnlace = (lineas) => {
    const r = conTitulo(lineas)
    return { titulo: r.titulo, piezas: r.piezas.slice(0, -1), enlace: r.piezas.at(-1).p }
  }
  const [{ ul: casillas }, { p: nota }] = piezas(citadas(b['BIE-05']))
  return {
    pasos: [
      { id: 'BIE-01', ...conTitulo(b['BIE-01']) },
      { id: 'BIE-02', ...conEnlace(b['BIE-02']) },
      { id: 'BIE-03', ...conTitulo(b['BIE-03']) },
      { id: 'BIE-04', ...conTitulo(b['BIE-04']) },
    ],
    confirmacion: { casillas, nota },
    paraElla: conEnlace(b['BIE-06']),
  }
}

/** «Cómo funciona»: RUE-04 a RUE-09. */
function comoFunciona(texto) {
  return subapartados(apartado(texto, /^2\. Texto/)).flatMap(({ cabecera, lineas }) => {
    const m = cabecera.match(/^(RUE-\d+) · Cómo funciona: (.)(.*)$/)
    return m ? [{ id: m[1], tipo: 'texto', titulo: m[2].toUpperCase() + m[3], piezas: piezas(citadas(lineas)) }] : []
  })
}

/** Tarjetas de una fase: [antetítulo, título, párrafos]. */
function tarjetas(texto) {
  return subapartados(apartado(texto, /^2\. Texto de las tarjetas/)).map(({ cabecera, lineas }) => [
    lineas.find((l) => l.startsWith('**Antetítulo:**')).replace('**Antetítulo:** ', '').trim(),
    cabecera,
    citadas(lineas).filter(Boolean),
  ])
}

/** El texto completo del módulo, a partir de los documentos. */
export async function generar() {
  const doc = Object.fromEntries(await Promise.all(Object.entries(DOCUMENTOS).map(async ([k, f]) => [k, await readFile(new URL(`docs/education/${f}`, RAIZ), 'utf8')])))
  const exportar = (nombre, comentario, valor) => `/** ${comentario} */\nexport const ${nombre} = ${JSON.stringify(valor, null, 2)}\n`
  return [
    '// Generado por scripts/contenido/generar.mjs a partir de docs/education/. No editar a mano:\n// cambiar el documento, su versión en el generador y volver a ejecutarlo.\n',
    exportar('DOCUMENTOS', 'Documento y versión de los que sale cada parte.', DOCUMENTOS),
    exportar('BIENVENIDA', 'Bienvenida de él (BIE-01 a BIE-05) y el bloque de la app de ella (BIE-06).', bienvenida(doc.bienvenida)),
    exportar('COMO_FUNCIONA', '«Cómo funciona» (RUE-04 a RUE-09).', comoFunciona(doc.comoFunciona)),
    exportar('PANTALLAS', 'Las cuatro pantallas de «Comprender» y «Antes de la regla», con sus referencias.', Object.fromEntries(PANTALLAS.map((k) => [k, pantalla(doc[k])]))),
    exportar('TARJETAS', 'Tarjetas de orientación por fase: [antetítulo, título, párrafos].', {
      menstruacion: tarjetas(doc.tarjetasMenstruacion),
      folicular: tarjetas(doc.tarjetasFolicular),
      ovulatoria: tarjetas(doc.tarjetasOvulatoria),
      lutea: tarjetas(doc.tarjetasLutea),
    }),
  ].join('\n')
}

if (argv[1] === fileURLToPath(import.meta.url)) {
  await writeFile(SALIDA, await generar())
  console.log(`Escrito ${fileURLToPath(SALIDA)}`)
}
