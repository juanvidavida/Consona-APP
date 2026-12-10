/**
 * Vigencia del sobre y reloj de la app de él (CON-030 §5.3 y §6.2, D-11, H-03).
 *
 * Cada sobre lleva, firmada por ella, la fecha hasta la que vale: 30 días desde
 * su emisión. La app de él deja de mostrarlo al llegar esa fecha, responda el
 * servidor intermediario o no. Para que atrasar el reloj no la alargue, la app guarda la fecha
 * más alta que ha visto; si el reloj marca una anterior, da la vigencia por
 * cumplida.
 *
 * Un retroceso del reloj de hasta TOLERANCIA_RELOJ_MS (un ajuste automático de
 * hora) no deja la vista en neutro, pero tampoco alarga nada: la vigencia se
 * compara con la fecha más alta vista, no con el reloj atrasado (RC-06).
 *
 * La app de él tampoco acepta un sobre cuya vigencia no sea exactamente su
 * emisión más 30 días, ni uno emitido más de MARGEN_EMISION_MS por delante de su
 * propio reloj: así un reloj adelantado en el móvil de ella no alarga la cota
 * de 30 días (RC-05).
 *
 * Un reloj que no es un número finito (NaN, Infinity) no da nada por bueno ni se
 * guarda como fecha más alta vista (revisión del 08-12).
 *
 * Límite: no detecta un reloj detenido a propósito, una restauración del
 * almacenamiento ni una app modificada (X-15).
 *
 * Pruebas: PA-33, rc-05-06-relojes.test.js y vigencia-y-posesion.test.js.
 *
 * Prototipo con datos sintéticos (CON-030_PLAN_PROTOTIPO.md). No habilita datos reales.
 */

export const VIGENCIA_DIAS = 30
const MS_DIA = 86_400_000

/** Retroceso del reloj de él que se tolera sin pasar a neutro (RC-06, aprobado el 04-12). */
export const TOLERANCIA_RELOJ_MS = 5 * 60 * 1000

/** Cuánto puede ir la emisión de un sobre por delante del reloj de él (RC-05, aprobado el 04-12). */
export const MARGEN_EMISION_MS = 24 * 60 * 60 * 1000

/** Fecha de vigencia (ISO UTC) de un sobre emitido en `emisionIso`. */
export function calcularVigencia(emisionIso) {
  const emision = Date.parse(emisionIso)
  if (Number.isNaN(emision)) throw new Error('Fecha de emisión no válida')
  return new Date(emision + VIGENCIA_DIAS * MS_DIA).toISOString()
}

/**
 * ¿Sigue vigente? Devuelve también la nueva fecha más alta vista.
 *
 * @param {object} p
 * @param {string} p.vigencia fecha de vigencia firmada, ISO UTC
 * @param {number} p.ahoraMs reloj del móvil, en milisegundos
 * @param {number|null} p.maxVistoMs la fecha más alta vista hasta ahora
 * @returns {{ vigente: boolean, motivo: 'vigente'|'caducada'|'reloj-atrasado'|'reloj-no-valido', maxVistoMs: number|null }}
 */
export function evaluarVigencia({ vigencia, ahoraMs, maxVistoMs = null }) {
  // Un reloj que no es un número no muestra nada y no estropea la fecha más alta vista
  if (!Number.isFinite(ahoraMs)) return { vigente: false, motivo: 'reloj-no-valido', maxVistoMs }
  const limite = Date.parse(vigencia)
  const maxNuevo = maxVistoMs === null ? ahoraMs : Math.max(maxVistoMs, ahoraMs)
  if (Number.isNaN(limite)) return { vigente: false, motivo: 'caducada', maxVistoMs: maxNuevo }
  if (maxVistoMs !== null && ahoraMs < maxVistoMs - TOLERANCIA_RELOJ_MS) {
    return { vigente: false, motivo: 'reloj-atrasado', maxVistoMs }
  }
  // Se compara con la fecha más alta vista: retrasar el reloj dentro de la tolerancia no gana nada
  const vigente = maxNuevo < limite
  return { vigente, motivo: vigente ? 'vigente' : 'caducada', maxVistoMs: maxNuevo }
}

/**
 * ¿Son coherentes las fechas del sobre (RC-05)? La vigencia tiene que ser
 * exactamente la emisión más 30 días, y la emisión no puede ir más de
 * MARGEN_EMISION_MS por delante del reloj de él.
 * @returns {{ coherente: boolean, motivo: 'coherente'|'fechas-incoherentes'|'emision-futura'|'reloj-no-valido' }}
 */
export function evaluarEmision({ emision, vigencia, ahoraMs }) {
  if (!Number.isFinite(ahoraMs)) return { coherente: false, motivo: 'reloj-no-valido' }
  const emisionMs = Date.parse(emision)
  if (Number.isNaN(emisionMs) || Date.parse(vigencia) !== emisionMs + VIGENCIA_DIAS * MS_DIA) {
    return { coherente: false, motivo: 'fechas-incoherentes' }
  }
  if (emisionMs > ahoraMs + MARGEN_EMISION_MS) return { coherente: false, motivo: 'emision-futura' }
  return { coherente: true, motivo: 'coherente' }
}
