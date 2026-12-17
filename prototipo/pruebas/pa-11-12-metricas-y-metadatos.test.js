/**
 * PA-11 (AM-09, AM-10, AM-12) y PA-12 (AM-12).
 *
 * PA-11: semana sintética con envíos, lecturas y un cierre. En el servidor intermediario, por
 * buzón solo existen el día de la última actividad y el de creación (que se borra al
 * cerrar). Las métricas son totales de todo el piloto, sin referencias ni semanas, y
 * no cuentan aperturas. No hay IP ni horas.
 *
 * PA-12: la duración de los vínculos solo se da por tramos, sin fechas, para los
 * terminados (cerrados o borrados por inactividad) y los activos (D3a, 09-12).
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { MS_DIA, emparejarPorRele, mundo, nuevaAppEl, nuevaAppElla, reglasSinteticas } from './ayudas-rele.js'

test('PA-11: por buzón, solo verificadores, último número, sobre o cierre y el día de actividad', async () => {
  // Con la publicación real a las 01:01: el último sobre de la semana queda pendiente
  const m = await mundo({ publicarAlMomento: false })
  await emparejarPorRele(m)
  await m.ella.compartir({ reglas: reglasSinteticas(), compartidos: { fase: true } })
  for (let d = 0; d < 7; d++) {
    await m.ella.abrir(m.reloj.ahora)
    await m.el.abrir(m.reloj.ahora)
    m.reloj.avanzar(1)
  }
  const volcado = m.rele.volcar()
  const [buzon] = Object.values(volcado.buzones)
  assert.deepEqual(Object.keys(buzon).sort(), ['cierres', 'diaActividad', 'diaCierre', 'diaCreacion', 'hashLectura', 'pendiente', 'publicaEscritura', 'sobre', 'ultimoNumero'])
  assert.deepEqual(Object.keys(buzon.pendiente).sort(), ['diaPublicacion', 'sobre'], 'del pendiente, solo el sobre y el día en que se publica')
  assert.match(buzon.pendiente.diaPublicacion, /^\d{4}-\d{2}-\d{2}$/, 'solo el día, sin la hora a la que llegó')
  assert.match(buzon.diaActividad, /^\d{4}-\d{2}-\d{2}$/, 'solo el día, sin hora')
  assert.match(buzon.diaCreacion, /^\d{4}-\d{2}-\d{2}$/, 'solo el día, sin hora')
  const texto = JSON.stringify(volcado)
  for (const prohibido of ['ip', 'IP', 'hora', 'userAgent', 'cabecera']) assert.equal(texto.includes(`"${prohibido}`), false, prohibido)
})

test('PA-11 y G-18: del cierre, el servidor intermediario guarda solo el día, y el marcador no pasa de 30 días', async () => {
  const m = await mundo()
  await emparejarPorRele(m)
  await m.ella.compartir({ reglas: reglasSinteticas(), compartidos: { fase: true } })
  await m.ella.abrir(m.reloj.ahora)
  // Cierre a última hora del día: con la hora exacta, el marcador duraría hasta la misma hora 30 días después
  const inicioDelDia = Math.floor(m.reloj.ahora / MS_DIA) * MS_DIA
  const finDelDia = inicioDelDia + MS_DIA - 1000
  m.reloj.ahora = finDelDia
  await m.ella.dejarDeCompartir()

  const [buzon] = Object.values(m.rele.volcar().buzones)
  assert.equal(buzon.diaCierre, new Date(finDelDia).toISOString().slice(0, 10), 'solo el día, sin hora')
  assert.equal(JSON.stringify(m.rele.volcar()).includes(String(finDelDia)), false, 'la hora exacta no se guarda en ningún sitio')

  m.reloj.avanzar(29)
  m.rele.mantenimiento()
  assert.equal(m.rele.buzones.size, 1, 'a los 29 días el marcador sigue')
  // 30 días desde el inicio del día del cierre: un segundo después de medianoche, ya no está
  m.reloj.ahora = inicioDelDia + 30 * MS_DIA + 1000
  m.rele.mantenimiento()
  assert.equal(m.rele.buzones.size, 0, 'el marcador no dura más de 30 días')
})

test('PA-11: las métricas son totales del piloto, sin referencias ni semanas, y no cuentan aperturas', async () => {
  const m = await mundo()
  await emparejarPorRele(m)
  await m.ella.compartir({ reglas: reglasSinteticas(), compartidos: { fase: true } })
  for (let d = 0; d < 5; d++) {
    await m.ella.abrir(m.reloj.ahora)
    await m.el.abrir(m.reloj.ahora)
    m.reloj.avanzar(1)
  }
  const referencia = m.rele.buzones.keys().next().value
  await m.ella.dejarDeCompartir()

  const metricas = m.rele.consultarMetricas()
  assert.deepEqual(Object.keys(metricas).sort(), ['activos', 'borradosInactividad', 'cierres', 'duracionActivos', 'duracionTerminados', 'emparejamientos'])
  assert.equal(metricas.emparejamientos, 1)
  assert.equal(metricas.cierres, 1)
  assert.equal(metricas.activos, 0)
  const texto = JSON.stringify(metricas)
  assert.equal(texto.includes(referencia), false, 'sin referencias')
  assert.doesNotMatch(texto, /\d{4}-(\d{2}|W\d{2})/, 'sin fechas ni semanas')
  assert.doesNotMatch(texto, /sobre|apertura|consulta/i, 'nada sobre aperturas de ella ni consultas de él')
  // Al cerrar, el día de creación se borra del buzón
  assert.equal(m.rele.buzones.get(referencia).diaCreacion, null)
})

test('PA-12: la duración de los vínculos solo va por tramos, para los terminados y los activos', async () => {
  const m = await mundo()
  const pareja = async () => {
    const p = { ella: await nuevaAppElla(m.red, () => m.reloj.ahora), el: await nuevaAppEl(m.red, () => m.reloj.ahora) }
    await emparejarPorRele(p)
    await p.ella.compartir({ reglas: reglasSinteticas(), compartidos: { fase: true } })
    await p.ella.abrir(m.reloj.ahora)
    return p
  }
  const cierra = await pareja()
  const olvida = await pareja()
  const sigue = await pareja()
  m.reloj.avanzar(3)
  await cierra.ella.dejarDeCompartir() // 3 días
  m.reloj.avanzar(10)
  await olvida.ella.abrir(m.reloj.ahora) // último envío a los 13 días, y después nada
  for (let d = 0; d < 120; d += 30) {
    m.reloj.avanzar(30)
    await sigue.ella.abrir(m.reloj.ahora)
  }
  m.rele.mantenimiento()

  const metricas = m.rele.consultarMetricas()
  assert.equal(metricas.emparejamientos, 3)
  assert.equal(metricas.cierres, 1)
  assert.equal(metricas.borradosInactividad, 1)
  assert.equal(metricas.activos, 1)
  assert.deepEqual(metricas.duracionTerminados, { menosDe1Semana: 1, de1a4Semanas: 1, de1a3Meses: 0, masDe3Meses: 0 })
  assert.deepEqual(metricas.duracionActivos, { menosDe1Semana: 0, de1a4Semanas: 0, de1a3Meses: 0, masDe3Meses: 1 })
})
