/**
 * Vigencia del sobre y reloj de la app de él (CON-030 §5.3 y §6.2, D-11, H-03).
 *
 * Cada sobre lleva, firmada por ella, la fecha hasta la que vale: 30 días desde
 * su emisión. La app de él deja de mostrarlo al llegar esa fecha, responda el
 * relé o no. Para que atrasar el reloj no la alargue, la app guarda la fecha
 * más alta que ha visto; si el reloj marca una anterior, da la vigencia por
 * cumplida.
 *
 * Límite: no detecta un reloj detenido a propósito, una restauración del
 * almacenamiento ni una app modificada (X-15).
 *
 * Pruebas: PA-33 y prototipo/pruebas/vigencia.test.js.
 *
 * Prototipo con datos sintéticos (CON-030_PLAN_PROTOTIPO.md). No habilita datos reales.
 */

export const VIGENCIA_DIAS = 30
const MS_DIA = 86_400_000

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
 * @returns {{ vigente: boolean, motivo: 'vigente'|'caducada'|'reloj-atrasado', maxVistoMs: number }}
 */
export function evaluarVigencia({ vigencia, ahoraMs, maxVistoMs = null }) {
  const limite = Date.parse(vigencia)
  if (Number.isNaN(limite)) return { vigente: false, motivo: 'caducada', maxVistoMs: maxVistoMs ?? ahoraMs }
  if (maxVistoMs !== null && ahoraMs < maxVistoMs) {
    return { vigente: false, motivo: 'reloj-atrasado', maxVistoMs }
  }
  const vigente = ahoraMs < limite
  return { vigente, motivo: vigente ? 'vigente' : 'caducada', maxVistoMs: ahoraMs }
}
