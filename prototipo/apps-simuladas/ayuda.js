/**
 * Recursos de ayuda dentro de la app de ella (revisión del 08-12, US-07; CON-013 §6).
 *
 * Van escritos en la propia app: abrir la ayuda no llama al servidor intermediario, no
 * carga nada de fuera, no cambia la dirección de la página (no queda en el historial del
 * navegador) y no se anota en el registro de cambios. Solo hay enlaces para llamar
 * (`tel:`); ninguno abre una web. La app de él no tiene esta pantalla.
 *
 * Datos comprobados el 11-12-2026 en fuentes oficiales (Ministerio de Igualdad, Generalitat). El 024
 * se añade el 28-12-2026 (revisión clínica de JUA-16, PR-24), con los datos verificados para DER-02 de
 * «Antes de la regla» (Ministerio de Sanidad; Resolución de 4 de junio de 2026: no aparece en la factura).
 * Textos de ejemplo, solo en castellano: la versión final, en castellano y catalán, la
 * deciden JUA-28 y la persona experta de JUA-44.
 *
 * Prototipo con datos sintéticos (CON-030_PLAN_PROTOTIPO.md). No habilita datos reales.
 */

export const RECURSOS_AYUDA = Object.freeze([
  Object.freeze({
    id: '112',
    nombre: 'Emergencias',
    tel: '112',
    texto: 'Si estás en peligro ahora.',
  }),
  Object.freeze({
    id: '024',
    nombre: '024, atención a la conducta suicida',
    tel: '024',
    texto:
      'Si tienes pensamientos de hacerte daño o de suicidio, o te preocupa alguien. Gratuito, confidencial y de ' +
      'día y de noche. La llamada no aparece en la factura, pero sí en el registro de llamadas del móvil. En una ' +
      'emergencia, el 112.',
  }),
  Object.freeze({
    id: '016',
    nombre: '016, atención a víctimas de violencia de género',
    tel: '016',
    texto:
      'Gratuito, confidencial y de día y de noche. También por WhatsApp (600 000 016) y por correo ' +
      '(016-online@igualdad.gob.es). La llamada no aparece en la factura, pero sí en el registro de ' +
      'llamadas del móvil: puedes borrarla después.',
  }),
  Object.freeze({
    id: '900900120',
    nombre: 'En Cataluña, línea de atención contra la violencia machista',
    tel: '900900120',
    texto: '900 900 120. Gratuita, confidencial y de día y de noche.',
  }),
])
