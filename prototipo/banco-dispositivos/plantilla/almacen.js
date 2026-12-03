/**
 * Almacén mínimo del banco de dispositivos: una base IndexedDB con pares
 * clave-valor. Guarda resultados, la passkey de prueba (solo su identificador
 * y su clave pública), registros cifrados inventados y claves no extraíbles.
 *
 * Nada de esto es un dato personal. Se borra con «Borrar todo lo de esta página».
 */

const BASE = 'consona-banco'
const ALMACEN = 'datos'

function abrir() {
  return new Promise((resolver, rechazar) => {
    const peticion = indexedDB.open(BASE, 1)
    peticion.onupgradeneeded = () => peticion.result.createObjectStore(ALMACEN)
    peticion.onsuccess = () => resolver(peticion.result)
    peticion.onerror = () => rechazar(peticion.error)
  })
}

async function operar(modo, accion) {
  const base = await abrir()
  try {
    return await new Promise((resolver, rechazar) => {
      const transaccion = base.transaction(ALMACEN, modo)
      const peticion = accion(transaccion.objectStore(ALMACEN))
      transaccion.oncomplete = () => resolver(peticion?.result)
      transaccion.onerror = () => rechazar(transaccion.error)
      transaccion.onabort = () => rechazar(transaccion.error)
    })
  } finally {
    base.close()
  }
}

export const leer = (clave) => operar('readonly', (a) => a.get(clave))
export const guardar = (clave, valor) => operar('readwrite', (a) => a.put(valor, clave))
export const borrar = (clave) => operar('readwrite', (a) => a.delete(clave))

export function borrarBase() {
  return new Promise((resolver, rechazar) => {
    const peticion = indexedDB.deleteDatabase(BASE)
    peticion.onsuccess = () => resolver()
    peticion.onerror = () => rechazar(peticion.error)
    peticion.onblocked = () => resolver()
  })
}
