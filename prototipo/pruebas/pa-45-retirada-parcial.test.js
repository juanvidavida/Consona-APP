/**
 * PA-45 (AM-50, X-13). Ella deja de compartir el calendario y él acepta ese
 * sobre. El servidor intermediario devuelve después un sobre anterior que sí traía el calendario.
 * Resultado exigido: se descarta y el calendario no vuelve.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { aceptarSobre } from '../protocolo/lector.js'
import { AHORA, vinculo } from './ayudas.js'

test('PA-45: un sobre antiguo no reintroduce un alcance retirado', async () => {
  const v = await vinculo()
  const opciones = { referencia: v.referencia, publicaFirma: v.publicaFirma, ahoraMs: AHORA }
  const conCalendario = {
    franjaEdad: { franja: 'sintética' },
    calendario: { anteriores: [{ inicio: '2001-02-01', duracion: 5, referencia: false }], previstas: [] },
  }
  const sinCalendario = { franjaEdad: { franja: 'sintética' } }

  const antiguo = (await v.emisor.emitir({ alcances: conCalendario, ahora: AHORA })).sobre
  const nuevo = (await v.emisor.emitir({ alcances: sinCalendario, ahora: AHORA })).sobre

  const r1 = await aceptarSobre(v.lector, antiguo, opciones)
  assert.ok(r1.estado.contenido.alcances.calendario)
  const r2 = await aceptarSobre(r1.estado, nuevo, opciones)
  assert.equal(r2.estado.contenido.alcances.calendario, undefined, 'el calendario se borra al aceptar el sobre que ya no lo trae')

  const r3 = await aceptarSobre(r2.estado, antiguo, opciones)
  assert.deepEqual([r3.aceptado, r3.motivo], [false, 'repetido-o-antiguo'])
  assert.equal(r3.estado.contenido.alcances.calendario, undefined)
})
