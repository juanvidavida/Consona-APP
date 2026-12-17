/**
 * Laboratorio del protocolo: la interfaz. Dibuja lo que devuelve
 * Laboratorio.instantanea() y conecta los botones con sus acciones.
 * Toda la lógica está en escenario.js.
 *
 * El texto se escribe siempre con textContent, nunca como HTML.
 */

import { GUIONES, Laboratorio, MODOS, NOMBRES_ALCANCE, ejecutarGuion } from './escenario.js'

const PAUSA_GUION_MS = 650

/** Crea un elemento con atributos e hijos (texto o elementos). */
function h(etiqueta, atributos = {}, ...hijos) {
  const el = document.createElement(etiqueta)
  for (const [k, v] of Object.entries(atributos)) {
    if (k === 'alHacerClic') el.addEventListener('click', v)
    else if (v === true) el.setAttribute(k, '')
    else if (v !== false && v != null) el.setAttribute(k, v)
  }
  for (const hijo of hijos.flat()) if (hijo != null) el.append(hijo instanceof Node ? hijo : document.createTextNode(String(hijo)))
  return el
}

const $ = (id) => document.getElementById(id)

/** Sustituye el contenido de un elemento, sin los hijos nulos. */
const poner = (id, ...hijos) => $(id).replaceChildren(...hijos.filter((x) => x != null))

const ESTADOS = {
  sin_vinculo: 'Sin vínculo',
  emparejando: 'Emparejando',
  compartiendo: 'Compartiendo',
  cierre_pendiente: 'Cierre pendiente',
  sin_datos: 'Sin datos todavía',
  mostrando: 'Mostrando',
  neutro: 'Neutro',
}

const PANTALLA_EL = {
  'sin-vinculo': 'Sin vínculo: no hay nada de ella.',
  'sin-datos': 'Todavía no ha recibido nada de ella.',
  neutro: 'Estado neutro: ningún dato, sin motivo ni fecha. No se distingue de una retirada.',
}

let lab
let ocupado = false

async function iniciar() {
  try {
    lab = await Laboratorio.crear()
  } catch (error) {
    $('registro').append(h('li', { class: 'error' }, `Este navegador no puede ejecutar el protocolo: ${error.message}. Hace falta un navegador reciente con X25519 y Ed25519 en Web Crypto.`))
    return
  }
  montarGuiones()
  montarAcciones()
  dibujar()
  // ?guion=N abre la página ejecutando el guion N (1 a 5): útil para enlazar un caso en una demo
  const n = Number(new URLSearchParams(location.search).get('guion'))
  if (Number.isInteger(n) && n >= 1 && n <= GUIONES.length) hacer(() => ejecutarGuion(lab, GUIONES[n - 1], pausaYDibujo))
}

async function pausaYDibujo() {
  dibujar()
  await new Promise((r) => setTimeout(r, PAUSA_GUION_MS))
}

/** Ejecuta una acción, anota cualquier error y vuelve a dibujar. */
async function hacer(accion) {
  if (ocupado) return
  ocupado = true
  document.body.classList.add('ocupado')
  try {
    await accion()
  } catch (error) {
    lab.anotar('error', error.message)
  } finally {
    ocupado = false
    document.body.classList.remove('ocupado')
    dibujar()
  }
}

function boton(texto, accion, { titulo, clase } = {}) {
  return h('button', { type: 'button', title: titulo, class: clase, alHacerClic: () => hacer(accion) }, texto)
}

function montarGuiones() {
  $('lista-guiones').replaceChildren(
    ...GUIONES.map((g) =>
      h(
        'div',
        { class: 'guion' },
        boton(g.nombre, () => ejecutarGuion(lab, g, pausaYDibujo)),
        h('p', {}, g.explica),
      ),
    ),
  )
}

function montarAcciones() {
  const casillas = ['fase', 'cuentaAtras', 'calendario'].map((a) => ({ a, el: h('input', { type: 'checkbox', id: `comparte-${a}` }) }))
  const etiquetas = { fase: 'Fase', cuentaAtras: 'Cuenta atrás', calendario: 'Calendario' }
  $('acciones-ella').replaceChildren(
    boton('Emparejar las dos apps', () => lab.emparejar(), { clase: 'principal' }),
    h('fieldset', { class: 'comparte' }, h('legend', {}, 'Qué comparte'), ...casillas.map(({ a, el }) => h('label', {}, el, ` ${etiquetas[a]}`)),
      boton('Guardar (pide passkey)', () => lab.compartir(Object.fromEntries(casillas.map(({ a, el }) => [a, el.checked]))))),
    boton('Abrir su app', () => lab.ellaAbre()),
    boton('Dejar de compartir (sin passkey)', () => lab.ellaDejaDeCompartir(), { clase: 'peligro' }),
  )
  $('acciones-el').replaceChildren(
    boton('Abrir su app', () => lab.elAbre()),
    boton('Cerrar el vínculo (pide passkey)', () => lab.elCierra(), { clase: 'peligro' }),
    h('div', { class: 'fila' }, boton('Atrasar su reloj 1 día', () => lab.atrasarRelojEl(1)), boton('Atrasar 5 días', () => lab.atrasarRelojEl(5)), boton('Ponerlo en hora', () => lab.corregirRelojEl())),
  )
  $('acciones-tiempo').replaceChildren(
    boton('Llegan las 01:01', () => lab.llegaLaPublicacion()),
    boton('Pasa 1 día', () => lab.pasanDias(1)),
    boton('Pasan 7 días', () => lab.pasanDias(7)),
    boton('Pasan 30 días', () => lab.pasanDias(30)),
    boton('Empezar de cero', () => lab.reiniciar(), { clase: 'secundario' }),
  )
}

function lista(titulo, elementos, vacio) {
  return h('div', { class: 'bloque' }, h('h3', {}, titulo), elementos.length ? h('ul', {}, elementos.map((e) => h('li', {}, e))) : h('p', { class: 'vacio' }, vacio))
}

function textoIndicador(ind) {
  if (!ind) return 'Ningún indicador: no comparte nada con nadie.'
  if (ind.cierrePendiente) return `Cierre pendiente. Tu pareja lo ve como máximo hasta el ${ind.hasta?.slice(0, 10) ?? '—'}.`
  if (ind.cerrado) return `Vínculo cerrado. Tu pareja pudo verlo como máximo hasta el ${ind.hasta.slice(0, 10)}.`
  const partes = [ind.compartes.length ? `Compartes: ${ind.compartes.map((a) => NOMBRES_ALCANCE[a] ?? a).join(', ')}.` : 'No compartes ningún alcance.']
  if (ind.hasta) partes.push(`Tu pareja lo ve hasta el ${ind.hasta.slice(0, 10)}.`)
  if (ind.noActualizado) partes.push('No se ha podido actualizar.')
  if (ind.relojDudoso) partes.push('La hora de tu móvil ha ido hacia atrás: revisa que sea correcta.')
  return partes.join(' ')
}

function dibujar() {
  const f = lab.instantanea()

  poner('relojes', 
    h('div', {}, h('span', { class: 'etiqueta' }, 'Hora real'), ` ${f.relojes.real}`),
    h('div', { class: f.relojes.atrasoDias ? 'aviso' : '' }, h('span', { class: 'etiqueta' }, 'Reloj de él'), ` ${f.relojes.el}${f.relojes.atrasoDias ? ` (${f.relojes.atrasoDias} días atrasado)` : ''}`),
  )

  poner('ella', 
    h('p', { class: `estado estado-${f.ella.estado}` }, ESTADOS[f.ella.estado] ?? f.ella.estado),
    h('div', { class: 'bloque' }, h('h3', {}, 'Lo que ve ella (indicador)'), h('p', { class: 'pantalla' }, textoIndicador(f.ella.indicador))),
    h('div', { class: 'bloque' }, h('h3', {}, 'Sus datos'), h('p', {}, f.ella.datos)),
    lista('Lo que guarda del vínculo', f.ella.guarda, 'Nada: no hay vínculo.'),
  )
  for (const a of ['fase', 'cuentaAtras', 'calendario']) $(`comparte-${a}`).checked = f.ella.compartidos.includes(a)

  poner('el', 
    h('p', { class: `estado estado-${f.el.estado}` }, ESTADOS[f.el.estado] ?? f.el.estado),
    h('div', { class: 'bloque' }, h('h3', {}, 'Lo que ve él en pantalla'),
      f.el.vista === 'mostrando' ? h('ul', { class: 'pantalla' }, f.el.resumen.map((l) => h('li', {}, l))) : h('p', { class: 'pantalla vacio' }, PANTALLA_EL[f.el.vista] ?? f.el.vista)),
    f.el.ultimoMotivo ? h('div', { class: 'bloque' }, h('h3', {}, 'Último sobre recibido'), h('p', {}, f.el.ultimoMotivo)) : null,
    lista('Lo que guarda del vínculo', f.el.guarda, 'Nada: no hay vínculo.'),
  )

  poner('rele', 
    h('p', { class: 'nota-rele' }, 'No tiene ninguna clave: no puede descifrar ni firmar nada.'),
    h('div', { class: 'bloque' }, h('h3', {}, 'Lo que guarda'),
      f.rele.buzones.length === 0 ? h('p', { class: 'vacio' }, `Ningún buzón.${f.rele.ranuras ? ` ${f.rele.ranuras} ranura(s) de emparejamiento abierta(s).` : ''}`) : null,
      ...f.rele.buzones.map((b) =>
        h('div', { class: `buzon${b.cerrado ? ' cerrado' : ''}` },
          h('p', {}, h('span', { class: 'etiqueta' }, 'Buzón'), ` ${b.referencia}`),
          h('p', {}, h('span', { class: 'etiqueta' }, 'Último número'), ` ${b.ultimoNumero}`),
          h('p', {}, h('span', { class: 'etiqueta' }, 'Último día con actividad'), ` ${b.diaActividad}`),
          b.cerrado ? h('p', { class: 'aviso' }, 'Cerrado: marcador durante 30 días; el sobre se ha borrado.') : null,
          b.sobre ? h('div', {}, h('span', { class: 'etiqueta' }, `Sobre publicado (${b.sobre.bytes} bytes, siempre los mismos):`), h('code', { class: 'bytes' }, `${b.sobre.muestra.match(/.{1,8}/g).join(' ')} …`)) : null,
          b.pendiente ? h('p', {}, h('span', { class: 'etiqueta' }, 'Sobre pendiente'), ` (${b.pendiente.bytes} bytes): se publica a las 01:01 del ${b.pendiente.diaPublicacion}. Del momento en que llegó, nada.`) : null,
        ),
      ),
    ),
  )
  poner('acciones-rele', 
    h('fieldset', { class: 'modos' }, h('legend', {}, 'Que se porte mal'),
      ...Object.entries(MODOS).map(([m, texto]) => {
        const casilla = h('input', { type: 'checkbox', checked: lab.modoActivo(m) })
        casilla.addEventListener('change', () => hacer(() => lab.modo(m, casilla.checked)))
        return h('label', {}, casilla, ` ${texto[0].toUpperCase()}${texto.slice(1)}`)
      })),
  )

  $('registro').replaceChildren(...lab.registro.map((r) => h('li', { class: r.tipo }, h('span', { class: 'hora' }, r.hora), ' ', r.texto)))
  $('registro').scrollTop = $('registro').scrollHeight
}

iniciar()
