/**
 * La app de ella, simulada (CON-030 §2.2, §5.2, §6.1, §6.4, §7, §8; CON-007 §10.3).
 *
 * Estados del vínculo: sin_vinculo → emparejando → compartiendo → cierre_pendiente → sin_vinculo.
 * Cada cambio se comprueba contra la máquina de estados (estados.js).
 *
 * - Un sobre al día como máximo (D2, parte 1): al abrir, si hoy aún no ha salido ninguno,
 *   calcula el resultado de lo que comparte, emite un sobre y lo envía. Lo que cambie después,
 *   ese mismo día, va en el sobre del día siguiente: así un segundo envío no delata un cambio
 *   (AM-09). El servidor intermediario lo publica a las 01:01 (publicacion.js).
 * - Dejar de compartir un alcance no espera: sale al momento un sobre `inmediato`, que el
 *   servidor intermediario publica sin esperar. Sin conexión, sale en la siguiente apertura.
 *   El estado del emisor se guarda antes de enviar.
 * - El indicador dice qué comparte y hasta cuándo lo ve él (D-11).
 * - Si el servidor intermediario responde que el buzón está cerrado o ya no existe, pierde las
 *   claves del vínculo y conserva sus datos (§6.4).
 * - Acciones sensibles, con passkey (§8): confirmar el código, cambiar lo que
 *   comparte, registrar o borrar una regla y declarar sus duraciones habituales.
 * - Dejar de compartir no pide passkey (D-15). Pasa a cierre pendiente: borra al
 *   momento lo que sirve para leer o escribir y reintenta el cierre (X-01).
 * - Dejar que caduque (CON-013 V-08, revisión de la persona experta del 17-12): la otra forma
 *   de dejar de compartir, una pausa dentro de «compartiendo». Sin passkey. No sale ningún
 *   envío más, salvo una retirada pendiente; él ve lo último hasta su vigencia y después,
 *   nada. Ella sigue apuntando. Reanudar pide passkey, como volver a compartir. Tras 90 días
 *   sin envíos, el servidor intermediario borra el buzón y el vínculo queda cerrado (§6.5).
 * - Un vínculo a la vez (§5.2): solo se empareja sin vínculo ni cierre pendiente.
 *   emparejarDeNuevo() cierra antes el actual. La fecha hasta la que la pareja
 *   anterior pudo verlo se conserva para el indicador mientras no pase.
 * - Límite de intentos (§5.2, H-07): un emparejamiento cancelado, fallido o
 *   abandonado cuenta como fallo; tras dos seguidos, aviso; tras tres, no deja
 *   abrir otra sesión durante una hora.
 * - Sin copia de seguridad (D3b): si pierde el móvil, vuelve a apuntar su última regla.
 * - Aviso al retirar algo (CON-013 V-12): antesDeRetirar() dice qué deja de ver él y cómo lo
 *   verá a partir de entonces, para que ella lo sepa antes de confirmar.
 * - Registrar sin compartir (CON-013 V-10, revisión de la persona experta del 17-12): una regla
 *   puede ser «solo para mí». Cuenta para su estimación, pero no para lo que le llega a él,
 *   que la ignora en calcularAlcances: para él es como si no la hubiera apuntado.
 * - Historial local de 6 ciclos (revisión del 08-12, PD-01): guarda solo los últimos
 *   REGLAS_GUARDADAS inicios, los que usan la estimación y el calendario. Lo más antiguo
 *   se borra al apuntar o cambiar sus reglas. Sin papelera: borrar es borrar.
 * - Registro de cambios recientes (revisión del 08-12, V-04): emparejamientos, lo que
 *   empieza o deja de compartir y los cierres, de los últimos 90 días, para que ella vea
 *   lo que alguien haya hecho con su móvil. El indicador dice desde cuándo comparte
 *   cada alcance.
 * - Vista con desbloqueo (D-C): sus datos se ven unos minutos tras desbloquear con passkey.
 * - Salida rápida (US-07): cierra la vista al momento, sin red y sin anotar nada; para volver
 *   a ver sus datos hace falta la passkey. La interfaz, después, abre un buscador delante;
 *   la app no puede cerrarse sola y queda debajo, bloqueada (CON-030 §2.2).
 * - Ayuda (US-07): el 016 y otros recursos, escritos en la app (ayuda.js), sin red ni rastro.
 * - Borrar todo (US-07): con passkey. Cierra el vínculo y borra sus fechas, lo que comparte y
 *   el registro. Sin conexión, solo queda lo necesario para enviar el cierre; al enviarse,
 *   nada.
 *
 * `this.d` es lo que la app guardaría de forma persistente; las pruebas lo
 * inspeccionan para comprobar qué queda en cada estado.
 *
 * Prototipo con datos sintéticos (CON-030_PLAN_PROTOTIPO.md). No habilita datos reales.
 */

import { sumarDias } from '../../src/motor/fechas.js'
import { crearColaLocal } from '../protocolo/bloqueo.js'
import { evaluarIntentos, intentosIniciales, registrarExito, registrarFallo, registrarInicio } from '../protocolo/emparejamiento.js'
import { exigirTransicion } from '../protocolo/estados.js'
import { firmarCierre, firmarCreacion, firmarEscritura, hashLectura } from '../protocolo/pruebas-posesion.js'
import { HISTORIAL_MAX, calcularAlcances } from '../protocolo/resultado.js'
import { EmisorSobres } from '../protocolo/sobre.js'
import { TOLERANCIA_RELOJ_MS } from '../protocolo/vigencia.js'
import { ErrorDeRed } from '../rele-simulado/red.js'
import { RECURSOS_AYUDA } from './ayuda.js'
import { MINUTOS_VISTA } from './desbloqueo.js'
import { SesionEmparejamiento } from './sesion-emparejamiento.js'

const dia = (ms) => new Date(ms).toISOString().slice(0, 10)

/** Reglas inventadas para la vista previa cuando ella aún no ha apuntado ninguna: ciclos de 28 días. */
const reglasDeEjemplo = (hoy) => [84, 56, 28, 0].map((d) => ({ inicio: sumarDias(hoy, -10 - d), duracion: 5 }))
const MS_DIA = 86_400_000

/** Cuánto se guarda el registro de cambios recientes. */
export const REGISTRO_DIAS = 90

/**
 * Inicios de regla que guarda su móvil (PD-01): 6 ciclos completos, es decir, 7 inicios.
 * Son los que usan la estimación (hasta 6 duraciones de ciclo) y el calendario (6 reglas
 * anteriores), así que recortar no cambia lo que ven ella ni él.
 */
export const REGLAS_GUARDADAS = HISTORIAL_MAX + 1

/**
 * Duraciones habituales que puede declarar (panel DA-01; CON-033 §6, D-02): días enteros, sin
 * nada marcado de antemano. Los márgenes solo descartan errores: no son rangos clínicos (DA-07).
 */
export const DURACIONES_HABITUALES = Object.freeze({ ciclo: Object.freeze({ min: 15, max: 60 }), sangrado: Object.freeze({ min: 1, max: 10 }) })

/** Las reglas en orden, solo las REGLAS_GUARDADAS más recientes. */
const recortar = (reglas) => [...reglas].sort((a, b) => (a.inicio < b.inicio ? -1 : a.inicio > b.inicio ? 1 : 0)).slice(-REGLAS_GUARDADAS)

/** Los alcances que están activos en `compartidos`. */
const activos = (compartidos) => Object.keys(compartidos).filter((k) => compartidos[k])

export class AppElla {
  constructor({ red, desbloqueo, bloqueo = crearColaLocal(), reloj = () => Date.now() }) {
    this.red = red
    this.desbloqueo = desbloqueo
    this.bloqueo = bloqueo
    this.reloj = reloj
    this.d = { estado: 'sin_vinculo' }
    // Persistente, fuera del vínculo: sobrevive a los cambios de estado (H-07)
    this.intentos = intentosIniciales()
    // Sus datos propios: siguen en su móvil aunque cierre el vínculo. Con sus duraciones
    // habituales, si las declara, también `cicloDeclarado` y `sangradoDeclarado` (D-02)
    this.datos = { reglas: [], compartidos: {} }
    // Desde qué día comparte cada alcance (V-04): va con lo compartido y se borra con ello
    this.desde = {}
    // Persistente, fuera del vínculo: no se borra al cerrar (US-05)
    this.registro = []
    this.sesion = null
    this.vistaHastaMs = null // solo en memoria: al cerrar la app, hay que desbloquear otra vez (D-C)
  }

  /** Cambio de estado comprobado contra la máquina de estados. */
  cambiar(nuevo) {
    exigirTransicion('ella', this.d.estado, nuevo.estado)
    this.d = { ...nuevo }
  }

  /**
   * Su elección de qué compartir es de cada vínculo: al cerrarlo se borra, y un vínculo
   * nuevo empieza sin compartir nada hasta que ella vuelve a elegir, con passkey
   * (CON-030 §5.2, CON-007 M-06). Sus datos propios no se tocan.
   */
  olvidarLoCompartido() {
    this.datos = { ...this.datos, compartidos: {} }
    this.desde = {}
  }

  /** Apunta un cambio en el registro y quita lo que tenga más de REGISTRO_DIAS. */
  anotar(tipo, alcances) {
    const ahora = this.reloj()
    const vigentes = this.registro.filter((e) => ahora - Date.parse(e.cuando) < REGISTRO_DIAS * MS_DIA)
    this.registro = [...vigentes, { cuando: new Date(ahora).toISOString(), tipo, ...(alcances ? { alcances } : {}) }]
  }

  /**
   * Lo que ella ve en «Cambios recientes»: de lo más nuevo a lo más antiguo, solo los
   * últimos REGISTRO_DIAS. Tipos: `emparejamiento`, `empieza-a-compartir`,
   * `deja-de-compartir-alcances`, `deja-de-compartir`, `pausa`, `reanuda` y `vinculo-cerrado`.
   */
  cambiosRecientes(ahoraMs = this.reloj()) {
    return this.registro.filter((e) => ahoraMs - Date.parse(e.cuando) < REGISTRO_DIAS * MS_DIA).reverse()
  }

  /** Vuelve a sin_vinculo desde un emparejamiento sin terminar, sin perder la fecha del vínculo anterior. */
  volverASinVinculo() {
    if (this.d.estado !== 'emparejando') return
    const hasta = this.d.vigenciaAnteriorHasta
    this.cambiar({ estado: 'sin_vinculo', ...(hasta ? { vigenciaHasta: hasta } : {}) })
  }

  // --- Emparejamiento -------------------------------------------------------

  /**
   * Abre una sesión de emparejamiento. Si había otra sin terminar, cuenta como
   * fallo (un servidor intermediario que corta el emparejamiento deja sesiones a medias). Lanza un
   * error durante el bloqueo; `sesion.aviso` indica si hay que avisar (H-07).
   */
  nuevaSesion() {
    // Un vínculo a la vez (§5.2)
    if (this.d.estado === 'compartiendo') throw new Error('Para emparejar de nuevo, primero hay que dejar de compartir')
    if (this.d.estado === 'cierre_pendiente') {
      throw new Error('Estamos terminando de cerrar el vínculo anterior. Vuelve a intentarlo cuando tengas conexión')
    }
    // La sesión anterior sin terminar cuenta como fallo, aunque la app se haya recargado (MV-12)
    if (this.intentos.enCurso) this.intentos = registrarFallo(this.intentos, this.reloj())
    const intentos = evaluarIntentos(this.intentos, this.reloj())
    if (!intentos.permitido) {
      this.sesion = null
      this.volverASinVinculo()
      throw new Error('Demasiados intentos de emparejamiento seguidos: espera una hora')
    }
    const sesion = new SesionEmparejamiento({
      papel: 'ella',
      red: this.red,
      // Una sesión que falla después de enviar algo cuenta como fallo en ese momento (H-07)
      alFallar: () => {
        if (this.sesion !== sesion) return
        this.intentos = registrarFallo(this.intentos, this.reloj())
        this.sesion = null
        this.volverASinVinculo()
      },
    })
    this.sesion = sesion
    this.sesion.aviso = intentos.aviso
    this.intentos = registrarInicio(this.intentos)
    if (this.d.estado === 'sin_vinculo') {
      // La pareja anterior pudo verlo hasta esta fecha: el indicador lo sigue diciendo
      const hasta = this.d.vigenciaHasta
      this.cambiar({ estado: 'emparejando', ...(hasta ? { vigenciaAnteriorHasta: hasta } : {}) })
    }
    return this.sesion
  }

  /**
   * «Emparejar de nuevo», por ejemplo si él cambia de móvil o lo pierde: primero
   * se cierra el vínculo actual, y solo cuando el cierre llega se abre la sesión
   * nueva. Sin conexión no se abre nada: devuelve { enviado: false, hasta } para
   * el aviso «Estamos terminando de cerrar el vínculo anterior» (§5.2).
   */
  async emparejarDeNuevo() {
    if (this.d.estado === 'compartiendo') await this.dejarDeCompartir()
    else if (this.d.estado === 'cierre_pendiente') await this.reintentarCierre()
    if (this.d.estado === 'cierre_pendiente') return { enviado: false, hasta: this.d.vigenciaHasta }
    return { sesion: this.nuevaSesion() }
  }

  /**
   * El código no coincide o ella cancela: cuenta como fallo (H-07) y borra la ranura en el
   * servidor intermediario (G-09). Devuelve la promesa de ese borrado, que nunca falla.
   */
  cancelarEmparejamiento() {
    if (this.intentos.enCurso) this.intentos = registrarFallo(this.intentos, this.reloj())
    const borrado = this.sesion?.cancelar()
    this.sesion = null
    this.volverASinVinculo()
    return borrado ?? Promise.resolve()
  }

  /** Ella confirma que el código coincide: con passkey (§5.2, §8). */
  async confirmarCodigo() {
    await this.desbloqueo.exigir()
    await this.sesion.confirmar()
  }

  /** Tras verificar la prueba de posesión de él: crea el buzón y guarda el vínculo nuevo. */
  async completarVinculo() {
    const s = this.sesion
    if (s?.paso !== 'verificado') throw new Error('El emparejamiento no está verificado')
    if (this.d.estado !== 'emparejando') throw new Error('Para emparejar de nuevo, primero hay que dejar de compartir')
    // Todo lo de la sesión se lee antes de esperar a la red: cancelarla lo borra
    const { claves, otro } = s.resultado
    const { publicas } = s.participante
    const { firma, escritura, cierre } = s.participante.privadas
    const datosBuzon = {
      ranura: s.ranura,
      referencia: claves.referenciaBuzon,
      hashLectura: await hashLectura(claves.secretoLectura),
      cierreElla: publicas.cierre,
      cierreEl: otro.cierre,
    }
    // Firmada con su clave de escritura (RC-07). Si la respuesta se pierde, repetir es seguro (RC-08)
    const r = await this.red('crear_buzon', {
      ...datosBuzon,
      publicaEscritura: publicas.escritura,
      pruebaCreacion: await firmarCreacion(escritura, datosBuzon),
    })
    if (r.estado !== 'ok') throw new Error('El servidor intermediario no crea el buzón')
    // Si ella canceló mientras se creaba el buzón, se cierra al momento: no queda un buzón
    // huérfano, y la app de él, al ver el cierre, lo borra todo (MV-14). Sin conexión, el
    // buzón, vacío, se borra a los 90 días sin envíos (§6.5)
    if (this.sesion !== s || this.d.estado !== 'emparejando') {
      await this.enviarCierre(claves.referenciaBuzon, cierre)
      throw new Error('El emparejamiento se canceló')
    }

    // El secreto de lectura solo lo necesita él: aquí no se guarda
    this.cambiar({
      estado: 'compartiendo',
      referencia: claves.referenciaBuzon,
      privadas: { firma, escritura, cierre },
      emisor: { numero: 0, clave: claves.claveSobreInicial },
      vigenciaHasta: null,
      ultimoEnvioFallido: false,
      ultimaEmisionMs: null,
      relojDudoso: false,
      ...(this.d.vigenciaAnteriorHasta ? { vigenciaAnteriorHasta: this.d.vigenciaAnteriorHasta } : {}),
    })
    this.olvidarLoCompartido()
    this.sesion = null
    this.intentos = registrarExito()
    this.anotar('emparejamiento')
  }

  // --- Sus datos y lo que comparte (con passkey) ----------------------------

  /** Cambia lo que comparte o sus datos. Con passkey (§8). */
  async compartir({ reglas = this.datos.reglas, compartidos = this.datos.compartidos } = {}) {
    await this.desbloqueo.exigir()
    const antes = activos(this.datos.compartidos)
    const despues = activos(compartidos)
    const empieza = despues.filter((k) => !antes.includes(k))
    const deja = antes.filter((k) => !despues.includes(k))
    const hoy = dia(this.reloj())
    this.desde = Object.fromEntries(despues.map((k) => [k, this.desde[k] ?? hoy]))
    // Lo demás de sus datos (las duraciones habituales) se queda como estaba
    this.datos = { ...this.datos, reglas: recortar(reglas), compartidos }
    if (empieza.length) this.anotar('empieza-a-compartir', empieza)
    if (deja.length) this.anotar('deja-de-compartir-alcances', deja)
    // Una retirada no espera al día siguiente: sale ya, y se publica al momento (D2, parte 1)
    if (deja.length && this.d.estado === 'compartiendo') {
      this.d.retiradaPendiente = true
      return this.abrir(this.reloj())
    }
    return null
  }

  /** Confirma el inicio de una regla. Con passkey. `soloParaMi`: no cambia lo que ve él (V-10). */
  async registrarRegla({ soloParaMi, ...regla }) {
    await this.desbloqueo.exigir()
    const nueva = soloParaMi ? { ...regla, soloParaMi: true } : regla
    this.datos.reglas = recortar([...this.datos.reglas.filter((r) => r.inicio !== regla.inicio), nueva])
  }

  /**
   * Marca o desmarca una regla ya apuntada como «solo para mí» (V-10). Con passkey. Como
   * borrar una regla, le llega a él con el sobre del día siguiente (§6.1).
   */
  async marcarSoloParaMi(inicio, soloParaMi = true) {
    await this.desbloqueo.exigir()
    this.datos.reglas = this.datos.reglas.map((r) => {
      if (r.inicio !== inicio) return r
      const copia = { ...r }
      delete copia.soloParaMi
      return soloParaMi ? { ...copia, soloParaMi: true } : copia
    })
  }

  /**
   * Declara o retira sus duraciones habituales del ciclo y de la regla (panel DA-01 y DA-06;
   * CON-033 §6, D-02). Con passkey, como apuntar una regla. `null` es «No lo sé». Son datos de
   * ella, no un alcance: se quedan en su móvil y solo cambian el resultado, que le llega a él
   * con el sobre del día siguiente (§6.1).
   */
  async declararDuraciones({ ciclo = null, sangrado = null } = {}) {
    for (const [nombre, valor] of Object.entries({ ciclo, sangrado })) {
      const { min, max } = DURACIONES_HABITUALES[nombre]
      if (valor !== null && !(Number.isInteger(valor) && valor >= min && valor <= max)) {
        throw new RangeError(`La duración habitual de ${nombre} va de ${min} a ${max} días`)
      }
    }
    await this.desbloqueo.exigir()
    const datos = { ...this.datos }
    delete datos.cicloDeclarado
    delete datos.sangradoDeclarado
    if (ciclo !== null) datos.cicloDeclarado = ciclo
    if (sangrado !== null) datos.sangradoDeclarado = sangrado
    this.datos = datos
  }

  /** Borra una regla. Con passkey. El sobre siguiente ya no la incluye (§6.3). */
  async borrarRegla(inicio) {
    await this.desbloqueo.exigir()
    this.datos.reglas = this.datos.reglas.filter((r) => r.inicio !== inicio)
  }

  /**
   * Vista previa (CON-030 §2.1, N-01): exactamente los alcances que llevaría el sobre si
   * compartiera `compartidos` ahora, calculados en su móvil con la misma función que el envío.
   * Sin red, sin passkey (no cambia nada) y sin guardar nada; también antes de emparejar.
   * Si todavía no ha apuntado ninguna regla, usa reglas de ejemplo y lo dice (`ejemplo`). Si
   * todas las que ha apuntado son «solo para mí», no hay ejemplo: él no vería nada (V-10).
   */
  vistaPrevia({ compartidos = this.datos.compartidos, ahoraMs = this.reloj() } = {}) {
    const hoy = dia(ahoraMs)
    const ejemplo = this.datos.reglas.length === 0
    const reglas = ejemplo ? reglasDeEjemplo(hoy) : this.datos.reglas
    return { ejemplo, alcances: calcularAlcances({ hoy, ...this.datos, reglas, compartidos }) }
  }

  /**
   * Antes de retirar algo que ya comparte (CON-013 V-12, revisión de la persona experta del
   * 17-12): qué deja de ver él (`retiras`) y cómo lo verá a partir de entonces, con la misma
   * función que la vista previa. La interfaz lo enseña antes de pedir la passkey, con la opción
   * de dejar de compartir del todo: «Así lo verá tu pareja a partir de ahora. Notará que ya no
   * está {lo que retiras}. · Dejar de compartir del todo». Sin red, sin passkey y sin cambiar
   * nada. Si `compartidos` no retira nada, devuelve null.
   */
  antesDeRetirar({ compartidos, ahoraMs = this.reloj() }) {
    const retiras = activos(this.datos.compartidos).filter((k) => !compartidos[k])
    if (retiras.length === 0) return null
    return { retiras, ...this.vistaPrevia({ compartidos, ahoraMs }) }
  }

  // --- Envío ----------------------------------------------------------------

  /**
   * Cada apertura: el cierre pendiente, si lo hay, o, si comparte, un sobre con el estado
   * completo (§6.1). Como mucho uno al día; otro solo si el anterior no llegó o si hay una
   * retirada que enviar (D2, parte 1). Si hoy ya salió, devuelve { enviado: false, yaEnviadoHoy: true }.
   */
  async abrir(ahoraMs) {
    if (this.d.estado === 'cierre_pendiente') return this.reintentarCierre()
    if (this.d.estado !== 'compartiendo') return null
    const hoy = dia(ahoraMs)
    const inmediato = this.d.retiradaPendiente === true
    // En pausa (V-08) no sale nada, salvo una retirada: si no, él seguiría viendo lo que ella quitó
    if (this.d.pausado && !inmediato) return { enviado: false, pausado: true }
    if (!inmediato && this.d.diaEnvio === hoy && !this.d.ultimoEnvioFallido) return { enviado: false, yaEnviadoHoy: true }
    // Se apunta antes de esperar a nada: otra apertura a la vez ya no envía
    this.d.diaEnvio = hoy
    return this.enviar(ahoraMs, inmediato)
  }

  /** Emite y envía un sobre con el estado completo. `inmediato`: lleva una retirada. */
  async enviar(ahoraMs, inmediato) {
    const alcances = calcularAlcances({ hoy: dia(ahoraMs), ...this.datos })
    const referencia = this.d.referencia
    // Si su reloj marca una hora anterior a la de su último envío, se avisa, pero se envía igual:
    // bloquear el envío le impediría hacer llegar una retirada parcial (RC-05)
    const relojDudoso = this.d.ultimaEmisionMs != null && ahoraMs < this.d.ultimaEmisionMs - TOLERANCIA_RELOJ_MS
    // El estado del emisor se lee y se guarda dentro del bloqueo (RC-01, PA-46)
    const emisor = new EmisorSobres({
      leerEstado: () => {
        if (this.d.estado !== 'compartiendo' || this.d.referencia !== referencia) throw new Error('El vínculo ha cambiado')
        return this.d.emisor
      },
      guardarEstado: (nuevo) => {
        this.d.emisor = nuevo
      },
      referencia,
      privadaFirma: this.d.privadas.firma,
      bloqueo: this.bloqueo,
    })
    let emitido
    try {
      emitido = await emisor.emitir({ alcances, ahora: ahoraMs })
    } catch (error) {
      // Ella dejó de compartir mientras tanto: no se envía nada
      if (this.d.estado !== 'compartiendo' || this.d.referencia !== referencia) return null
      throw error
    }
    const { numero, sobre, vigencia } = emitido
    this.d.ultimaEmisionMs = Math.max(this.d.ultimaEmisionMs ?? ahoraMs, ahoraMs)
    this.d.relojDudoso = relojDudoso
    const privadaEscritura = this.d.privadas.escritura

    const pruebaEscritura = await firmarEscritura(privadaEscritura, { referencia, numero, sobre })
    // Si mientras tanto dejó de compartir, el sobre no sale
    if (this.d.estado !== 'compartiendo' || this.d.referencia !== referencia) return null
    // La fecha del indicador se guarda ANTES de enviar: si el servidor intermediario guarda el sobre y la
    // respuesta se pierde, él puede verlo hasta esta fecha. El indicador da siempre la más
    // lejana que pudo salir (peor caso), también con dos envíos a la vez (CON-030 §2.2)
    if (!this.d.vigenciaHasta || vigencia > this.d.vigenciaHasta) this.d.vigenciaHasta = vigencia
    // Tras esperar a la red, la respuesta solo cuenta si el vínculo sigue siendo el mismo: con
    // una red lenta, la de un vínculo ya cerrado no debe afectar al nuevo (CON-030 §5.2)
    const mismoVinculo = () => this.d.estado === 'compartiendo' && this.d.referencia === referencia
    try {
      const r = await this.red('put_envelope', { referencia, numero, sobre, pruebaEscritura, inmediato })
      if (!mismoVinculo()) return { enviado: false, otroVinculo: true }
      if (r.estado === 'ok') {
        this.d.ultimoEnvioFallido = false
        if (inmediato) this.d.retiradaPendiente = false
        return { enviado: true, numero }
      }
      if (r.estado === 'cerrado' || r.estado === 'not_available') {
        // Si el servidor intermediario mintiera, él podría seguir viendo el último sobre hasta su vigencia:
        // ella conserva esa fecha para que el indicador lo diga (RC-10)
        this.cambiar({ estado: 'sin_vinculo', vigenciaHasta: this.d.vigenciaHasta })
        this.olvidarLoCompartido()
        this.anotar('vinculo-cerrado')
        return { enviado: false, cerrado: true }
      }
    } catch (error) {
      if (!(error instanceof ErrorDeRed)) throw error
      if (!mismoVinculo()) return { enviado: false, otroVinculo: true }
    }
    this.d.ultimoEnvioFallido = true
    return { enviado: false, numero }
  }

  /**
   * El indicador permanente (CON-030 §2.2): qué comparte y hasta cuándo lo ve él.
   * Tras un cierre que llegó por el servidor intermediario, «pudo verlo como máximo hasta el {fecha}»
   * hasta que pase esa fecha (RC-10).
   */
  indicador(ahoraMs = this.reloj()) {
    if (this.d.estado === 'cierre_pendiente') return { cierrePendiente: true, hasta: this.d.vigenciaHasta }
    if (this.d.estado === 'sin_vinculo') {
      const hasta = this.d.vigenciaHasta
      return hasta && ahoraMs < Date.parse(hasta) ? { cerrado: true, hasta } : null
    }
    // «Vínculo anterior: pudo verlo como máximo hasta el {fecha}», mientras no pase (§5.2)
    const anterior = this.d.vigenciaAnteriorHasta
    const conAnterior = anterior && ahoraMs < Date.parse(anterior) ? { anterior: { hasta: anterior } } : {}
    if (this.d.estado === 'emparejando') return conAnterior.anterior ? { cerrado: true, hasta: anterior } : null
    if (this.d.estado !== 'compartiendo') return null
    return {
      // «En pausa: tu pareja ve lo último que compartiste hasta el {fecha}; después, nada» (V-08)
      ...(this.d.pausado ? { pausado: true } : {}),
      compartes: activos(this.datos.compartidos),
      // «Compartes con tu pareja: fase y cuenta atrás, desde el 3 de marzo» (V-04)
      desde: { ...this.desde },
      hasta: this.d.vigenciaHasta,
      noActualizado: this.d.ultimoEnvioFallido,
      ...(this.d.relojDudoso ? { relojDudoso: true } : {}),
      ...conAnterior,
    }
  }

  // --- Vista, salida rápida y ayuda (D-C, US-07) ----------------------------

  /** Lo que se ve en pantalla (D-C): sus datos, solo durante unos minutos tras desbloquear. */
  pantalla(ahoraMs = this.reloj()) {
    if (this.vistaHastaMs === null || ahoraMs >= this.vistaHastaMs) return { vista: 'bloqueada' }
    return { vista: 'mostrando', datos: this.datos, indicador: this.indicador(ahoraMs) }
  }

  /** Desbloquear para ver: con passkey. */
  async desbloquearVista(ahoraMs = this.reloj()) {
    await this.desbloqueo.exigir()
    this.vistaHastaMs = ahoraMs + MINUTOS_VISTA * 60_000
    return this.pantalla(ahoraMs)
  }

  /**
   * Salida rápida (US-07): cierra la vista al momento. No espera a nada, no llama al servidor
   * intermediario y no se anota en el registro; un envío o un cierre en curso siguen solos.
   * La interfaz, primero, vacía la pantalla y, después, abre un buscador delante (en el
   * navegador, con `location.replace`). La app no puede cerrarse sola: queda debajo,
   * bloqueada (CON-030 §2.2).
   */
  salidaRapida() {
    this.vistaHastaMs = null
  }

  /** Recursos de ayuda (US-07): escritos en la app, sin red ni rastro (ayuda.js). */
  ayuda() {
    return RECURSOS_AYUDA
  }

  // --- Salir ----------------------------------------------------------------

  /**
   * Dejar de compartir: sin passkey (D-15). Cierre pendiente hasta que el servidor intermediario lo
   * acepte (X-01). Durante un emparejamiento, lo cancela (MV-14, D5).
   */
  async dejarDeCompartir() {
    if (this.d.estado === 'emparejando') {
      this.cancelarEmparejamiento()
      return { cancelado: true }
    }
    if (this.d.estado !== 'compartiendo') return null
    const { referencia, privadas, vigenciaHasta } = this.d
    this.cambiar({ estado: 'cierre_pendiente', referencia, privadaCierre: privadas.cierre, vigenciaHasta })
    this.olvidarLoCompartido()
    this.anotar('deja-de-compartir')
    return this.reintentarCierre()
  }

  /**
   * «Dejar que caduque» (CON-013 V-08): sin passkey, como dejar de compartir (D-15). No sale
   * ningún envío más; él ve lo último hasta su vigencia, que ella ve en el indicador.
   */
  dejarQueCaduque() {
    if (this.d.estado !== 'compartiendo') return null
    if (!this.d.pausado) {
      this.d.pausado = true
      this.anotar('pausa')
    }
    return { pausado: true, hasta: this.d.vigenciaHasta }
  }

  /** Reanudar tras «dejar que caduque»: con passkey, como volver a compartir. Envía al momento. */
  async reanudar() {
    await this.desbloqueo.exigir()
    // El estado se lee después de la passkey: mientras tanto pudo cambiar
    if (this.d.estado !== 'compartiendo' || !this.d.pausado) return null
    this.d.pausado = false
    // Lo de la pausa no ha salido: el envío de hoy sale ya, aunque hoy hubiera salido otro antes
    this.d.diaEnvio = undefined
    this.anotar('reanuda')
    return this.abrir(this.reloj())
  }

  async enviarCierre(referencia, privadaCierre) {
    const pruebaCierre = await firmarCierre(privadaCierre, referencia)
    try {
      const r = await this.red('close', { referencia, pruebaCierre })
      return r.estado === 'ok' || r.estado === 'not_available'
    } catch (error) {
      if (!(error instanceof ErrorDeRed)) throw error
      return false
    }
  }

  async reintentarCierre() {
    const { referencia } = this.d
    if (await this.enviarCierre(referencia, this.d.privadaCierre)) {
      // Otro reintento a la vez pudo terminar antes (RC-03). Ella conserva la fecha:
      // si él no tiene conexión, o el servidor intermediario siguiera entregando el último sobre, él puede
      // verlo hasta su vigencia, y el indicador lo dice (CON-030 §2.2, RC-10).
      // Tras «borrar todo», no queda ni la fecha (US-07)
      if (this.d.estado === 'cierre_pendiente' && this.d.referencia === referencia) {
        const borrar = this.d.borrarAlCerrar
        this.cambiar({ estado: 'sin_vinculo', ...(borrar ? {} : { vigenciaHasta: this.d.vigenciaHasta }) })
      }
      return { enviado: true }
    }
    // «Se enviará cuando tengas conexión. Hasta entonces, tu pareja lo ve como máximo hasta el {fecha}»
    return { enviado: false, hasta: this.d.vigenciaHasta }
  }

  /**
   * Borrar todo (US-07): con passkey, para que quien tenga su móvil desbloqueado no pueda
   * borrar el registro de cambios. Cancela un emparejamiento en curso o cierra el vínculo, y
   * borra sus fechas, lo que comparte, el registro y la fecha del vínculo anterior. Sin
   * conexión, solo quedan la referencia, la clave de cierre y la fecha hasta la que él lo ve,
   * para el aviso «Cerrando el vínculo»; al enviarse el cierre, nada (reintentarCierre).
   * Se conserva el límite de intentos (H-07): no dice nada de su ciclo, y borrarlo
   * permitiría saltárselo.
   */
  async borrarTodo() {
    await this.desbloqueo.exigir()
    // El estado se lee después de la passkey: mientras tanto pudo cambiar
    if (this.d.estado === 'emparejando') this.cancelarEmparejamiento()
    if (this.d.estado === 'compartiendo') {
      const { referencia, privadas, vigenciaHasta } = this.d
      this.cambiar({ estado: 'cierre_pendiente', referencia, privadaCierre: privadas.cierre, vigenciaHasta })
    }
    if (this.d.estado === 'cierre_pendiente') {
      // Mismo estado: solo se queda con lo necesario para enviar el cierre
      const { referencia, privadaCierre, vigenciaHasta } = this.d
      this.d = { estado: 'cierre_pendiente', referencia, privadaCierre, vigenciaHasta, borrarAlCerrar: true }
    } else {
      // Ya sin vínculo: se va también la fecha del vínculo anterior
      this.d = { estado: 'sin_vinculo' }
    }
    this.datos = { reglas: [], compartidos: {} }
    this.desde = {}
    this.registro = []
    this.vistaHastaMs = null
    // Sin vínculo, no hay cierre que enviar
    return this.d.estado === 'cierre_pendiente' ? this.reintentarCierre() : null
  }
}
