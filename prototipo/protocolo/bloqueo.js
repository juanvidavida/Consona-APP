/**
 * Bloqueo entre pestañas para la app de ella (CON-030 §5.3, PA-46).
 *
 * Si la app está abierta en dos pestañas, las dos podrían emitir un sobre a la
 * vez con el mismo número y la misma clave. El bloqueo hace que se emitan de
 * uno en uno.
 *
 * En el navegador usa Web Locks (navigator.locks), que funciona entre pestañas
 * del mismo origen. Donde no existe, usa una cola en memoria, que solo ordena
 * dentro de la misma pestaña o proceso: sirve para las pruebas, no como
 * protección entre pestañas.
 *
 * Prototipo con datos sintéticos (CON-030_PLAN_PROTOTIPO.md). No habilita datos reales.
 */

/** Cola en memoria: cada tarea espera a que termine la anterior. */
export function crearColaLocal() {
  let ultima = Promise.resolve()
  return (tarea) => {
    const resultado = ultima.then(() => tarea())
    ultima = resultado.catch(() => {})
    return resultado
  }
}

/** Bloqueo con nombre: Web Locks si existe, si no, una cola local. */
export function crearBloqueo(nombre, { forzarLocal = false } = {}) {
  const locks = globalThis.navigator?.locks
  if (!forzarLocal && locks && typeof locks.request === 'function') {
    return (tarea) => locks.request(nombre, () => tarea())
  }
  return crearColaLocal()
}
