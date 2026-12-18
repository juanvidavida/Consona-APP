/**
 * La demostración de la app de él (prototipo/demo-el/) muestra lo que le llega por el
 * protocolo. Estas pruebas comprueban, con el laboratorio, que lo que dibuja sale de lo
 * recibido y respeta las reglas de la previsión (home-prevision-v0.1.3).
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { diasEntre } from '../../src/motor/fechas.js'
import { Laboratorio, MS_DIA } from '../laboratorio/escenario.js'
import { TEXTOS, deducirCiclo, tramosRueda, vistaCalendario, vistaHoy } from '../demo-el/presentacion.js'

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
  assert.match(v.descripcion, /^Día 12 de 29\. Fase folicular\.$/)
})

test('demo de él: la cuenta atrás es siempre un intervalo y va con su aviso (P-01, P-04)', async () => {
  const { p, hoy } = await preparar({ fase: true, cuentaAtras: true })
  const v = vistaHoy(p.alcances, hoy)
  assert.match(v.cuenta.texto, /^La regla podría empezar dentro de \d+ a \d+ días\.$/)
  assert.ok(v.descripcion.includes('Próxima menstruación estimada entre el'))
})

test('demo de él: sin fecha reciente, la fase lleva su rótulo y no hay día de ciclo (PRV-04, PRV-05, P-09)', async () => {
  const { p, hoy } = await preparar({ fase: true }, 40)
  const v = vistaHoy(p.alcances, hoy)
  assert.equal(v.fase.tipo, 'sin-fecha-reciente')
  assert.equal(v.rueda.dia, null)
  assert.ok(v.aviso[0].includes('sin fecha reciente'))
  assert.deepEqual(v.tarjetas.etiqueta, v.aviso, 'la etiqueta va también sobre las tarjetas (P-06)')
})

test('demo de él: el calendario solo existe si ella lo comparte (D-B)', async () => {
  const sin = await preparar({ fase: true })
  assert.equal(vistaCalendario(sin.p.alcances, sin.hoy), null)
  const con = await preparar({ calendario: true })
  const cal = vistaCalendario(con.p.alcances, con.hoy)
  assert.equal(cal.anteriores.length, 4)
  assert.match(cal.anteriores[0], /^Empezó el \d+ de \p{L}+ · 5 días$/u)
  assert.ok(cal.previstas.length > 0)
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
