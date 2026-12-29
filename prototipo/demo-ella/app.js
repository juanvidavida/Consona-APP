/**
 * Demostración de la app de ella, Consona Ella: la interfaz.
 *
 * Monta el laboratorio del protocolo (las dos apps simuladas y el servidor intermediario, con
 * el mismo código que las pruebas) y dibuja solo la app de ella, como la vería ella. Lo que hace
 * él y el paso del tiempo se manejan desde el panel «Simulación». Los textos salen de
 * presentacion.js; la vista «así lo verá tu pareja» usa las piezas de la app de él
 * (demo-el/vistas.js), como pide CON-030 §2.1.
 *
 * Pantallas del mapa de pantallas v0.5.3: A.0 (bienvenida), 0.2 (consentimiento), A.1 (sus
 * fechas), A.2 (sugerencias dentro de la app) y A.3 (ayuda), más la invitación, el código, la
 * vista previa, el aviso al retirar y «Ver todo lo que lee tu pareja» (../contenido/).
 *
 * El texto se escribe siempre con textContent, nunca como HTML.
 * Solo datos sintéticos, con fechas de 2001 y passkeys sintéticas.
 */

import { sumarDias } from '../../src/motor/fechas.js'
import { aplazar } from '../../src/motor/sugerencia.js'
import { BIENVENIDA } from '../contenido/contenido.js'
import { dibujarBloque, lector } from '../contenido/lectura.js'
import { DURACIONES_HABITUALES } from '../apps-simuladas/app-ella.js'
import { Laboratorio, resumirAlcances } from '../laboratorio/escenario.js'
import { diaPublicacion, instantePublicacion } from '../rele-simulado/publicacion.js'
import { TEXTOS as TEXTOS_EL, diaLargo, fechaLarga, vistaCalendario, vistaHoy } from '../demo-el/presentacion.js'
import { bloquesCalendario, bloquesHoy, h, poner } from '../demo-el/vistas.js'
import {
  ALCANCES, LIMITES_VISTA, PROMESA, TEXTOS, TITULO_ALCANCE,
  DURACIONES, avisoBorrar, lineasDuraciones, lineasIndicador, listaConArticulo, sugerenciaDeHoy, textoCambio, textoRetirar,
} from './presentacion.js'

const HORAS_HASTA_LA_MANANA = 9 * 3_600_000

const $ = (id) => document.getElementById(id)
const dia = (ms) => new Date(ms).toISOString().slice(0, 10)
const mayuscula = (t) => t.charAt(0).toUpperCase() + t.slice(1)
const separado = (codigo) => `${codigo.slice(0, 3)} ${codigo.slice(3)}`

let lab
let ocupado = false
const ui = {
  empezado: false,
  // Casilla de la bienvenida (CON-033 D-03): solo deja pulsar «Empezar»; no se guarda con sus datos
  mayorDeEdad: false,
  pantalla: 'inicio',
  // Emparejamiento: { sElla, codigo } mientras espera; después, también sEl y quién ha confirmado
  pareo: null,
  // Consentimiento: lo elegido por alcance (null = sin elegir) y si es el primero o un cambio
  eleccion: {},
  modoConsentimiento: 'primero',
  retirada: null,
  vistaDe: null,
  // «Ver todo lo que lee tu pareja» (BIE-06): páginas abiertas y pantalla a la que se vuelve
  lectura: null,
  apuntar: null,
  aplazamiento: null,
  confirmarBorrar: false,
  // Regla que espera confirmación para borrarse (CON-033 §6): su inicio, o null
  borrarRegla: null,
  diasIntermedios: true,
  sinConexion: false,
  loQueVeEl: null,
  notas: [],
}

// --- Acciones ------------------------------------------------------------------

/** Ejecuta una acción, recoge lo que anota el laboratorio y vuelve a dibujar. */
async function hacer(accion) {
  if (ocupado) return
  ocupado = true
  document.body.classList.add('ocupado')
  const desde = lab.registro.length
  try {
    await accion()
  } catch (error) {
    lab.anotar('error', error.message)
  } finally {
    ui.notas = (lab.registro.length >= desde ? lab.registro.slice(desde) : lab.registro).filter((r) => r.tipo !== 'red')
    ocupado = false
    document.body.classList.remove('ocupado')
    dibujar()
  }
}

function ir(pantalla) {
  ui.pantalla = pantalla
  ui.confirmarBorrar = false
  ui.borrarRegla = null
  dibujar()
  $('pantalla').focus({ preventScroll: true })
  $('app').scrollIntoView({ block: 'start' })
}

/** Ella abre su app: si comparte y hoy no ha salido nada, sale el sobre de hoy (CON-030 §6.1). */
async function ellaAbre() {
  const r = await lab.ella.abrir(lab.ahora)
  if (r?.enviado && r.numero) lab.anotar('nota', `Ella abre su app: sale el sobre n.º ${r.numero}. El servidor intermediario lo publica a la 01:01; él lo verá a partir de entonces.`)
  else if (r?.cerrado) lab.anotar('nota', 'Ella abre su app y el servidor intermediario dice que el vínculo está cerrado: su app olvida lo que compartía y conserva sus fechas.')
  else if (r?.enviado === false && r.hasta && !r.numero) lab.anotar('nota', 'Ella abre su app sin conexión: el cierre sigue pendiente.')
  else if (r?.enviado === false && r.numero) lab.anotar('nota', 'Ella abre su app sin conexión: el sobre de hoy no ha llegado al servidor intermediario.')
  else if (r?.enviado && !r.numero) lab.anotar('nota', 'Ella abre su app con conexión: el cierre pendiente llega al servidor intermediario.')
}

/** Pasan `n` días. Ella abre su app al final, porque la está mirando, y, si se elige, también los días intermedios. */
async function pasarDias(n) {
  if (ui.pareo) await cancelarPareo('Al pasar el tiempo, el código de invitación caduca: se cancela el emparejamiento.')
  for (let i = 1; i <= n; i++) {
    if (i > 1 && ui.diasIntermedios) await lab.ella.abrir(lab.ahora)
    lab.ahora = instantePublicacion(diaPublicacion(lab.ahora)) + 60_000 + HORAS_HASTA_LA_MANANA
  }
  lab.anotar('paso', `${n === 1 ? 'Pasa un día' : `Pasan ${n} días`}. ${n > 1 ? (ui.diasIntermedios ? 'Ella ha abierto su app cada día.' : 'Ella no ha abierto su app esos días.') : ''}`.trim())
  await ellaAbre()
  ui.loQueVeEl = null
  ui.aplazamiento = ui.aplazamiento && dia(lab.ahora) < ui.aplazamiento.hasta ? ui.aplazamiento : null
  if (ui.pantalla !== 'ayuda') ui.pantalla = 'inicio'
  lab.anotar('nota', 'Sus datos solo se ven unos minutos cada vez: para volver a verlos hay que desbloquear con la passkey.')
}

function reiniciarUi() {
  Object.assign(ui, { pantalla: 'inicio', pareo: null, eleccion: {}, retirada: null, vistaDe: null, lectura: null, apuntar: null, aplazamiento: null, confirmarBorrar: false, borrarRegla: null, loQueVeEl: null })
  if (ui.sinConexion) lab.modo('inaccesible', true)
}

/** El ejemplo: emparejados, ella ha apuntado cuatro reglas y comparte la fase y la cuenta atrás. */
async function montarEjemplo() {
  await lab.reiniciar()
  reiniciarUi()
  ui.empezado = true
  const p = await lab.prepararEmparejamiento()
  await lab.confirmarEmparejamiento(p)
  await lab.compartir({ fase: true, cuentaAtras: true })
  for (let i = 0; i < 10; i++) {
    await lab.ella.abrir(lab.ahora)
    lab.ahora = instantePublicacion(diaPublicacion(lab.ahora)) + 60_000 + HORAS_HASTA_LA_MANANA
  }
  await lab.ella.abrir(lab.ahora)
  await lab.ella.desbloquearVista(lab.ahora)
  lab.registro = []
  lab.anotar('nota', 'Ejemplo: estáis emparejados desde hace 10 días y ella comparte la fase y la cuenta atrás. Prueba a cambiar lo que comparte, a apuntar una regla o a dejar de compartir.')
}

async function empezarDeCero() {
  await lab.reiniciar()
  reiniciarUi()
  ui.empezado = false
  ui.mayorDeEdad = false
  lab.anotar('nota', 'Empezáis de cero: ella acaba de instalar Consona Ella y él tiene Consona sin emparejar.')
}

// --- Emparejamiento --------------------------------------------------------

async function invitar() {
  const sElla = lab.ella.nuevaSesion()
  if (sElla.aviso) lab.anotar('nota', 'Ha habido varios intentos de emparejamiento seguidos: si no los has empezado tú, revisa quién tiene tu móvil.')
  const codigo = await sElla.invitar()
  ui.pareo = { sElla, codigo }
  ui.pantalla = 'invitar'
  lab.anotar('nota', 'Ella abre una invitación. El servidor intermediario solo guarda una ranura vacía; el código no dice nada de ella.')
}

async function elEscribeElCodigo() {
  const p = ui.pareo
  const sEl = lab.el.nuevaSesion()
  await sEl.unirse(p.codigo)
  await p.sElla.avanzar()
  await sEl.avanzar()
  await p.sElla.avanzar()
  ui.pareo = { ...p, sEl, ellaConfirma: false, elConfirma: false }
  ui.pantalla = 'codigo'
  lab.anotar('nota', 'Él escribe el código en su app. Cada app calcula un código de 6 cifras: si alguien se hubiera metido en medio, no coincidirían.')
}

async function cancelarPareo(motivo) {
  lab.ella.cancelarEmparejamiento()
  if (ui.pareo?.sEl) lab.el.cancelarEmparejamiento()
  ui.pareo = null
  ui.pantalla = 'inicio'
  lab.anotar('nota', motivo)
}

/** Cada uno confirma por su lado; cuando han confirmado los dos, se verifica y queda el vínculo. */
async function confirmar(quien) {
  const p = ui.pareo
  if (quien === 'ella') {
    await lab.ella.confirmarCodigo()
    p.ellaConfirma = true
    lab.anotar('nota', 'Ella confirma con su passkey que el código es el mismo.')
  } else {
    await p.sEl.confirmar()
    p.elConfirma = true
    lab.anotar('nota', 'Él confirma en su app que el código es el mismo.')
  }
  if (!p.ellaConfirma || !p.elConfirma) return
  await p.sElla.verificarOtro()
  await p.sEl.verificarOtro()
  await lab.ella.completarVinculo()
  await lab.el.completarVinculo()
  ui.pareo = null
  ui.eleccion = Object.fromEntries(ALCANCES.map((a) => [a, null]))
  ui.modoConsentimiento = 'primero'
  ui.pantalla = 'consentimiento'
  lab.anotar('nota', 'Emparejados. Emparejar no es consentir: ella todavía no comparte nada, y ahora elige.')
}

// --- Lo que comparte ---------------------------------------------------------

const elegidos = () => Object.fromEntries(ALCANCES.map((a) => [a, ui.eleccion[a] === true]))

/** Aceptar en el consentimiento: si retira algo, antes enseña cómo lo verá él (V-12). */
function aceptarEleccion() {
  const compartidos = elegidos()
  const antes = lab.ella.antesDeRetirar({ compartidos, ahoraMs: lab.ahora })
  if (antes) {
    ui.retirada = { compartidos, ...antes }
    return ir('retirar')
  }
  return hacer(() => guardarCompartidos(compartidos))
}

async function guardarCompartidos(compartidos) {
  const r = await lab.ella.compartir({ compartidos })
  const lista = ALCANCES.filter((a) => compartidos[a])
  if (r?.enviado) lab.anotar('nota', `Ha dejado de compartir algo: sale ya un sobre, y el servidor intermediario lo publica sin esperar a la 01:01.`)
  else if (r?.enviado === false) lab.anotar('nota', 'Ha dejado de compartir algo, pero sin conexión: saldrá la próxima vez que abra la app con conexión.')
  lab.anotar('nota', lista.length ? `Ella comparte ${listaConArticulo(lista)}.` : 'Ella no comparte nada.')
  ui.retirada = null
  ui.pantalla = 'inicio'
}

async function dejarDeCompartirYa() {
  const r = await lab.ella.dejarDeCompartir()
  ui.retirada = null
  ui.pantalla = 'inicio'
  lab.anotar('nota', r?.enviado ? 'Ella deja de compartir: el cierre llega al servidor intermediario. La app de él lo borra todo en cuanto se abra con conexión.' : 'Ella deja de compartir sin conexión: su móvil ya ha borrado lo que permitía enviar, y el cierre saldrá cuando haya conexión.')
}

// --- Pantallas de ella -----------------------------------------------------

function dibujarElla() {
  const pantalla = $('pantalla')
  poner($('acciones-cabecera'),
    ui.empezado && ui.pantalla !== 'ayuda' && ui.pantalla !== 'salida' ? h('button', { type: 'button', class: 'enlace', alHacerClic: () => ir('ayuda') }, 'Ayuda') : null,
    ui.pantalla !== 'salida' ? h('button', { type: 'button', class: 'salida', alHacerClic: salidaRapida }, 'Salida rápida') : null,
  )
  if (ui.pantalla === 'salida') return poner(pantalla, pantallaSalida())
  if (!ui.empezado) return poner(pantalla, pantallaBienvenida())
  if (ui.pantalla === 'ayuda') return poner(pantalla, pantallaAyuda())
  if (ui.pantalla === 'invitar' && ui.pareo) return poner(pantalla, pantallaInvitar())
  if (ui.pantalla === 'codigo' && ui.pareo?.sEl) return poner(pantalla, pantallaCodigo())
  if (ui.pantalla === 'consentimiento' && lab.ella.d.estado === 'compartiendo') return poner(pantalla, pantallaConsentimiento())

  // Contenido fijo, sin sus datos: no hace falta desbloquear
  if (ui.pantalla === 'lectura' && ui.lectura) return poner(pantalla, pantallaLectura())

  // Lo que enseña sus datos, solo unos minutos tras desbloquear (D-C)
  if (lab.ella.pantalla(lab.ahora).vista === 'bloqueada') return poner(pantalla, pantallaBloqueada())
  if (ui.pantalla === 'vista' && ui.vistaDe) return poner(pantalla, pantallaVista())
  if (ui.pantalla === 'retirar' && ui.retirada) return poner(pantalla, pantallaRetirar())
  if (ui.pantalla === 'apuntar' && ui.apuntar) return poner(pantalla, pantallaApuntar())
  if (ui.pantalla === 'duraciones') return poner(pantalla, pantallaDuraciones())
  ui.pantalla = 'inicio'
  poner(pantalla, pantallaInicio())
}

function titular(texto) {
  return h('div', { class: 'titular' }, h('p', { class: 'fecha' }, mayuscula(diaLargo(dia(lab.ahora)))), h('h1', {}, texto))
}

const coercion = () => h('section', { class: 'coercion' }, h('h2', {}, 'Antes de nada'), h('p', {}, TEXTOS.coercion))
const volver = (texto, a) => h('div', {}, h('button', { type: 'button', class: 'enlace', alHacerClic: () => ir(a) }, texto))

/** A.0 · Bienvenida de Consona Ella (CON-013 V-09 y V-11). */
function pantallaBienvenida() {
  // En la app, «Empezar» crea su passkey, y con eso ya queda desbloqueada (CON-030 §8)
  const empezar = h('button', { type: 'button', class: 'primario', disabled: !ui.mayorDeEdad, alHacerClic: () => hacer(async () => { ui.empezado = true; await lab.ella.desbloquearVista(lab.ahora) }) }, 'Empezar')
  const edad = h('input', { type: 'checkbox', id: 'mayor-de-edad', checked: ui.mayorDeEdad })
  edad.addEventListener('change', () => { ui.mayorDeEdad = edad.checked; empezar.disabled = !edad.checked })
  return [
    h('h1', {}, 'Consona Ella'),
    h('section', { class: 'bloque' },
      // Textos de la demostración para A.0: qué es la app y quién la hace
      h('p', {}, 'Con esta app decides qué ve tu pareja en Consona, la app para hombres que quieren entender el ciclo y acompañar sin suponer.'),
      h('p', {}, 'Tus fechas se guardan solo en este móvil. Tu pareja solo ve lo que tú decidas compartir, y puedes dejar de compartirlo cuando quieras.'),
      h('p', { class: 'pie' }, 'Consona es un proyecto piloto en desarrollo, con revisión de seguridad, jurídica y clínica en curso.')),
    coercion(),
    h('section', { class: 'bloque' }, h('label', { class: 'casilla' }, edad, TEXTOS.edad)),
    h('div', { class: 'botones' }, empezar),
    h('p', { class: 'pie' }, 'En la demostración, la passkey es sintética: se crea sola.'),
  ]
}

function pantallaBloqueada() {
  return [
    titular('Consona Ella'),
    h('section', { class: 'bloque' },
      // Texto de la demostración (CON-030 D-C)
      h('h2', {}, 'Desbloquea para ver tus datos'),
      h('p', {}, 'Tus fechas y lo que compartes se ven unos minutos cada vez, después de desbloquear con tu passkey. Así no quedan a la vista de cualquiera que coja tu móvil.'),
      h('div', { class: 'botones' }, h('button', { type: 'button', class: 'primario', alHacerClic: () => hacer(() => lab.ella.desbloquearVista(lab.ahora)) }, 'Desbloquear con la passkey'))),
    h('p', { class: 'pie' }, 'En la demostración, la passkey es sintética: basta con pulsar.'),
  ]
}

function pantallaInicio() {
  const hoy = dia(lab.ahora)
  const ind = lab.ella.indicador(lab.ahora)
  const estado = lab.ella.d.estado
  const { lineas, masInformacion } = lineasIndicador(ind)
  const reglas = [...lab.ella.datos.reglas].sort((a, b) => (a.inicio < b.inicio ? 1 : -1))
  const compartes = ind?.compartes ?? []
  const sug = sugerenciaDeHoy({ reglas: lab.ella.datos.reglas, duraciones: lab.ella.datos, hoy, compartiendo: estado === 'compartiendo' && compartes.length > 0, aplazamiento: ui.aplazamiento })

  const piezas = [titular('Consona Ella')]

  // Indicador permanente (V-04, D-11), con acceso directo a dejar de compartir
  piezas.push(h('section', { class: 'indicador', 'aria-label': 'Qué compartes' },
    lineas.map((l, i) => h('p', { class: i === 0 ? 'indicador-principal' : null }, l)),
    masInformacion ? h('details', { class: 'como' }, h('summary', {}, 'Más información'), h('p', {}, masInformacion)) : null,
    estado === 'compartiendo' && compartes.length
      ? h('button', { type: 'button', class: 'enlace', alHacerClic: () => $('salir')?.scrollIntoView({ block: 'start' }) }, 'Dejar de compartir')
      : null))

  // A.2 · Sugerencia dentro de la app (SUG-01 a SUG-05)
  if (sug) {
    // SUG-02 es discreta: sin el realce de las demás (PR-27 de la revisión clínica de JUA-16)
    const discreta = sug.bloque === 'SUG-02'
    piezas.push(h('section', { class: discreta ? 'bloque' : 'bloque sugerencia' },
      h('p', {}, sug.texto),
      h('div', { class: 'botones' },
        h('button', { type: 'button', class: discreta ? null : 'primario', alHacerClic: () => { ui.apuntar = { corregir: null }; ir('apuntar') } }, sug.acciones[0]),
        h('button', { type: 'button', alHacerClic: () => { ui.aplazamiento = aplazar(sug, hoy); dibujar() } }, sug.acciones[1]),
        sug.acciones[2] ? h('button', { type: 'button', alHacerClic: () => { ui.apuntar = { corregir: reglas[0].inicio }; ir('apuntar') } }, sug.acciones[2]) : null)))
  }

  // A.1 · Sus fechas
  piezas.push(h('section', { class: 'bloque' },
    h('h2', {}, 'Tus reglas'),
    reglas.length
      ? h('ul', { class: 'lista reglas' }, reglas.map((r) => h('li', {},
        h('span', {}, `Empezó el ${fechaLarga(r.inicio)}${r.duracion ? ` · ${r.duracion} ${r.duracion === 1 ? 'día' : 'días'}` : ''}`),
        r.soloParaMi ? h('span', { class: 'etiqueta' }, 'Solo para mí') : null,
        h('span', { class: 'acciones' },
          h('button', { type: 'button', class: 'enlace', alHacerClic: () => hacer(() => lab.ella.marcarSoloParaMi(r.inicio, !r.soloParaMi)) }, r.soloParaMi ? 'Compartirla' : 'Solo para mí'),
          h('button', { type: 'button', class: 'enlace', 'aria-expanded': String(ui.borrarRegla === r.inicio), alHacerClic: () => { ui.borrarRegla = ui.borrarRegla === r.inicio ? null : r.inicio; dibujar() } }, 'Borrar')),
        ui.borrarRegla === r.inicio ? confirmarBorrarRegla(r, ind) : null)))
      : h('p', {}, 'Todavía no has apuntado ninguna regla.'),
    h('div', { class: 'botones' }, h('button', { type: 'button', alHacerClic: () => { ui.apuntar = { corregir: null }; ir('apuntar') } }, 'Apuntar una regla')),
    // Texto de la demostración (D3b)
    h('p', { class: 'pie' }, 'Se guardan solo en este móvil, sin copia de seguridad. Si lo pierdes, vuelve a apuntar tu última regla.')))

  // A.1 · Duraciones habituales (D-02) y de dónde sale cada duración de su estimación (DA-06)
  const { cicloDeclarado, sangradoDeclarado } = lab.ella.datos
  piezas.push(h('section', { class: 'bloque' },
    h('h2', {}, 'Tus duraciones habituales'),
    h('p', {}, `Ciclo: ${cicloDeclarado ? `${cicloDeclarado} días` : 'no lo sé'} · Regla: ${sangradoDeclarado ? `${sangradoDeclarado} ${sangradoDeclarado === 1 ? 'día' : 'días'}` : 'no lo sé'}`),
    lineasDuraciones(lab.ella.datos.reglas, hoy, lab.ella.datos).map((l) => h('p', { class: 'nota' }, l)),
    h('div', { class: 'botones' }, h('button', { type: 'button', alHacerClic: () => ir('duraciones') }, 'Cambiar tus duraciones')),
    h('p', { class: 'pie' }, DURACIONES.explicacion),
    h('p', { class: 'nota' }, DURACIONES.aviso)))

  if (estado === 'compartiendo') {
    piezas.push(h('section', { class: 'bloque' },
      h('h2', {}, 'Qué compartes'),
      h('ul', { class: 'lista' }, ALCANCES.map((a) => h('li', {}, `${TITULO_ALCANCE[a]}: ${lab.ella.datos.compartidos[a] ? 'sí' : 'no'}`))),
      h('p', { class: 'pie' }, TEXTOS.cuandoLlega),
      h('div', { class: 'botones' },
        h('button', { type: 'button', alHacerClic: () => {
          ui.eleccion = Object.fromEntries(ALCANCES.map((a) => [a, Boolean(lab.ella.datos.compartidos[a])]))
          ui.modoConsentimiento = 'cambiar'
          ir('consentimiento')
        } }, 'Cambiar lo que compartes'))),
    loQueLeeTuPareja('inicio'),
    h('section', { class: 'bloque' },
      h('p', {}, TEXTOS.invitacionVista),
      h('div', { class: 'botones' }, h('button', { type: 'button', alHacerClic: () => { ui.vistaDe = { compartidos: { ...lab.ella.datos.compartidos }, volverA: 'inicio' }; ir('vista') } }, 'Ver lo que puede ver tu pareja'))))

    // Dos formas de dejar de compartir (V-08), las dos sin passkey (D-15)
    const hasta = ind?.hasta ? fechaLarga(ind.hasta.slice(0, 10)) : null
    piezas.push(h('section', { class: 'bloque', id: 'salir', tabindex: '-1' },
      h('h2', {}, 'Dejar de compartir'),
      h('p', {}, TEXTOS.dejarYa),
      h('div', { class: 'botones' }, h('button', { type: 'button', class: 'peligro', alHacerClic: () => hacer(dejarDeCompartirYa) }, 'Dejar de compartir ya')),
      ind?.pausado
        ? [h('p', {}, 'Ahora está en pausa: no se envía nada nuevo.'), h('div', { class: 'botones' }, h('button', { type: 'button', alHacerClic: () => hacer(async () => { await lab.ella.reanudar(); lab.anotar('nota', 'Ella vuelve a compartir: sale un sobre ahora, que se publica a la 01:01.') }) }, 'Reanudar (pide passkey)'))]
        : [
          // Sin ningún envío todavía, sin fecha: texto de la demostración
          h('p', {}, hasta ? TEXTOS.dejarQueCaduque(hasta) : 'Dejar que caduque: no se envía nada más. Puedes reanudar o dejar de compartir cuando quieras.'),
          h('div', { class: 'botones' }, h('button', { type: 'button', alHacerClic: () => hacer(async () => { lab.ella.dejarQueCaduque(); lab.anotar('nota', 'Ella deja que caduque: no sale nada nuevo. Él ve lo último hasta que caduque y después, «No hay datos para mostrar», igual que tras una retirada.') }) }, 'Dejar que caduque')),
        ]))
  } else if (estado === 'sin_vinculo') {
    piezas.push(h('section', { class: 'bloque' },
      h('h2', {}, 'Invitar a tu pareja'),
      // Texto de la demostración
      h('p', {}, 'Tu pareja necesita Consona en su móvil. Emparejar no es compartir: después eliges qué compartes, y puedes no compartir nada.'),
      h('div', { class: 'botones' }, h('button', { type: 'button', class: 'primario', alHacerClic: () => hacer(invitar) }, 'Invitar'))))
  }

  // Cambios recientes (US-05)
  const cambios = lab.ella.cambiosRecientes(lab.ahora)
  piezas.push(h('section', { class: 'bloque' },
    h('h2', {}, 'Cambios recientes'),
    cambios.length ? h('ul', { class: 'lista' }, cambios.map((e) => h('li', {}, textoCambio(e)))) : h('p', {}, 'Ningún cambio en los últimos 90 días.'),
    // Texto de la demostración (CON-030 §2.2)
    h('p', { class: 'pie' }, 'Aquí ves también lo que haya cambiado otra persona desde tu móvil. Solo se borra con «Borrar todo», en la ayuda.')))
  return piezas
}

/** Invitación: el código de 8 caracteres, para copiar (CON-030 §5.2). */
/** Aviso antes de borrar una regla (CON-033 §6): confirmar, y después la passkey. */
function confirmarBorrarRegla(regla, ind) {
  const aviso = avisoBorrar(regla, ind, lab.ahora)
  const borrar = () => hacer(async () => {
    await lab.ella.borrarRegla(regla.inicio)
    ui.borrarRegla = null
    lab.anotar('nota', {
      conEnvio: 'Ella borra una regla. Sale del móvil de él con el sobre del día siguiente, si ella abre su app.',
      pausa: 'Ella borra una regla en pausa: no sale ningún sobre. Él puede verla hasta que caduque lo último y después, nada.',
      cierre: 'Ella borra una regla mientras se cierra el vínculo. Él puede verla como máximo hasta que caduque lo último.',
      ninguno: 'Ella borra una regla que él no tiene: no le afecta.',
    }[aviso.caso])
  })
  return h('div', { class: 'nota confirmar-borrar' },
    h('strong', {}, aviso.pregunta),
    aviso.pareja ? h('p', {}, aviso.pareja) : null,
    h('div', { class: 'botones' },
      h('button', { type: 'button', class: 'peligro', alHacerClic: borrar }, 'Borrar (pide passkey)'),
      h('button', { type: 'button', alHacerClic: () => { ui.borrarRegla = null; dibujar() } }, 'Cancelar'),
      // En pausa no sale ningún envío para borrarla (V-08): se ofrece salir del todo, como en V-12
      aviso.dejarYa ? h('button', { type: 'button', class: 'enlace', alHacerClic: () => hacer(dejarDeCompartirYa) }, 'Dejar de compartir ya') : null))
}

function pantallaInvitar() {
  const { codigo } = ui.pareo
  return [
    h('h1', {}, 'Invitar a tu pareja'),
    h('section', { class: 'bloque' },
      // Texto de la demostración
      h('p', {}, 'Díctale este código o envíaselo para que lo escriba en su app. Caduca en 10 minutos.'),
      h('p', { class: 'codigo', 'aria-label': `Código ${codigo.split('').join(' ')}` }, codigo),
      h('div', { class: 'botones' },
        h('button', { type: 'button', alHacerClic: (e) => copiar(codigo, e.currentTarget) }, 'Copiar'),
        h('button', { type: 'button', alHacerClic: () => hacer(() => cancelarPareo('Ella cancela la invitación: el servidor intermediario borra la ranura.')) }, 'Cancelar'))),
    h('p', { class: 'pie' }, 'En la demostración, él lo escribe desde el panel «Simulación».'),
  ]
}

function pantallaCodigo() {
  const p = ui.pareo
  return [
    h('h1', {}, 'Comprobad el código'),
    h('section', { class: 'bloque' },
      h('p', {}, 'Tu app y la suya muestran un código de 6 cifras. Si es el mismo en los dos móviles, confirmadlo.'),
      h('p', { class: 'codigo', 'aria-label': `Código ${p.sElla.codigo.split('').join(' ')}` }, separado(p.sElla.codigo)),
      p.ellaConfirma
        ? h('p', { class: 'nota' }, 'Has confirmado. Falta que tu pareja lo confirme en su app.')
        : h('div', { class: 'botones' },
          h('button', { type: 'button', class: 'primario', alHacerClic: () => hacer(() => confirmar('ella')) }, 'Es el mismo (pide passkey)'),
          h('button', { type: 'button', alHacerClic: () => hacer(() => cancelarPareo('Ella dice que el código no coincide: se cancela el emparejamiento.')) }, 'No coincide'))),
  ]
}

/** 0.2 · Consentimiento: alcances uno a uno, sin preselección, con lo que él puede deducir (CON-030 §2.1). */
function pantallaConsentimiento() {
  const primero = ui.modoConsentimiento === 'primero'
  const aceptar = h('button', { type: 'button', alHacerClic: aceptarEleccion }, primero ? 'Aceptar' : 'Guardar los cambios')
  const actualizar = () => { aceptar.disabled = ALCANCES.some((a) => ui.eleccion[a] == null) }
  actualizar()

  const opcion = (a, valor, texto) => {
    const radio = h('input', { type: 'radio', name: `alcance-${a}`, value: String(valor), checked: ui.eleccion[a] === valor })
    radio.addEventListener('change', () => { ui.eleccion[a] = valor; actualizar() })
    return h('label', { class: 'opcion' }, radio, texto)
  }

  return [
    h('h1', {}, primero ? 'Qué quieres compartir' : 'Cambiar lo que compartes'),
    coercion(),
    // La promesa, con «Más información» plegado (CON-033 §4.3), también al cambiarlo
    h('section', { class: 'bloque' },
      h('p', {}, PROMESA.texto),
      h('details', { class: 'como' }, h('summary', {}, 'Más información'), PROMESA.masInformacion.map((t) => h('p', {}, t)))),
    primero ? h('section', { class: 'bloque' },
      h('h2', {}, 'Antes de elegir'),
      // Textos de la demostración para 0.2, a partir de CON-030 §2, §2.2 y §6.4
      h('ul', {},
        h('li', {}, 'Tus fechas se quedan en este móvil. A tu pareja solo le llega el resultado de lo que elijas aquí, calculado en tu móvil y cifrado de extremo a extremo: el servidor intermediario por el que pasa no puede leerlo.'),
        h('li', {}, 'Sirve para que tu pareja entienda mejor el ciclo y te acompañe preguntando, sin suponer. Consona no sabe cómo te sientes ni lo deduce; es una estimación que no diagnostica y no sirve para evitar ni para buscar un embarazo.'),
        h('li', {}, 'Puedes dejar de compartir cuando quieras, sin passkey y sin dar explicaciones.'),
        h('li', {}, 'Si dejas de compartir sin conexión, o tu pareja no abre su app con conexión, puede seguir viendo lo último hasta la fecha que te enseña Consona, 30 días como mucho.'),
        h('li', {}, 'Lo que tu pareja copie fuera de la app, como una captura, queda fuera de Consona.'))) : null,
    ALCANCES.map((a) => h('fieldset', { class: 'bloque alcance' },
      h('legend', {}, TITULO_ALCANCE[a]),
      h('p', {}, TEXTOS.deduce[a]),
      a === 'fase' ? h('p', { class: 'pie' }, TEXTOS.anticonceptivos) : null,
      h('div', { class: 'opciones' }, opcion(a, true, 'Compartir'), opcion(a, false, 'No compartir')))),
    h('p', { class: 'nota' }, TEXTOS.deduceTodos),
    h('p', { class: 'pie' }, TEXTOS.cuandoLlega),
    h('div', { class: 'botones' }, h('button', { type: 'button', class: 'enlace', alHacerClic: () => { ui.vistaDe = { compartidos: elegidos(), volverA: 'consentimiento' }; ir('vista') } }, 'Ver lo que puede ver tu pareja →')),
    loQueLeeTuPareja('consentimiento'),
    // «Rechazar» y «Aceptar» con el mismo peso (mapa de pantallas, 0.2)
    h('div', { class: 'botones iguales' },
      primero
        ? h('button', { type: 'button', alHacerClic: () => { lab.anotar('nota', 'Ella rechaza: no comparte nada. Siguen emparejados, y él ve «Emparejados» sin datos.'); ui.notas = lab.registro.slice(-1); ir('inicio') } }, 'Rechazar')
        : h('button', { type: 'button', alHacerClic: () => ir('inicio') }, 'Cancelar'),
      aceptar),
    h('p', { class: 'pie' }, 'Para aceptar, elige «Compartir» o «No compartir» en cada apartado: no hay nada marcado de antemano. Cambiar lo que compartes pide tu passkey.'),
  ]
}

/** BIE-06: qué lee él, con el acceso a todo el contenido. En el consentimiento y siempre en «Qué compartes». */
function loQueLeeTuPareja(volverA) {
  const { paraElla } = BIENVENIDA
  return dibujarBloque(paraElla, {
    despues: h('div', { class: 'botones' }, h('button', { type: 'button', alHacerClic: () => { ui.lectura = { pila: ['todo'], volverA }; ir('lectura') } }, paraElla.enlace)),
  })
}

/** Todo lo que lee él, en solo lectura (B-07): el mismo lector y los mismos textos que su app. */
function pantallaLectura() {
  const { pila, volverA } = ui.lectura
  return lector({
    pila,
    ir: (nueva) => { ui.lectura = { pila: nueva, volverA }; ir('lectura') },
    salir: { texto: 'Volver', accion: () => { ui.lectura = null; ir(volverA) } },
  })
}

/** «Así lo verá tu pareja»: la vista previa con la misma función que el envío (CON-030 §2.1, N-01). */
function pantallaVista() {
  const { compartidos, volverA } = ui.vistaDe
  const previa = lab.ella.vistaPrevia({ compartidos, ahoraMs: lab.ahora })
  const lista = ALCANCES.filter((a) => compartidos[a])
  return [
    volver('← Volver', volverA),
    h('h1', {}, 'Así puede verlo tu pareja'),
    h('p', {}, lista.length ? `Con ${listaConArticulo(lista)}, hoy:` : 'Sin compartir nada, hoy:'),
    previa.ejemplo && lista.length ? h('p', { class: 'nota' }, TEXTOS.ejemplo) : null,
    ...vistaDeEl(previa.alcances),
    h('section', { class: 'bloque' }, h('h2', {}, 'Lo que esta vista no dice'), h('ul', {}, LIMITES_VISTA.map((t) => h('li', {}, t)))),
  ]
}

/** Lo que vería él con unos alcances: «Hoy» y, si lo comparte, el calendario; sin nada, su estado neutro. */
function vistaDeEl(alcances) {
  const hoy = dia(lab.ahora)
  if (!alcances || Object.keys(alcances).length === 0) return [h('section', { class: 'bloque marco' }, h('h2', {}, TEXTOS_EL.neutro))]
  const cal = vistaCalendario(alcances, hoy)
  return [h('div', { class: 'marco' }, ...bloquesHoy(vistaHoy(alcances, hoy)), ...(cal ? bloquesCalendario(cal) : []))]
}

/** V-12 · Antes de retirar algo: cómo lo verá él a partir de ahora y la opción de dejar de compartir del todo. */
function pantallaRetirar() {
  const r = ui.retirada
  return [
    h('h1', {}, 'Antes de confirmar'),
    h('p', { class: 'nota' }, textoRetirar(r.retiras)),
    ...vistaDeEl(r.alcances),
    h('div', { class: 'botones' },
      h('button', { type: 'button', class: 'primario', alHacerClic: () => hacer(() => guardarCompartidos(r.compartidos)) }, 'Confirmar (pide passkey)'),
      h('button', { type: 'button', class: 'peligro', alHacerClic: () => hacer(dejarDeCompartirYa) }, 'Dejar de compartir del todo'),
      h('button', { type: 'button', alHacerClic: () => { ui.retirada = null; ir('inicio') } }, 'Cancelar')),
  ]
}

/** A.1 · Apuntar una regla, o corregir la última (SUG-05). */
function pantallaApuntar() {
  const hoy = dia(lab.ahora)
  const { corregir } = ui.apuntar
  const fecha = h('input', { type: 'date', id: 'fecha-regla', required: true, max: hoy, min: sumarDias(hoy, -365), value: corregir ?? '' })
  const duracion = h('select', { id: 'duracion-regla' },
    h('option', { value: '' }, 'No lo sé'),
    Array.from({ length: 10 }, (_, i) => h('option', { value: String(i + 1) }, `${i + 1} ${i === 0 ? 'día' : 'días'}`)))
  const anterior = corregir ? lab.ella.datos.reglas.find((r) => r.inicio === corregir) : null
  if (anterior?.duracion) duracion.value = String(anterior.duracion)
  const solo = h('input', { type: 'checkbox', id: 'solo-para-mi', checked: Boolean(anterior?.soloParaMi) })
  const error = h('p', { class: 'error', role: 'alert' })

  const guardar = () => {
    if (!fecha.value || fecha.value > hoy) {
      error.textContent = 'Elige un día que no sea posterior a hoy.'
      return fecha.focus()
    }
    const regla = { inicio: fecha.value, ...(duracion.value ? { duracion: Number(duracion.value) } : {}), ...(solo.checked ? { soloParaMi: true } : {}) }
    return hacer(async () => {
      if (corregir) {
        // Una sola passkey: se cambian sus fechas de una vez
        await lab.ella.compartir({ reglas: [...lab.ella.datos.reglas.filter((r) => r.inicio !== corregir), regla] })
      } else {
        await lab.ella.registrarRegla(regla)
      }
      lab.anotar('nota', solo.checked
        ? 'Ella apunta una regla solo para ella: cuenta para su estimación, pero lo que le llega a él no cambia (V-10).'
        : 'Ella apunta una regla. Si comparte algo, a él le llega con el sobre del día siguiente.')
      ui.apuntar = null
      ui.aplazamiento = null
      ui.pantalla = 'inicio'
    })
  }

  return [
    volver('← Volver', 'inicio'),
    h('h1', {}, corregir ? 'Corregir la última fecha' : 'Apuntar una regla'),
    h('section', { class: 'bloque formulario' },
      h('label', { for: 'fecha-regla' }, 'Día en que empezó'), fecha,
      h('label', { for: 'duracion-regla' }, 'Cuántos días duró (si lo sabes)'), duracion,
      h('label', { class: 'opcion' }, solo, 'Solo para mí'),
      h('p', { class: 'pie' }, TEXTOS.soloParaMi),
      error,
      h('div', { class: 'botones' }, h('button', { type: 'button', class: 'primario', alHacerClic: guardar }, 'Guardar (pide passkey)'))),
  ]
}

/** A.1 · Duraciones habituales: opcionales, sin nada marcado y con «No lo sé» (D-20, D-02). */
function pantallaDuraciones() {
  const { cicloDeclarado, sangradoDeclarado } = lab.ella.datos
  const opciones = (id, { min, max }, actual) => {
    const select = h('select', { id },
      h('option', { value: '' }, 'No lo sé'),
      Array.from({ length: max - min + 1 }, (_, i) => h('option', { value: String(min + i) }, `${min + i} ${min + i === 1 ? 'día' : 'días'}`)))
    select.value = actual ? String(actual) : ''
    return select
  }
  const ciclo = opciones('ciclo-habitual', DURACIONES_HABITUALES.ciclo, cicloDeclarado)
  const sangrado = opciones('regla-habitual', DURACIONES_HABITUALES.sangrado, sangradoDeclarado)
  const guardar = () => hacer(async () => {
    await lab.ella.declararDuraciones({ ciclo: ciclo.value ? Number(ciclo.value) : null, sangrado: sangrado.value ? Number(sangrado.value) : null })
    lab.anotar('nota', 'Ella cambia sus duraciones habituales: se quedan en su móvil. Si comparte algo, a él le llega el resultado con el sobre del día siguiente.')
    ui.pantalla = 'inicio'
  })
  return [
    volver('← Volver', 'inicio'),
    h('h1', {}, 'Tus duraciones habituales'),
    h('section', { class: 'bloque formulario' },
      h('label', { for: 'ciclo-habitual' }, 'Cuánto suele durar tu ciclo, de un inicio de regla al siguiente'), ciclo,
      h('label', { for: 'regla-habitual' }, 'Cuántos días suele durar tu regla'), sangrado,
      h('p', { class: 'pie' }, DURACIONES.explicacion),
      h('p', { class: 'nota' }, DURACIONES.aviso),
      h('div', { class: 'botones' }, h('button', { type: 'button', class: 'primario', alHacerClic: guardar }, 'Guardar (pide passkey)'))),
  ]
}

/** A.3 · Ayuda: escrita en la app, sin red ni rastro (CON-030 §2.2, CON-013 §6 y V-11). */
function pantallaAyuda() {
  const recursos = lab.ella.ayuda()
  return [
    volver('← Volver', 'inicio'),
    h('h1', {}, 'Ayuda'),
    coercion(),
    h('section', { class: 'bloque' },
      h('h2', {}, 'Si necesitas ayuda'),
      h('ul', { class: 'lista recursos' }, recursos.map((r) => h('li', {},
        h('strong', {}, r.nombre),
        h('p', {}, r.texto),
        h('a', { href: `tel:${r.tel}`, class: 'llamar' }, `Llamar al ${r.tel === '900900120' ? '900 900 120' : r.tel}`))))),
    h('section', { class: 'bloque' },
      h('h2', {}, 'Avisar de un problema o comentar'),
      h('p', {}, TEXTOS.avisar),
      h('p', { class: 'correo' }, TEXTOS.correo),
      h('div', { class: 'botones' }, h('button', { type: 'button', alHacerClic: (e) => copiar(TEXTOS.correo, e.currentTarget) }, 'Copiar la dirección'))),
    h('section', { class: 'bloque' },
      h('h2', {}, 'Salir o borrarlo todo'),
      // Textos de la demostración (CON-030 §2.2)
      h('p', {}, 'La salida rápida quita tus datos de la pantalla al momento y abre un buscador delante. La app queda debajo, bloqueada: para quitarla también del selector de apps, deslízala fuera.'),
      h('div', { class: 'botones' }, h('button', { type: 'button', class: 'salida', alHacerClic: salidaRapida }, 'Salida rápida')),
      h('p', {}, 'Borrar todo cierra el vínculo y borra tus fechas, lo que compartes y los cambios recientes. Pide tu passkey. La passkey sigue en el gestor de contraseñas del móvil: puedes borrarla desde los ajustes del sistema.'),
      ui.confirmarBorrar
        ? h('div', { class: 'nota' },
          h('strong', {}, '¿Borrar todo? No se puede deshacer.'),
          h('div', { class: 'botones' },
            h('button', { type: 'button', class: 'peligro', alHacerClic: () => hacer(borrarTodo) }, 'Borrar todo (pide passkey)'),
            h('button', { type: 'button', alHacerClic: () => { ui.confirmarBorrar = false; dibujar() } }, 'Cancelar')))
        : h('div', { class: 'botones' }, h('button', { type: 'button', class: 'peligro', alHacerClic: () => { ui.confirmarBorrar = true; dibujar() } }, 'Borrar todo'))),
    h('p', { class: 'pie' }, 'Abrir esta pantalla no llama al servidor intermediario ni queda anotado en ningún sitio.'),
  ]
}

async function borrarTodo() {
  if (ui.pareo) await cancelarPareo('Se cancela el emparejamiento en curso.')
  const r = await lab.ella.borrarTodo()
  Object.assign(ui, { confirmarBorrar: false, pantalla: 'inicio', aplazamiento: null })
  lab.anotar('nota', r?.enviado === false
    ? 'Ella lo borra todo sin conexión: su móvil solo guarda lo necesario para enviar el cierre, y lo enviará cuando haya conexión.'
    : 'Ella lo borra todo: sus fechas, lo que compartía y los cambios recientes. Si había vínculo, el cierre llega al servidor intermediario.')
}

/** Salida rápida (US-07): primero vacía la pantalla y bloquea; después abriría un buscador delante. */
function salidaRapida() {
  lab.ella.salidaRapida()
  ui.pantalla = 'salida'
  ui.confirmarBorrar = false
  ui.borrarRegla = null
  dibujar()
  $('pantalla').focus()
}

function pantallaSalida() {
  return [
    h('p', { class: 'ficticio' }, 'En la app, aquí se abriría un buscador delante de Consona Ella, que quedaría debajo con la pantalla vacía y bloqueada. En la demostración no salimos de esta página.'),
    h('div', { class: 'botones' }, h('button', { type: 'button', alHacerClic: () => ir('inicio') }, 'Volver a la app')),
  ]
}

async function copiar(texto, boton) {
  try {
    await navigator.clipboard.writeText(texto)
    boton.textContent = 'Copiado'
  } catch {
    boton.textContent = 'No se ha podido copiar'
  }
}

// --- Panel de la simulación: lo que hace él y el tiempo --------------------------

async function elAbre() {
  const v = await lab.el.abrir(lab.relojEl())
  if (v.vista === 'sin-vinculo') ui.loQueVeEl = ['Su app no está emparejada.']
  else if (v.vista === 'sin-datos') ui.loQueVeEl = ['Emparejados, sin datos: ella no comparte nada todavía, o aún no le ha llegado.']
  else if (v.vista === 'neutro') ui.loQueVeEl = [TEXTOS_EL.neutro]
  else ui.loQueVeEl = resumirAlcances(v.alcances).length ? resumirAlcances(v.alcances) : [TEXTOS_EL.neutro]
  lab.anotar('nota', 'Él abre su app con conexión y consulta el buzón.')
}

function dibujarDemo() {
  const ahora = new Date(lab.ahora)
  $('reloj').textContent = `${mayuscula(diaLargo(dia(lab.ahora)))}, ${String(ahora.getUTCHours()).padStart(2, '0')}:${String(ahora.getUTCMinutes()).padStart(2, '0')}`
  const boton = (texto, accion, { clase, desactivado } = {}) => h('button', { type: 'button', class: clase, disabled: Boolean(desactivado), alHacerClic: () => hacer(accion) }, texto)
  const casilla = (id, valor, texto, alCambiar) => {
    const el = h('input', { type: 'checkbox', id, checked: valor })
    el.addEventListener('change', () => alCambiar(el.checked))
    return h('label', {}, el, texto)
  }
  const p = ui.pareo
  const elEmparejado = Boolean(lab.el.d.referencia)

  poner($('demo-cuerpo'),
    h('div', { class: 'demo-grupo' },
      h('h3', {}, 'Lo que hace él'),
      p && !p.sEl ? boton('Escribe el código de invitación en su app', elEscribeElCodigo, { clase: 'primario' }) : null,
      p?.sEl ? h('p', { class: 'demo-texto' }, `En su app ve el código ${separado(p.sEl.codigo)}.`) : null,
      p?.sEl && !p.elConfirma ? boton('Confirma que es el mismo', () => confirmar('el'), { clase: 'primario' }) : null,
      p?.sEl && !p.elConfirma ? boton('Dice que no coincide', () => cancelarPareo('Él dice que el código no coincide: se cancela el emparejamiento.')) : null,
      boton('Abre su app', elAbre),
      ui.loQueVeEl ? h('ul', { class: 'demo-texto' }, ui.loQueVeEl.map((l) => h('li', {}, l))) : null,
      boton('Cierra el vínculo desde su app', () => lab.elCierra(), { desactivado: !elEmparejado })),
    h('div', { class: 'demo-grupo' },
      h('h3', {}, 'El tiempo y la conexión'),
      boton('Pasa un día', () => pasarDias(1)),
      boton('Pasa una semana', () => pasarDias(7)),
      boton('Pasan 30 días', () => pasarDias(30)),
      casilla('dias-intermedios', ui.diasIntermedios, 'Ella abre su app los días intermedios', (v) => { ui.diasIntermedios = v }),
      casilla('sin-conexion', ui.sinConexion, 'Sin conexión', (v) => { ui.sinConexion = v; lab.modo('inaccesible', v) })),
    h('div', { class: 'demo-grupo' },
      h('h3', {}, 'Volver a empezar'),
      boton('Ir al ejemplo: emparejados y compartiendo', montarEjemplo),
      boton('Empezar de cero', empezarDeCero)),
    ui.notas.length ? h('ul', { class: 'demo-notas', 'aria-live': 'polite', 'aria-label': 'Qué ha pasado' }, ui.notas.map((n) => h('li', { class: n.tipo === 'error' ? 'error' : null }, n.texto))) : null,
  )
}

function dibujar() {
  dibujarElla()
  dibujarDemo()
}

async function iniciar() {
  try {
    lab = await Laboratorio.crear()
    await empezarDeCero()
    ui.notas = lab.registro.filter((r) => r.tipo !== 'red')
  } catch (error) {
    $('pantalla').replaceChildren(h('p', {}, `Este navegador no puede ejecutar la demostración: ${error.message}. Hace falta un navegador reciente con X25519 y Ed25519 en Web Crypto.`))
    return
  }
  dibujar()
}

iniciar()
