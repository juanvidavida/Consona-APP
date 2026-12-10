/**
 * Copia de seguridad y móvil nuevo (D-10).
 *
 * PA-06 (AM-30): la copia de él no contiene nada de ella ni del vínculo; tras
 * restaurarla, la app no puede consultar ningún buzón.
 * PA-25 (AM-46): él empareja de nuevo desde otro móvil; el vínculo antiguo
 * queda cerrado y el móvil antiguo lo borra todo al abrirse.
 * PA-32 (AM-44): ella pierde el móvil y restaura su copia en otro: no comparte
 * nada; tras emparejar de nuevo, sus borrados llegan a él.
 * PA-41 (AM-44): copia hecha compartiendo calendario e historial, que después
 * dejó de compartir: al restaurarla no hay ningún consentimiento activo.
 * PA-42 (AM-44): la misma copia, restaurada dos veces: ningún vínculo se
 * reutiliza; cada emparejamiento tiene claves y referencia propias.
 * PA-47 (AM-46): con las claves del vínculo antiguo no se descifran los sobres del nuevo.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { aHex, deBase64url } from '../protocolo/codificacion.js'
import { abrirCopia, generarCodigo } from '../protocolo/copia.js'
import { descifrarSobre } from '../protocolo/sobre.js'
import { AHORA, emparejarPorRele, mundoEmparejado, nuevaAppEl, nuevaAppElla, reglasSinteticas } from './ayudas-rele.js'

test('PA-06: la copia de él solo lleva sus ajustes, y restaurarla no da acceso a nada', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(AHORA)
  await m.el.abrir(AHORA)
  const codigo = generarCodigo()
  const copia = await m.el.crearCopia({ codigo, ahora: AHORA })
  assert.deepEqual((await abrirCopia(copia, codigo)).datos, { ajustes: {} })

  const restaurada = await nuevaAppEl(m.red)
  await restaurada.restaurarCopia(copia, codigo)
  assert.equal((await restaurada.abrir(AHORA)).vista, 'sin-vinculo')
  assert.equal(restaurada.d.referencia, undefined)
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

test('PA-32: ella restaura su copia en otro móvil; no comparte nada; tras emparejar, sus borrados llegan', async () => {
  const m = await mundoEmparejado()
  await m.ella.abrir(AHORA)
  const codigo = generarCodigo()
  const copia = await m.ella.crearCopia({ codigo, ahora: AHORA })

  const nueva = await nuevaAppElla(m.red) // el móvil perdido ya no está
  await nueva.restaurarCopia(copia, codigo)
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

  await nueva.borrarRegla(borrada)
  await nueva.abrir(AHORA)
  await elNuevo.abrir(AHORA)
  assert.equal(JSON.stringify(elNuevo.d.lector.contenido.alcances).includes(borrada), false, 'el borrado llega')
})

test('PA-41: una copia hecha compartiendo calendario no reactiva ese permiso al restaurarla', async () => {
  const m = await mundoEmparejado()
  await m.ella.compartir({ compartidos: { fase: true, calendario: true } })
  const codigo = generarCodigo()
  const copia = await m.ella.crearCopia({ codigo, ahora: AHORA })
  await m.ella.compartir({ compartidos: { fase: true } })

  const restaurada = await nuevaAppElla(m.red)
  await restaurada.restaurarCopia(copia, codigo)
  assert.deepEqual(restaurada.datos.compartidos, {})
  assert.equal(restaurada.indicador(), null, 'no comparte nada')
})

test('PA-42: la misma copia restaurada dos veces no reutiliza ningún vínculo', async () => {
  const m = await mundoEmparejado()
  const codigo = generarCodigo()
  const copia = await m.ella.crearCopia({ codigo, ahora: AHORA })

  const referencias = []
  for (let i = 0; i < 2; i++) {
    const ella = await nuevaAppElla(m.red)
    await ella.restaurarCopia(copia, codigo)
    await emparejarPorRele({ ella, el: await nuevaAppEl(m.red) })
    assert.equal(ella.d.emisor.numero, 0, 'el número empieza de cero')
    referencias.push(aHex(ella.d.referencia))
  }
  referencias.push(aHex(m.ella.d.referencia))
  assert.equal(new Set(referencias).size, 3, 'tres vínculos, tres referencias')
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
