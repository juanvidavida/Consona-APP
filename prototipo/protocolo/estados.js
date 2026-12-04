/**
 * Máquina de estados del vínculo (CON-007 §10.3).
 *
 * Cada app solo puede pasar de un estado a los que permite esta tabla. Las
 * transiciones prohibidas de CON-007 §10.3 no están: de cierre_pendiente a
 * compartiendo o a mostrando, y de sin_vinculo a compartiendo sin un
 * emparejamiento. Un vínculo nuevo pasa siempre por un emparejamiento; uno
 * cerrado no se reactiva.
 *
 * Las apps comprueban cada cambio de estado con exigirTransicion; las pruebas
 * generativas comprueban que nunca se intenta uno prohibido.
 *
 * Prototipo con datos sintéticos (CON-030_PLAN_PROTOTIPO.md). No habilita datos reales.
 */

export const TRANSICIONES = Object.freeze({
  ella: Object.freeze({
    sin_vinculo: ['emparejando'],
    emparejando: ['compartiendo', 'sin_vinculo'],
    // De compartiendo a compartiendo: un vínculo nuevo que sustituye al anterior (D-10)
    compartiendo: ['compartiendo', 'cierre_pendiente', 'sin_vinculo'],
    cierre_pendiente: ['sin_vinculo'],
  }),
  el: Object.freeze({
    sin_vinculo: ['emparejando'],
    emparejando: ['sin_datos', 'sin_vinculo'],
    sin_datos: ['sin_datos', 'mostrando', 'neutro', 'cierre_pendiente', 'sin_vinculo'],
    mostrando: ['mostrando', 'neutro', 'sin_datos', 'cierre_pendiente', 'sin_vinculo'],
    neutro: ['neutro', 'mostrando', 'sin_datos', 'cierre_pendiente', 'sin_vinculo'],
    cierre_pendiente: ['sin_vinculo'],
  }),
})

/** Lanza un error si la transición no está permitida. */
export function exigirTransicion(papel, desde, hacia) {
  if (!TRANSICIONES[papel]?.[desde]?.includes(hacia)) {
    throw new Error(`Transición prohibida para ${papel}: ${desde} → ${hacia}`)
  }
}
