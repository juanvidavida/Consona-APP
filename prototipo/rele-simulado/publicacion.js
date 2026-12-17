/**
 * Hora de publicación de los sobres (CON-030 §10.1, revisión del 08-12, D2 parte 1).
 *
 * El servidor intermediario no entrega a la app de él un sobre en cuanto llega: lo guarda
 * como pendiente y lo publica en las siguientes 01:01, hora peninsular. Así él no sabe a
 * qué hora abre ella su app: solo qué días. Un sobre con una retirada se publica al
 * momento (rele.js). A las 01:01 no le afecta el cambio de hora (que va de
 * 02:00 a 03:00), así que existe y ocurre una sola vez todos los días.
 *
 * Solo se guarda el día de publicación, no la hora a la que llegó el sobre (G-18).
 *
 * Prototipo con datos sintéticos (CON-030_PLAN_PROTOTIPO.md). No habilita datos reales.
 */

export const ZONA_PUBLICACION = 'Europe/Madrid'
export const HORA_PUBLICACION = '01:01'

const MS_DIA = 86_400_000

const formato = new Intl.DateTimeFormat('en-CA', {
  timeZone: ZONA_PUBLICACION,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
})

/** Día (AAAA-MM-DD) y hora (HH:MM) peninsulares de un instante. */
function local(ms) {
  const p = Object.fromEntries(formato.formatToParts(new Date(ms)).map(({ type, value }) => [type, value]))
  return { dia: `${p.year}-${p.month}-${p.day}`, hora: `${p.hour}:${p.minute}` }
}

/** Instante, en milisegundos, de las 01:01 peninsulares del día `dia` (AAAA-MM-DD). */
export function instantePublicacion(dia) {
  const [h, m] = HORA_PUBLICACION.split(':').map(Number)
  const base = Date.parse(`${dia}T00:00:00.000Z`)
  // La península está en UTC+1 o UTC+2: una de las dos da las 01:01 de ese día
  for (const desfase of [1, 2]) {
    const ms = base + ((h - desfase) * 60 + m) * 60_000
    const l = local(ms)
    if (l.dia === dia && l.hora === HORA_PUBLICACION) return ms
  }
  throw new Error(`Sin hora de publicación el ${dia}`)
}

/**
 * Día cuyas 01:01 publican un sobre que llega en `ahoraMs`: el de hoy si aún no han
 * llegado, o el de mañana. Siempre en el futuro.
 */
export function diaPublicacion(ahoraMs) {
  const hoy = local(ahoraMs).dia
  if (ahoraMs < instantePublicacion(hoy)) return hoy
  return new Date(Date.parse(`${hoy}T00:00:00.000Z`) + MS_DIA).toISOString().slice(0, 10)
}
