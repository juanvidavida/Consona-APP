/**
 * Demostración de la app de él: de lo que recibe a lo que muestra, sin interfaz.
 *
 * Recibe los alcances tal como los entrega la app de él simulada (AppEl.pantalla) y
 * devuelve, en datos simples, lo que dibuja la pantalla «Hoy» y el calendario. No
 * recalcula nada que no le llegue: la fase, el día y la cuenta atrás vienen del móvil de
 * ella (CON-030 §5.3, D-12). Solo deduce la duración del ciclo para dibujar la rueda, a
 * partir de la secuencia de fases que recibe, igual que podría hacerlo él (CON-030 §2.1).
 *
 * Textos: tarjetas de cada fase (home-cards-*-v0.7.0 y luteal-v0.6.0), previsión
 * (home-prevision-v0.1.6, PRV-01 a PRV-03, PRV-07 y PRV-08), estados del panel (mapa de pantallas, 1.2) y
 * mensaje contra la coerción (CON-013 V-11, pantalla 0.1a). Los que no vienen de un
 * documento aprobado están marcados con «texto de la demostración».
 *
 * Funciona igual en el navegador y en Node (prototipo/pruebas/demo-el.test.js).
 * Solo datos sintéticos.
 */

import { diasEntre, sumarDias } from '../../src/motor/fechas.js'

/** Margen del primer ciclo en el estimador provisional (resultado.js, margen(1)). */
const MARGEN_PRIMER_CICLO = 5
const DIAS_LUTEA = 12
const DIAS_OVULATORIA = 3
const SANGRADO_REFERENCIA = 5
const CICLO_REFERENCIA = 29

export const ORDEN_FASES = ['menstruacion', 'folicular', 'ovulatoria', 'lutea']

export const NOMBRE_FASE = {
  menstruacion: 'Menstruación',
  folicular: 'Fase folicular',
  ovulatoria: 'Ventana ovulatoria estimada',
  lutea: 'Fase lútea',
}

/** Nombre corto, para la rueda. */
export const NOMBRE_CORTO = {
  menstruacion: 'Menstruación',
  folicular: 'Folicular',
  ovulatoria: 'Ventana ovulatoria',
  lutea: 'Lútea',
}

export const TEXTOS = {
  coercion: 'Consona no es una app de control. Ves lo que ella decide compartir, y puede dejar de hacerlo cuando quiera. Presionarla para que comparta, apunte o te explique algo no tiene cabida aquí.',
  prv01: (x, y) => `La regla podría empezar dentro de ${x} a ${y} días.`,
  prv02: 'La regla podría empezar estos días.',
  prv03: 'Es una estimación a partir de sus fechas. No sirve para evitar ni para buscar un embarazo.',
  // home-prevision v0.1.4: pasada la ventana sin una fecha nueva, sin estimación y con contenido general
  prv07: 'No se puede estimar la fase actual ni la próxima regla.',
  prv07General: 'Información general. No indica en qué fase está tu pareja.',
  // rueda-ciclo v0.1.2: rótulo del conjunto (RUE-01) y descripción accesible (RUE-03)
  rue01: 'Fase estimada',
  // Índice de tarjetas, H-11 y H-12: título y nota de la sección, y el enlace de la versión compacta
  tarjetasTitulo: 'Sobre la fase estimada',
  tarjetasNota: 'Información general. No te dice cómo está tu pareja.',
  leerMas: 'Leer más',
  // home-prevision v0.1.6, PRV-08: bloques del calendario y duración no apuntada
  registradas: 'Reglas registradas',
  proxima: 'Próxima regla estimada',
  duracionEstimada: '(duración estimada)',
  rue03: (fase, dia) => `Rueda del ciclo. Fase estimada: ${fase}, día ${dia}. La fase y el tamaño de cada fase son estimaciones.`,
  neutro: 'No hay datos para mostrar.',
  // Texto de la demostración: no hay todavía un texto aprobado para «emparejados, sin datos»
  sinDatos: 'Estáis emparejados. Emparejar no es compartir: ella decide qué comparte y cuándo. Si comparte algo, lo verás aquí.',
  perderMovil: 'Si pierdes el móvil, pídele que deje de compartir o que os emparejéis de nuevo.',
  // Ayuda de la app de él (C.3 del mapa de pantallas): DER-02 de «Antes de la regla» v0.8.3
  ayudaTitulo: 'Si hace falta ayuda ahora',
  ayudaIntro: 'Si alguien, sea tu pareja, tú u otra persona, tiene pensamientos de hacerse daño o de suicidio, o no está a salvo, busca ayuda ya. No esperes a otro momento del ciclo.',
  ayudaRecursos: [
    ['112', 'si hay un peligro inmediato para la vida o la salud.'],
    ['024', 'atención a la conducta suicida: apoyo y orientación, también para familiares y personas allegadas; gratuito, 24 horas. En una emergencia, el 112.'],
    ['016', 'violencia contra las mujeres; gratuito, confidencial, 24 horas; también por WhatsApp en el 600 000 016. Ante un peligro inmediato, el 112.'],
  ],
}

/**
 * Versión compacta de una tarjeta (H-12 del índice de tarjetas): la primera frase y el resto. Una
 * cita («¿…?») se queda entera, porque cortarla dejaría la pregunta a medias.
 */
export function compactar(parrafos) {
  const [primero, ...demas] = parrafos
  const corte = primero.startsWith('«') ? null : primero.match(/^(.+?[.!?])\s+(.+)$/s)
  return corte ? { primera: corte[1], resto: [corte[2], ...demas] } : { primera: primero, resto: demas }
}

/** Tarjetas de orientación por fase: «Qué pasa en su cuerpo», «Qué no asumir», «Cómo acompañar». */
export const TARJETAS = {
  menstruacion: [
    ['Conocimiento general', 'Qué pasa en su cuerpo', [
      'La menstruación es el sangrado con el que el útero desprende su revestimiento, y su primer día marca el inicio de un nuevo ciclo. Suele durar unos 5 días, aunque cambia de una mujer a otra; en los primeros días, el flujo suele ser mayor.',
      'Puede tener asociados dolor o calambres en algunas mujeres. Saber que tiene la regla no te dice cómo lo está viviendo tu pareja.',
    ]],
    ['Antiestereotipo', 'Qué no asumir', [
      'Tener la regla no significa estar de mal humor, tener dolor ni necesitar cuidados especiales. Tampoco que todo vaya bien porque no diga nada. Lo que te cuente vale más que cualquier idea previa sobre la regla.',
    ]],
    ['Comunicación y tu parte', 'Cómo acompañar', [
      '«¿Hay algo que te venga bien hoy, o prefieres que todo siga como siempre?»',
      'Preguntar sin dar por hecho que algo va mal le deja decidir qué contarte.',
      'Si te ha contado que la regla le duele o la cansa, pregúntale qué le ayuda y encárgate tú de algo que suela hacer ella. Si no te ha contado nada, no des por hecho que le pasa algo.',
      'Haz tu parte sin esperar a que te lo pidan y habla de la regla con naturalidad. Los planes siguen en pie, y se mueven si ella lo prefiere.',
    ]],
  ],
  folicular: [
    ['Conocimiento general', 'Qué pasa en su cuerpo', [
      'En general, la fase folicular empieza con la menstruación y llega hasta la ovulación. En ella maduran folículos en los ovarios hasta que normalmente uno libera un óvulo. Esos folículos producen hormonas, entre ellas los estrógenos, que vuelven a engrosar el revestimiento del útero. Es la parte del ciclo que más cambia: puede ser bastante más corta o más larga, incluso en la misma mujer.',
      'Una fecha calculada no te dice en qué punto está su ciclo ni cómo se encuentra tu pareja.',
    ]],
    ['Antiestereotipo', 'Qué no asumir', [
      'Esta parte del ciclo no significa que tu pareja tenga más energía, mejor ánimo o más ganas de hacer planes. Es una idea muy extendida que conviene revisar: la evidencia científica no la respalda, y cada mujer y cada ciclo son distintos.',
    ]],
    ['Comunicación y tu parte', 'Cómo acompañar', [
      '«¿Cómo te va esta semana? ¿Hay algo que te apetezca que hagamos o que prefieras dejar para otro momento?»',
      'Preguntar por sus planes, y no por su ciclo, abre una conversación sin etiquetas.',
      'Si te ha contado que en algunos momentos del ciclo le van mejor ciertos planes, podéis tenerlo en cuenta al organizaros. Si no, la fecha no te dice nada de sus ganas.',
      'Cuenta tus planes y da tú el primer paso en lo que os toque organizar. Si ella te lo propone, podéis mirar juntos el intervalo previsto de la próxima regla antes de cerrar un plan.',
    ]],
  ],
  ovulatoria: [
    ['Conocimiento general', 'Qué pasa en su cuerpo', [
      'La ovulación es el momento en que un ovario libera un óvulo. No es una fase de varios días, sino un hecho puntual cuyo momento cambia de un ciclo a otro. Esta ventana marca un momento aproximado, calculado hacia atrás desde la fecha prevista de la siguiente regla.',
      'Es solo un cálculo: no detecta si la ovulación ha ocurrido ni cuándo, y no sirve para buscar ni para evitar un embarazo.',
    ]],
    ['Antiestereotipo', 'Qué no asumir', [
      'Que la app marque esta ventana no dice nada de cómo se siente tu pareja, de lo que quiere ni de cómo está vuestra relación. Es una fecha calculada, no algo que le esté pasando ni una señal para actuar.',
    ]],
    ['Comunicación y tu parte', 'Cómo acompañar', [
      '«¿Cómo te encuentras hoy? ¿Hay algo en lo que te pueda echar una mano?»',
      'Lo que te cuente dice mucho más que cualquier fecha del calendario.',
      'Si te ha contado que a mitad de ciclo a veces se encuentra peor, pregúntale si quiere cambiar algo de lo que teníais previsto. Si no, la ventana no te dice cómo está.',
      'Mantén tus compromisos y tu parte de las tareas, como cualquier otra semana.',
    ]],
  ],
  lutea: [
    ['Conocimiento general', 'Qué pasa en su cuerpo', [
      'En general, la fase lútea va desde la ovulación hasta la siguiente menstruación. El folículo que liberó el óvulo se transforma en el cuerpo lúteo, que produce sobre todo progesterona: prepara el revestimiento del útero por si hubiera un embarazo. Si no lo hay, bajan las hormonas y empieza la menstruación. Es la parte del ciclo cuya duración menos cambia, aunque también varía.',
      'Hacia el final de esta fase, algunas mujeres notan cambios físicos o de ánimo, y otras no. Una fecha calculada no confirma que haya habido ovulación ni te dice cómo se encuentra tu pareja.',
    ]],
    ['Antiestereotipo', 'Qué no asumir', [
      'Que se acerque la regla no explica cómo se siente tu pareja, qué necesita ni cómo quiere que actúes. Atribuir un enfado o una tensión al ciclo resta valor a lo que te dice: preguntar funciona mejor que suponer.',
    ]],
    ['Comunicación y tu parte', 'Cómo acompañar', [
      '«¿Cómo estás hoy? ¿Hay algo que prefieras que tenga en cuenta?»',
      'Una pregunta abierta deja espacio para escuchar sin dar nada por hecho. Si prefiere no hablar, también es una respuesta.',
      'Si te ha contado que los días antes de la regla nota cambios, del cuerpo o del ánimo, pregúntale qué le viene bien esos días en lugar de suponerlo. Si no te ha contado nada, la cercanía de la regla no te dice cómo está.',
      'Por lo demás, como cualquier otra semana: organiza tus propias responsabilidades, comunica tus planes con claridad y deja margen para ajustar la logística si tu pareja lo pide.',
    ]],
  ],
}

const formatoFecha = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'long', timeZone: 'UTC' })
const formatoDia = new Intl.DateTimeFormat('es-ES', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' })

/** «5 de marzo», a partir de AAAA-MM-DD. Sin año: los datos sintéticos son de 2001. */
export const fechaLarga = (iso) => formatoFecha.format(new Date(`${iso}T12:00:00Z`))

/** «jueves, 1 de marzo». */
export const diaLargo = (iso) => formatoDia.format(new Date(`${iso}T12:00:00Z`))

/**
 * Duración del ciclo deducida de la secuencia de fases recibida.
 *
 * En el ciclo en curso, el estimador mantiene el rótulo normal hasta el final de la
 * ventana de la próxima regla (ciclo + margen); el día siguiente pasa a «sin fecha
 * reciente». Si no se ve ese cambio, se buscan dos inicios de menstruación seguidos.
 * Si no hay forma de saberlo, null.
 */
export function deducirCiclo(dias) {
  if (dias[0]?.rotulo === 'normal') {
    const i = dias.findIndex((d) => d.rotulo !== 'normal')
    if (i > 0) return dias[i - 1].dia - (MARGEN_PRIMER_CICLO + 1)
  }
  const inicios = []
  for (let i = 1; i < dias.length; i++) if (dias[i].fase === 'menstruacion' && dias[i - 1].fase !== 'menstruacion') inicios.push(i)
  return inicios.length >= 2 ? inicios[1] - inicios[0] : null
}

/** Días de menstruación: los que se ven si hoy la tiene; si no, la duración de referencia. */
function deducirSangrado(dias) {
  const hoy = dias[0]
  if (hoy?.fase !== 'menstruacion' || !hoy.dia) return SANGRADO_REFERENCIA
  let n = 0
  while (n < dias.length && dias[n].fase === 'menstruacion') n++
  return hoy.dia - 1 + n
}

/** Tramos de la rueda, en días del ciclo (del 1 al ciclo): [{ fase, desde, hasta }]. */
export function tramosRueda(ciclo, sangrado = SANGRADO_REFERENCIA) {
  const lutea = ciclo - DIAS_LUTEA + 1
  const ovulatoria = lutea - DIAS_OVULATORIA
  return [
    { fase: 'menstruacion', desde: 1, hasta: Math.min(sangrado, ovulatoria - 1) },
    { fase: 'folicular', desde: Math.min(sangrado, ovulatoria - 1) + 1, hasta: ovulatoria - 1 },
    { fase: 'ovulatoria', desde: ovulatoria, hasta: lutea - 1 },
    { fase: 'lutea', desde: lutea, hasta: ciclo },
  ].filter((t) => t.hasta >= t.desde)
}

/**
 * Lo que muestra «Hoy» a partir de los alcances recibidos.
 *
 * @returns {{
 *   fase: null | { tipo: 'normal'|'datos-antiguos', fase?: string, dia?: number },
 *   rueda: null | { ciclo: number, referencia: boolean, tramos: object[], dia: number|null, fase: string, ventana: null|{desde: number, hasta: number} },
 *   cuenta: null | { texto: string, desde?: string, hasta?: string },
 *   tarjetas: null | { fase: string },
 *   calendario: boolean,
 *   descripcion: string,
 * }}
 */
export function vistaHoy(alcances, hoy) {
  const r = { fase: null, rueda: null, cuenta: null, tarjetas: null, calendario: Boolean(alcances?.calendario), descripcion: '' }
  if (!alcances) return r

  // Cada sobre trae los días desde el día en que ella lo envió: se empieza por el de hoy
  const desdeHoy = (lista) => {
    const i = lista?.findIndex((d) => d.fecha === hoy) ?? -1
    return i >= 0 ? lista.slice(i) : null
  }
  const dias = desdeHoy(alcances.fase?.dias)
  const deHoy = dias?.[0]
  if (deHoy?.rotulo === 'datos-antiguos') {
    r.fase = { tipo: 'datos-antiguos' }
    r.descripcion = TEXTOS.prv07
    return r
  }

  const cuenta = desdeHoy(alcances.cuentaAtras?.dias)?.[0]
  if (cuenta) {
    r.cuenta = cuenta.estosDias
      ? { texto: TEXTOS.prv02 }
      : { texto: TEXTOS.prv01(cuenta.desde, cuenta.hasta), desde: sumarDias(hoy, cuenta.desde), hasta: sumarDias(hoy, cuenta.hasta) }
  }

  if (deHoy?.fase) {
    r.fase = { tipo: deHoy.rotulo, fase: deHoy.fase, dia: deHoy.dia ?? null }
    const deducido = deducirCiclo(dias)
    const ciclo = deducido ?? CICLO_REFERENCIA
    // Con fase, el rótulo es siempre «normal»: pasada la ventana no llega ninguna (PRV-04, PRV-05)
    const ventana = { desde: ciclo + 1 - MARGEN_PRIMER_CICLO, hasta: ciclo + 1 + MARGEN_PRIMER_CICLO }
    r.rueda = { ciclo, referencia: deducido === null, tramos: tramosRueda(ciclo, deducirSangrado(dias)), dia: deHoy.dia, fase: deHoy.fase, ventana }

    r.tarjetas = { fase: deHoy.fase }

    // Descripción accesible de la rueda (RUE-03 de rueda-ciclo v0.1.2), con la previsión detrás (mapa de pantallas, 1.1, D-11)
    const partes = [TEXTOS.rue03(NOMBRE_FASE[deHoy.fase], deHoy.dia)]
    if (r.cuenta?.desde) partes.push(`Próxima menstruación estimada entre el ${fechaLarga(r.cuenta.desde)} y el ${fechaLarga(r.cuenta.hasta)}.`)
    else if (r.cuenta) partes.push('Próxima menstruación estimada estos días.')
    r.descripcion = partes.join(' ')
  }
  return r
}

/** El calendario (PRV-08), o null si ella no lo comparte o no hay nada: los dos casos se ven igual (D-B). */
export function vistaCalendario(alcances, hoy) {
  const c = alcances?.calendario
  if (!c) return null
  return {
    anteriores: c.anteriores.map((a) => `Empezó el ${fechaLarga(a.inicio)} · ${a.duracion} ${a.duracion === 1 ? 'día' : 'días'}${a.referencia ? ` ${TEXTOS.duracionEstimada}` : ''}`),
    previstas: c.previstas.filter((p) => diasEntre(hoy, p.hasta) >= 0).map((p) => `Entre el ${fechaLarga(p.desde)} y el ${fechaLarga(p.hasta)}`),
    aviso: TEXTOS.prv03,
  }
}
