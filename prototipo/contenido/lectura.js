/**
 * El lector del contenido educativo, común a las dos demostraciones.
 *
 * En la app de él es la pestaña «Comprender» y la lectura opcional de la bienvenida; en la de
 * ella, «Ver todo lo que lee tu pareja» (BIE-06, B-07): las mismas pantallas con el mismo texto.
 * Todo es contenido fijo. No recibe datos, no guarda ni anota qué se abre, y no llama a ningún
 * servidor (R-01 a R-03 de cada pantalla). Los textos salen de contenido.js, generado desde los
 * documentos; los que no tienen documento están marcados como «texto de la demostración».
 *
 * El texto se escribe siempre con textContent, nunca como HTML.
 */

import { NOMBRE_FASE, ORDEN_FASES, TEXTOS } from '../demo-el/presentacion.js'
import { h, tarjeta } from '../demo-el/vistas.js'
import { BIENVENIDA, COMO_FUNCIONA, PANTALLAS, TARJETAS } from './contenido.js'

const FASES = ['menstruacion', 'folicular', 'ovulatoria', 'lutea']

/** Título de una página del lector, también para «← volver». */
export function tituloDe(clave) {
  const [tipo, de] = clave.split(':')
  if (tipo === 'comprender') return 'Comprender'
  if (tipo === 'todo') return BIENVENIDA.paraElla.titulo
  if (tipo === 'como-funciona') return 'Cómo funciona'
  if (tipo === 'bienvenida') return 'Bienvenida'
  if (tipo === 'tarjetas') return NOMBRE_FASE[de]
  if (tipo === 'fuentes') return 'Fuentes'
  return PANTALLAS[tipo].titulo
}

/** Texto con **negritas** y [enlaces](clave) a otra página. Un teléfono en negrita se puede pulsar (R-05). */
function enLinea(texto, abrir) {
  return texto.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([a-z-]+\))/).map((parte) => {
    const negrita = parte.match(/^\*\*(.+)\*\*$/)?.[1]
    if (negrita) return /^\d{3}$/.test(negrita) ? h('a', { href: `tel:${negrita}` }, h('strong', {}, negrita)) : h('strong', {}, negrita)
    const enlace = parte.match(/^\[(.+)\]\(([a-z-]+)\)$/)
    if (enlace) return abrir ? h('button', { type: 'button', class: 'enlace en-linea', alHacerClic: () => abrir(enlace[2]) }, enlace[1]) : enlace[1]
    return parte
  })
}

/** Piezas de contenido.js: { t } rótulo, { p } párrafo, { ul } lista. */
export function dibujarPiezas(piezas, abrir) {
  return piezas.map((x) => {
    if (x.ul) return h('ul', {}, x.ul.map((t) => h('li', {}, enLinea(t, abrir))))
    return x.t ? h('p', { class: 'rotulo' }, h('strong', {}, x.t)) : h('p', {}, enLinea(x.p, abrir))
  })
}

/** Un bloque con su título: los de las pantallas, la bienvenida o «Cómo funciona». */
export function dibujarBloque({ tipo, titulo, piezas }, { abrir, despues = null } = {}) {
  if (tipo === 'nota') return h('div', { class: 'nota' }, dibujarPiezas(piezas, abrir))
  return h('section', { class: tipo === 'urgente' ? 'bloque urgente' : 'bloque' }, titulo ? h('h2', {}, titulo) : null, dibujarPiezas(piezas, abrir), despues)
}

/** La ayuda urgente general (DER-02 de «Antes de la regla»), para la «Ayuda» de la app de él (C.3). */
export const ayudaUrgente = () => dibujarBloque(PANTALLAS.antes.bloques.find((b) => b.id === 'DER-02'))

/** Mensaje contra la coerción (CON-013 V-11): va con el primer paso de la bienvenida de él (0.1a). */
export const contraLaCoercion = () => h('section', { class: 'coercion' }, h('h2', {}, 'Antes de nada'), h('p', {}, TEXTOS.coercion))

const boton = (texto, alHacerClic) => h('button', { type: 'button', class: 'enlace', alHacerClic }, texto)

/** Un paso de la bienvenida, tal como lo lee él. El de BIE-02 lleva su enlace. */
export function pasoBienvenida(i, abrir) {
  const paso = BIENVENIDA.pasos[i]
  return [
    dibujarBloque(paso, { abrir, despues: paso.enlace ? boton(paso.enlace, () => abrir('antes')) : null }),
    i === 0 ? contraLaCoercion() : null,
  ]
}

function indice(titulo, claves, abrir) {
  return h('section', { class: 'bloque' }, h('h2', {}, titulo),
    h('ul', { class: 'indice' }, claves.map((k) => h('li', {}, boton(tituloDe(k), () => abrir(k))))))
}

function contenido(clave, abrir) {
  const [tipo, de] = clave.split(':')
  const h1 = h('h1', {}, tituloDe(clave))
  switch (tipo) {
    // Índice de la app de él. «Antes de la regla» no va aquí: se abre desde «Cómo funciona», la bienvenida y LUT-05 (U-01)
    case 'comprender':
      return [h1, indice('Cómo leer la app', ['como-funciona'], abrir), indice('El cuerpo en cada fase', FASES, abrir)]
    // Índice de la app de ella: todo lo que lee él (B-07)
    case 'todo':
      return [
        h1,
        // Propuestos en CON-033 §4.7
        PARA_ELLA.map((t) => h('p', { class: 'nota' }, t)),
        indice('Al empezar', ['bienvenida'], abrir),
        indice('En «Hoy», según la fase estimada', ORDEN_FASES.map((f) => `tarjetas:${f}`), abrir),
        indice('En «Comprender»', ['como-funciona', ...FASES, 'antes'], abrir),
      ]
    case 'bienvenida':
      return [h1, BIENVENIDA.pasos.map((_, i) => pasoBienvenida(i, abrir))]
    case 'como-funciona':
      return [
        h1,
        COMO_FUNCIONA.map((b) => dibujarBloque(b, { abrir })),
        // Los dos enlaces de la pantalla: U-01 de «Antes de la regla» y B-01 de la bienvenida
        h('div', { class: 'enlaces' }, boton('Antes de la regla →', () => abrir('antes')), boton('Volver a leer la bienvenida', () => abrir('bienvenida'))),
      ]
    case 'tarjetas':
      return [h1, h('section', { class: 'tarjetas' }, h('h2', {}, TEXTOS.tarjetasTitulo), h('p', { class: 'pie' }, TEXTOS.tarjetasNota), TARJETAS[de].map(tarjeta))]
    case 'fuentes':
      return [
        h1,
        h('p', { class: 'pie' }, tituloDe(de)),
        // Texto de la demostración: el aviso antes de salir de la app (mapa de pantallas, 2.4)
        h('p', { class: 'nota' }, 'Los enlaces abren páginas de fuera de Consona. Al abrirlas, esos sitios pueden saber que las has visitado, y quedan en el historial del navegador, que puede sincronizarse con otros dispositivos.'),
        h('ol', { class: 'referencias' }, PANTALLAS[de].referencias.map((r) => h('li', {}, r.texto, r.url ? [' ', h('a', { href: r.url, target: '_blank', rel: 'noopener noreferrer' }, 'Abrir la fuente')] : null))),
      ]
    default: {
      const p = PANTALLAS[tipo]
      return [
        h('div', {}, h1, p.subtitulo ? h('p', { class: 'fecha' }, p.subtitulo) : null),
        p.bloques.map((b) => dibujarBloque(b, { abrir, despues: b.tipo === 'fuentes' ? boton('Ver las fuentes de esta pantalla', () => abrir(`fuentes:${tipo}`)) : null })),
      ]
    }
  }
}

/** Textos de la demostración para la app de ella, propuestos en CON-033 §4.7. */
export const PARA_ELLA = [
  'Es lo que lee tu pareja en su app, palabra por palabra. Está escrito para tu pareja: donde dice «tu pareja», habla de ti.',
  'Es contenido general, igual para todo el mundo: no usa tus datos. Consona no te dice qué ha leído tu pareja, ni le dice que tú lo has abierto.',
]

/**
 * La página abierta y cómo volver. `pila` son las páginas abiertas, la última es la que se ve;
 * `ir(pila)` las cambia; `salir`, { texto, accion }, adónde vuelve la primera (sin él, no hay botón).
 */
export function lector({ pila, ir, salir = null }) {
  const anterior = pila.at(-2)
  const volver = anterior ? boton(`← ${tituloDe(anterior)}`, () => ir(pila.slice(0, -1))) : salir ? boton(`← ${salir.texto}`, salir.accion) : null
  return [volver ? h('div', {}, volver) : null, contenido(pila.at(-1), (clave) => ir([...pila, clave]))]
}
