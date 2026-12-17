/**
 * El cierre sin conexión (X-01).
 *
 * PA-40 (AM-43): ella deja de compartir sin red y la app se reinicia. Mientras
 * no hay red, solo quedan la referencia y la clave de cierre, y no sale ni se
 * acepta ningún sobre. Con red, el cierre se envía y, aceptado, también se borran.
 *
 * PA-49 (AM-43): ella cierra sin red y desinstala antes de reconectar. Su app no
 * prometió la entrega: mostró la fecha máxima. La app de él pasa al estado
 * neutro en la fecha de vigencia.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { AHORA, emparejarPorRele, mundo, mundoEmparejado, nuevaAppEl, nuevaAppElla } from './ayudas-rele.js'

test('PA-40: cierre sin red; tras «reiniciar», solo referencia y clave de cierre; con red, se envía', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(m.reloj.ahora)
  const hasta = m.ella.indicador().hasta

  m.malicioso.modos.inaccesible = true
  assert.deepEqual(await m.ella.dejarDeCompartir(), { enviado: false, hasta })
  assert.deepEqual(Object.keys(m.ella.d).sort(), ['estado', 'privadaCierre', 'referencia', 'vigenciaHasta'])
  assert.equal(m.ella.d.estado, 'cierre_pendiente')

  // «Reinicio»: una app nueva que carga lo guardado
  const reiniciada = await nuevaAppElla(m.red)
  reiniciada.d = m.ella.d
  reiniciada.datos = m.ella.datos
  assert.deepEqual(await reiniciada.abrir(m.reloj.ahora), { enviado: false, hasta }, 'sin red, sigue pendiente y no emite sobres')
  assert.equal(m.rele.buzones.values().next().value.ultimoNumero, 1, 'ningún sobre nuevo')

  m.malicioso.modos.inaccesible = false
  assert.deepEqual(await reiniciada.abrir(m.reloj.ahora), { enviado: true })
  assert.deepEqual(reiniciada.d, { estado: 'sin_vinculo', vigenciaHasta: hasta }, 'solo guarda la fecha para el indicador')
  assert.equal((await m.el.abrir(m.reloj.ahora)).vista, 'sin-vinculo', 'él ve el cierre y lo borra todo')
})

test('PA-49: cierre sin red y desinstalación; él pasa a neutro en la fecha de vigencia', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(m.reloj.ahora)
  await m.el.abrir(m.reloj.ahora)

  m.malicioso.modos.inaccesible = true
  const r = await m.ella.dejarDeCompartir()
  assert.equal(r.enviado, false)
  assert.ok(r.hasta, 'la app de ella muestra la fecha máxima, no promete la entrega')
  m.ella = null // desinstalada antes de reconectar
  m.malicioso.modos.inaccesible = false

  m.reloj.avanzar(29)
  assert.equal((await m.el.abrir(m.reloj.ahora)).vista, 'mostrando')
  m.reloj.avanzar(1)
  assert.equal((await m.el.abrir(m.reloj.ahora)).vista, 'neutro')
})

test('RC-14: él pide cerrar dos veces sin conexión; la segunda reintenta y, con red, el cierre llega', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(AHORA)
  await m.el.abrir(AHORA)
  m.malicioso.modos.inaccesible = true
  assert.deepEqual(await m.el.cerrar(), { enviado: false })
  assert.deepEqual(await m.el.cerrar(), { enviado: false }, 'antes lanzaba un error de transición')
  assert.equal(m.el.d.estado, 'cierre_pendiente')
  m.malicioso.modos.inaccesible = false
  assert.deepEqual(await m.el.cerrar(), { enviado: true })
  assert.equal(m.el.d.estado, 'sin_vinculo')
})

test('Indicador tras un cierre aceptado: ella sigue viendo hasta cuándo pudo verlo él (CON-030 §2.2, RC-10)', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(m.reloj.ahora)
  await m.el.abrir(m.reloj.ahora)
  const hasta = m.ella.indicador().hasta

  // El servidor intermediario acepta el cierre, pero sigue entregando el último sobre
  m.malicioso.modos.ocultarCierre = true
  assert.deepEqual(await m.ella.dejarDeCompartir(), { enviado: true })
  assert.deepEqual(m.ella.indicador(), { cerrado: true, hasta }, '«pudo verlo como máximo hasta el {fecha}»')
  assert.equal((await m.el.abrir(m.reloj.ahora)).vista, 'mostrando', 'él puede seguir viéndolo hasta esa fecha')

  // Pasada la fecha, ni él lo ve ni el indicador dice nada
  m.reloj.ahora = Date.parse(hasta)
  assert.equal(m.ella.indicador(), null)
  assert.equal((await m.el.abrir(m.reloj.ahora)).vista, 'neutro')
})

// --- Un vínculo a la vez (CON-030 §5.2) ---

test('Un vínculo a la vez: con el vínculo activo o un cierre pendiente no se empareja; «emparejar de nuevo» cierra antes', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(m.reloj.ahora)
  assert.throws(() => m.ella.nuevaSesion(), /primero hay que dejar de compartir/)

  // Sin conexión, el cierre queda pendiente y no se abre ninguna sesión
  m.malicioso.modos.inaccesible = true
  const hasta = m.ella.indicador().hasta
  assert.deepEqual(await m.ella.emparejarDeNuevo(), { enviado: false, hasta })
  assert.equal(m.ella.d.estado, 'cierre_pendiente')
  assert.throws(() => m.ella.nuevaSesion(), /terminando de cerrar el vínculo anterior/)
  assert.equal(m.ella.sesion, null)

  // Con conexión, el cierre llega y solo entonces se abre la sesión nueva
  m.malicioso.modos.inaccesible = false
  const { sesion } = await m.ella.emparejarDeNuevo()
  assert.ok(sesion)
  assert.equal(m.ella.d.estado, 'emparejando')
  assert.equal((await m.el.abrir(m.reloj.ahora)).vista, 'sin-vinculo', 'el vínculo anterior está cerrado')
})

test('Un vínculo a la vez: el indicador conserva hasta cuándo pudo verlo la pareja anterior, también tras emparejar de nuevo', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(m.reloj.ahora)
  await m.el.abrir(m.reloj.ahora)
  const hastaAnterior = m.ella.indicador().hasta

  // El servidor intermediario acepta el cierre, pero sigue entregando el último sobre al móvil anterior
  m.malicioso.modos.ocultarCierre = true
  assert.ok((await m.ella.emparejarDeNuevo()).sesion)
  assert.deepEqual(m.ella.indicador(), { cerrado: true, hasta: hastaAnterior }, 'durante el emparejamiento')

  // Emparejamiento nuevo con otro móvil de él
  m.ella.cancelarEmparejamiento()
  assert.deepEqual(m.ella.indicador(), { cerrado: true, hasta: hastaAnterior }, 'si se cancela')
  m.malicioso.modos.ocultarCierre = false
  const movilNuevo = await nuevaAppEl(m.red, () => m.reloj.ahora)
  await emparejarPorRele({ ella: m.ella, el: movilNuevo })
  assert.deepEqual(m.ella.indicador().anterior, { hasta: hastaAnterior }, '«Vínculo anterior: pudo verlo como máximo hasta el {fecha}»')

  // Pasada la fecha, ya no se menciona
  m.reloj.ahora = Date.parse(hastaAnterior)
  assert.equal(m.ella.indicador().anterior, undefined)
})

test('Un vínculo a la vez: una respuesta tardía del vínculo anterior no afecta al nuevo', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(m.reloj.ahora)

  // Red lenta: el siguiente envío de ella se queda en camino hasta que se suelta
  const redReal = m.ella.red
  let soltar
  const puerta = new Promise((r) => (soltar = r))
  let retenido = false
  m.ella.red = async (op, campos) => {
    if (op === 'put_envelope' && !retenido) {
      retenido = true
      await puerta
    }
    return redReal(op, campos)
  }
  // Un sobre al día (D2, parte 1): el envío lento es el de mañana
  m.reloj.avanzar(1)
  const aperturaLenta = m.ella.abrir(m.reloj.ahora)
  // Con límite: si el envío no llegara a salir, la prueba falla en lugar de quedarse esperando
  for (let i = 0; !retenido && i < 1000; i++) await new Promise((r) => setTimeout(r, 0))
  assert.ok(retenido, 'el envío llegó a salir hacia la red')

  // Mientras tanto, ella cierra y se empareja con otro móvil de él
  assert.deepEqual(await m.ella.dejarDeCompartir(), { enviado: true })
  const movilNuevo = await nuevaAppEl(m.red, () => m.reloj.ahora)
  await emparejarPorRele({ ella: m.ella, el: movilNuevo })
  const referenciaNueva = m.ella.d.referencia

  // Llega el envío antiguo: el servidor intermediario responde que aquel buzón está cerrado
  soltar()
  await aperturaLenta
  assert.equal(m.ella.d.estado, 'compartiendo', 'el vínculo nuevo sigue activo')
  assert.deepEqual(m.ella.d.referencia, referenciaNueva)
  assert.equal(m.ella.d.ultimoEnvioFallido, false)
})

test('Un vínculo nuevo empieza sin compartir nada: ella vuelve a elegir, con passkey (CON-030 §5.2)', async () => {
  const m = await mundoEmparejado() // comparte fase y cuenta atrás
  await m.ella.abrir(m.reloj.ahora)
  assert.deepEqual(await m.ella.dejarDeCompartir(), { enviado: true })
  assert.deepEqual(m.ella.datos.compartidos, {}, 'al cerrar, su elección se borra')
  assert.ok(m.ella.datos.reglas.length > 0, 'sus datos siguen en su móvil')

  const movilNuevo = await nuevaAppEl(m.red, () => m.reloj.ahora)
  await emparejarPorRele({ ella: m.ella, el: movilNuevo })
  await m.ella.abrir(m.reloj.ahora)
  assert.deepEqual(m.ella.indicador().compartes, [])
  const vista = await movilNuevo.abrir(m.reloj.ahora)
  assert.deepEqual(Object.keys(vista.alcances ?? {}), [], 'la pareja nueva no recibe lo que se compartía con la anterior')

  // Solo cuando ella lo elige de nuevo, con passkey, empieza a compartir; va en el sobre de mañana
  await m.ella.compartir({ compartidos: { fase: true } })
  m.reloj.avanzar(1)
  await m.ella.abrir(m.reloj.ahora)
  assert.deepEqual(Object.keys((await movilNuevo.abrir(m.reloj.ahora)).alcances), ['fase'])
})

// --- Sin buzones huérfanos (revisión del 08-12) ---

/** Lleva las dos apps hasta justo antes de completar el vínculo. */
async function hastaVerificado(m) {
  const sElla = m.ella.nuevaSesion()
  const sEl = m.el.nuevaSesion()
  await sEl.unirse(await sElla.invitar())
  await sElla.avanzar()
  await sEl.avanzar()
  await sElla.avanzar()
  await m.ella.confirmarCodigo()
  await sEl.confirmar()
  await sElla.verificarOtro()
  await sEl.verificarOtro()
}

test('Sin buzón huérfano: si ella cancela mientras se crea el buzón, su app lo cierra y la de él lo borra todo', async () => {
  const m = await mundo()
  await hastaVerificado(m)
  const red = m.ella.red
  m.ella.red = async (op, campos) => {
    const r = await red(op, campos)
    if (op === 'crear_buzon') m.ella.cancelarEmparejamiento()
    return r
  }
  await assert.rejects(m.ella.completarVinculo(), /se canceló/)
  assert.equal(m.ella.d.estado, 'sin_vinculo')
  const [buzon] = m.rele.buzones.values()
  assert.notEqual(buzon.diaCierre, null, 'el buzón recién creado queda cerrado')

  await m.el.completarVinculo()
  await m.el.abrir(m.reloj.ahora)
  assert.equal(m.el.d.estado, 'sin_vinculo', 'la app de él ve el cierre y lo borra todo')
})

test('Sin buzón huérfano: «dejar de compartir» durante un emparejamiento lo cancela, y no se crea ningún buzón', async () => {
  const m = await mundo()
  await hastaVerificado(m)
  assert.deepEqual(await m.ella.dejarDeCompartir(), { cancelado: true })
  assert.equal(m.ella.d.estado, 'sin_vinculo')
  await assert.rejects(m.ella.completarVinculo(), /no está verificado/)
  assert.equal(m.rele.buzones.size, 0)
})

// --- Respuestas ilegibles (revisión del 08-12) ---

test('Una respuesta ilegible al cierre cuenta como fallo de red: no interrumpe la apertura y el cierre se reintenta, en las dos apps', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(m.reloj.ahora)
  m.malicioso.modos.ilegibles.add('close')

  // Ella: deja de compartir, el servidor intermediario responde algo ilegible
  const hasta = m.ella.indicador().hasta
  assert.deepEqual(await m.ella.dejarDeCompartir(), { enviado: false, hasta })
  assert.deepEqual(await m.ella.abrir(m.reloj.ahora), { enviado: false, hasta }, 'abrir no lanza: sigue pendiente')
  assert.equal(m.ella.d.estado, 'cierre_pendiente')

  // Él, con su propio cierre pendiente
  const m2 = await mundoEmparejado()
  await m2.ella.abrir(m2.reloj.ahora)
  await m2.el.abrir(m2.reloj.ahora)
  m2.malicioso.modos.ilegibles.add('close')
  await m2.el.cerrar()
  await m2.el.abrir(m2.reloj.ahora)
  assert.equal(m2.el.d.estado, 'cierre_pendiente', 'abrir no lanza: sigue pendiente')

  // Cuando el servidor intermediario responde bien, los dos cierres llegan
  m.malicioso.modos.ilegibles.clear()
  m2.malicioso.modos.ilegibles.clear()
  assert.deepEqual(await m.ella.abrir(m.reloj.ahora), { enviado: true })
  assert.equal(m.ella.d.estado, 'sin_vinculo')
  await m2.el.abrir(m2.reloj.ahora)
  assert.equal(m2.el.d.estado, 'sin_vinculo')
})

test('Una respuesta ilegible a la consulta de él no interrumpe su apertura: sigue viendo el último sobre vigente', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(m.reloj.ahora)
  assert.equal((await m.el.abrir(m.reloj.ahora)).vista, 'mostrando')
  m.malicioso.modos.ilegibles.add('get_envelope')
  assert.equal((await m.el.abrir(m.reloj.ahora)).vista, 'mostrando')
})
