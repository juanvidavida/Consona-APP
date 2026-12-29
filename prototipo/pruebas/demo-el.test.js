/**
 * La demostración de la app de él (prototipo/demo-el/) muestra lo que le llega por el
 * protocolo. Estas pruebas comprueban, con el laboratorio, que lo que dibuja sale de lo
 * recibido y respeta las reglas de la previsión (home-prevision-v0.1.7).
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

import { diasEntre } from '../../src/motor/fechas.js'
import { Laboratorio, MS_DIA } from '../laboratorio/escenario.js'
import { PANTALLAS } from '../contenido/contenido.js'
import { TEXTOS, compactar, deducirCiclo, tramosRueda, vistaCalendario, vistaHoy } from '../demo-el/presentacion.js'

const dia = (ms) => new Date(ms).toISOString().slice(0, 10)

/** Emparejados; ella comparte `compartidos` y su sobre ya está publicado. Devuelve lo que ve él. */
async function preparar(compartidos, diasDespues = 0) {
  const lab = await Laboratorio.crear()
  await lab.emparejar()
  await lab.compartir(compartidos)
  await lab.ellaAbre()
  lab.llegaLaPublicacion()
  lab.ahora += diasDespues * MS_DIA
  if (diasDespues) {
    await lab.ellaAbre()
    lab.llegaLaPublicacion()
  }
  const p = await lab.el.desbloquearVista(lab.relojEl())
  return { lab, p, hoy: dia(lab.relojEl()) }
}

test('demo de él: la rueda sale de la secuencia recibida (ciclo de 29 días, día 12 para él)', async () => {
  const { p, hoy } = await preparar({ fase: true })
  assert.equal(p.vista, 'mostrando')
  const v = vistaHoy(p.alcances, hoy)
  assert.equal(deducirCiclo(p.alcances.fase.dias), 29)
  assert.deepEqual(v.fase, { tipo: 'normal', fase: 'folicular', dia: 12 })
  assert.equal(v.rueda.ciclo, 29)
  assert.equal(v.rueda.referencia, false)
  assert.equal(v.cuenta, null, 'sin la cuenta atrás compartida, no hay cuenta atrás')
  assert.equal(v.calendario, false)
  assert.equal(v.descripcion, 'Rueda del ciclo. Fase estimada: Fase folicular, día 12. La fase y el tamaño de cada fase son estimaciones.')
})

test('demo de él: la cuenta atrás es siempre un intervalo y va con su aviso (P-01, P-04)', async () => {
  const { p, hoy } = await preparar({ fase: true, cuentaAtras: true })
  const v = vistaHoy(p.alcances, hoy)
  assert.match(v.cuenta.texto, /^La regla podría empezar dentro de \d+ a \d+ días\.$/)
  assert.ok(v.descripcion.includes('Próxima menstruación estimada entre el'))
})

test('demo de él: los textos de la previsión son, letra por letra, los de home-prevision v0.1.7', async () => {
  const prevision = await readFile(new URL('../../docs/education/home-prevision-v0.1.7.md', import.meta.url), 'utf8')
  for (const t of [TEXTOS.prv01('{X}', '{Y}'), TEXTOS.prv02, TEXTOS.prv03, `ES: ${TEXTOS.prv07}`, TEXTOS.prv07General, `**${TEXTOS.registradas}**`, `**${TEXTOS.proxima}**`, `Empezó el {fecha} · {N} días ${TEXTOS.duracionEstimada}`]) {
    assert.ok(prevision.includes(`> ${t}`), t)
  }
})

test('demo de él: el título, la nota y «Leer más» de las tarjetas son los del índice (H-11, H-12)', async () => {
  const indice = await readFile(new URL('../../docs/education/home-cards-index.md', import.meta.url), 'utf8')
  for (const t of [TEXTOS.tarjetasTitulo, TEXTOS.tarjetasNota, TEXTOS.leerMas]) assert.ok(indice.includes(`«${t}»`), t)
})

test('demo de él: la versión compacta deja la primera frase y no corta una cita (H-12)', () => {
  assert.deepEqual(compactar(['Una frase. Otra frase.', 'Segundo párrafo.']), { primera: 'Una frase.', resto: ['Otra frase.', 'Segundo párrafo.'] })
  assert.deepEqual(compactar(['«¿Cómo te va? ¿Algo más?»', 'Después.']), { primera: '«¿Cómo te va? ¿Algo más?»', resto: ['Después.'] })
  assert.deepEqual(compactar(['Solo una.']), { primera: 'Solo una.', resto: [] })
})

test('demo de él: los textos de la rueda son, letra por letra, los de rueda-ciclo v0.1.3', async () => {
  const rueda = await readFile(new URL('../../docs/education/rueda-ciclo-v0.1.3.md', import.meta.url), 'utf8')
  for (const t of [TEXTOS.rue01, TEXTOS.rue03('{Fase}', '{N}')]) assert.ok(rueda.includes(`> ${t}`), t)
})

test('demo de él: pasada la ventana sin una fecha nueva, ni fase ni rueda ni cuenta atrás (PRV-07, revisión clínica)', async () => {
  const { p, hoy } = await preparar({ fase: true, cuentaAtras: true }, 40)
  const v = vistaHoy(p.alcances, hoy)
  assert.deepEqual(v.fase, { tipo: 'datos-antiguos' })
  assert.equal(v.rueda, null)
  assert.equal(v.cuenta, null)
  assert.equal(v.tarjetas, null, 'sin tarjetas «para hoy»: el contenido general no se asigna a ningún día')
  assert.equal(v.descripcion, 'La estimación no está disponible en este momento. Puedes consultar la información general sobre el ciclo.')
  assert.doesNotMatch(v.descripcion, /regla|fase|fecha|pareja/i, 'ni la regla, ni la fase, ni por qué falta (CON-013, V-01)')
})

test('demo de él: el calendario solo existe si ella lo comparte (D-B)', async () => {
  const sin = await preparar({ fase: true })
  assert.equal(vistaCalendario(sin.p.alcances, sin.hoy), null)
  const con = await preparar({ calendario: true })
  const cal = vistaCalendario(con.p.alcances, con.hoy)
  assert.equal(cal.anteriores.length, 4)
  assert.match(cal.anteriores[0], /^Empezó el \d+ de \p{L}+ · 5 días$/u)
  assert.equal(cal.previstas.length, 1, 'solo la próxima regla (PRV-08)')
  assert.equal(cal.aviso, TEXTOS.prv03)
  // Solo el calendario: no hay fase ni cuenta atrás que mostrar
  const v = vistaHoy(con.p.alcances, con.hoy)
  assert.equal(v.fase, null)
  assert.equal(v.cuenta, null)
  assert.equal(v.calendario, true)
})

test('demo de él: una regla «solo para ella» no cambia lo que ve él (V-10)', async () => {
  const { lab, p, hoy } = await preparar({ fase: true })
  const antes = vistaHoy(p.alcances, hoy)
  await lab.ella.registrarRegla({ inicio: dia(lab.ahora), duracion: 5, soloParaMi: true })
  lab.ahora += MS_DIA
  await lab.ellaAbre()
  lab.llegaLaPublicacion()
  const despues = await lab.el.desbloquearVista(lab.relojEl())
  const nuevoHoy = dia(lab.relojEl())
  const v = vistaHoy(despues.alcances, nuevoHoy)
  assert.equal(v.fase.tipo, 'normal')
  assert.equal(v.fase.dia, antes.fase.dia + diasEntre(hoy, nuevoHoy), 'sigue contando desde la última regla compartida')
})

test('demo de él: los tramos de la rueda cubren el ciclo entero, sin huecos', () => {
  for (const ciclo of [21, 24, 29, 35]) {
    const tramos = tramosRueda(ciclo)
    assert.equal(tramos[0].desde, 1)
    assert.equal(tramos.at(-1).hasta, ciclo)
    for (let i = 1; i < tramos.length; i++) assert.equal(tramos[i].desde, tramos[i - 1].hasta + 1)
  }
})

test('demo de él: «Ayuda» es igual para todos y no habla de ella, de compartir ni de la pareja como agresor (CON-013, V-13)', async () => {
  const app = await readFile(new URL('../demo-el/app.js', import.meta.url), 'utf8')
  const cuerpo = app.match(/function pantallaAyuda\(\) \{\n([\s\S]*?)\n\}/)?.[1]
  assert.equal(cuerpo?.trim(), "return [h('h1', {}, 'Ayuda'), ayudaUrgente()]", 'sin parámetros ni estado: nada que la haga cambiar, ni red ni registro')
  const der02 = JSON.stringify(PANTALLAS.antes.bloques.find((b) => b.id === 'DER-02'))
  for (const n of ['112', '024', '016']) assert.ok(der02.includes(`**${n}**`), n)
  assert.doesNotMatch(der02, /compart|consentimiento|\bella\b|agres|maltrat/i)
})
