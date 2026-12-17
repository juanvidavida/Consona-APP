/**
 * Ayudas para las pruebas: un emparejamiento y un vínculo completos entre la
 * app de ella y la de él, sin servidor intermediario (el servidor intermediario simulado llega en la fase 3).
 *
 * Solo datos sintéticos. Las fechas son de 2001 para que no se confundan con
 * fechas reales.
 */

import { aleatorios } from '../protocolo/codificacion.js'
import {
  LONGITUD_RANURA,
  codificarPublicas,
  completarEmparejamiento,
  crearParticipante,
  prepararCompromiso,
  verificarCompromiso,
} from '../protocolo/emparejamiento.js'
import { EmisorSobres } from '../protocolo/sobre.js'
import { estadoLectorInicial } from '../protocolo/lector.js'
import { crearColaLocal } from '../protocolo/bloqueo.js'

export const MS_DIA = 86_400_000
/** Un instante sintético de referencia. */
export const AHORA = Date.parse('2001-03-01T10:00:00Z')
export const HOY = '2001-03-01'

/** Emparejamiento completo: ella invita, él es la app invitada. */
export async function emparejar() {
  const ella = await crearParticipante('ella')
  const el = await crearParticipante('el')
  const ranura = aleatorios(LONGITUD_RANURA)

  const { compromiso, nonce, publicas: publicasEl } = await prepararCompromiso(el, ranura)
  const publicasElla = codificarPublicas(ella.publicas)
  const compromisoValido = await verificarCompromiso({ compromiso, ranura, publicasB: publicasEl, nonceB: nonce })

  const rElla = await completarEmparejamiento({ participante: ella, soyInvitante: true, ranura, publicasOtro: publicasEl, nonceB: nonce, compromiso })
  const rEl = await completarEmparejamiento({ participante: el, soyInvitante: false, ranura, publicasOtro: publicasElla, nonceB: nonce })
  return { ella, el, ranura, nonce, publicasElla, publicasEl, compromiso, compromisoValido, rElla, rEl }
}

/** Vínculo listo para enviar y recibir sobres. */
export async function vinculo() {
  const e = await emparejar()
  const referencia = e.rElla.claves.referenciaBuzon
  const emisor = new EmisorSobres({
    estado: { numero: 0, clave: e.rElla.claves.claveSobreInicial },
    referencia,
    privadaFirma: e.ella.privadas.firma,
    bloqueo: crearColaLocal(),
  })
  return {
    ...e,
    referencia,
    emisor,
    lector: estadoLectorInicial(e.rEl.claves.claveSobreInicial),
    // La clave pública de firma de ella, tal como la recibió él al emparejar
    publicaFirma: e.rEl.otro.firma,
  }
}

/** Alcances sintéticos mínimos para un sobre. */
export const ALCANCES_MINIMOS = Object.freeze({ fase: { dias: [{ fecha: '2001-03-01', fase: 'folicular', rotulo: 'normal' }] } })
