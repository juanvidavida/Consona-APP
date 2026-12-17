/**
 * Recorrido completo a través del servidor intermediario: emparejar, compartir, leer, dejar de
 * compartir un alcance y cerrar. Sirve de base a las PA de la fase 3.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { AHORA, emparejarPorRele, mundo, mundoEmparejado, reglasSinteticas } from './ayudas-rele.js'

for (const invita of ['ella', 'el']) {
  test(`recorrido: invita ${invita}; ella comparte; él ve la fase; ella cierra; él lo borra todo`, async () => {
    const m = await mundo()
    const codigos = await emparejarPorRele(m, { invita })
    assert.equal(codigos.codigoElla, codigos.codigoEl)
    assert.equal(m.ella.d.estado, 'compartiendo')
    assert.equal(m.el.d.estado, 'sin_datos')
    assert.equal(m.rele.ranuras.size, 0, 'la ranura se borra al crear el buzón')

    await m.ella.compartir({ reglas: reglasSinteticas(), compartidos: { fase: true, cuentaAtras: true } })
    assert.deepEqual(await m.ella.abrir(AHORA), { enviado: true, numero: 1 })
    const vista = await m.el.abrir(AHORA)
    assert.equal(vista.vista, 'mostrando')
    assert.deepEqual(Object.keys(vista.alcances).sort(), ['cuentaAtras', 'fase'])

    assert.deepEqual(await m.ella.dejarDeCompartir(), { enviado: true })
    assert.equal(m.ella.d.estado, 'sin_vinculo')
    assert.equal(m.ella.datos.reglas.length, 4, 'ella conserva sus datos')

    assert.equal((await m.el.abrir(AHORA)).vista, 'sin-vinculo')
    assert.deepEqual(m.el.d, { estado: 'sin_vinculo', cierresPendientes: [] }, 'él no conserva nada de ella ni del vínculo')
  })
}

test('recorrido: el indicador de ella dice qué comparte y hasta cuándo lo ve él', async () => {
  const m = await mundoEmparejado()
  assert.equal(m.ella.indicador().hasta, null)
  await m.ella.abrir(AHORA)
  const indicador = m.ella.indicador()
  assert.deepEqual(indicador.compartes, ['fase', 'cuentaAtras'])
  // La emisión lleva solo el día (D2, parte 1): 30 días desde el inicio de ese día
  assert.equal(indicador.hasta, '2001-03-31T00:00:00.000Z')
  assert.equal(indicador.noActualizado, false)
})

test('recorrido: él cierra; ella lo ve en su siguiente envío y conserva sus datos', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(AHORA)
  await m.el.abrir(AHORA)
  assert.deepEqual(await m.el.cerrar(), { enviado: true })
  assert.deepEqual(m.el.d, { estado: 'sin_vinculo', cierresPendientes: [] })

  // Ella se entera al enviar, y envía como mucho una vez al día (D2, parte 1): hoy ya envió
  assert.deepEqual(await m.ella.abrir(AHORA), { enviado: false, yaEnviadoHoy: true })
  assert.equal(m.ella.d.estado, 'compartiendo', 'hasta su siguiente envío, no lo sabe')
  const manana = AHORA + 86_400_000
  assert.deepEqual(await m.ella.abrir(manana), { enviado: false, cerrado: true })
  // La fecha es la del sobre de mañana: se guarda antes de enviarlo, por si llegó a salir (peor caso)
  const hasta = '2001-04-01T00:00:00.000Z'
  assert.deepEqual(m.ella.d, { estado: 'sin_vinculo', vigenciaHasta: hasta }, 'ella pierde las claves del vínculo; solo guarda la fecha (RC-10)')
  assert.deepEqual(m.ella.indicador(AHORA), { cerrado: true, hasta }, '«pudo verlo como máximo hasta el {fecha}»')
  assert.equal(m.ella.indicador(Date.parse(hasta)), null, 'y deja de decirlo al pasar esa fecha')
  assert.equal(m.ella.datos.reglas.length, 4, 'y conserva sus datos')
})
