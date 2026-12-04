/**
 * Lo que acepta la app de él (CON-030 §6.2).
 *
 * Un sobre se acepta solo si, en este orden:
 *   1. tiene la forma y el tamaño esperados;
 *   2. su número es mayor que el del último aceptado (§5.3, R-02);
 *   3. el salto de la cadena no es desmesurado;
 *   4. lleva la firma de ella;
 *   5. se descifra con la clave de su número y su contenido es válido;
 *   6. sus fechas son coherentes: vigencia = emisión + 30 días, y la emisión no
 *      va más de 24 horas por delante del reloj de él (RC-05);
 *   7. su fecha de vigencia no ha pasado, con la fecha más alta vista (H-03).
 *
 * Si falla cualquier paso, el estado no cambia (salvo la fecha más alta vista)
 * y el sobre se descarta. Al aceptarlo, la clave avanza hasta la de ese número
 * y las anteriores se descartan: con el estado nuevo no se pueden leer sobres
 * anteriores (PA-34).
 *
 * El estado es puro y serializable; quien llama lo guarda.
 *
 * Pruebas: PA-05, PA-29, PA-33, PA-34, PA-45, PA-50 y rc-05-06-relojes.test.js.
 *
 * Prototipo con datos sintéticos (CON-030_PLAN_PROTOTIPO.md). No habilita datos reales.
 */

import { aBytes } from './codificacion.js'
import { MAX_SALTO, claveDelSobre } from './claves.js'
import { descifrarSobre, leerCabecera, verificarFirmaSobre } from './sobre.js'
import { evaluarEmision, evaluarVigencia } from './vigencia.js'

/** Estado inicial tras el emparejamiento: ningún sobre aceptado todavía. */
export function estadoLectorInicial(claveSobreInicial) {
  return { ultimoNumero: 0, clave: aBytes(claveSobreInicial), maxVistoMs: null, contenido: null }
}

/**
 * Intenta aceptar un sobre.
 * @returns {Promise<{ aceptado: boolean, motivo: string, estado: object }>}
 */
export async function aceptarSobre(estado, sobre, { referencia, publicaFirma, ahoraMs }) {
  const descartar = (motivo) => ({ aceptado: false, motivo, estado })

  let numero
  try {
    ;({ numero } = leerCabecera(sobre))
  } catch {
    return descartar('malformado')
  }
  if (numero <= estado.ultimoNumero) return descartar('repetido-o-antiguo')
  if (numero - estado.ultimoNumero > MAX_SALTO) return descartar('salto-excesivo')

  try {
    if (!(await verificarFirmaSobre({ sobre, referencia, publicaFirma }))) return descartar('firma')
  } catch {
    return descartar('firma')
  }

  let clave, contenido
  try {
    clave = await claveDelSobre(estado.clave, estado.ultimoNumero, numero)
    contenido = await descifrarSobre({ sobre, referencia, claveSobre: clave })
  } catch {
    return descartar('cifrado-o-contenido')
  }

  const fechas = evaluarEmision({ emision: contenido.emision, vigencia: contenido.vigencia, ahoraMs })
  if (!fechas.coherente) return descartar(fechas.motivo)

  const vigencia = evaluarVigencia({ vigencia: contenido.vigencia, ahoraMs, maxVistoMs: estado.maxVistoMs })
  if (!vigencia.vigente) return { aceptado: false, motivo: vigencia.motivo, estado: { ...estado, maxVistoMs: vigencia.maxVistoMs } }

  return { aceptado: true, motivo: 'aceptado', estado: { ultimoNumero: numero, clave, maxVistoMs: vigencia.maxVistoMs, contenido } }
}

/**
 * Qué muestra ahora la app de él, sin red.
 *
 * - 'sin-datos': aún no ha aceptado ningún sobre.
 * - 'mostrando': el último sobre aceptado sigue vigente.
 * - 'neutro': su vigencia ha pasado, o el reloj ha ido hacia atrás. Es el mismo
 *   estado que tras una retirada, sin motivo ni fecha (D-11). El resultado se borra
 *   y la vista sigue neutra hasta que se acepte un sobre nuevo.
 *
 * Devuelve también el estado actualizado (fecha más alta vista y, en neutro, sin contenido).
 */
export function vistaActual(estado, ahoraMs) {
  // Tras caducar, sigue en neutro hasta que llegue un sobre nuevo
  if (!estado.contenido) return { vista: estado.caducado ? 'neutro' : 'sin-datos', alcances: null, estado }
  const v = evaluarVigencia({ vigencia: estado.contenido.vigencia, ahoraMs, maxVistoMs: estado.maxVistoMs })
  if (!v.vigente) return { vista: 'neutro', alcances: null, estado: { ...estado, maxVistoMs: v.maxVistoMs, contenido: null, caducado: true } }
  return { vista: 'mostrando', alcances: estado.contenido.alcances, estado: { ...estado, maxVistoMs: v.maxVistoMs } }
}
