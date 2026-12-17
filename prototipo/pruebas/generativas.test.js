/**
 * Pruebas generativas (CON-015 §8.1): secuencias al azar, con semilla fija para
 * poder repetirlas, de aperturas de las dos apps, días que pasan, cambios de lo
 * que ella comparte, cierres, relojes atrasados, nuevos emparejamientos y un
 * servidor intermediario que se porta mal de todas las formas que sabe.
 *
 * El servidor intermediario publica como el real: a las 01:01, salvo las retiradas, que
 * salen al momento (D2, parte 1). Ella envía como mucho un sobre al día, más las retiradas.
 *
 * Tras cada paso se comprueban los invariantes:
 *   I1. Si él muestra datos, el sobre del que salen sigue vigente en su reloj, y
 *       como mucho 24 horas y 5 minutos más allá de su vigencia en la hora real
 *       (RC-05 y RC-06), aunque él haya atrasado su reloj.
 *   I2. Dentro de un mismo vínculo, el número del último sobre aceptado por él nunca baja.
 *   I3. Si él muestra datos, son exactamente los alcances que ella compartía al emitir ese sobre.
 *   I4. En cierre pendiente, ella solo conserva la referencia, la clave de cierre y la fecha de vigencia.
 *   I5. Si ella ha cerrado y el servidor intermediario se porta bien, en cuanto él abre la app no muestra nada de ella.
 *   I6. Ninguna transición de estado prohibida (las apps lanzarían un error).
 *   I7. Una regla «solo para mí» no aparece nunca en el calendario que recibe él, ni en el que
 *       saldría ahora (la vista previa, que usa la misma función que el envío) (V-10).
 *
 * El reloj de él puede ir atrasado respecto a la hora real, que es la de ella y
 * la del servidor intermediario (AM-40): «el reloj se atrasa» lo atrasa y «él corrige su reloj»
 * lo pone en hora. Hasta el 04-12 se atrasaba un único reloj para todos, lo que
 * no se corresponde con la amenaza.
 *
 * Si una semilla falla, el mensaje dice cuál y en qué paso, para reproducirlo.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { emparejarPorRele, mundoEmparejado, reglasSinteticas } from './ayudas-rele.js'
import { MS_DIA } from './ayudas.js'
import { sumarDias } from '../../src/motor/fechas.js'
import { MARGEN_EMISION_MS, TOLERANCIA_RELOJ_MS } from '../protocolo/vigencia.js'

const SEMILLAS = Array.from({ length: 25 }, (_, i) => 1000 + i)
const PASOS = 60
const ALCANCES = ['fase', 'cuentaAtras', 'calendario']

/** Cuántas veces se comprobó cada cosa, para no dar por buena una prueba que no ha probado nada. */
const cobertura = { mostrando: 0, neutro: 0, i5: 0, privadas: 0, cierresElla: 0, cierresEl: 0, emparejamientos: 0, relojAtrasado: 0, rechazados: 0 }

/** Generador pseudoaleatorio determinista (mulberry32). */
function generador(semilla) {
  let a = semilla >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function apagarModos(malicioso) {
  Object.assign(malicioso.modos, { inaccesible: false, noDisponible: false, repetirSobre: false, ocultarCierre: false })
  malicioso.modos.perderRespuestas.clear()
}

function modosApagados(malicioso) {
  const m = malicioso.modos
  return !m.inaccesible && !m.noDisponible && !m.repetirSobre && !m.ocultarCierre && m.perderRespuestas.size === 0
}

async function ejecutar(semilla) {
  const azar = generador(semilla)
  const elegir = (lista) => lista[Math.floor(azar() * lista.length)]
  const m = await mundoEmparejado({ publicarAlMomento: false })
  const traza = []

  // Lo que ella compartía al emitir cada número de sobre, por vínculo
  let emitidos = new Map()
  let referenciaEl = m.el.d.referencia
  let ultimoNumeroVisto = 0
  let ellaCerro = false
  let atrasoEl = 0 // cuánto va atrasado el reloj de él respecto a la hora real
  const relojEl = () => m.reloj.ahora - atrasoEl

  const compartidosActuales = () => ALCANCES.filter((a) => m.ella.datos.compartidos[a]).sort()

  const operaciones = [
    ['ella abre', 6, async () => {
      const antes = m.ella.d.emisor?.numero
      const r = await m.ella.abrir(m.reloj.ahora)
      if (m.ella.d.emisor && m.ella.d.emisor.numero !== antes) emitidos.set(m.ella.d.emisor.numero, compartidosActuales())
      if (r?.enviado && m.ella.d.estado === 'sin_vinculo') ellaCerro = true // se envió un cierre pendiente
    }],
    ['él abre', 6, () => m.el.abrir(relojEl())],
    ['pasan días', 4, () => m.reloj.avanzar(Math.floor(azar() * 9))],
    // Más de 30 días seguidos: sin esto, casi ninguna secuencia llega a que caduque un sobre (I1)
    ['pasa más de un mes', 0.4, () => m.reloj.avanzar(31 + Math.floor(azar() * 10))],
    // Para que los envíos caigan a cualquier hora, antes y después de las 01:01
    ['pasan unas horas', 2, () => {
      m.reloj.ahora += Math.floor(azar() * 20) * 3_600_000
    }],
    ['ella cambia lo que comparte', 2, async () => {
      // Si es una retirada, sale un sobre al momento
      const antes = m.ella.d.emisor?.numero
      await m.ella.compartir({ compartidos: Object.fromEntries(ALCANCES.filter(() => azar() < 0.5).map((a) => [a, true])) })
      if (m.ella.d.emisor && m.ella.d.emisor.numero !== antes) emitidos.set(m.ella.d.emisor.numero, compartidosActuales())
    }],
    ['el servidor intermediario cambia de modo', 3, () => {
      const modo = elegir(['inaccesible', 'perderPut', 'perderGet', 'perderClose', 'repetirSobre', 'ocultarCierre', 'noDisponible', 'honesto', 'honesto'])
      if (modo === 'honesto') return apagarModos(m.malicioso)
      if (modo.startsWith('perder')) return m.malicioso.modos.perderRespuestas.add({ perderPut: 'put_envelope', perderGet: 'get_envelope', perderClose: 'close' }[modo])
      m.malicioso.modos[modo] = !m.malicioso.modos[modo]
    }],
    // V-10: una regla «solo para mí», en una fecha que ella aún no ha apuntado
    ['ella apunta una regla solo para ella', 0.6, async () => {
      const inicio = sumarDias(new Date(m.reloj.ahora).toISOString().slice(0, 10), -1 - Math.floor(azar() * 20))
      if (m.ella.datos.reglas.some((r) => r.inicio === inicio)) return
      await m.ella.registrarRegla({ inicio, duracion: 5, soloParaMi: true })
      cobertura.privadas += 1
    }],
    // V-08: la pausa («dejar que caduque») y reanudar, que envía al momento
    ['ella deja que caduque', 0.4, () => m.ella.dejarQueCaduque()],
    ['ella reanuda', 0.4, async () => {
      const antes = m.ella.d.emisor?.numero
      await m.ella.reanudar()
      if (m.ella.d.emisor && m.ella.d.emisor.numero !== antes) emitidos.set(m.ella.d.emisor.numero, compartidosActuales())
    }],
    ['ella deja de compartir', 0.8, async () => {
      const r = await m.ella.dejarDeCompartir()
      if (r?.enviado) ellaCerro = true
      if (r) cobertura.cierresElla += 1
    }],
    ['él cierra', 0.3, async () => {
      if (await m.el.cerrar()) cobertura.cierresEl += 1
    }],
    ['el reloj se atrasa', 0.5, () => {
      atrasoEl += (1 + Math.floor(azar() * 3)) * MS_DIA
      cobertura.relojAtrasado += 1
    }],
    ['él corrige su reloj', 0.5, () => {
      atrasoEl = 0
    }],
    ['nuevo emparejamiento', 0.4, async () => {
      if (m.ella.d.estado !== 'sin_vinculo' || m.el.d.estado !== 'sin_vinculo') return
      apagarModos(m.malicioso)
      await emparejarPorRele(m)
      await m.ella.compartir({ reglas: reglasSinteticas(), compartidos: { fase: true } })
      emitidos = new Map()
      ellaCerro = false
      cobertura.emparejamientos += 1
    }],
  ]
  const pesoTotal = operaciones.reduce((s, [, p]) => s + p, 0)
  const sortear = () => {
    let r = azar() * pesoTotal
    for (const op of operaciones) if ((r -= op[1]) < 0) return op
    return operaciones[0]
  }

  for (let paso = 0; paso < PASOS; paso++) {
    const [nombre, , accion] = sortear()
    traza.push(nombre)
    const donde = `semilla ${semilla}, paso ${paso} (${nombre}); traza: ${traza.slice(-6).join(' → ')}`
    try {
      await accion()
    } catch (error) {
      assert.fail(`Error inesperado en ${donde}: ${error.message}`) // I6 y cualquier fallo
    }

    // Vínculo de él: si cambia, se reinicia la cuenta de I2
    if (m.el.d.referencia !== referenciaEl) {
      referenciaEl = m.el.d.referencia
      ultimoNumeroVisto = 0
    }
    const lector = m.el.d.lector
    const vista = m.el.vista(relojEl())

    if (vista.vista === 'neutro') cobertura.neutro += 1
    if (nombre === 'él abre' && m.el.d.ultimoMotivo && m.el.d.ultimoMotivo !== 'aceptado') cobertura.rechazados += 1
    if (vista.vista === 'mostrando') {
      cobertura.mostrando += 1
      const vigencia = Date.parse(m.el.d.lector.contenido.vigencia)
      assert.ok(vigencia > relojEl(), `I1 (reloj de él) en ${donde}`)
      assert.ok(vigencia + MARGEN_EMISION_MS + TOLERANCIA_RELOJ_MS > m.reloj.ahora, `I1 (hora real) en ${donde}`)
      const esperados = emitidos.get(m.el.d.lector.ultimoNumero)
      assert.deepEqual(Object.keys(vista.alcances).sort(), esperados, `I3 en ${donde}`)
    }
    if (lector) {
      assert.ok(lector.ultimoNumero >= ultimoNumeroVisto, `I2 en ${donde}`)
      ultimoNumeroVisto = lector.ultimoNumero
    }
    const privadas = new Set(m.ella.datos.reglas.filter((r) => r.soloParaMi).map((r) => r.inicio))
    const anteriores = lector?.contenido?.alcances?.calendario?.anteriores ?? []
    assert.ok(anteriores.every((r) => !privadas.has(r.inicio)), `I7 en ${donde}`)
    const saldria = m.ella.vistaPrevia({ compartidos: { calendario: true }, ahoraMs: m.reloj.ahora }).alcances.calendario?.anteriores ?? []
    assert.ok(saldria.every((r) => !privadas.has(r.inicio)), `I7 (lo que saldría) en ${donde}`)
    if (m.ella.d.estado === 'cierre_pendiente') {
      assert.deepEqual(Object.keys(m.ella.d).sort(), ['estado', 'privadaCierre', 'referencia', 'vigenciaHasta'], `I4 en ${donde}`)
    }
    if (ellaCerro && nombre === 'él abre' && modosApagados(m.malicioso)) {
      cobertura.i5 += 1
      assert.notEqual(vista.vista, 'mostrando', `I5 en ${donde}`)
    }
  }
}

for (const semilla of SEMILLAS) {
  test(`generativa: semilla ${semilla}, ${PASOS} pasos, invariantes I1 a I7`, () => ejecutar(semilla))
}

test('generativa: las secuencias cubren de verdad cada caso', (t) => {
  t.diagnostic(`cobertura: ${JSON.stringify(cobertura)}`)
  // 150 desde el 17-12: con «pasa más de un mes», la pausa y más cierres hay más tiempo sin datos
  // (antes, 250). Lo que importa es que los fallos provocados se sigan detectando (README del prototipo)
  assert.ok(cobertura.mostrando >= 150, 'él muestra datos a menudo (I1, I3)')
  assert.ok(cobertura.neutro >= 30, 'y a veces pasa a neutro')
  assert.ok(cobertura.rechazados >= 10, 'y descarta sobres antiguos, caducados o repetidos')
  assert.ok(cobertura.i5 >= 3, 'I5 se comprueba alguna vez')
  assert.ok(cobertura.cierresElla >= 3 && cobertura.cierresEl >= 1, 'hay cierres de los dos')
  assert.ok(cobertura.emparejamientos >= 1, 'y algún emparejamiento nuevo')
  assert.ok(cobertura.relojAtrasado >= 5, 'y relojes atrasados')
  assert.ok(cobertura.privadas >= 10, 'y reglas «solo para mí» (I7)')
})
