/**
 * Resultado de cada alcance, calculado en el móvil de ella (CON-030 §5.3, D-12).
 *
 * A la app de él solo le llega esto: la fase de cada día y la cuenta atrás de
 * los próximos 35 días, con sus rótulos, y, solo si ella comparte el
 * calendario, sus reglas anteriores (6 como máximo) y las previstas. Una regla «solo para
 * mí» no cuenta: para él es como si ella no la hubiera apuntado (CON-013 V-10). La franja de
 * edad no viaja: él no la necesita para acompañar (revisión del 08-12, D4). Un
 * alcance que ella no comparte, o que no tiene datos, no aparece (D-B): la app
 * de él no puede distinguir los dos casos.
 *
 * ESTIMADOR PROVISIONAL (plan del prototipo, P-5). No es el motor auditado
 * (CON-032, JUA-48), que aún no está portado. Sigue de forma simplificada las
 * reglas del panel (§3.1, §3.3, §3.4): menstruación con la duración apuntada en la
 * última regla, la habitual que declare ella o 5 días; ciclo con el valor central de sus
 * ciclos (dos como mínimo), el habitual que declare o 29 días (DA-06); fase lútea, los 12 últimos días; ventana ovulatoria, los 3 anteriores;
 * márgenes de ±5, ±7 y ±9 días tras uno, dos y tres ciclos encadenados; datos
 * antiguos a partir del cuarto. La seguridad del protocolo no depende de este
 * cálculo, solo de qué viaja.
 *
 * Pruebas: PA-15, PA-17, PA-18 y PA-48.
 *
 * Prototipo con datos sintéticos (CON-030_PLAN_PROTOTIPO.md). No habilita datos reales.
 */

import { diasEntre, sumarDias } from '../../src/motor/fechas.js'

export const DIAS_PREVISION = 35
export const HISTORIAL_MAX = 6
const DURACION_SANGRADO = 5
const CICLO_REFERENCIA = 29
const MAX_CICLOS_ENCADENADOS = 3
const PREVISTAS_MAX = 3

/** Margen de la ventana tras k ciclos encadenados: ±5, ±7 y ±9 días (panel CA-05b). */
function margen(k) {
  return Math.max(2, Math.round(5.1 * Math.sqrt(k)))
}

/**
 * Qué duraciones usa la estimación y de dónde salen (panel DA-06, RU-05b), con las reglas
 * pasadas en orden:
 * - ciclo: el valor central de sus ciclos (hasta 6) si hay dos o más, `origen: 'calculado'` y
 *   `ciclos`; si no, el habitual que declaró ('declarado') o el de referencia ('referencia').
 *   Con los dos, `declarado` lleva también el que declaró, para que ella vea si difieren.
 * - sangrado: lo que apuntó en la última regla ('apuntado'), el habitual ('declarado') o 5 días
 *   ('referencia').
 */
export function duracionesUsadas(reglas, cicloDeclarado, sangradoDeclarado) {
  const intervalos = []
  for (let i = 1; i < reglas.length; i++) intervalos.push(diasEntre(reglas[i - 1].inicio, reglas[i].inicio))
  const ultimos = intervalos.slice(-HISTORIAL_MAX).sort((a, b) => a - b)
  let ciclo
  if (ultimos.length >= 2) {
    const medio = Math.floor(ultimos.length / 2)
    const dias = ultimos.length % 2 ? ultimos[medio] : Math.round((ultimos[medio - 1] + ultimos[medio]) / 2)
    ciclo = { dias, origen: 'calculado', ciclos: ultimos.length, ...(cicloDeclarado != null ? { declarado: cicloDeclarado } : {}) }
  } else {
    ciclo = cicloDeclarado != null ? { dias: cicloDeclarado, origen: 'declarado' } : { dias: CICLO_REFERENCIA, origen: 'referencia' }
  }
  const apuntado = reglas.at(-1)?.duracion
  const sangrado = apuntado != null ? { dias: apuntado, origen: 'apuntado' }
    : sangradoDeclarado != null ? { dias: sangradoDeclarado, origen: 'declarado' }
      : { dias: DURACION_SANGRADO, origen: 'referencia' }
  return { ciclo, sangrado }
}

function faseDe(desplazamiento, ciclo, sangrado) {
  if (desplazamiento < sangrado) return 'menstruacion'
  if (desplazamiento >= ciclo - 12) return 'lutea'
  if (desplazamiento >= ciclo - 15) return 'ovulatoria'
  return 'folicular'
}

/** Cuenta atrás para un día, a partir del centro y el margen de la próxima ventana (en días desde la última regla). */
function cuentaAtras(dias, centro, m) {
  const desde = centro - m - dias
  const hasta = centro + m - dias
  return desde > 0 ? { desde, hasta } : { estosDias: true }
}

/** Estimación de un día concreto. */
function estimarDia(dias, ciclo, sangrado) {
  const m1 = margen(1)
  if (dias <= ciclo + m1) {
    // Ciclo en curso, desde la última regla confirmada
    return {
      fase: faseDe(Math.min(dias, ciclo - 1), ciclo, sangrado),
      rotulo: 'normal',
      dia: dias + 1,
      cuenta: cuentaAtras(dias, ciclo, m1),
    }
  }
  // Pasada la ventana sin una fecha nueva: ciclos encadenados desde el día siguiente al final de la ventana (CA-04, CA-05)
  const inicioEncadenado = ciclo + m1 + 1
  const relativo = dias - inicioEncadenado
  const k = 1 + Math.floor(relativo / ciclo)
  if (k > MAX_CICLOS_ENCADENADOS) return { rotulo: 'datos-antiguos' }
  return {
    fase: faseDe(relativo % ciclo, ciclo, sangrado),
    rotulo: 'sin-fecha-reciente',
    cuenta: cuentaAtras(dias, inicioEncadenado + k * ciclo, margen(k + 1)),
  }
}

/**
 * Calcula los alcances que ella comparte.
 *
 * @param {object} p
 * @param {string} p.hoy fecha civil AAAA-MM-DD
 * @param {{inicio: string, duracion?: number, soloParaMi?: boolean}[]} p.reglas inicios confirmados por ella
 * @param {{fase?: boolean, cuentaAtras?: boolean, calendario?: boolean}} p.compartidos
 * @param {number} [p.cicloDeclarado]
 * @param {number} [p.sangradoDeclarado]
 */
export function calcularAlcances({ hoy, reglas = [], compartidos = {}, cicloDeclarado, sangradoDeclarado }) {
  const alcances = {}
  // Las reglas «solo para mí» no salen nunca: ni en las fechas ni en lo que se calcula con ellas
  const pasadas = reglas.filter((r) => !r.soloParaMi && diasEntre(r.inicio, hoy) >= 0).sort((a, b) => diasEntre(b.inicio, a.inicio))

  if (pasadas.length > 0 && (compartidos.fase || compartidos.cuentaAtras || compartidos.calendario)) {
    const ultima = pasadas.at(-1)
    const usadas = duracionesUsadas(pasadas, cicloDeclarado, sangradoDeclarado)
    const ciclo = usadas.ciclo.dias
    const sangrado = usadas.sangrado.dias

    const dias = []
    for (let i = 0; i < DIAS_PREVISION; i++) {
      const fecha = sumarDias(hoy, i)
      dias.push({ fecha, ...estimarDia(diasEntre(ultima.inicio, fecha), ciclo, sangrado) })
    }

    if (compartidos.fase) {
      alcances.fase = {
        dias: dias.map(({ fecha, fase, rotulo, dia }) => (rotulo === 'datos-antiguos' ? { fecha, rotulo } : { fecha, fase, rotulo, ...(dia ? { dia } : {}) })),
      }
    }
    if (compartidos.cuentaAtras) {
      alcances.cuentaAtras = { dias: dias.filter((d) => d.cuenta).map(({ fecha, cuenta }) => ({ fecha, ...cuenta })) }
    }
    if (compartidos.calendario) {
      const m1 = margen(1)
      const ventanaPasada = diasEntre(ultima.inicio, hoy) > ciclo + m1
      const previstas = []
      for (let j = 1; previstas.length < PREVISTAS_MAX && j <= MAX_CICLOS_ENCADENADOS + 1; j++) {
        // Una regla prevista cuya ventana ya pasó sin confirmación no se muestra (V-03)
        if (j === 1 && ventanaPasada) continue
        const centro = ventanaPasada ? ciclo + m1 + 1 + (j - 1) * ciclo : j * ciclo
        const m = margen(j)
        const hasta = sumarDias(ultima.inicio, centro + m)
        if (diasEntre(hoy, hasta) < 0) continue
        previstas.push({ desde: sumarDias(ultima.inicio, centro - m), hasta })
      }
      alcances.calendario = {
        anteriores: pasadas
          .slice(-HISTORIAL_MAX)
          .reverse()
          // Sin duración apuntada, la habitual que declaró o 5 días, marcada como referencia: no es la de esa regla
          .map((r) => ({ inicio: r.inicio, duracion: r.duracion ?? sangradoDeclarado ?? DURACION_SANGRADO, referencia: r.duracion == null })),
        previstas,
      }
    }
  }

  return alcances
}
