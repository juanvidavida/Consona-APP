/**
 * Servidor intermediario simulado de Consona (CON-030 §10). Nunca se despliega: vive en memoria,
 * para las pruebas.
 *
 * Hace lo que el servidor intermediario real debe hacer, y nada más:
 * - una sola entrada, `atender(texto)`, con el esquema cerrado de esquema.js;
 * - ranuras de emparejamiento que caducan a los 10 minutos y se borran al terminar;
 * - un buzón por pareja, con referencia fija (D-13), que guarda solo el último
 *   sobre publicado, como mucho uno pendiente, el número del último aceptado y los
 *   verificadores de las pruebas de posesión, fijados al crear el buzón (D-10);
 * - publicación a las 01:01 peninsulares (D2, parte 1): un sobre nuevo queda pendiente
 *   hasta entonces, con solo el día de publicación, y uno pendiente más nuevo lo sustituye.
 *   Uno con una retirada (`inmediato`) se publica al momento y descarta el pendiente
 *   (publicacion.js);
 * - marcador de cierre durante 30 días, con solo el día del cierre (como el de
 *   actividad, contado desde el inicio de ese día); borrado tras 90 días sin envíos de ella;
 * - del uso, solo el día de la última actividad de cada buzón, sobrescrito (D-06),
 *   y el día de creación, para la duración agrupada; se borra al cerrar (D3a);
 * - métricas: solo totales de todo el piloto, sin referencias ni semanas, y nada
 *   sobre aperturas (§10.4, D3a): emparejamientos, activos, cierres, borrados por
 *   inactividad y duración de los vínculos por tramos.
 * - respuestas de tamaño fijo y errores genéricos. `get_envelope` no dice si un
 *   buzón existe a quien no tiene la prueba de lectura. `put_envelope` y `close`
 *   sí distinguen «no existe» (`not_available`) de «prueba no válida» (`error`),
 *   pero solo para quien ya conoce la referencia de 256 bits, es decir, él o el
 *   propio servidor intermediario, que pueden saberlo igualmente (aceptado el 04-12, RC-09);
 * - crear el buzón exige que las claves coincidan con las publicadas en la
 *   ranura y una firma de la app de ella (RC-07); repetir la misma petición, por
 *   una respuesta perdida, responde «ok» (RC-08).
 *
 * - límites (§10.1, revisión del 08-12): tamaño de la petición antes de leerla, ranuras
 *   abiertas a la vez, ritmo de `pair_open` por origen y limpieza de lo caducado como
 *   mucho una vez por minuto, no en cada petición.
 *
 * No recibe ni guarda IP, cabeceras ni horas por buzón. El «origen» del límite de ritmo
 * es opaco: en el servidor real, un hash de la IP con una sal diaria, solo en memoria
 * (§10.1). El reloj se inyecta.
 *
 * Pruebas: PA-04, PA-09, PA-11, PA-12, PA-13, PA-37, PA-51, rc-07-08-crear-buzon.test.js y las del recorrido completo.
 *
 * Prototipo con datos sintéticos (CON-030_PLAN_PROTOTIPO.md). No habilita datos reales.
 */

import { aBase64url, aleatorios, iguales } from '../protocolo/codificacion.js'
import { LONGITUD_RANURA, decodificarPublicas } from '../protocolo/emparejamiento.js'
import { verificarCierre, verificarCreacion, verificarEscritura, verificarLectura } from '../protocolo/pruebas-posesion.js'
import { TAMANO_RESPUESTA, respuesta, validarPeticion } from './esquema.js'
import { diaPublicacion, instantePublicacion } from './publicacion.js'

export const PLAZOS = Object.freeze({
  ranuraMs: 10 * 60 * 1000,
  marcadorCierreDias: 30,
  inactividadDias: 90,
})

/** Límites frente al abuso (§10.1). Pensados para un piloto pequeño. */
export const LIMITES = Object.freeze({
  // La petición más grande es un put_envelope: el sobre en base64url y poco más. Cabe en el
  // tamaño de las respuestas, y lo que pase de ahí se rechaza sin leerlo
  tamanoPeticion: TAMANO_RESPUESTA,
  ranurasAbiertas: 1000,
  pairOpenPorOrigen: 10,
  ventanaOrigenMs: 10 * 60 * 1000,
  mantenimientoCadaMs: 60 * 1000,
})

/** Tramos de duración de los vínculos, en días (§10.4, D3a). Sin fechas: solo el tramo. */
export const TRAMOS_DURACION = Object.freeze([
  ['menosDe1Semana', 7],
  ['de1a4Semanas', 28],
  ['de1a3Meses', 90],
  ['masDe3Meses', Infinity],
])

const tramosVacios = () => Object.fromEntries(TRAMOS_DURACION.map(([nombre]) => [nombre, 0]))

const MS_DIA = 86_400_000
const dia = (ms) => new Date(ms).toISOString().slice(0, 10)

/** Tramo de un vínculo que duró de `desde` a `hasta` (días AAAA-MM-DD). */
function tramo(desde, hasta) {
  const dias = (Date.parse(hasta) - Date.parse(desde)) / MS_DIA
  return TRAMOS_DURACION.find(([, limite]) => dias < limite)[0]
}

const ERROR = { estado: 'error' }
const NO_DISPONIBLE = { estado: 'not_available' }

export class Rele {
  /**
   * @param {{ reloj: () => number, azar?: (n: number) => Uint8Array, publicarAlMomento?: boolean }} opciones
   *   el reloj, en milisegundos, inyectado; el azar, solo para probar que no se reparte una ranura
   *   en uso; `publicarAlMomento`, solo para las pruebas que no tratan de la hora de publicación
   *   (el servidor intermediario real no la tiene: publica siempre a las 01:01)
   */
  constructor({ reloj, azar = aleatorios, publicarAlMomento = false }) {
    this.reloj = reloj
    this.azar = azar
    this.publicarAlMomento = publicarAlMomento
    this.ranuras = new Map() // clave: ranura en base64url
    this.buzones = new Map() // clave: referencia en base64url
    this.aperturasPorOrigen = new Map() // clave: origen opaco → { desdeMs, cuenta }; solo en memoria
    this.ultimoMantenimientoMs = -Infinity
    // Totales de todo el piloto (§10.4, D3a): sin referencias, sin semanas, nada sobre aperturas
    this.totales = { emparejamientos: 0, cierres: 0, borradosInactividad: 0, duracionTerminados: tramosVacios() }
  }

  /**
   * La única entrada: texto JSON de la petición → texto JSON de tamaño fijo.
   * @param {string} texto la petición
   * @param {string | null} [origen] opaco, solo para el límite de ritmo (§10.1); null en las pruebas
   */
  async atender(texto, origen = null) {
    // Lo caducado se limpia como mucho una vez por minuto: así el coste de cada petición no
    // crece con el número de ranuras o buzones (revisión del 08-12)
    if (this.reloj() - this.ultimoMantenimientoMs >= LIMITES.mantenimientoCadaMs) this.mantenimiento()
    // Demasiado grande: se rechaza antes de leerla
    if (typeof texto !== 'string' || texto.length > LIMITES.tamanoPeticion) return respuesta(ERROR)
    // Todo dentro del try: pase lo que pase, la respuesta es el error de tamaño fijo
    try {
      const p = validarPeticion(texto)
      if (!p) return respuesta(ERROR)
      return respuesta(await this[`op_${p.op}`](p.campos, origen))
    } catch {
      return respuesta(ERROR)
    }
  }

  // --- Emparejamiento -------------------------------------------------------

  ranuraViva(ranura) {
    const r = this.ranuras.get(aBase64url(ranura))
    return r && this.reloj() - r.creadaMs < PLAZOS.ranuraMs ? r : null
  }

  op_pair_open(_campos, origen) {
    const ahora = this.reloj()
    // Ranuras abiertas a la vez, en todo el servidor intermediario: las caducadas no cuentan
    let abiertas = 0
    for (const r of this.ranuras.values()) if (ahora - r.creadaMs < PLAZOS.ranuraMs) abiertas++
    if (abiertas >= LIMITES.ranurasAbiertas) return ERROR
    // Ritmo por origen: 10 cada 10 minutos
    if (origen !== null) {
      const c = this.aperturasPorOrigen.get(origen)
      const vigente = c && ahora - c.desdeMs < LIMITES.ventanaOrigenMs ? c : { desdeMs: ahora, cuenta: 0 }
      if (vigente.cuenta >= LIMITES.pairOpenPorOrigen) return ERROR
      this.aperturasPorOrigen.set(origen, { desdeMs: vigente.desdeMs, cuenta: vigente.cuenta + 1 })
    }
    // La ranura es el código de invitación (40 bits, CON-030 §5.2): nunca se reparte una en uso
    let ranura
    do ranura = this.azar(LONGITUD_RANURA)
    while (this.ranuraViva(ranura))
    this.ranuras.set(aBase64url(ranura), { creadaMs: this.reloj(), compromiso: null, publicasA: null, publicasB: null, nonce: null, pruebas: {} })
    return { estado: 'ok', ranura }
  }

  op_pair_commit({ ranura, compromiso }) {
    const r = this.ranuraViva(ranura)
    if (!r || r.compromiso) return ERROR
    r.compromiso = compromiso
    return { estado: 'ok' }
  }

  // pair_key, pair_reveal y pair_confirm: si llega otra vez la misma petición, con
  // los mismos bytes (la respuesta anterior se perdió), responde «ok» sin cambiar
  // nada, como crear_buzon (RC-08). Con otros bytes, error.

  op_pair_key({ ranura, publicas }) {
    const r = this.ranuraViva(ranura)
    if (r?.publicasA && iguales(r.publicasA, publicas)) return { estado: 'ok' }
    if (!r || !r.compromiso || r.publicasA) return ERROR
    r.publicasA = publicas
    return { estado: 'ok' }
  }

  op_pair_reveal({ ranura, publicas, nonce }) {
    const r = this.ranuraViva(ranura)
    if (r?.publicasB && iguales(r.publicasB, publicas) && iguales(r.nonce, nonce)) return { estado: 'ok' }
    if (!r || !r.publicasA || r.publicasB) return ERROR
    r.publicasB = publicas
    r.nonce = nonce
    return { estado: 'ok' }
  }

  op_pair_poll({ ranura }) {
    const r = this.ranuraViva(ranura)
    if (!r) return ERROR
    const salida = { estado: 'ok' }
    for (const campo of ['compromiso', 'publicasA', 'publicasB', 'nonce']) if (r[campo]) salida[campo] = r[campo]
    for (const papel of ['ella', 'el']) if (r.pruebas[papel]) salida[`prueba_${papel}`] = r.pruebas[papel]
    return salida
  }

  op_pair_confirm({ ranura, papel, prueba }) {
    const r = this.ranuraViva(ranura)
    if (r?.pruebas[papel] && iguales(r.pruebas[papel], prueba)) return { estado: 'ok' }
    if (!r || !r.publicasB || r.pruebas[papel]) return ERROR
    r.pruebas[papel] = prueba
    return { estado: 'ok' }
  }

  /**
   * «No coincide», cancelar o un fallo en cualquiera de las dos apps (CON-030 §5.2, G-09 de la
   * revisión del 08-12): borra la ranura. Quien conozca el código de invitación también puede
   * hacerlo, como ya podía estropear el emparejamiento (límite aceptado el 10-12, G-02).
   */
  op_pair_cancel({ ranura }) {
    if (!this.ranuraViva(ranura)) return ERROR
    this.ranuras.delete(aBase64url(ranura))
    return { estado: 'ok' }
  }

  /**
   * Lo pide la app de ella al terminar el emparejamiento. Borra la ranura.
   *
   * RC-07: las claves de escritura y de cierre tienen que ser las que se
   * publicaron en la ranura, y la petición va firmada con la clave de escritura
   * de ella. RC-08: si el buzón ya existe con los mismos datos (la respuesta
   * anterior se perdió), responde «ok» sin cambiar nada.
   */
  async op_crear_buzon({ ranura, referencia, publicaEscritura, hashLectura, cierreElla, cierreEl, pruebaCreacion }) {
    const datos = { ranura, referencia, hashLectura, cierreElla, cierreEl }
    const clave = aBase64url(referencia)
    // RC-08: la misma petición otra vez, con el buzón ya creado y abierto, responde «ok» sin cambiar nada
    const repetida = async (existente) => {
      const mismo =
        existente.diaCierre === null &&
        iguales(existente.publicaEscritura, publicaEscritura) &&
        iguales(existente.hashLectura, hashLectura) &&
        iguales(existente.cierres[0], cierreElla) &&
        iguales(existente.cierres[1], cierreEl)
      return mismo && (await verificarCreacion(publicaEscritura, pruebaCreacion, datos)) ? { estado: 'ok' } : ERROR
    }
    if (this.buzones.has(clave)) return repetida(this.buzones.get(clave))

    const r = this.ranuraViva(ranura)
    if (!r || !r.pruebas.ella || !r.pruebas.el) return ERROR
    const publicas = [decodificarPublicas(r.publicasA), decodificarPublicas(r.publicasB)]
    const ella = publicas.find((p) => p.papel === 'ella')
    const el = publicas.find((p) => p.papel === 'el')
    if (!ella || !el) return ERROR
    if (!iguales(ella.escritura, publicaEscritura) || !iguales(ella.cierre, cierreElla) || !iguales(el.cierre, cierreEl)) return ERROR
    if (!(await verificarCreacion(publicaEscritura, pruebaCreacion, datos))) return ERROR
    // Mientras se verificaba la firma, otra copia de la petición pudo crear el buzón, y después
    // pudo recibir sobres o cerrarse: se comprueba otra vez y nunca se sobrescribe (MV-18).
    // En una base de datos real, además, una restricción de unicidad sobre la referencia
    if (this.buzones.has(clave)) return repetida(this.buzones.get(clave))

    this.buzones.set(clave, {
      publicaEscritura,
      hashLectura,
      cierres: [cierreElla, cierreEl],
      ultimoNumero: 0,
      sobre: null,
      pendiente: null,
      diaCierre: null,
      diaActividad: dia(this.reloj()),
      diaCreacion: dia(this.reloj()),
    })
    this.ranuras.delete(aBase64url(ranura))
    this.totales.emparejamientos += 1
    return { estado: 'ok' }
  }

  // --- Buzón ----------------------------------------------------------------

  /** Publica el sobre pendiente si ya han llegado sus 01:01. */
  publicarSiToca(b) {
    if (b.pendiente && this.reloj() >= instantePublicacion(b.pendiente.diaPublicacion)) {
      b.sobre = b.pendiente.sobre
      b.pendiente = null
    }
  }

  async op_put_envelope({ referencia, numero, sobre, pruebaEscritura, inmediato }) {
    const b = this.buzones.get(aBase64url(referencia))
    if (!b) return NO_DISPONIBLE
    if (!(await verificarEscritura(b.publicaEscritura, pruebaEscritura, { referencia, numero, sobre }))) return ERROR
    // Solo quien tiene la clave de escritura de ella se entera del cierre (CON-030 §6.4)
    if (b.diaCierre !== null) return { estado: 'cerrado' }
    if (numero <= b.ultimoNumero) return ERROR
    // Lo que ya tocaba publicar se publica antes de recibir el nuevo
    this.publicarSiToca(b)
    if (inmediato || this.publicarAlMomento) {
      // Una retirada no espera: el sobre nuevo, que ya la incluye, sustituye al pendiente
      b.sobre = sobre
      b.pendiente = null
    } else {
      b.pendiente = { sobre, diaPublicacion: diaPublicacion(this.reloj()) }
    }
    b.ultimoNumero = numero
    b.diaActividad = dia(this.reloj())
    return { estado: 'ok' }
  }

  async op_get_envelope({ referencia, lectura }) {
    const b = this.buzones.get(aBase64url(referencia))
    // Sin buzón o con una prueba que no vale, la misma respuesta: no se revela si existe
    if (!b || !(await verificarLectura(b.hashLectura, lectura))) return NO_DISPONIBLE
    if (b.diaCierre !== null) return { estado: 'cerrado' }
    this.publicarSiToca(b)
    // Leer no cuenta como actividad: solo los envíos de ella mantienen vivo el buzón (§6.5).
    // Si no, mientras él consultara, sus datos cifrados no se borrarían nunca
    return b.sobre ? { estado: 'sobre', sobre: b.sobre } : { estado: 'vacio' }
  }

  async op_close({ referencia, pruebaCierre }) {
    const b = this.buzones.get(aBase64url(referencia))
    if (!b) return NO_DISPONIBLE
    const valida = (await Promise.all(b.cierres.map((c) => verificarCierre(c, pruebaCierre, referencia)))).some(Boolean)
    if (!valida) return ERROR
    if (b.diaCierre === null) {
      // Solo el día, no la hora: el servidor intermediario no guarda horas por buzón (G-18)
      b.diaCierre = dia(this.reloj())
      b.sobre = null
      b.pendiente = null
      this.totales.cierres += 1
      // La duración se suma a su tramo, y el día de creación se borra
      this.totales.duracionTerminados[tramo(b.diaCreacion, b.diaCierre)] += 1
      b.diaCreacion = null
    }
    return { estado: 'ok' }
  }

  // --- Plazos y métricas ----------------------------------------------------

  /** Borra ranuras caducadas, marcadores de cierre de más de 30 días y buzones inactivos 90 días. */
  mantenimiento() {
    const ahora = this.reloj()
    this.ultimoMantenimientoMs = ahora
    for (const [k, c] of this.aperturasPorOrigen) if (ahora - c.desdeMs >= LIMITES.ventanaOrigenMs) this.aperturasPorOrigen.delete(k)
    for (const [k, r] of this.ranuras) if (ahora - r.creadaMs >= PLAZOS.ranuraMs) this.ranuras.delete(k)
    for (const [k, b] of this.buzones) {
      if (b.diaCierre !== null) {
        if (ahora - Date.parse(b.diaCierre) >= PLAZOS.marcadorCierreDias * MS_DIA) this.buzones.delete(k)
      } else if (ahora - Date.parse(b.diaActividad) >= PLAZOS.inactividadDias * MS_DIA) {
        this.buzones.delete(k)
        this.totales.borradosInactividad += 1
        // Duró hasta su último envío
        this.totales.duracionTerminados[tramo(b.diaCreacion, b.diaActividad)] += 1
      }
    }
  }

  /**
   * Las métricas del piloto, solo para quien opera el servidor intermediario (no hay operación
   * en `atender`). Sin umbral: lo sustituye el consentimiento del estudio (D3a). Con pocas
   * parejas siempre cabe alguna deducción: no se afirma que sean anónimas.
   */
  consultarMetricas() {
    const hoy = dia(this.reloj())
    const abiertos = [...this.buzones.values()].filter((b) => b.diaCierre === null)
    const duracionActivos = tramosVacios()
    for (const b of abiertos) duracionActivos[tramo(b.diaCreacion, hoy)] += 1
    return structuredClone({ ...this.totales, activos: abiertos.length, duracionActivos })
  }

  /** Copia de todo lo que guarda el servidor intermediario, para inspeccionarlo en las pruebas (PA-08, PA-11). */
  volcar() {
    return structuredClone({
      ranuras: Object.fromEntries(this.ranuras),
      buzones: Object.fromEntries(this.buzones),
      totales: this.totales,
    })
  }
}
