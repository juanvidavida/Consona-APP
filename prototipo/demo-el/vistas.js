/**
 * Piezas de interfaz de la app de él que comparten las dos demostraciones.
 *
 * La demostración de él (demo-el/app.js) las usa para su pantalla «Hoy». La de ella
 * (demo-ella/app.js) las usa en la vista previa, «así lo verá tu pareja», que según CON-030
 * §2.1 tiene que enseñar las mismas pantallas que ve él.
 *
 * El texto se escribe siempre con textContent, nunca como HTML.
 */

import { TARJETAS } from '../contenido/contenido.js'
import { NOMBRE_CORTO, NOMBRE_FASE, ORDEN_FASES, TEXTOS, compactar } from './presentacion.js'

const SVG = 'http://www.w3.org/2000/svg'

/** Crea un elemento con atributos e hijos (texto o elementos). `alHacerClic` añade el manejador. */
export function h(etiqueta, atributos = {}, ...hijos) {
  const el = etiqueta.startsWith('svg:') ? document.createElementNS(SVG, etiqueta.slice(4)) : document.createElement(etiqueta)
  for (const [k, v] of Object.entries(atributos)) {
    if (k === 'alHacerClic') el.addEventListener('click', v)
    else if (v === true) el.setAttribute(k, '')
    else if (v !== false && v != null) el.setAttribute(k, v)
  }
  for (const hijo of hijos.flat(Infinity)) if (hijo != null && hijo !== false) el.append(hijo instanceof Node ? hijo : document.createTextNode(String(hijo)))
  return el
}

/** append y replaceChildren convierten null en el texto «null» y no aplanan listas: se aplanan y se quitan antes. */
const limpio = (hijos) => hijos.flat(Infinity).filter((x) => x != null && x !== false)
export const anadir = (el, ...hijos) => el.append(...limpio(hijos))
export const poner = (el, ...hijos) => el.replaceChildren(...limpio(hijos))

const parrafo = (t) => h('p', { class: t.startsWith('«') ? 'cita' : null }, t)

/** Una tarjeta de orientación entera: [antetítulo, título, párrafos]. */
export const tarjeta = ([antetitulo, titulo, parrafos]) => h('article', { class: 'bloque tarjeta' },
  h('p', { class: 'antetitulo' }, antetitulo),
  h('h3', {}, titulo),
  parrafos.map(parrafo))

/**
 * El bloque principal de «Hoy» y las tarjetas, a partir de vistaHoy() (presentacion.js).
 * `alCalendario`: qué hace el enlace «Calendario →»; sin él, no hay enlace.
 */
export function bloquesHoy(v, { alCalendario } = {}) {
  const bloque = h('section', { class: 'bloque', 'aria-labelledby': 'titulo-fase' })

  if (v.fase?.tipo === 'datos-antiguos') {
    // Sin estimación: ni rueda ni fase ni cuenta atrás (home-prevision v0.1.6, PRV-07)
    anadir(bloque, h('h2', { id: 'titulo-fase' }, 'Sin estimación'), h('p', {}, TEXTOS.prv07))
  } else if (v.rueda) {
    const { rueda } = v
    anadir(bloque,
      // Rótulo del conjunto (RUE-01)
      h('p', { class: 'antetitulo' }, TEXTOS.rue01),
      h('h2', { id: 'titulo-fase', class: 'sr' }, NOMBRE_FASE[rueda.fase]),
      dibujarRueda(rueda, v.descripcion),
      h('ul', { class: 'fases', 'aria-label': 'Fases de la rueda' }, ORDEN_FASES.map((f) => h('li', { class: `f-${f}${f === rueda.fase ? ' actual' : ''}` }, NOMBRE_CORTO[f], f === rueda.fase ? ' · hoy' : ''))),
      rueda.ventana ? h('p', { class: 'pie centrado' }, 'El arco exterior es la ventana estimada de la próxima regla.') : null,
    )
  } else {
    // Texto de la demostración: ella no comparte la fase, o no hay datos; los dos casos se ven igual (D-B)
    anadir(bloque, h('h2', { id: 'titulo-fase' }, 'Sin fase para hoy'), h('p', { class: 'pie' }, 'No hay una fase para mostrar.'))
  }

  if (v.cuenta) anadir(bloque, h('div', { class: 'cuenta-bloque' }, h('p', { class: 'cuenta' }, v.cuenta.texto), h('p', { class: 'pie' }, TEXTOS.prv03)))

  anadir(bloque,
    h('div', { class: 'enlaces' },
      v.calendario && alCalendario ? h('button', { type: 'button', class: 'enlace', alHacerClic: alCalendario }, 'Calendario →') : null),
    h('details', { class: 'como' }, h('summary', {}, 'Cómo se calcula'),
      // Texto de la demostración, a partir de 0.1b y CON-030 D-12
      h('p', {}, 'Lo calcula el móvil de ella a partir de las fechas de inicio de la regla que ha confirmado. A este móvil solo llega el resultado de lo que ella decide compartir, cifrado.'),
      h('p', {}, 'Es una ventana, no un día exacto, y cambia cuando ella confirma un nuevo inicio. No diagnostica, no confirma la ovulación y no sirve como anticonceptivo.')),
  )

  // Versión compacta (H-12): la primera frase y el resto al tocar «Leer más»
  const tarjetaCompacta = ([antetitulo, titulo, parrafos]) => {
    const { primera, resto } = compactar(parrafos)
    return h('article', { class: 'bloque tarjeta' },
      h('p', { class: 'antetitulo' }, antetitulo),
      h('h3', {}, titulo),
      parrafo(primera),
      resto.length ? h('details', { class: 'como' }, h('summary', {}, TEXTOS.leerMas), resto.map(parrafo)) : null)
  }

  const piezas = [bloque]
  if (v.tarjetas) {
    // Título y nota siempre visibles (H-11): las tarjetas no dicen cómo está ella hoy
    piezas.push(h('section', { class: 'tarjetas', 'aria-label': TEXTOS.tarjetasTitulo },
      h('h2', {}, TEXTOS.tarjetasTitulo),
      h('p', { class: 'pie' }, TEXTOS.tarjetasNota),
      TARJETAS[v.tarjetas.fase].map(tarjetaCompacta)))
  } else if (v.fase?.tipo === 'datos-antiguos') {
    // Contenido general, sin asignar ninguna fase a hoy (revisión clínica de JUA-16, PRV-04)
    piezas.push(h('section', { class: 'tarjetas', 'aria-label': 'Las fases del ciclo' },
      h('h2', {}, 'Las fases del ciclo'),
      h('p', { class: 'pie' }, TEXTOS.prv07General),
      ORDEN_FASES.map((f) => h('details', { class: 'como' }, h('summary', {}, NOMBRE_FASE[f]), TARJETAS[f].map(tarjeta)))))
  }
  return piezas
}

/** El calendario, a partir de vistaCalendario() (presentacion.js). */
export function bloquesCalendario(cal) {
  return [
    cal.anteriores.length ? h('section', { class: 'bloque' }, h('h2', {}, TEXTOS.registradas), h('ul', { class: 'lista' }, cal.anteriores.map((t) => h('li', {}, t)))) : null,
    h('section', { class: 'bloque' }, h('h2', {}, TEXTOS.proxima),
      cal.previstas.length ? h('ul', { class: 'lista' }, cal.previstas.map((t) => h('li', {}, t))) : null,
      h('p', { class: 'pie' }, cal.aviso)),
  ].filter(Boolean)
}

/** La rueda: un tramo por fase, el día de hoy marcado y, por fuera, la ventana de la próxima regla. */
export function dibujarRueda(r, descripcion) {
  const c = 110
  const radio = 80
  const circunferencia = 2 * Math.PI * radio
  const u = circunferencia / r.ciclo
  const svg = h('svg:svg', { viewBox: '0 0 220 220', class: 'rueda', role: 'img', 'aria-label': descripcion })
  const arco = (clase, rad, desde, dias) => {
    const longitud = 2 * Math.PI * rad / r.ciclo
    return h('svg:circle', {
      cx: c, cy: c, r: rad, class: clase,
      'stroke-dasharray': `${Math.max(dias * longitud - 1.5, 0.5)} ${2 * Math.PI * rad}`,
      'stroke-dashoffset': `${-(desde - 1) * longitud}`,
      transform: `rotate(-90 ${c} ${c})`,
    })
  }
  for (const t of r.tramos) svg.append(arco(`tramo t-${t.fase}${t.fase === r.fase ? ' actual' : ''}`, radio, t.desde, t.hasta - t.desde + 1))
  if (r.ventana) {
    // La ventana pasa del final del ciclo al principio del siguiente: dos arcos
    const desde = r.ventana.desde
    const hasta = r.ventana.hasta
    const finCiclo = Math.min(hasta, r.ciclo)
    if (finCiclo >= desde) svg.append(arco('ventana', 101, desde, finCiclo - desde + 1))
    if (hasta > r.ciclo) svg.append(arco('ventana', 101, Math.max(1, desde - r.ciclo), hasta - Math.max(r.ciclo, desde - 1)))
  }
  if (r.dia) {
    const angulo = ((Math.min(r.dia, r.ciclo) - 0.5) * u / radio) - Math.PI / 2
    svg.append(h('svg:circle', { class: 'marcador', cx: c + radio * Math.cos(angulo), cy: c + radio * Math.sin(angulo), r: 9 }))
  }
  return h('figure', { class: 'rueda-figura' }, svg,
    h('div', { class: 'rueda-centro', 'aria-hidden': 'true' },
      // RUE-02: «{Fase} · día {N}», sin repetir «estimada», que va encima (RUE-01; D-05 de la rueda)
      h('strong', {}, NOMBRE_FASE[r.fase]),
      h('small', {}, `Día ${r.dia}`)))
}
