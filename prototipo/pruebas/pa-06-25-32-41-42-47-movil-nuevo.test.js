/**
 * Móvil nuevo (D-10). Sin copia de seguridad desde el 10-12 (D3b): PA-41 y PA-42,
 * que probaban la copia, se retiran.
 *
 * PA-06 (AM-30): una app de él nueva no tiene nada de ella ni del vínculo, y no
 * puede consultar ningún buzón.
 * PA-25 (AM-46): él empareja de nuevo desde otro móvil; el vínculo antiguo
 * queda cerrado y el móvil antiguo lo borra todo al abrirse.
 * PA-32 (AM-44): ella pierde el móvil y empieza en otro, volviendo a apuntar su
 * última regla: no comparte nada; tras emparejar de nuevo, sus borrados llegan a él.
 * PA-47 (AM-46): con las claves del vínculo antiguo no se descifran los sobres del nuevo.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { deBase64url } from '../protocolo/codificacion.js'
import { descifrarSobre } from '../protocolo/sobre.js'
import { AHORA, emparejarPorRele, mundoEmparejado, nuevaAppEl, nuevaAppElla, reglasSinteticas } from './ayudas-rele.js'

test('PA-06: una app de él nueva no tiene nada de ella ni del vínculo, ni puede consultar ningún buzón', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(AHORA)
  await m.el.abrir(AHORA)

  const nueva = await nuevaAppEl(m.red)
  assert.equal((await nueva.abrir(AHORA)).vista, 'sin-vinculo')
  assert.equal(nueva.d.referencia, undefined)
})

test('PA-25: tras emparejar desde un móvil nuevo, el antiguo ve el cierre y lo borra todo', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(AHORA)
  assert.equal((await m.el.abrir(AHORA)).vista, 'mostrando')

  // Un vínculo a la vez (§5.2): ella cierra el actual antes de emparejar con el móvil nuevo
  const movilNuevo = await nuevaAppEl(m.red)
  assert.deepEqual(await m.ella.dejarDeCompartir(), { enviado: true })
  await emparejarPorRele({ ella: m.ella, el: movilNuevo })

  assert.equal((await m.el.abrir(AHORA)).vista, 'sin-vinculo')
  assert.deepEqual(m.el.d, { estado: 'sin_vinculo', cierresPendientes: [] })
})

test('PA-32: ella empieza en otro móvil y vuelve a apuntar sus reglas; no comparte nada; tras emparejar, sus borrados llegan', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(AHORA)

  const nueva = await nuevaAppElla(m.red) // el móvil perdido ya no está, y no hay copia (D3b)
  for (const regla of m.ella.datos.reglas) await nueva.registrarRegla(regla)
  assert.equal(nueva.d.estado, 'sin_vinculo')
  assert.deepEqual(nueva.datos.compartidos, {})
  assert.equal(await nueva.abrir(AHORA), null, 'no envía nada')

  const elNuevo = await nuevaAppEl(m.red)
  await emparejarPorRele({ ella: nueva, el: elNuevo })
  await nueva.compartir({ compartidos: { calendario: true } })
  await nueva.abrir(AHORA)
  await elNuevo.abrir(AHORA)
  const borrada = nueva.datos.reglas.at(-1).inicio
  assert.ok(JSON.stringify(elNuevo.d.lector.contenido.alcances).includes(borrada))

  // Un sobre al día (D2, parte 1): el borrado va en el de mañana
  await nueva.borrarRegla(borrada)
  assert.deepEqual(await nueva.abrir(AHORA), { enviado: false, yaEnviadoHoy: true })
  const manana = AHORA + 86_400_000
  await nueva.abrir(manana)
  await elNuevo.abrir(manana)
  assert.equal(JSON.stringify(elNuevo.d.lector.contenido.alcances).includes(borrada), false, 'el borrado llega')
})

test('PA-47: las claves del vínculo antiguo no descifran los sobres del nuevo', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(AHORA)
  await m.el.abrir(AHORA)
  const claveAntigua = m.el.d.lector.clave
  const referenciaAntigua = m.el.d.referencia

  const elNuevo = await nuevaAppEl(m.red)
  await m.ella.dejarDeCompartir()
  await emparejarPorRele({ ella: m.ella, el: elNuevo })
  await m.ella.compartir({ reglas: reglasSinteticas(), compartidos: { fase: true } })
  await m.ella.abrir(AHORA)
  const r = await m.red('get_envelope', { referencia: elNuevo.d.referencia, lectura: elNuevo.d.secretoLectura })
  const sobreNuevo = deBase64url(r.sobre)

  await assert.rejects(descifrarSobre({ sobre: sobreNuevo, referencia: elNuevo.d.referencia, claveSobre: claveAntigua }))
  await assert.rejects(descifrarSobre({ sobre: sobreNuevo, referencia: referenciaAntigua, claveSobre: claveAntigua }))
})
