/**
 * Laboratorio del protocolo: la lógica, sin interfaz.
 *
 * Monta las dos apps simuladas y el servidor intermediario (envuelto en el servidor intermediario malicioso) con el
 * mismo código que usan las pruebas, y ofrece acciones y guiones para provocar
 * casos y ver qué guarda cada parte. No reimplementa nada del protocolo: si el
 * protocolo cambia, el laboratorio cambia con él.
 *
 * Funciona igual en el navegador (index.html) y en Node
 * (prototipo/pruebas/laboratorio.test.js).
 *
 * Solo datos sintéticos, con fechas de 2001. La passkey es sintética.
 */

import { AppEl } from '../apps-simuladas/app-el.js'
import { AppElla } from '../apps-simuladas/app-ella.js'
import { Desbloqueo } from '../apps-simuladas/desbloqueo.js'
import { aHex } from '../protocolo/codificacion.js'
import { ReleMalicioso } from '../rele-simulado/modos-maliciosos.js'
import { ErrorDeRed, crearRed } from '../rele-simulado/red.js'
import { Rele } from '../rele-simulado/rele.js'
import { HORA_PUBLICACION, diaPublicacion, instantePublicacion } from '../rele-simulado/publicacion.js'
import { crearAutenticadorSintetico } from '../pruebas/autenticador-sintetico.js'
import { sumarDias } from '../../src/motor/fechas.js'

export const INICIO = Date.parse('2001-03-01T10:00:00Z')
export const MS_DIA = 86_400_000

const ORIGENES = { ella: 'https://pruebas-ella.consonaapp.com', el: 'https://pruebas-el.consonaapp.com' }

/** Nombre legible de cada operación del servidor intermediario. */
const OPERACIONES = {
  pair_open: 'abre una ranura de emparejamiento',
  pair_commit: 'se compromete con sus claves',
  pair_key: 'publica sus claves',
  pair_reveal: 'revela sus claves y su nonce',
  pair_poll: 'consulta la ranura',
  pair_confirm: 'confirma el código y envía su prueba',
  pair_cancel: 'cancela el emparejamiento y borra la ranura',
  crear_buzon: 'crea el buzón',
  put_envelope: 'envía un sobre',
  get_envelope: 'consulta el buzón',
  close: 'cierra el vínculo',
}

/** Qué significa cada motivo con el que la app de él descarta un sobre. */
export const MOTIVOS = {
  aceptado: 'aceptado',
  malformado: 'descartado: no tiene la forma de un sobre',
  'repetido-o-antiguo': 'descartado: es igual o anterior al último aceptado',
  'salto-excesivo': 'descartado: salta demasiados números',
  firma: 'descartado: no lleva la firma de ella',
  'cifrado-o-contenido': 'descartado: no se descifra o su contenido no es válido',
  'fechas-incoherentes': 'descartado: la vigencia no es la emisión más 30 días',
  'emision-futura': 'descartado: emitido más de 24 horas por delante del reloj de él',
  caducada: 'descartado: ya caducó',
  'reloj-atrasado': 'descartado: el reloj de él va hacia atrás',
  'reloj-no-valido': 'descartado: el reloj de él no da una hora válida',
}

/** Nombre legible de cada alcance. */
export const NOMBRES_ALCANCE = { fase: 'fase', cuentaAtras: 'cuenta atrás', calendario: 'calendario' }

/** Cuatro ciclos de 29 días; la última regla, hace 10 días. */
export function reglasSinteticas(hoy) {
  return [97, 68, 39, 10].map((d) => ({ inicio: sumarDias(hoy, -d), duracion: 5 }))
}

const dia = (ms) => new Date(ms).toISOString().slice(0, 10)
const fechaHora = (ms) => new Date(ms).toISOString().slice(0, 16).replace('T', ' ')

async function crearDesbloqueo(papel) {
  const origen = ORIGENES[papel]
  const rpId = new URL(origen).hostname
  const desbloqueo = new Desbloqueo({ autenticador: await crearAutenticadorSintetico({ origen, rpId }), origen, rpId })
  await desbloqueo.alta()
  return desbloqueo
}

export class Laboratorio {
  /** Usa `await Laboratorio.crear()`. */
  constructor() {
    this.registro = []
  }

  static async crear() {
    const lab = new Laboratorio()
    await lab.reiniciar()
    return lab
  }

  /** Empieza de cero: apps vacías, servidor intermediario vacío, relojes en hora. */
  async reiniciar() {
    this.ahora = INICIO
    this.atrasoEl = 0
    this.registro = []
    this.rele = new Rele({ reloj: () => this.ahora })
    this.malicioso = new ReleMalicioso(this.rele)
    const red = crearRed(this.malicioso)
    this.ella = new AppElla({ red: this.redCon('ella', red), desbloqueo: await crearDesbloqueo('ella'), reloj: () => this.ahora })
    this.el = new AppEl({ red: this.redCon('el', red), desbloqueo: await crearDesbloqueo('el'), reloj: () => this.relojEl() })
    this.anotar('paso', 'Laboratorio reiniciado: dos apps vacías y un servidor intermediario vacío.')
  }

  relojEl() {
    return this.ahora - this.atrasoEl
  }

  /** La red de una app, con cada mensaje anotado en el registro. */
  redCon(quien, red) {
    return async (op, campos = {}) => {
      const etiqueta = `${quien === 'ella' ? 'App de ella' : 'App de él'} ${OPERACIONES[op] ?? op}`
      try {
        const r = await red(op, campos)
        const extra = op === 'put_envelope' ? ` (sobre n.º ${campos.numero}, ${campos.sobre.length} bytes)` : ''
        this.anotar('red', `${etiqueta}${extra} → ${r.estado}`)
        return r
      } catch (error) {
        if (error instanceof ErrorDeRed) this.anotar('red', `${etiqueta} → sin respuesta (${error.message.toLowerCase()})`)
        throw error
      }
    }
  }

  anotar(tipo, texto) {
    this.registro.push({ tipo, texto, hora: fechaHora(this.ahora) })
  }

  // --- Acciones ---------------------------------------------------------------

  /** Empareja las dos apps a través del servidor intermediario; ella invita. */
  async emparejar() {
    const p = await this.prepararEmparejamiento()
    if (p) await this.confirmarEmparejamiento(p)
  }

  /**
   * Primera mitad del emparejamiento: hasta que cada app muestra su código de 6 cifras.
   * Devuelve las dos sesiones y los dos códigos, o null si hay un cierre que terminar antes.
   * La demostración de la app de él (prototipo/demo-el/) enseña el código entre las dos mitades.
   */
  async prepararEmparejamiento() {
    let sElla
    if (this.ella.d.estado === 'compartiendo' || this.ella.d.estado === 'cierre_pendiente') {
      // Un vínculo a la vez: primero se cierra el actual
      const r = await this.ella.emparejarDeNuevo()
      if (!r.sesion) {
        this.anotar('nota', 'Estamos terminando de cerrar el vínculo anterior: no se empareja hasta que el cierre llegue al servidor intermediario.')
        return null
      }
      this.anotar('nota', 'Ya había un vínculo: ella lo cierra antes de emparejar de nuevo.')
      sElla = r.sesion
    } else {
      sElla = this.ella.nuevaSesion()
    }
    const sEl = this.el.nuevaSesion()
    await sEl.unirse(await sElla.invitar())
    await sElla.avanzar()
    await sEl.avanzar()
    await sElla.avanzar()
    return { sElla, sEl, codigoElla: sElla.codigo, codigoEl: sEl.codigo }
  }

  /** Segunda mitad: si los códigos coinciden, los dos confirman y queda el vínculo; si no, se cancela. */
  async confirmarEmparejamiento({ sElla, sEl }) {
    const coinciden = sElla.codigo === sEl.codigo
    this.anotar('nota', `Código en la app de ella: ${sElla.codigo}; en la de él: ${sEl.codigo}. ${coinciden ? 'Coinciden: los dos confirman.' : 'No coinciden: se cancela.'}`)
    if (!coinciden) {
      this.ella.cancelarEmparejamiento()
      this.el.cancelarEmparejamiento()
      return false
    }
    await this.ella.confirmarCodigo()
    await sEl.confirmar()
    await sElla.verificarOtro()
    await sEl.verificarOtro()
    await this.ella.completarVinculo()
    await this.el.completarVinculo()
    if (this.ella.datos.reglas.length === 0) {
      await this.ella.compartir({ reglas: reglasSinteticas(dia(this.ahora)) })
    }
    this.anotar('nota', 'Emparejadas. Emparejar no es consentir: ella todavía no comparte nada.')
    return true
  }

  /** Ella elige qué comparte (con passkey). */
  async compartir(compartidos) {
    const r = await this.ella.compartir({ compartidos })
    const lista = Object.keys(compartidos).filter((k) => compartidos[k]).map((k) => NOMBRES_ALCANCE[k] ?? k)
    this.anotar('nota', lista.length ? `Ella comparte: ${lista.join(', ')}.` : 'Ella no comparte ningún alcance.')
    if (r?.numero) this.anotar('nota', `Ha dejado de compartir algo: sale al momento el sobre n.º ${r.numero}, y el servidor intermediario lo publica sin esperar a las ${HORA_PUBLICACION}.`)
    else this.anotar('nota', 'Va en el próximo sobre: como mucho uno al día, la primera vez que abra su app.')
  }

  async ellaAbre() {
    const r = await this.ella.abrir(this.ahora)
    if (r === null) this.anotar('nota', 'La app de ella se abre: no hay vínculo, no envía nada.')
    else if (r.yaEnviadoHoy) this.anotar('nota', 'Hoy ya salió un sobre: lo que haya cambiado irá en el de mañana. Así un segundo envío no delata un cambio.')
    else if (r.enviado && r.numero) this.anotar('nota', `Sale el sobre n.º ${r.numero}. El servidor intermediario lo guarda y lo publica a las ${HORA_PUBLICACION}: él no sabe a qué hora lo envió ella.`)
    else if (r.cerrado) this.anotar('nota', 'El servidor intermediario dice que el buzón está cerrado: ella pierde las claves del vínculo y conserva sus datos.')
    else if (r.enviado === false && !r.numero) this.anotar('nota', `El cierre no ha llegado. Él lo ve como máximo hasta el ${r.hasta?.slice(0, 10) ?? 'día en que caduque el último sobre'}.`)
    else if (r.enviado && !r.numero) this.anotar('nota', 'El cierre pendiente llega al servidor intermediario: ella pierde las claves que le quedaban.')
    return r
  }

  async elAbre() {
    const antes = this.el.d.lector?.ultimoNumero ?? 0
    await this.el.abrir(this.relojEl())
    const motivo = this.el.d.ultimoMotivo
    const ahora = this.el.d.lector?.ultimoNumero ?? 0
    if (!this.el.d.lector) this.anotar('nota', 'La app de él no tiene vínculo: no muestra nada.')
    else if (motivo && (ahora !== antes || motivo !== 'aceptado')) this.anotar('nota', `La app de él: ${MOTIVOS[motivo] ?? motivo}.`)
    return this.vistaEl()
  }

  async ellaDejaDeCompartir() {
    const r = await this.ella.dejarDeCompartir()
    if (r === null) return this.anotar('nota', 'Ella no está compartiendo.')
    this.anotar('nota', r.enviado ? 'Ella deja de compartir: el cierre llega al servidor intermediario.' : `Ella deja de compartir sin conexión: borra al momento lo que permite escribir y leer, y reintentará el cierre. Él lo ve como máximo hasta el ${r.hasta?.slice(0, 10) ?? '—'}.`)
  }

  async elCierra() {
    const r = await this.el.cerrar()
    if (r === null) return this.anotar('nota', 'Él no tiene vínculo que cerrar.')
    this.anotar('nota', r.enviado ? 'Él cierra el vínculo y borra los datos de ella.' : 'Él cierra sin conexión: ya ha borrado los datos de ella; el cierre se reintentará.')
  }

  /** Avanza el reloj hasta un minuto después de las siguientes 01:01, cuando se publica lo pendiente. */
  llegaLaPublicacion() {
    this.ahora = instantePublicacion(diaPublicacion(this.ahora)) + 60_000
    this.anotar('paso', `Llegan las ${HORA_PUBLICACION}: el servidor intermediario publica el último sobre pendiente.`)
  }

  pasanDias(n) {
    this.ahora += n * MS_DIA
    this.anotar('paso', `Pasan ${n} días.`)
  }

  atrasarRelojEl(dias) {
    this.atrasoEl += dias * MS_DIA
    this.anotar('paso', `Él atrasa el reloj de su móvil ${dias} días.`)
  }

  corregirRelojEl() {
    this.atrasoEl = 0
    this.anotar('paso', 'Él pone su reloj en hora.')
  }

  /** Activa o desactiva un modo del servidor intermediario malicioso. */
  modo(nombre, activo) {
    const perder = { perderEnvios: 'put_envelope', perderConsultas: 'get_envelope', perderCierres: 'close' }
    if (perder[nombre]) {
      if (activo) this.malicioso.modos.perderRespuestas.add(perder[nombre])
      else this.malicioso.modos.perderRespuestas.delete(perder[nombre])
    } else {
      this.malicioso.modos[nombre] = activo
    }
    this.anotar('paso', `Servidor intermediario: ${MODOS[nombre]} ${activo ? 'activado' : 'desactivado'}.`)
  }

  modoActivo(nombre) {
    const perder = { perderEnvios: 'put_envelope', perderConsultas: 'get_envelope', perderCierres: 'close' }
    return perder[nombre] ? this.malicioso.modos.perderRespuestas.has(perder[nombre]) : Boolean(this.malicioso.modos[nombre])
  }

  // --- Lo que se ve -------------------------------------------------------------

  vistaEl() {
    return this.el.vista(this.relojEl())
  }

  /** Todo lo que la interfaz dibuja, en datos simples. */
  instantanea() {
    const vista = this.vistaEl()
    return {
      relojes: { real: fechaHora(this.ahora), el: fechaHora(this.relojEl()), atrasoDias: this.atrasoEl / MS_DIA },
      ella: this.instantaneaElla(),
      el: { ...this.instantaneaEl(), vista: vista.vista, resumen: resumirAlcances(vista.alcances) },
      rele: this.instantaneaRele(),
    }
  }

  instantaneaElla() {
    const d = this.ella.d
    const guarda = []
    if (d.referencia) guarda.push('Referencia del buzón')
    if (d.privadas?.firma) guarda.push('Clave de firma de los sobres')
    if (d.privadas?.escritura) guarda.push('Clave de escritura en el buzón')
    if (d.privadas?.cierre || d.privadaCierre) guarda.push('Clave de cierre')
    if (d.emisor) guarda.push(d.emisor.numero ? `Clave del sobre n.º ${d.emisor.numero} (las anteriores, borradas)` : 'Clave inicial de la cadena')
    if (d.vigenciaHasta) guarda.push(`Fecha hasta la que él puede verlo: ${d.vigenciaHasta.slice(0, 10)}`)
    if (d.vigenciaAnteriorHasta) guarda.push(`Fecha hasta la que la pareja anterior pudo verlo: ${d.vigenciaAnteriorHasta.slice(0, 10)}`)
    const compartidos = Object.keys(this.ella.datos.compartidos).filter((k) => this.ella.datos.compartidos[k])
    return {
      estado: d.estado,
      guarda,
      datos: `${this.ella.datos.reglas.length} fechas de regla (solo en su móvil)`,
      compartidos,
      indicador: this.ella.indicador(this.ahora),
    }
  }

  instantaneaEl() {
    const d = this.el.d
    const guarda = []
    if (d.referencia) guarda.push('Referencia del buzón')
    if (d.secretoLectura) guarda.push('Secreto de lectura')
    if (d.publicaFirma) guarda.push('Clave pública de firma de ella')
    if (d.privadaCierre) guarda.push('Clave de cierre')
    if (d.lector) {
      guarda.push(d.lector.ultimoNumero ? `Clave del sobre n.º ${d.lector.ultimoNumero} (las anteriores, borradas)` : 'Clave inicial de la cadena')
      if (d.lector.contenido) guarda.push(`Resultado del sobre n.º ${d.lector.ultimoNumero}, válido hasta ${d.lector.contenido.vigencia.slice(0, 10)}`)
      if (d.lector.maxVistoMs) guarda.push(`Fecha más alta vista: ${dia(d.lector.maxVistoMs)}`)
    }
    for (const c of d.cierresPendientes) guarda.push(`Cierre pendiente de un vínculo anterior (${aHex(c.referencia).slice(0, 8)}…)`)
    return { estado: d.estado, guarda, ultimoMotivo: d.ultimoMotivo ? (MOTIVOS[d.ultimoMotivo] ?? d.ultimoMotivo) : null }
  }

  instantaneaRele() {
    const volcado = this.rele.volcar()
    const buzones = Object.entries(volcado.buzones).map(([referencia, b]) => ({
      referencia: `${referencia.slice(0, 10)}…`,
      ultimoNumero: b.ultimoNumero,
      sobre: b.sobre ? { bytes: b.sobre.length, muestra: aHex(b.sobre.slice(0, 48)) } : null,
      pendiente: b.pendiente ? { bytes: b.pendiente.sobre.length, diaPublicacion: b.pendiente.diaPublicacion } : null,
      cerrado: b.diaCierre !== null,
      diaActividad: b.diaActividad,
    }))
    const modos = Object.keys(MODOS).filter((m) => this.modoActivo(m))
    return { ranuras: Object.keys(volcado.ranuras).length, buzones, modos }
  }
}

/** Nombres legibles de los modos del servidor intermediario malicioso. */
export const MODOS = {
  inaccesible: 'sin conexión',
  repetirSobre: 'entregar siempre el primer sobre',
  ocultarCierre: 'ocultar el cierre',
  noDisponible: 'responder «no disponible» a las consultas',
  perderEnvios: 'perder las respuestas a los envíos',
  perderConsultas: 'perder las respuestas a las consultas',
  perderCierres: 'perder las respuestas a los cierres',
}

const FASES = { menstruacion: 'menstruación', folicular: 'folicular', ovulatoria: 'ventana ovulatoria', lutea: 'lútea' }

/** Lo que vería él en pantalla, en una línea por alcance. */
export function resumirAlcances(alcances) {
  if (!alcances) return []
  const lineas = []
  const hoy = alcances.fase?.dias?.[0]
  if (hoy) lineas.push(hoy.fase ? `Fase de hoy: ${FASES[hoy.fase] ?? hoy.fase}${hoy.rotulo === 'sin-fecha-reciente' ? ' (estimación sin fecha reciente)' : ''}` : 'Fase: datos antiguos')
  const cuenta = alcances.cuentaAtras?.dias?.[0]
  if (cuenta) lineas.push(cuenta.estosDias ? 'Próxima regla: estos días' : `Próxima regla: en ${cuenta.desde}–${cuenta.hasta} días`)
  if (alcances.calendario) {
    const prevista = alcances.calendario.previstas[0]
    lineas.push(`Calendario: ${alcances.calendario.anteriores.length} reglas anteriores${prevista ? `; próxima prevista del ${prevista.desde} al ${prevista.hasta}` : ''}`)
  }
  return lineas
}

/**
 * Guiones: secuencias de pasos que muestran un caso de principio a fin. Cada
 * uno empieza de cero. `explica` dice qué hay que mirar.
 */
export const GUIONES = [
  {
    nombre: 'Recorrido normal',
    explica: 'Emparejar no es consentir. Al servidor intermediario solo llegan sobres cifrados de tamaño fijo, como mucho uno al día, y los publica a las 01:01; a él, solo el resultado de lo que ella comparte.',
    pasos: [
      ['Las dos apps se emparejan', (lab) => lab.emparejar()],
      ['Ella comparte la fase y la cuenta atrás', (lab) => lab.compartir({ fase: true, cuentaAtras: true })],
      ['Ella abre su app', (lab) => lab.ellaAbre()],
      ['Él abre su app (todavía no se ha publicado)', (lab) => lab.elAbre()],
      ['Llegan las 01:01', (lab) => lab.llegaLaPublicacion()],
      ['Él abre su app', (lab) => lab.elAbre()],
      ['Pasan 3 días', (lab) => lab.pasanDias(3)],
      ['Ella abre su app', (lab) => lab.ellaAbre()],
      ['Ella vuelve a abrir su app el mismo día', (lab) => lab.ellaAbre()],
      ['Llegan las 01:01', (lab) => lab.llegaLaPublicacion()],
      ['Él abre su app', (lab) => lab.elAbre()],
    ],
  },
  {
    nombre: 'Ella deja de compartir sin conexión',
    explica: 'Sin red, ella borra al momento lo que permite escribir y leer, y su app no promete la entrega: dice hasta cuándo puede verlo él. Al volver la red, el cierre llega y la app de él lo borra todo.',
    pasos: [
      ['Las dos apps se emparejan', (lab) => lab.emparejar()],
      ['Ella comparte la fase', (lab) => lab.compartir({ fase: true })],
      ['Ella abre su app', (lab) => lab.ellaAbre()],
      ['Llegan las 01:01', (lab) => lab.llegaLaPublicacion()],
      ['Él abre su app', (lab) => lab.elAbre()],
      ['Se corta la conexión', (lab) => lab.modo('inaccesible', true)],
      ['Ella deja de compartir', (lab) => lab.ellaDejaDeCompartir()],
      ['Él abre su app (sin red, sigue viendo el último sobre)', (lab) => lab.elAbre()],
      ['Vuelve la conexión', (lab) => lab.modo('inaccesible', false)],
      ['Ella abre su app: el cierre llega', (lab) => lab.ellaAbre()],
      ['Él abre su app', (lab) => lab.elAbre()],
    ],
  },
  {
    nombre: 'El servidor intermediario repite un sobre antiguo',
    explica: 'Ella deja de compartir el calendario. El servidor intermediario intenta devolverle a él el sobre antiguo, que sí lo llevaba: la app de él lo descarta porque su número no es mayor.',
    pasos: [
      ['Las dos apps se emparejan', (lab) => lab.emparejar()],
      ['Ella comparte la fase y el calendario', (lab) => lab.compartir({ fase: true, calendario: true })],
      ['Ella abre su app', (lab) => lab.ellaAbre()],
      ['Llegan las 01:01', (lab) => lab.llegaLaPublicacion()],
      ['Él abre su app', (lab) => lab.elAbre()],
      ['Ella deja de compartir el calendario (sale al momento)', (lab) => lab.compartir({ fase: true })],
      ['Él abre su app', (lab) => lab.elAbre()],
      ['El servidor intermediario empieza a entregar siempre el primer sobre', (lab) => lab.modo('repetirSobre', true)],
      ['Él abre su app', (lab) => lab.elAbre()],
    ],
  },
  {
    nombre: 'Él atrasa su reloj',
    explica: 'La app de él guarda la fecha más alta que ha visto: si su reloj va hacia atrás, deja de mostrar nada. Al ponerlo en hora y llegar un sobre nuevo, vuelve a ver.',
    pasos: [
      ['Las dos apps se emparejan', (lab) => lab.emparejar()],
      ['Ella comparte la fase', (lab) => lab.compartir({ fase: true })],
      ['Ella abre su app', (lab) => lab.ellaAbre()],
      ['Llegan las 01:01', (lab) => lab.llegaLaPublicacion()],
      ['Él abre su app', (lab) => lab.elAbre()],
      ['Él atrasa su reloj 5 días', (lab) => lab.atrasarRelojEl(5)],
      ['Él abre su app', (lab) => lab.elAbre()],
      ['Ella abre su app', (lab) => lab.ellaAbre()],
      ['Llegan las 01:01', (lab) => lab.llegaLaPublicacion()],
      ['Él abre su app (el sobre nuevo va 5 días por delante de su reloj)', (lab) => lab.elAbre()],
      ['Él pone su reloj en hora', (lab) => lab.corregirRelojEl()],
      ['Él abre su app', (lab) => lab.elAbre()],
    ],
  },
  {
    nombre: 'Ella no abre su app en 35 días',
    explica: 'Cada sobre vale 30 días desde el día en que ella lo envió. Si ella no vuelve a abrir su app, la vista de él pasa a neutro, sin motivo ni fecha: no se distingue de una retirada.',
    pasos: [
      ['Las dos apps se emparejan', (lab) => lab.emparejar()],
      ['Ella comparte la fase y la cuenta atrás', (lab) => lab.compartir({ fase: true, cuentaAtras: true })],
      ['Ella abre su app', (lab) => lab.ellaAbre()],
      ['Llegan las 01:01', (lab) => lab.llegaLaPublicacion()],
      ['Él abre su app', (lab) => lab.elAbre()],
      ['Pasan 28 días (29 desde que ella lo envió)', (lab) => lab.pasanDias(28)],
      ['Él abre su app', (lab) => lab.elAbre()],
      ['Pasan 6 días más', (lab) => lab.pasanDias(6)],
      ['Él abre su app', (lab) => lab.elAbre()],
    ],
  },
]

/** Ejecuta un guion entero desde cero. `alPaso` se llama tras cada paso (para dibujar). */
export async function ejecutarGuion(lab, guion, alPaso = () => {}) {
  await lab.reiniciar()
  lab.anotar('paso', `Guion: ${guion.nombre}. ${guion.explica}`)
  for (const [texto, accion] of guion.pasos) {
    lab.anotar('paso', texto)
    await accion(lab)
    await alPaso(texto)
  }
}
