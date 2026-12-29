/**
 * Demostración de la app de ella: de lo que guarda y calcula su móvil a lo que muestra, sin interfaz.
 *
 * Recibe lo que entrega la app de ella simulada (AppElla: indicador, cambiosRecientes,
 * vistaPrevia, antesDeRetirar) y devuelve textos en datos simples. No cambia nada del
 * protocolo.
 *
 * Textos: mensaje contra la coerción (CON-013 V-11), lo que él puede deducir de cada alcance
 * (CON-030 §2.1), indicador, cuándo le llegan los cambios, dos formas de dejar de compartir,
 * «solo para mí» y aviso al retirar (CON-030 §2.2; CON-013 V-08, V-10 y V-12), aviso antes de
 * borrar una regla y duraciones habituales con de dónde sale cada una (CON-033 §6, propuesta),
 * avisar de un
 * problema (CON-013 §6) y sugerencias (app-ella-sugerencias-v0.1.2, SUG-01 a SUG-06). Los que
 * no vienen de un documento son «texto de la demostración».
 *
 * Funciona igual en el navegador y en Node (prototipo/pruebas/demo-ella.test.js).
 * Solo datos sintéticos.
 */

import { sugerencia } from '../../src/motor/sugerencia.js'
import { calcularAlcances, duracionesUsadas } from '../protocolo/resultado.js'
import { fechaLarga } from '../demo-el/presentacion.js'

export const ALCANCES = ['fase', 'cuentaAtras', 'calendario']

/** Nombre de cada alcance, con artículo, para escribirlo dentro de una frase. */
export const CON_ARTICULO = { fase: 'la fase', cuentaAtras: 'la cuenta atrás', calendario: 'el calendario' }

/** Título de cada alcance en el consentimiento. Texto de la demostración. */
export const TITULO_ALCANCE = { fase: 'La fase de cada día', cuentaAtras: 'La cuenta atrás de la próxima regla', calendario: 'El calendario de tus reglas' }

export const TEXTOS = {
  // CON-033 §8 (D-03), el mismo texto que marca él (BIE-05)
  edad: 'Tengo 18 años o más.',
  // CON-013 V-11, a ella (bienvenida, consentimiento y ayuda)
  coercion: 'Consona no es una app de control. Tú decides qué compartes y puedes dejar de hacerlo cuando quieras. No tienes que aceptar presiones ni nada que te haga sentir incómoda.',
  // CON-030 §2.1: lo que él puede deducir, junto a cada alcance y, debajo, uno para todos
  deduce: {
    fase: 'Tu pareja verá tu fase de cada día y la de las próximas semanas. Con eso puede saber cuándo empieza cada regla que apuntes, cuánto suelen durar tus ciclos y si pasa la fecha prevista sin que apuntes una regla.',
    cuentaAtras: 'Tu pareja verá cuántos días faltan, más o menos, para tu próxima regla. Con eso puede saber cuánto suelen durar tus ciclos y si pasa la fecha prevista sin que apuntes una regla.',
    calendario: 'Tu pareja verá las fechas y la duración de tus seis últimas reglas, y la próxima prevista. Si la prevista desaparece sin que apuntes una regla, puede notarlo.',
  },
  // CON-033 §4.5 (v0.1.3), propuesta: junto al alcance «fase». Consona no pregunta por el método
  anticonceptivos: 'Si usas un anticonceptivo hormonal que impide la ovulación, el sangrado no es una menstruación y las fases que verá tu pareja no corresponderán a lo que pasa en tu cuerpo.',
  deduceTodos: 'Aunque no compartas el calendario, con la fase o la cuenta atrás tu pareja puede ir conociendo tus fechas con el tiempo.',
  // CON-030 §2.1
  invitacionVista: '¿Quieres ver la app completa, tal como puede verla tu pareja?',
  ejemplo: 'Ejemplo con datos inventados: todavía no has apuntado ninguna regla.',
  // app-ella-sugerencias v0.1.2, SUG-06: «Más información» bajo la fecha hasta la que puede verlo él
  vigenciaMas: 'Es la fecha en que la app de tu pareja deja de mostrarlo, aunque no la abra. Si dejas de compartir antes, deja de verlo en cuanto abra su app con conexión. Lo que haya copiado fuera de la app, como una captura, queda fuera de Consona.',
  // CON-030 §2.2
  cuandoLlega: 'Tu pareja no ve los cambios al momento: le llegan en uno o dos días, si abres Consona. Lo que dejes de compartir le llega enseguida.',
  dejarYa: 'Dejar de compartir ya: tu pareja deja de verlo en cuanto abra su app con conexión.',
  dejarQueCaduque: (hasta) => `Dejar que caduque: no se envía nada más. Tu pareja ve lo último hasta el ${hasta} y después, nada. Puedes reanudar o dejar de compartir cuando quieras.`,
  soloParaMi: 'Solo para mí: tu estimación la tiene en cuenta; para tu pareja es como si no la hubieras apuntado.',
  retirar: (lista, plural) => `Así lo verá tu pareja a partir de ahora. Notará que ya no ${plural ? 'están' : 'está'} ${lista}.`,
  // CON-013 §6
  avisar: 'Avisar de un problema o comentar: escríbenos a hola@consonaapp.com. Si lo envías desde este móvil, el mensaje quedará en tu correo enviado. En una urgencia, llama al 112; para orientación, al 016.',
  correo: 'hola@consonaapp.com',
}

/**
 * La promesa de la pantalla 0.2 y su «Más información» (CON-033 §4.3). La promesa y el cifrado
 * frente a quién son de JUA-42 §4.2; los metadatos, de JUA-42 §4.2 adaptado (solo cuentan los
 * envíos de ella, CON-030 §6.5); la actualización sin aviso, de CON-030 §9.2 (CE-05). La promesa
 * está pendiente de la revisión jurídica (JUA-22, pregunta 4 de JUA-42 §4.6).
 */
export const PROMESA = {
  texto: 'Tú decides qué compartes. Tus datos viajan cifrados de extremo a extremo: nosotros no podemos leerlos.',
  masInformacion: [
    'Solo vemos que llega un mensaje cifrado y cuándo, no lo que contiene. Guardamos solo el último, hasta que llega uno nuevo. Si en 90 días no nos llega nada de tu app, porque no la abres o porque has dejado que caduque, borramos el mensaje y el vínculo, y para volver a compartir hará falta emparejar de nuevo.',
    'El cifrado te protege frente a nosotros y frente a quien vea la red, no frente a tu pareja: lo que compartes, él lo ve en su app.',
    'La app se actualiza sola, sin avisarte. Si alguien con acceso a nuestro servidor te sirviera una versión alterada, podrías no notarlo, y en la visita siguiente podría volver la normal sin dejar rastro.',
  ],
}

/** Aviso antes de borrar una regla (CON-033 §6). Propuesta, pendiente de revisión (D-05). */
export const AVISO_BORRAR = {
  pregunta: '¿Borrar esta regla? No se puede deshacer.',
  conEnvio: 'Se borrará también del móvil de tu pareja con el próximo envío: en uno o dos días, si abres Consona.',
  hasta: (fecha, comoMaximo) => `Tu pareja puede seguir viéndola ${comoMaximo ? 'como máximo ' : ''}hasta el ${fecha}, como todo lo que compartiste; después, nada.`,
}

/**
 * Qué dice el aviso antes de borrar `regla`, según el indicador (`AppElla.indicador()`).
 * Devuelve { caso, pregunta, pareja, dejarYa }. `caso`: 'ninguno', 'conEnvio', 'pausa' o 'cierre'. `pareja` es la frase sobre lo que tiene él, o null si
 * él no la tiene (regla «solo para mí», sin vínculo, sin compartir nada o sin envío vigente);
 * `dejarYa`, si se ofrece «Dejar de compartir ya» (solo en pausa: no sale ningún envío, V-08).
 */
export function avisoBorrar(regla, ind, ahoraMs) {
  const aviso = { caso: 'ninguno', pregunta: AVISO_BORRAR.pregunta, pareja: null, dejarYa: false }
  // Sin envío vigente, él no tiene nada de ella
  if (regla.soloParaMi || !ind?.hasta || Date.parse(ind.hasta) <= ahoraMs) return aviso
  const fecha = hastaTexto(ind.hasta)
  if (ind.cierrePendiente || ind.cerrado) return { ...aviso, caso: 'cierre', pareja: AVISO_BORRAR.hasta(fecha, true) }
  if (!ind.compartes?.length) return aviso
  if (ind.pausado) return { ...aviso, caso: 'pausa', pareja: AVISO_BORRAR.hasta(fecha, false), dejarYa: true }
  return { ...aviso, caso: 'conEnvio', pareja: AVISO_BORRAR.conEnvio }
}

/** Duraciones habituales (CON-033 §6, D-02) y de dónde sale cada una (panel DA-06). Propuesta (D-05). */
const dias = (n) => `${n} ${n === 1 ? 'día' : 'días'}`
export const DURACIONES = {
  explicacion: 'Son opcionales y se quedan en este móvil. Ajustan tu estimación; a tu pareja solo le llega el resultado.',
  aviso: 'Si indicas cuánto suele durar tu regla, tu pareja puede deducirlo.',
  ciclo: {
    calculado: (n, k) => `Tu estimación usa un ciclo de ${dias(n)}, calculado con tus ${k} últimos ciclos.`,
    distinto: (d) => `Indicaste ${dias(d)}: con dos ciclos o más se usa el calculado. Puedes cambiar lo que indicaste.`,
    declarado: (d) => `Tu estimación usa el ciclo que indicaste, ${dias(d)}: todavía no hay dos ciclos para calcularlo.`,
    referencia: (n) => `Tu estimación usa una referencia general de ${dias(n)}, no la tuya: todavía no hay dos ciclos para calcularlo.`,
  },
  sangrado: {
    apuntado: (n) => `La regla cuenta ${dias(n)}: los que apuntaste en la última.`,
    declarado: (n) => `La regla cuenta ${dias(n)}: la duración habitual que indicaste.`,
    referencia: (n) => `La regla cuenta ${dias(n)}, una referencia general: no apuntaste cuántos duró la última.`,
  },
}

/**
 * De dónde sale cada duración de su estimación (panel DA-06), en frases. Con sus reglas, también
 * las «solo para mí», porque es su estimación. Sin ninguna regla pasada, nada: no hay estimación.
 * Si el ciclo declarado y el calculado difieren, dice los dos y no califica la diferencia (DA-07).
 */
export function lineasDuraciones(reglas, hoy, { cicloDeclarado, sangradoDeclarado } = {}) {
  const pasadas = reglas.filter((r) => r.inicio <= hoy).sort((a, b) => (a.inicio < b.inicio ? -1 : 1))
  if (pasadas.length === 0) return []
  const { ciclo, sangrado } = duracionesUsadas(pasadas, cicloDeclarado, sangradoDeclarado)
  const lineas = [ciclo.origen === 'calculado' ? DURACIONES.ciclo.calculado(ciclo.dias, ciclo.ciclos) : DURACIONES.ciclo[ciclo.origen](ciclo.dias)]
  if (ciclo.declarado != null && ciclo.declarado !== ciclo.dias) lineas.push(DURACIONES.ciclo.distinto(ciclo.declarado))
  lineas.push(DURACIONES.sangrado[sangrado.origen](sangrado.dias))
  return lineas
}

/** Límites de la vista «así lo verá tu pareja» (CON-030 §2.1). Texto de la demostración, a partir de esa lista. */
export const LIMITES_VISTA = [
  'Muestra lo que tu pareja puede ver, no lo que está mirando. Consona no sabe si abre su app ni cuándo, y no se lo dice a nadie.',
  'Es una simulación hecha en tu móvil con tus datos, no una confirmación de lo que conserva su app.',
  'Lo que tu pareja tenga apuntado fuera de la app, como una captura o una nota, queda fuera.',
]

/** «la fase», «la fase y el calendario», «la fase, la cuenta atrás y el calendario». */
export function listaConArticulo(alcances) {
  const nombres = alcances.map((a) => CON_ARTICULO[a] ?? a)
  if (nombres.length <= 1) return nombres.join('')
  return `${nombres.slice(0, -1).join(', ')} y ${nombres.at(-1)}`
}

/** Fecha de vigencia («2001-04-02T…») en texto: «2 de abril». */
const hastaTexto = (iso) => fechaLarga(iso.slice(0, 10))

/**
 * El indicador permanente (CON-030 §2.2, V-04 y D-11), en líneas de texto.
 * `ind` es AppElla.indicador(). Devuelve { lineas, compartiendo }.
 */
export function lineasIndicador(ind) {
  // Texto de la demostración
  if (!ind) return { lineas: ['No compartes nada con nadie.'], compartiendo: false }
  if (ind.cierrePendiente) {
    return { lineas: [`Cerrando el vínculo: tu pareja lo ve como máximo hasta el ${ind.hasta ? hastaTexto(ind.hasta) : 'día en que caduque lo último que salió'}. Se enviará cuando tengas conexión.`], compartiendo: false }
  }
  if (ind.cerrado) return { lineas: [`Ya no compartes. Tu pareja pudo verlo como máximo hasta el ${hastaTexto(ind.hasta)}.`], compartiendo: false }

  const lineas = []
  let masInformacion = null
  if (ind.compartes.length === 0) {
    // Texto de la demostración
    lineas.push('Estáis emparejados, pero no compartes nada con tu pareja.')
  } else {
    // «Compartes con tu pareja: fase y cuenta atrás, desde el 3 de marzo.»; con fechas distintas, cada una con la suya
    const fechas = new Set(ind.compartes.map((a) => ind.desde[a]))
    const nombres = (lista) => listaConArticulo(lista).replace(/\b(la|el) /g, '')
    lineas.push(fechas.size === 1
      ? `Compartes con tu pareja: ${nombres(ind.compartes)}, desde el ${fechaLarga([...fechas][0])}.`
      : `Compartes con tu pareja: ${ind.compartes.map((a) => `${nombres([a])}, desde el ${fechaLarga(ind.desde[a])}`).join('; ')}.`)
    if (ind.pausado) {
      lineas.push(ind.hasta ? `En pausa: tu pareja ve lo último que compartiste hasta el ${hastaTexto(ind.hasta)}; después, nada.` : 'En pausa: no se envía nada a tu pareja.')
    } else if (ind.noActualizado && ind.hasta) {
      lineas.push(`No se ha podido actualizar. Tu pareja puede verlo como máximo hasta el ${hastaTexto(ind.hasta)}.`)
      masInformacion = TEXTOS.vigenciaMas
    } else if (ind.hasta) {
      // SUG-06: «como máximo», sin afirmar que lo está viendo (S-05)
      lineas.push(`Tu pareja puede verlo como máximo hasta el ${hastaTexto(ind.hasta)}. Se renueva una vez al día, cuando abres Consona con conexión.`)
      masInformacion = TEXTOS.vigenciaMas
    } else {
      // Texto de la demostración: todavía no ha salido ningún sobre
      lineas.push('Todavía no le ha llegado nada a tu pareja: le llegará la próxima vez que abras Consona con conexión.')
    }
  }
  if (ind.anterior) lineas.push(`Vínculo anterior: pudo verlo como máximo hasta el ${hastaTexto(ind.anterior.hasta)}.`)
  return { lineas, compartiendo: true, masInformacion }
}

/** Qué dice cada tipo de cambio reciente. Textos de la demostración, a partir del ejemplo de CON-030 §2.2. */
const CAMBIO = {
  emparejamiento: () => 'os emparejasteis',
  'empieza-a-compartir': (e) => `empezaste a compartir ${listaConArticulo(e.alcances)}`,
  'deja-de-compartir-alcances': (e) => `dejaste de compartir ${listaConArticulo(e.alcances)}`,
  'deja-de-compartir': () => 'dejaste de compartir',
  pausa: () => 'dejaste que caduque',
  reanuda: () => 'volviste a compartir',
  'vinculo-cerrado': () => 'el vínculo se cerró desde la otra app',
}

/** «3 de marzo, 23:40: empezaste a compartir el calendario.» (CON-030 §2.2) */
export function textoCambio(e) {
  const que = CAMBIO[e.tipo]?.(e) ?? e.tipo
  // «3 de marzo, 23:40», como en el ejemplo de CON-030 §2.2 (Intl escribiría «a las»)
  return `${fechaLarga(e.cuando.slice(0, 10))}, ${e.cuando.slice(11, 16)}: ${que}.`
}

/**
 * El estado de su propia estimación, en la forma que espera el motor de sugerencias
 * (src/motor/sugerencia.js). Se calcula con todas sus reglas, también las «solo para mí»:
 * es su estimación, no lo que le llega a él (V-10). Mientras no esté portado el motor
 * auditado (JUA-48), sale del estimador provisional del prototipo.
 */
export function estadoPropio(reglas, hoy, { cicloDeclarado, sangradoDeclarado } = {}) {
  const suyas = reglas.map(({ inicio, duracion }) => ({ inicio, ...(duracion ? { duracion } : {}) }))
  const pasadas = suyas.filter((r) => r.inicio <= hoy).sort((a, b) => (a.inicio < b.inicio ? -1 : 1))
  if (pasadas.length === 0) return { estado: 'insuficiente', ultimoInicio: null, ventana: null }
  const ultimoInicio = pasadas.at(-1).inicio
  const a = calcularAlcances({ hoy, reglas: suyas, compartidos: { fase: true, calendario: true }, cicloDeclarado, sangradoDeclarado })
  const deHoy = a.fase.dias[0]
  if (deHoy.rotulo === 'datos-antiguos') return { estado: 'datos_antiguos', ultimoInicio, ventana: null }
  const proxima = a.calendario.previstas[0]
  return { estado: 'normal', ultimoInicio, ventana: proxima ? { desde: proxima.desde, hasta: proxima.hasta } : null }
}

/** Texto de cada sugerencia (app-ella-sugerencias-v0.1.2, SUG-01 a SUG-04). */
const SUGERENCIA = {
  'SUG-01': () => 'Todavía no has registrado ninguna regla. Si quieres, añade el día en que empezó la última. Puedes guardarla solo para ti: registrar no obliga a compartir.',
  'SUG-02': () => 'Si te ha venido la regla, puedes registrarla.',
  'SUG-03': (f) => `Tu última regla registrada empezó el ${f}. Si has tenido otra desde entonces, puedes añadirla.`,
  'SUG-04': (f) => `¿Quieres revisar tus fechas? Tu última regla registrada empezó el ${f}.`,
}

/**
 * La sugerencia de hoy, con su texto y sus acciones (SUG-05), o null.
 * Sin vínculo o sin compartir nada, no hay sugerencia: todas hablan de lo que comparte (S-06).
 */
export function sugerenciaDeHoy({ reglas, hoy, compartiendo, aplazamiento, duraciones }) {
  const sug = sugerencia({ estadoMotor: estadoPropio(reglas, hoy, duraciones), hoy, compartiendoFechas: compartiendo, aplazamiento })
  if (!sug) return null
  return {
    ...sug,
    texto: SUGERENCIA[sug.bloque](sug.ultimoInicio ? fechaLarga(sug.ultimoInicio) : null),
    // SUG-05: «Corregir última fecha» solo si hay alguna registrada
    acciones: ['Registrar fecha', 'Ahora no', ...(reglas.length ? ['Corregir última fecha'] : [])],
  }
}

/** El aviso de V-12 para los alcances que retira; null si no retira nada. */
export function textoRetirar(retiras) {
  if (!retiras?.length) return null
  return TEXTOS.retirar(listaConArticulo(retiras), retiras.length > 1)
}
