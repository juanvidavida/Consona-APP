/**
 * La demostración de la app de ella (prototipo/demo-ella/) muestra lo que guarda y decide su
 * móvil. Estas pruebas comprueban, con el laboratorio, que lo que dibuja sale de la app de ella
 * simulada, y que los textos aprobados son los de CON-030, CON-013, CON-033 y las sugerencias v0.1.1.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

import { aplazar } from '../../src/motor/sugerencia.js'
import { Laboratorio, MS_DIA, reglasSinteticas } from '../laboratorio/escenario.js'
import { calcularAlcances } from '../protocolo/resultado.js'
import { BIENVENIDA } from '../contenido/contenido.js'
import { AVISO_BORRAR, DURACIONES, PROMESA, TEXTOS, avisoBorrar, estadoPropio, lineasDuraciones, lineasIndicador, listaConArticulo, sugerenciaDeHoy, textoCambio, textoRetirar } from '../demo-ella/presentacion.js'

const dia = (ms) => new Date(ms).toISOString().slice(0, 10)
const leer = (ruta) => readFile(new URL(`../../${ruta}`, import.meta.url), 'utf8')

test('demo de ella: los textos aprobados son, letra por letra, los de los documentos', async () => {
  const con030 = await leer('docs/security/CON-030_ARQUITECTURA_PRIMERA_VERSION.md')
  const con013 = await leer('docs/security/CON-013_VIOLENCIA_TECNOLOGICA.md')
  const sugerencias = await leer('docs/education/app-ella-sugerencias-v0.1.2.md')
  for (const t of [TEXTOS.coercion, TEXTOS.avisar]) assert.ok(con013.includes(t), t)
  for (const t of [...Object.values(TEXTOS.deduce), TEXTOS.deduceTodos, TEXTOS.invitacionVista, TEXTOS.ejemplo, TEXTOS.cuandoLlega, TEXTOS.dejarYa, TEXTOS.soloParaMi]) {
    assert.ok(con030.includes(t), t)
  }
  assert.ok(con030.includes(TEXTOS.dejarQueCaduque('31 de diciembre')))
  // SUG-06 y SUG-01, letra por letra contra las sugerencias v0.1.2
  assert.ok(sugerencias.includes(`> ES: ${TEXTOS.vigenciaMas}`))
  assert.ok(sugerencias.includes(`> ES: ${sugerenciaDeHoy({ reglas: [], hoy: '2001-03-01', compartiendo: true }).texto}`))
  assert.ok(con030.includes(`${textoRetirar(['calendario'])} · Dejar de compartir del todo`))
  for (const f of ['3 de marzo']) {
    const sug = sugerenciaDeHoy({ reglas: [{ inicio: '2001-03-03' }], hoy: '2001-05-20', compartiendo: true })
    assert.ok(sugerencias.includes(sug.texto.replace(f, '{fecha}')), sug.texto)
  }
})

test('demo de ella: la promesa y su «Más información» son los de la especificación (CON-033 §4.3) y sus orígenes', async () => {
  const con033 = await leer('docs/product/consentimiento-ella-v0.1.8.md')
  const jua42 = await leer('docs/security/JUA-42_REVISION_ARQUITECTONICA_MODELO_E.md')
  const con030 = await leer('docs/security/CON-030_ARQUITECTURA_PRIMERA_VERSION.md')
  // El primero, el de los metadatos, está adaptado de JUA-42 (CON-030 §6.5): solo se comprueba en la especificación
  const [, frenteAQuien, actualizacion] = PROMESA.masInformacion
  for (const t of [PROMESA.texto, ...PROMESA.masInformacion]) assert.ok(con033.includes(`> ES: ${t}`), t)
  for (const t of [PROMESA.texto, frenteAQuien]) assert.ok(jua42.includes(t), t)
  assert.ok(con030.includes(actualizacion), actualizacion)
})

test('demo de ella: la nota sobre los anticonceptivos hormonales es la de la especificación (CON-033 §4.5)', async () => {
  const con033 = await leer('docs/product/consentimiento-ella-v0.1.8.md')
  assert.ok(con033.includes(`> ES: ${TEXTOS.anticonceptivos}`))
})

test('demo de ella: la casilla de edad es la de la especificación (CON-033 §8) y la misma que marca él (BIE-05)', async () => {
  const con033 = await leer('docs/product/consentimiento-ella-v0.1.8.md')
  assert.ok(con033.includes(`> ES: ${TEXTOS.edad}`))
  assert.ok(BIENVENIDA.confirmacion.casillas.includes(TEXTOS.edad))
})

test('demo de ella: el aviso antes de borrar una regla es el de la especificación (CON-033 §6)', async () => {
  const con033 = await leer('docs/product/consentimiento-ella-v0.1.8.md')
  assert.ok(con033.includes(`> ES: ${AVISO_BORRAR.pregunta}`))
  for (const t of [AVISO_BORRAR.conEnvio, `${AVISO_BORRAR.hasta('{fecha}', false)} · Dejar de compartir ya`, AVISO_BORRAR.hasta('{fecha}', true)]) {
    assert.ok(con033.includes(`| ${t} |`), t)
  }
})

test('demo de ella: el aviso antes de borrar habla de él solo si él puede tenerla', async () => {
  const lab = await Laboratorio.crear()
  const regla = { inicio: '2001-02-20' }
  const aviso = () => avisoBorrar(regla, lab.ella.indicador(lab.ahora), lab.ahora)
  assert.equal(aviso().caso, 'ninguno', 'sin vínculo')

  await lab.emparejar()
  assert.equal(aviso().caso, 'ninguno', 'emparejados sin compartir')
  await lab.compartir({ calendario: true })
  assert.equal(aviso().caso, 'ninguno', 'todavía no ha salido ningún envío')

  await lab.ellaAbre()
  assert.deepEqual(aviso(), { caso: 'conEnvio', pregunta: '¿Borrar esta regla? No se puede deshacer.', pareja: 'Se borrará también del móvil de tu pareja con el próximo envío: en uno o dos días, si abres Consona.', dejarYa: false })
  assert.equal(avisoBorrar({ ...regla, soloParaMi: true }, lab.ella.indicador(lab.ahora), lab.ahora).caso, 'ninguno', '«solo para mí»: él nunca la tuvo')

  lab.ella.dejarQueCaduque()
  const enPausa = aviso()
  assert.equal(enPausa.caso, 'pausa')
  assert.equal(enPausa.pareja, 'Tu pareja puede seguir viéndola hasta el 31 de marzo, como todo lo que compartiste; después, nada.')
  assert.ok(enPausa.dejarYa, 'en pausa se ofrece dejar de compartir ya')
  const ind = lab.ella.indicador(lab.ahora)
  assert.equal(avisoBorrar(regla, ind, Date.parse(ind.hasta)).caso, 'ninguno', 'pasada la vigencia, él ya no la tiene')

  lab.modo('inaccesible', true)
  await lab.ella.dejarDeCompartir()
  const cerrando = aviso()
  assert.equal(cerrando.caso, 'cierre')
  assert.equal(cerrando.pareja, 'Tu pareja puede seguir viéndola como máximo hasta el 31 de marzo, como todo lo que compartiste; después, nada.')
  assert.equal(cerrando.dejarYa, false)
})

test('demo de ella: los textos de las duraciones habituales son los de la especificación (CON-033 §6)', async () => {
  const con033 = await leer('docs/product/consentimiento-ella-v0.1.8.md')
  const { ciclo, sangrado } = DURACIONES
  const textos = [
    DURACIONES.explicacion, DURACIONES.aviso, ciclo.calculado('{n}', '{k}'), ciclo.distinto('{d}'), ciclo.declarado('{d}'), ciclo.referencia('{n}'),
    sangrado.apuntado('{n}'), sangrado.declarado('{n}'), sangrado.referencia('{n}'),
  ]
  for (const t of textos) assert.ok(con033.includes(`| ${t} |`), t)
})

test('demo de ella: dice de dónde sale cada duración de su estimación (DA-06)', () => {
  const hoy = '2001-05-01'
  assert.deepEqual(lineasDuraciones([], hoy, { cicloDeclarado: 30 }), [], 'sin reglas no hay estimación')
  assert.deepEqual(lineasDuraciones([{ inicio: '2001-04-20' }], hoy), [
    'Tu estimación usa una referencia general de 29 días, no la tuya: todavía no hay dos ciclos para calcularlo.',
    'La regla cuenta 5 días, una referencia general: no apuntaste cuántos duró la última.',
  ])
  assert.deepEqual(lineasDuraciones([{ inicio: '2001-04-20' }], hoy, { cicloDeclarado: 33, sangradoDeclarado: 1 }), [
    'Tu estimación usa el ciclo que indicaste, 33 días: todavía no hay dos ciclos para calcularlo.',
    'La regla cuenta 1 día: la duración habitual que indicaste.',
  ])
  // Tres reglas con 30 y 31 días entre ellas; la última, «solo para mí», también cuenta: es su estimación
  const reglas = [{ inicio: '2001-02-18' }, { inicio: '2001-03-20' }, { inicio: '2001-04-20', duracion: 4, soloParaMi: true }]
  assert.deepEqual(lineasDuraciones(reglas, hoy, { cicloDeclarado: 26 }), [
    'Tu estimación usa un ciclo de 31 días, calculado con tus 2 últimos ciclos.',
    'Indicaste 26 días: con dos ciclos o más se usa el calculado. Puedes cambiar lo que indicaste.',
    'La regla cuenta 4 días: los que apuntaste en la última.',
  ])
  assert.equal(lineasDuraciones(reglas, hoy, { cicloDeclarado: 31 }).length, 2, 'si coinciden, no se repite')
})

test('demo de ella: su estimación usa las duraciones que indicó', () => {
  const reglas = [{ inicio: '2001-04-01' }]
  assert.equal(estadoPropio(reglas, '2001-05-15').estado, 'datos_antiguos', 'con 29 días, la ventana ya pasó: sin estimación')
  assert.equal(estadoPropio(reglas, '2001-05-15', { cicloDeclarado: 40 }).estado, 'normal', 'con 40, todavía no')
})

test('demo de ella: el indicador dice qué comparte, desde cuándo y hasta cuándo lo ve él (V-04, D-11)', async () => {
  const lab = await Laboratorio.crear()
  assert.deepEqual(lineasIndicador(lab.ella.indicador(lab.ahora)).lineas, ['No compartes nada con nadie.'])

  await lab.emparejar()
  assert.match(lineasIndicador(lab.ella.indicador(lab.ahora)).lineas[0], /^Estáis emparejados, pero no compartes nada/)

  await lab.compartir({ fase: true, cuentaAtras: true })
  let lineas = lineasIndicador(lab.ella.indicador(lab.ahora)).lineas
  assert.equal(lineas[0], 'Compartes con tu pareja: fase y cuenta atrás, desde el 1 de marzo.')
  assert.match(lineas[1], /^Todavía no le ha llegado nada/)

  await lab.ellaAbre()
  lineas = lineasIndicador(lab.ella.indicador(lab.ahora)).lineas
  assert.equal(lineas[1], 'Tu pareja puede verlo como máximo hasta el 31 de marzo. Se renueva una vez al día, cuando abres Consona con conexión.')
  assert.equal(lineasIndicador(lab.ella.indicador(lab.ahora)).masInformacion, TEXTOS.vigenciaMas, 'con su «Más información» (SUG-06)')

  lab.ella.dejarQueCaduque()
  assert.equal(lineasIndicador(lab.ella.indicador(lab.ahora)).lineas[1], 'En pausa: tu pareja ve lo último que compartiste hasta el 31 de marzo; después, nada.')

  lab.modo('inaccesible', true)
  await lab.ella.dejarDeCompartir()
  assert.match(lineasIndicador(lab.ella.indicador(lab.ahora)).lineas[0], /^Cerrando el vínculo: tu pareja lo ve como máximo hasta el 31 de marzo/)
  lab.modo('inaccesible', false)
  await lab.ella.abrir(lab.ahora)
  assert.deepEqual(lineasIndicador(lab.ella.indicador(lab.ahora)).lineas, ['Ya no compartes. Tu pareja pudo verlo como máximo hasta el 31 de marzo.'])
})

test('demo de ella: con fechas distintas, cada alcance lleva la suya', () => {
  const ind = { compartes: ['fase', 'calendario'], desde: { fase: '2001-03-01', calendario: '2001-03-05' }, hasta: null }
  assert.equal(lineasIndicador(ind).lineas[0], 'Compartes con tu pareja: fase, desde el 1 de marzo; calendario, desde el 5 de marzo.')
})

test('demo de ella: los cambios recientes se leen como frases con fecha y hora', async () => {
  const lab = await Laboratorio.crear()
  await lab.emparejar()
  await lab.compartir({ calendario: true })
  const textos = lab.ella.cambiosRecientes(lab.ahora).map(textoCambio)
  assert.deepEqual(textos, ['1 de marzo, 10:00: empezaste a compartir el calendario.', '1 de marzo, 10:00: os emparejasteis.'])
})

test('demo de ella: su estimación cuenta las reglas «solo para mí», y lo que le llega a él no (V-10)', () => {
  const hoy = '2001-05-01'
  const reglas = [...reglasSinteticas('2001-04-20'), { inicio: '2001-04-30', soloParaMi: true }]
  const propio = estadoPropio(reglas, hoy)
  assert.equal(propio.estado, 'normal')
  assert.equal(propio.ultimoInicio, '2001-04-30')
  const paraEl = calcularAlcances({ hoy, reglas, compartidos: { fase: true } })
  assert.equal(paraEl.fase.dias[0].dia, 22, 'para él, el ciclo sigue contando desde la regla anterior')
})

test('demo de ella: sugerencias SUG-01 a SUG-04, solo si comparte algo, y «Ahora no» las aplaza', () => {
  assert.equal(sugerenciaDeHoy({ reglas: [], hoy: '2001-03-01', compartiendo: true }).bloque, 'SUG-01')
  assert.equal(sugerenciaDeHoy({ reglas: [], hoy: '2001-03-01', compartiendo: false }), null)

  const reglas = reglasSinteticas('2001-03-01')
  assert.equal(sugerenciaDeHoy({ reglas, hoy: '2001-03-01', compartiendo: true }), null, 'a mitad de ciclo no hay nada que sugerir')
  const dentro = sugerenciaDeHoy({ reglas, hoy: '2001-03-15', compartiendo: true })
  assert.equal(dentro.bloque, 'SUG-02')
  assert.deepEqual(dentro.acciones, ['Registrar fecha', 'Ahora no', 'Corregir última fecha'])

  const pasado = sugerenciaDeHoy({ reglas, hoy: '2001-04-10', compartiendo: true })
  assert.equal(pasado.bloque, 'SUG-03')
  assert.equal(pasado.texto, 'Tu última regla registrada empezó el 19 de febrero. Si has tenido otra desde entonces, puedes añadirla.')
  const aplazamiento = aplazar(pasado, '2001-04-10')
  assert.equal(sugerenciaDeHoy({ reglas, hoy: '2001-04-12', compartiendo: true, aplazamiento }), null)
  assert.equal(sugerenciaDeHoy({ reglas, hoy: '2001-04-17', compartiendo: true, aplazamiento }).bloque, 'SUG-03')
})

test('demo de ella: el aviso al retirar nombra lo que deja de ver él, en singular o plural (V-12)', () => {
  assert.equal(textoRetirar(['calendario']), 'Así lo verá tu pareja a partir de ahora. Notará que ya no está el calendario.')
  assert.equal(textoRetirar(['fase', 'calendario']), 'Así lo verá tu pareja a partir de ahora. Notará que ya no están la fase y el calendario.')
  assert.equal(textoRetirar([]), null)
  assert.equal(listaConArticulo(['fase', 'cuentaAtras', 'calendario']), 'la fase, la cuenta atrás y el calendario')
})

/** El emparejamiento como lo hace la demostración: invitar, que él escriba el código y que confirmen los dos. */
async function emparejarEnOrden(primero) {
  const lab = await Laboratorio.crear()
  const sElla = lab.ella.nuevaSesion()
  const codigo = await sElla.invitar()
  const sEl = lab.el.nuevaSesion()
  await sEl.unirse(codigo)
  await sElla.avanzar()
  await sEl.avanzar()
  await sElla.avanzar()
  assert.equal(sElla.codigo, sEl.codigo)
  const confirmaElla = () => lab.ella.confirmarCodigo()
  const confirmaEl = () => sEl.confirmar()
  if (primero === 'ella') {
    await confirmaElla()
    await confirmaEl()
  } else {
    await confirmaEl()
    await confirmaElla()
  }
  assert.equal(await sElla.verificarOtro(), true)
  assert.equal(await sEl.verificarOtro(), true)
  await lab.ella.completarVinculo()
  await lab.el.completarVinculo()
  return lab
}

for (const primero of ['ella', 'el']) {
  test(`demo de ella: el emparejamiento termina confirme antes ${primero === 'ella' ? 'ella' : 'él'}, y no comparte nada hasta que ella elige`, async () => {
    const lab = await emparejarEnOrden(primero)
    assert.equal(lab.ella.d.estado, 'compartiendo')
    assert.deepEqual(lab.ella.datos.reglas, [], 'la demostración no le inventa fechas: las apunta ella')
    assert.deepEqual(lab.ella.indicador(lab.ahora).compartes, [])
    const previa = lab.ella.vistaPrevia({ compartidos: { fase: true }, ahoraMs: lab.ahora })
    assert.equal(previa.ejemplo, true, 'sin reglas, la vista previa usa un ejemplo y lo dice')

    // Ella apunta y comparte; él lo ve tras la publicación de la 01:01
    await lab.ella.registrarRegla({ inicio: dia(lab.ahora - 5 * MS_DIA), duracion: 5 })
    await lab.compartir({ fase: true })
    await lab.ellaAbre()
    lab.llegaLaPublicacion()
    const v = await lab.el.abrir(lab.relojEl())
    assert.equal(v.vista, 'mostrando')
    assert.equal(v.alcances.fase.dias.find((d) => d.fecha === dia(lab.relojEl())).dia, 7)
  })
}
