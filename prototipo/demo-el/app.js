/**
 * Demostración de la app de él: la interfaz.
 *
 * Monta el laboratorio del protocolo (las dos apps simuladas y el servidor intermediario, con
 * el mismo código que las pruebas) y dibuja solo la app de él, como la vería él. La app de
 * ella se maneja desde el panel «Simulación». Lo que se muestra sale de presentacion.js.
 *
 * El texto se escribe siempre con textContent, nunca como HTML.
 * Solo datos sintéticos, con fechas de 2001 y passkeys sintéticas.
 */

import { Laboratorio, NOMBRES_ALCANCE } from '../laboratorio/escenario.js'
import { diaPublicacion, instantePublicacion, HORA_PUBLICACION } from '../rele-simulado/publicacion.js'
import { NOMBRE_CORTO, NOMBRE_FASE, ORDEN_FASES, TARJETAS, TEXTOS, diaLargo, fechaLarga, vistaCalendario, vistaHoy } from './presentacion.js'

const SVG = 'http://www.w3.org/2000/svg'
const HORAS_HASTA_LA_MANANA = 9 * 3_600_000

/** Crea un elemento con atributos e hijos (texto o elementos). */
function h(etiqueta, atributos = {}, ...hijos) {
  const el = etiqueta.startsWith('svg:') ? document.createElementNS(SVG, etiqueta.slice(4)) : document.createElement(etiqueta)
  for (const [k, v] of Object.entries(atributos)) {
    if (k === 'alHacerClic') el.addEventListener('click', v)
    else if (v === true) el.setAttribute(k, '')
    else if (v !== false && v != null) el.setAttribute(k, v)
  }
  for (const hijo of hijos.flat()) if (hijo != null && hijo !== false) el.append(hijo instanceof Node ? hijo : document.createTextNode(String(hijo)))
  return el
}

const $ = (id) => document.getElementById(id)

/** append y replaceChildren convierten null en el texto «null»: se quitan antes. */
const limpio = (hijos) => hijos.flat().filter((x) => x != null && x !== false)
const anadir = (el, ...hijos) => el.append(...limpio(hijos))
const poner = (el, ...hijos) => el.replaceChildren(...limpio(hijos))
const dia = (ms) => new Date(ms).toISOString().slice(0, 10)
const mayuscula = (t) => t.charAt(0).toUpperCase() + t.slice(1)

let lab
let ocupado = false
const ui = { vista: 'hoy', emparejamiento: null, confirmarCierre: false, cadaDia: true, notas: [] }

// --- Acciones ------------------------------------------------------------------

/** Ejecuta una acción, recoge lo que anota el laboratorio y vuelve a dibujar. */
async function hacer(accion) {
  if (ocupado) return
  ocupado = true
  document.body.classList.add('ocupado')
  const desde = lab.registro.length
  try {
    await accion()
    // Si él tiene la app abierta y desbloqueada, vuelve a mirar el buzón (al volver a primer plano)
    if (lab.el.vistaHastaMs !== null && lab.relojEl() < lab.el.vistaHastaMs) await lab.el.abrir(lab.relojEl())
  } catch (error) {
    lab.anotar('error', error.message)
  } finally {
    // Si la acción reinició el laboratorio, el registro empieza de nuevo
    ui.notas = (lab.registro.length >= desde ? lab.registro.slice(desde) : lab.registro).filter((r) => r.tipo !== 'red')
    ocupado = false
    document.body.classList.remove('ocupado')
    dibujar()
  }
}

/** Pasa al día siguiente a media mañana. Si ella abre su app cada día, sale su sobre, que se publica a las 01:01. */
async function pasarDias(n) {
  for (let i = 0; i < n; i++) {
    if (ui.cadaDia) await lab.ella.abrir(lab.ahora)
    lab.ahora = instantePublicacion(diaPublicacion(lab.ahora)) + 60_000 + HORAS_HASTA_LA_MANANA
  }
  lab.anotar('paso', `${n === 1 ? 'Pasa un día' : `Pasan ${n} días`}. ${ui.cadaDia ? `Ella abre su app cada día: sale un sobre al día y se publica a las ${HORA_PUBLICACION}.` : 'Ella no abre su app: no sale ningún sobre.'}`)
  lab.anotar('nota', 'Él tiene que desbloquear otra vez para ver: los datos de ella solo se ven unos minutos cada vez.')
}

/** El punto de partida: emparejados, ella comparte las tres cosas y él lo ve, en la fase lútea. */
async function montarEjemplo() {
  await lab.reiniciar()
  ui.vista = 'hoy'
  ui.emparejamiento = null
  ui.confirmarCierre = false
  await lab.emparejar()
  await lab.compartir({ fase: true, cuentaAtras: true, calendario: true })
  await pasarDias(10)
  await lab.el.desbloquearVista(lab.relojEl())
  lab.registro = []
  lab.anotar('nota', 'Ejemplo: estáis emparejados y ella comparte la fase, la cuenta atrás y el calendario. Prueba a cambiar lo que comparte, a apuntar una regla o a pasar días.')
}

async function empezarDeCero() {
  await lab.reiniciar()
  ui.vista = 'hoy'
  ui.emparejamiento = null
  ui.confirmarCierre = false
  lab.anotar('nota', 'Empezáis de cero: dos apps sin vínculo.')
}

async function emparejar() {
  ui.emparejamiento = await lab.prepararEmparejamiento()
}

async function confirmarCodigo(coincide) {
  const p = ui.emparejamiento
  ui.emparejamiento = null
  if (!coincide) {
    // Él dice que no coincide: se cancela aunque los códigos fueran iguales
    lab.ella.cancelarEmparejamiento()
    lab.el.cancelarEmparejamiento()
    lab.anotar('nota', 'El código no coincide: se cancela el emparejamiento.')
    return
  }
  if (await lab.confirmarEmparejamiento(p)) await lab.el.desbloquearVista(lab.relojEl())
}

async function apuntarRegla(soloParaMi) {
  await lab.ella.registrarRegla({ inicio: dia(lab.ahora), duracion: 5, soloParaMi })
  lab.anotar('nota', soloParaMi
    ? 'Ella apunta que hoy empieza su regla, solo para ella: cuenta para su estimación, pero lo que le llega a él no cambia (V-10).'
    : 'Ella apunta que hoy empieza su regla. Le llegará a él con el sobre del día siguiente, como mucho uno al día.')
}

// --- App de él -----------------------------------------------------------------

function dibujarEl() {
  const pantalla = $('pantalla')
  const enlazado = Boolean(lab.el.d.lector)
  poner($('acciones-cabecera'),
    enlazado && !ui.emparejamiento
      ? h('button', { type: 'button', class: 'enlace', alHacerClic: () => cambiarVista(ui.vista === 'control' ? 'hoy' : 'control') }, ui.vista === 'control' ? 'Volver a Hoy' : 'Control de datos')
      : null,
  )

  if (ui.emparejamiento) return poner(pantalla, pantallaCodigo())
  if (!enlazado) return poner(pantalla, pantallaBienvenida())
  if (ui.vista === 'control') return poner(pantalla, pantallaControl())

  const p = lab.el.pantalla(lab.relojEl())
  if (p.vista === 'bloqueada') return poner(pantalla, pantallaBloqueada())
  if (p.vista === 'sin-datos') return poner(pantalla, titular(), h('section', { class: 'bloque' }, h('p', {}, TEXTOS.sinDatos)))
  if (p.vista === 'neutro') return poner(pantalla, pantallaNeutra())

  const hoy = dia(lab.relojEl())
  if (ui.vista === 'calendario') {
    const cal = vistaCalendario(p.alcances, hoy)
    if (cal) return poner(pantalla, pantallaCalendario(cal))
    ui.vista = 'hoy'
  }
  poner(pantalla, pantallaHoy(vistaHoy(p.alcances, hoy)))
}

function cambiarVista(vista) {
  ui.vista = vista
  ui.confirmarCierre = false
  dibujar()
  $('pantalla').focus()
  window.scrollTo({ top: 0 })
}

function titular(texto = 'Hoy') {
  return h('div', { class: 'titular' }, h('p', { class: 'fecha' }, mayuscula(diaLargo(dia(lab.relojEl())))), h('h1', {}, texto))
}

function pantallaHoy(v) {
  const bloque = h('section', { class: 'bloque', 'aria-labelledby': 'titulo-fase' })

  if (v.fase?.tipo === 'datos-antiguos') {
    anadir(bloque, h('h2', { id: 'titulo-fase' }, 'Sin estimación'), h('p', {}, TEXTOS.prv07))
  } else if (v.rueda) {
    const { rueda } = v
    anadir(bloque, 
      h('p', { class: 'antetitulo' }, v.fase.tipo === 'normal' ? 'Estimación a partir de sus fechas' : 'Estimación sin fecha reciente'),
      h('h2', { id: 'titulo-fase', class: 'sr' }, NOMBRE_FASE[rueda.fase]),
      dibujarRueda(rueda, v.descripcion),
      h('ul', { class: 'fases', 'aria-label': 'Fases de la rueda' }, ORDEN_FASES.map((f) => h('li', { class: `f-${f}${f === rueda.fase ? ' actual' : ''}` }, NOMBRE_CORTO[f], f === rueda.fase ? ' · hoy' : ''))),
      rueda.ventana ? h('p', { class: 'pie centrado' }, 'El arco exterior es la ventana estimada de la próxima regla.') : null,
      v.aviso ? h('p', { class: 'nota' }, h('strong', {}, v.aviso[0]), v.aviso[1]) : null,
    )
  } else {
    // Texto de la demostración: ella no comparte la fase, o no hay datos; los dos casos se ven igual (D-B)
    anadir(bloque, h('h2', { id: 'titulo-fase' }, 'Sin fase para hoy'), h('p', { class: 'pie' }, 'No hay una fase para mostrar.'))
  }

  if (v.cuenta) anadir(bloque, h('div', { class: 'cuenta-bloque' }, h('p', { class: 'cuenta' }, v.cuenta.texto), h('p', { class: 'pie' }, TEXTOS.prv03)))

  anadir(bloque, 
    h('div', { class: 'enlaces' },
      v.calendario ? h('button', { type: 'button', class: 'enlace', alHacerClic: () => cambiarVista('calendario') }, 'Calendario →') : null),
    h('details', { class: 'como' }, h('summary', {}, 'Cómo se calcula'),
      // Texto de la demostración, a partir de 0.1b y CON-030 D-12
      h('p', {}, 'Lo calcula el móvil de ella a partir de las fechas de inicio de la regla que ha confirmado. A este móvil solo llega el resultado de lo que ella decide compartir, cifrado.'),
      h('p', {}, 'Es una ventana, no un día exacto, y cambia cuando ella confirma un nuevo inicio. No diagnostica, no confirma la ovulación y no sirve como anticonceptivo.')),
  )

  const piezas = [titular(), bloque]
  if (v.tarjetas) {
    piezas.push(h('section', { class: 'tarjetas', 'aria-label': 'Orientación para hoy' },
      h('h2', {}, 'Para hoy'),
      v.tarjetas.etiqueta ? h('p', { class: 'nota' }, h('strong', {}, v.tarjetas.etiqueta[0]), v.tarjetas.etiqueta[1]) : null,
      TARJETAS[v.tarjetas.fase].map(([antetitulo, titulo, parrafos]) => h('article', { class: 'bloque tarjeta' },
        h('p', { class: 'antetitulo' }, antetitulo),
        h('h3', {}, titulo),
        parrafos.map((t) => h('p', { class: t.startsWith('«') ? 'cita' : null }, t)),
      )),
    ))
  }
  return piezas
}

/** La rueda: un tramo por fase, el día de hoy marcado y, por fuera, la ventana de la próxima regla. */
function dibujarRueda(r, descripcion) {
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
      h('span', {}, 'Fase de hoy'),
      h('strong', {}, NOMBRE_FASE[r.fase]),
      r.dia ? h('small', {}, `Día ${r.dia}`) : h('small', {}, 'sin fecha reciente')))
}

function pantallaCalendario(cal) {
  return [
    h('div', {}, h('button', { type: 'button', class: 'enlace', alHacerClic: () => cambiarVista('hoy') }, '← Hoy')),
    titular('Calendario'),
    cal.anteriores.length ? h('section', { class: 'bloque' }, h('h2', {}, 'Reglas anteriores'), h('ul', { class: 'lista' }, cal.anteriores.map((t) => h('li', {}, t)))) : null,
    h('section', { class: 'bloque' }, h('h2', {}, 'Próximas reglas'),
      cal.previstas.length ? h('ul', { class: 'lista' }, cal.previstas.map((t) => h('li', {}, t))) : null,
      h('p', { class: 'pie' }, cal.aviso)),
  ].filter(Boolean)
}

function pantallaBloqueada() {
  return [
    titular(),
    h('section', { class: 'bloque' },
      // Texto de la demostración (CON-030 D-C: los datos de ella se ven unos minutos tras desbloquear)
      h('h2', {}, 'Desbloquea para ver'),
      h('p', {}, 'Lo que comparte tu pareja se ve unos minutos cada vez, después de desbloquear con tu passkey. Así no queda a la vista de cualquiera que coja tu móvil.'),
      h('div', { class: 'botones' }, h('button', { type: 'button', class: 'primario', alHacerClic: () => hacer(() => lab.el.desbloquearVista(lab.relojEl())) }, 'Desbloquear con la passkey'))),
    h('p', { class: 'pie' }, 'En la demostración, la passkey es sintética: basta con pulsar.'),
  ]
}

function pantallaNeutra() {
  return [
    titular(),
    h('section', { class: 'bloque' },
      h('h2', {}, TEXTOS.neutro),
      h('div', { class: 'botones' }, h('button', { type: 'button', class: 'enlace', alHacerClic: () => cambiarVista('control') }, 'Revisar consentimiento'))),
  ]
}

function pantallaBienvenida() {
  return [
    h('h1', {}, 'Qué es Consona'),
    h('section', { class: 'bloque' },
      // Textos de la demostración para 0.1a (bloques «Hace» y «No hace»)
      h('h2', {}, 'Hace'),
      h('p', {}, 'Te muestra una estimación de su ciclo, si ella decide compartirla, y te orienta para acompañar sin suponer.'),
      h('h2', {}, 'No hace'),
      h('ul', {}, h('li', {}, 'No diagnostica nada.'), h('li', {}, 'No sirve para evitar ni para buscar un embarazo.'), h('li', {}, 'No lee cómo se siente tu pareja.'))),
    h('section', { class: 'coercion' }, h('h2', {}, 'Antes de nada'), h('p', {}, TEXTOS.coercion)),
    h('div', { class: 'botones' }, h('button', { type: 'button', class: 'primario', alHacerClic: () => hacer(emparejar) }, 'Emparejar con su app')),
    h('p', { class: 'pie' }, 'Ella invita desde su app. Emparejar no es compartir: después, ella decide qué comparte.'),
  ]
}

function pantallaCodigo() {
  const p = ui.emparejamiento
  const separado = (codigo) => `${codigo.slice(0, 3)} ${codigo.slice(3)}`
  return [
    h('h1', {}, 'Comprobad el código'),
    h('section', { class: 'bloque' },
      h('p', {}, 'Tu app y la suya muestran un código de 6 cifras. Si es el mismo en los dos móviles, confirmadlo.'),
      h('p', { class: 'codigo', 'aria-label': `Código ${p.codigoEl.split('').join(' ')}` }, separado(p.codigoEl)),
      h('p', { class: 'pie' }, `En la app de ella (simulada): ${separado(p.codigoElla)}`),
      h('div', { class: 'botones' },
        h('button', { type: 'button', class: 'primario', alHacerClic: () => hacer(() => confirmarCodigo(true)) }, 'Es el mismo'),
        h('button', { type: 'button', alHacerClic: () => hacer(() => confirmarCodigo(false)) }, 'No coincide'))),
  ]
}

function pantallaControl() {
  const cierre = ui.confirmarCierre
    ? h('div', { class: 'nota' },
      h('strong', {}, '¿Cerrar el vínculo?'),
      // Texto de la demostración
      h('p', {}, 'Se borra de este móvil todo lo que ella comparte. Para volver a ver algo, tendréis que emparejaros de nuevo.'),
      h('div', { class: 'botones' },
        h('button', { type: 'button', class: 'primario', alHacerClic: () => hacer(async () => { ui.confirmarCierre = false; ui.vista = 'hoy'; await lab.elCierra() }) }, 'Cerrar (pide passkey)'),
        h('button', { type: 'button', alHacerClic: () => { ui.confirmarCierre = false; dibujar() } }, 'Cancelar')))
    : h('div', { class: 'botones' }, h('button', { type: 'button', class: 'peligro', alHacerClic: () => { ui.confirmarCierre = true; dibujar() } }, 'Cerrar el vínculo'))
  return [
    h('h1', {}, 'Control de datos'),
    h('section', { class: 'coercion' }, h('h2', {}, 'Antes de nada'), h('p', {}, TEXTOS.coercion)),
    h('section', { class: 'bloque' },
      h('span', { class: 'estado' }, 'Vínculo activo'),
      h('h2', {}, 'Qué te llega'),
      // Texto de la demostración, a partir de CON-030 §2.1 y D-12
      h('p', {}, 'Solo el resultado de lo que ella decide compartir, calculado en su móvil y cifrado de extremo a extremo. El servidor intermediario por el que pasa no puede leerlo. Ella puede dejar de compartir cuando quiera.'),
      cierre),
    h('section', { class: 'bloque' },
      h('h2', {}, 'Lo que Consona no registra ni deduce'),
      h('ul', {},
        h('li', {}, 'Consentimiento sexual, deseo sexual, límites o disponibilidad.'),
        h('li', {}, 'Mensajes, notas libres, contactos, nombres, ubicación o vigilancia de conducta.'),
        h('li', {}, 'Datos de ciclo que se puedan leer fuera de los dos móviles, analítica de uso, telemetría o copias de seguridad.'))),
    h('section', { class: 'bloque' }, h('h2', {}, 'Si pierdes el móvil'), h('p', {}, TEXTOS.perderMovil)),
  ]
}

// --- Panel de la simulación ----------------------------------------------------------

function textoIndicador(ind) {
  if (!ind) return 'No comparte nada con nadie.'
  if (ind.cierrePendiente) return `Ha dejado de compartir; el cierre está pendiente. Él lo ve como máximo hasta el ${fechaLarga(ind.hasta.slice(0, 10))}.`
  if (ind.cerrado) return 'Ya no comparte: el vínculo está cerrado.'
  const partes = [ind.compartes.length ? `Comparte: ${ind.compartes.map((a) => NOMBRES_ALCANCE[a] ?? a).join(', ')}.` : 'No comparte nada.']
  if (lab.ella.d.pausado) partes.push('Está dejando que caduque: no envía nada nuevo.')
  if (ind.hasta) partes.push(`Él lo ve hasta el ${fechaLarga(ind.hasta.slice(0, 10))}.`)
  return partes.join(' ')
}

function dibujarDemo() {
  const ahora = new Date(lab.ahora)
  $('reloj').textContent = `${mayuscula(diaLargo(dia(lab.ahora)))}, ${String(ahora.getUTCHours()).padStart(2, '0')}:${String(ahora.getUTCMinutes()).padStart(2, '0')}`

  const estado = lab.ella.d.estado
  const compartiendo = estado === 'compartiendo'
  const pausado = Boolean(lab.ella.d.pausado)
  const casillas = ['fase', 'cuentaAtras', 'calendario'].map((a) => ({ a, el: h('input', { type: 'checkbox', id: `comparte-${a}`, checked: Boolean(lab.ella.datos.compartidos[a]) }) }))
  const etiquetas = { fase: 'La fase', cuentaAtras: 'La cuenta atrás', calendario: 'El calendario' }
  const boton = (texto, accion, { clase, desactivado } = {}) => h('button', { type: 'button', class: clase, disabled: Boolean(desactivado), alHacerClic: () => hacer(accion) }, texto)
  const cadaDia = h('input', { type: 'checkbox', id: 'cada-dia', checked: ui.cadaDia })
  cadaDia.addEventListener('change', () => { ui.cadaDia = cadaDia.checked })

  poner($('demo-cuerpo'),
    h('div', { class: 'demo-grupo' },
      h('h3', {}, 'Lo que ve ella en su app'),
      h('p', { class: 'demo-texto' }, textoIndicador(lab.ella.indicador(lab.ahora))),
      h('h3', {}, 'Qué comparte'),
      casillas.map(({ a, el }) => h('label', {}, el, etiquetas[a])),
      boton('Guardar lo que comparte', () => lab.compartir(Object.fromEntries(casillas.map(({ a, el }) => [a, el.checked]))), { clase: 'primario', desactivado: !compartiendo })),
    h('div', { class: 'demo-grupo' },
      h('h3', {}, 'Sus fechas'),
      boton('Apunta que hoy empieza su regla', () => apuntarRegla(false)),
      boton('Lo apunta solo para ella', () => apuntarRegla(true)),
      h('h3', {}, 'Dejar de compartir'),
      pausado
        ? boton('Vuelve a compartir', async () => {
          const r = await lab.ella.reanudar()
          if (r?.enviado) lab.anotar('nota', `Ella vuelve a compartir: sale un sobre ahora, y el servidor intermediario lo publica a las ${HORA_PUBLICACION}. Él lo verá a partir de entonces.`)
        }, { desactivado: !compartiendo })
        : boton('Deja que caduque', async () => { lab.ella.dejarQueCaduque(); lab.anotar('nota', 'Ella deja que caduque: no sale nada nuevo. Él ve lo último hasta que caduque, y después, nada.') }, { desactivado: !compartiendo }),
      boton('Deja de compartir ya', () => lab.ellaDejaDeCompartir(), { desactivado: !compartiendo })),
    h('div', { class: 'demo-grupo' },
      h('h3', {}, 'El tiempo'),
      boton('Ella abre su app (sale el sobre de hoy)', () => lab.ellaAbre(), { desactivado: !compartiendo }),
      h('label', {}, cadaDia, 'Abre su app cada día'),
      boton('Pasa un día', () => pasarDias(1)),
      boton('Pasa una semana', () => pasarDias(7)),
      boton('Pasan 30 días', () => pasarDias(30)),
      h('h3', {}, 'Volver a empezar'),
      boton('Volver al ejemplo', montarEjemplo),
      boton('Empezar de cero, sin vínculo', empezarDeCero)),
    ui.notas.length ? h('ul', { class: 'demo-notas', 'aria-live': 'polite', 'aria-label': 'Qué ha pasado' }, ui.notas.map((n) => h('li', { class: n.tipo === 'error' ? 'error' : null }, n.texto))) : null,
  )
}

function dibujar() {
  dibujarEl()
  dibujarDemo()
}

async function iniciar() {
  try {
    lab = await Laboratorio.crear()
    await montarEjemplo()
    ui.notas = lab.registro.slice()
  } catch (error) {
    $('pantalla').replaceChildren(h('p', {}, `Este navegador no puede ejecutar la demostración: ${error.message}. Hace falta un navegador reciente con X25519 y Ed25519 en Web Crypto.`))
    return
  }
  dibujar()
}

iniciar()
