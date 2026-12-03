/**
 * Banco de dispositivos del prototipo de Consona (CON-030_PLAN_PROTOTIPO.md, fase 1).
 *
 * Comprueba en un móvil real lo que CON-030 da por supuesto: Web Crypto
 * (D-02), el tiempo de PBKDF2 (§7), la persistencia y la instalación (D-03),
 * la separación de orígenes (H-06), las passkeys y PRF (§8, D-14), la CSP
 * (§9.3) y la vista de apps abiertas (D-C).
 *
 * Versión 2 (03-12-2026), tras las pruebas en Android: botón de instalación
 * (CON-030 §4.2), tres formas de proteger el dato en la vista de apps y
 * marcas por modo para ver si el navegador y la app instalada comparten datos.
 *
 * Solo datos inventados. No hay ninguna llamada de red: la CSP lo impide
 * (connect-src 'none'). Los resultados solo salen si la persona los copia.
 */

import { aBase64url, aBytes, aleatorios, deBase64url, deUtf8, huella, utf8 } from './lib/codificacion.js'
import { ALGORITMOS, SAL_PRF, derivarClaveReposo, importarClavePublica, verificarAsercion } from './lib/webauthn.js'
import { borrar, borrarBase, guardar, leer } from './almacen.js'

const VERSION_BANCO = '2'
const ROL = document.body.dataset.rol
const MARCA_LOCAL = 'consona-banco-marca'

// ---------------------------------------------------------------------------
// Resultados: se guardan en IndexedDB para que sobrevivan a cerrar la app
// ---------------------------------------------------------------------------

let resultados = {
  banco: VERSION_BANCO,
  rol: ROL,
  origen: location.origin,
  instalada: [],
  instalacion: {},
  entorno: {},
  cifrado: [],
  pbkdf2: [],
  almacenamiento: [],
  passkey: { creacion: null, desbloqueos: [] },
  csp: [],
  manual: {},
}

async function cargarResultados() {
  const guardados = await leer('resultados')
  if (guardados && guardados.banco === VERSION_BANCO) resultados = { ...resultados, ...guardados }
}

async function anotar(cambio) {
  cambio(resultados)
  resultados.actualizado = new Date().toISOString()
  await guardar('resultados', resultados)
  pintarResultados()
}

function pintarResultados() {
  document.getElementById('t-resultados').value = JSON.stringify(resultados, null, 2)
}

// ---------------------------------------------------------------------------
// Utilidades de pantalla
// ---------------------------------------------------------------------------

function mostrar(id, lineas) {
  document.getElementById(id).textContent = lineas.join('\n')
}

const marca = (ok) => (ok ? '✓' : '✗')

/** Ejecuta una comprobación con el botón desactivado y captura cualquier error. */
function alPulsar(idBoton, accion) {
  const boton = document.getElementById(idBoton)
  boton.addEventListener('click', async () => {
    boton.disabled = true
    try {
      await accion()
    } catch (error) {
      console.error(error)
      alert(`Error inesperado: ${error?.name ?? ''} ${error?.message ?? error}`)
    } finally {
      boton.disabled = false
    }
  })
}

/** Ejecuta un paso y devuelve { ok, detalle } sin dejar escapar excepciones. */
async function paso(nombre, fn) {
  try {
    const detalle = await fn()
    return { paso: nombre, ok: true, detalle: detalle ?? '' }
  } catch (error) {
    return { paso: nombre, ok: false, detalle: `${error?.name ?? 'Error'}: ${error?.message ?? error}` }
  }
}

function estaInstalada() {
  return window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true
}

const modo = () => (estaInstalada() ? 'instalada' : 'navegador')

// ---------------------------------------------------------------------------
// 0. Instalar (CON-030 §4.2: botón visible en las dos apps)
// ---------------------------------------------------------------------------

let eventoInstalar = null
let paginaLista = false

// Se escucha desde el primer momento: Chrome puede ofrecer la instalación
// antes de que la página termine de arrancar.
window.addEventListener('beforeinstallprompt', (evento) => {
  evento.preventDefault()
  eventoInstalar = evento
  if (paginaLista) {
    anotar((r) => (r.instalacion.dialogoDisponible = true))
    pintarInstalar()
  }
})

function esIos() {
  return /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
}

function pintarInstalar() {
  const mensaje = document.getElementById('m-instalar')
  const boton = document.getElementById('b-instalar')
  const pasos = document.getElementById('pasos-ios')
  boton.hidden = true
  pasos.hidden = true
  if (estaInstalada()) {
    mensaje.textContent = '✓ Ya está abierta como app instalada.'
  } else if (eventoInstalar) {
    mensaje.textContent = 'El navegador permite instalarla desde aquí.'
    boton.textContent = 'Instalar'
    boton.hidden = false
  } else if (esIos()) {
    mensaje.textContent = 'En iPhone, Safari no deja instalar desde la página. Pulsa el botón para ver los pasos.'
    boton.textContent = 'Cómo instalarla'
    boton.hidden = false
  } else {
    mensaje.textContent = 'El navegador no ofrece la instalación desde la página (puede que ya esté instalada). Usa su menú: «Instalar aplicación» o «Añadir a pantalla de inicio».'
  }
}

function prepararInstalar() {
  paginaLista = true
  if (eventoInstalar) anotar((r) => (r.instalacion.dialogoDisponible = true))
  window.addEventListener('appinstalled', () => {
    eventoInstalar = null
    anotar((r) => (r.instalacion.instaladaDesdeLaPagina = true))
    pintarInstalar()
  })
  alPulsar('b-instalar', async () => {
    if (eventoInstalar) {
      await eventoInstalar.prompt()
      const { outcome } = await eventoInstalar.userChoice
      await anotar((r) => (r.instalacion.respuestaAlDialogo = outcome))
      eventoInstalar = null
      pintarInstalar()
    } else if (esIos()) {
      document.getElementById('pasos-ios').hidden = false
      await anotar((r) => (r.instalacion.pasosIosMostrados = true))
    }
  })
  pintarInstalar()
}

// ---------------------------------------------------------------------------
// 1. Entorno
// ---------------------------------------------------------------------------

async function comprobarEntorno() {
  const entorno = {
    navegador: navigator.userAgent,
    contextoSeguro: window.isSecureContext,
    instalada: estaInstalada(),
    webauthn: typeof window.PublicKeyCredential === 'function',
    webLocks: 'locks' in navigator,
  }
  if (entorno.webauthn) {
    entorno.autenticadorDelMovil = await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable().catch(() => null)
    if (typeof PublicKeyCredential.getClientCapabilities === 'function') {
      const capacidades = await PublicKeyCredential.getClientCapabilities().catch(() => null)
      entorno.capacidades = capacidades
    }
  }
  await anotar((r) => {
    r.entorno = entorno
    if (!r.instalada.includes(modo())) r.instalada.push(modo())
  })
  mostrar('r-entorno', [
    `Origen: ${location.origin}`,
    `Abierta como: ${entorno.instalada ? 'app instalada' : 'página del navegador'}`,
    `${marca(entorno.contextoSeguro)} Contexto seguro (HTTPS)`,
    `${marca(entorno.webauthn)} Passkeys (WebAuthn)`,
    `${marca(entorno.autenticadorDelMovil === true)} Desbloqueo del móvil disponible para passkeys`,
    entorno.capacidades
      ? `${marca(entorno.capacidades['extension:prf'] === true)} El navegador anuncia PRF`
      : '· El navegador no informa de sus capacidades (getClientCapabilities)',
    `${marca(entorno.webLocks)} Bloqueo entre pestañas (Web Locks)`,
    `Navegador: ${entorno.navegador}`,
  ])
}

// ---------------------------------------------------------------------------
// 2. Cifrado
// ---------------------------------------------------------------------------

async function comprobarCifrado() {
  const s = crypto.subtle
  const pasos = []

  // Claves guardadas en una sesión anterior: ¿se pueden seguir usando?
  const anteriores = await leer('claves-cifrado')
  if (anteriores) {
    pasos.push(
      await paso('Claves de una sesión anterior siguen funcionando', async () => {
        const firma = await s.sign('Ed25519', anteriores.firma.privateKey, utf8('prueba'))
        const ok = await s.verify('Ed25519', anteriores.firma.publicKey, firma, utf8('prueba'))
        if (!ok) throw new Error('La firma no verifica')
        const comun = await s.deriveBits({ name: 'X25519', public: anteriores.otraPublica }, anteriores.intercambio.privateKey, 256)
        if (aBytes(comun).length !== 32) throw new Error('Secreto de longitud inesperada')
        return `guardadas el ${anteriores.fecha}`
      }),
    )
  }

  let intercambio, otro, firma, claveAes
  pasos.push(
    await paso('X25519: crear claves y derivar un secreto común', async () => {
      intercambio = await s.generateKey({ name: 'X25519' }, false, ['deriveBits'])
      otro = await s.generateKey({ name: 'X25519' }, false, ['deriveBits'])
      const a = aBytes(await s.deriveBits({ name: 'X25519', public: otro.publicKey }, intercambio.privateKey, 256))
      const b = aBytes(await s.deriveBits({ name: 'X25519', public: intercambio.publicKey }, otro.privateKey, 256))
      if (aBase64url(a) !== aBase64url(b)) throw new Error('Los dos lados no obtienen el mismo secreto')
      return 'los dos lados coinciden'
    }),
  )
  pasos.push(
    await paso('Ed25519: firmar y verificar', async () => {
      firma = await s.generateKey({ name: 'Ed25519' }, false, ['sign', 'verify'])
      const f = await s.sign('Ed25519', firma.privateKey, utf8('sobre sintético'))
      if (!(await s.verify('Ed25519', firma.publicKey, f, utf8('sobre sintético')))) throw new Error('No verifica')
      if (await s.verify('Ed25519', firma.publicKey, f, utf8('sobre alterado'))) throw new Error('Verifica un mensaje alterado')
      return 'verifica y rechaza un mensaje alterado'
    }),
  )
  pasos.push(
    await paso('HKDF y AES-256-GCM: derivar una clave, cifrar y descifrar', async () => {
      const base = await s.importKey('raw', aleatorios(32), 'HKDF', false, ['deriveKey'])
      claveAes = await s.deriveKey(
        { name: 'HKDF', hash: 'SHA-256', salt: new Uint8Array(32), info: utf8('consona/v1/prueba') },
        base,
        { name: 'AES-GCM', length: 256 },
        false,
        ['encrypt', 'decrypt'],
      )
      const nonce = aleatorios(12)
      const cifrado = await s.encrypt({ name: 'AES-GCM', iv: nonce }, claveAes, utf8('registro sintético'))
      if (deUtf8(await s.decrypt({ name: 'AES-GCM', iv: nonce }, claveAes, cifrado)) !== 'registro sintético') {
        throw new Error('No se recupera el texto')
      }
      return 'ida y vuelta correcta'
    }),
  )
  pasos.push(
    await paso('Guardar claves no extraíbles en IndexedDB y leerlas', async () => {
      if (!intercambio || !firma || !claveAes) throw new Error('Faltan claves de los pasos anteriores')
      await guardar('claves-cifrado', {
        fecha: new Date().toISOString(),
        intercambio,
        otraPublica: otro.publicKey,
        firma,
        aes: claveAes,
      })
      const leidas = await leer('claves-cifrado')
      if (leidas.firma.privateKey.extractable) throw new Error('La clave privada se ha vuelto extraíble')
      await s.sign('Ed25519', leidas.firma.privateKey, utf8('uso tras leer'))
      return 'se guardan, siguen sin ser extraíbles y se pueden usar'
    }),
  )

  await anotar((r) => r.cifrado.push({ modo: modo(), fecha: new Date().toISOString(), pasos }))
  mostrar('r-cifrado', [
    ...pasos.map((p) => `${marca(p.ok)} ${p.paso}${p.detalle ? ` — ${p.detalle}` : ''}`),
    anteriores ? '' : 'Cierra la app, vuelve a abrirla y pulsa otra vez para probar las claves guardadas.',
  ])
}

// ---------------------------------------------------------------------------
// 3. PBKDF2
// ---------------------------------------------------------------------------

async function medirPbkdf2() {
  const ITERACIONES = 600_000
  const tiempos = []
  for (let i = 0; i < 3; i++) {
    const codigo = await crypto.subtle.importKey('raw', aleatorios(16), 'PBKDF2', false, ['deriveBits'])
    const inicio = performance.now()
    await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: aleatorios(16), iterations: ITERACIONES }, codigo, 256)
    tiempos.push(Math.round(performance.now() - inicio))
    mostrar('r-pbkdf2', [`Medición ${i + 1} de 3: ${tiempos.at(-1)} ms`])
  }
  const mediana = [...tiempos].sort((a, b) => a - b).at(1)
  await anotar((r) => r.pbkdf2.push({ modo: modo(), iteraciones: ITERACIONES, tiemposMs: tiempos, medianaMs: mediana }))
  mostrar('r-pbkdf2', [`Tiempos: ${tiempos.join(', ')} ms`, `Mediana: ${mediana} ms con ${ITERACIONES.toLocaleString('es')} iteraciones`])
}

// ---------------------------------------------------------------------------
// 4. Almacenamiento y orígenes
// ---------------------------------------------------------------------------

async function comprobarAlmacenamiento() {
  const lineas = []
  const dato = { modo: modo(), instalada: estaInstalada() }

  if (navigator.storage?.persist) {
    dato.persistenteAntes = await navigator.storage.persisted()
    dato.persistenteConcedida = await navigator.storage.persist()
    const estimacion = await navigator.storage.estimate()
    dato.cuotaMB = Math.round((estimacion.quota ?? 0) / 1e6)
    lineas.push(`${marca(dato.persistenteConcedida)} El navegador promete no borrar los datos (persist)`)
    lineas.push(`Cuota disponible: ${dato.cuotaMB} MB`)
  } else {
    lineas.push('✗ El navegador no ofrece almacenamiento persistente (navigator.storage.persist)')
  }

  // Marca del origen: la otra página de prueba no debe verla
  const marcaPropia = `${ROL} · ${new Date().toISOString()}`
  await guardar('marca-origen', marcaPropia)
  localStorage.setItem(MARCA_LOCAL, marcaPropia)

  // Marca por modo: si la app instalada ve la del navegador, comparten datos
  await guardar(`marca-${modo()}`, marcaPropia)
  const otroModo = modo() === 'instalada' ? 'navegador' : 'instalada'
  dato.marcaDelOtroModo = (await leer(`marca-${otroModo}`)) ?? null
  dato.marcaIndexedDB = await leer('marca-origen')
  dato.marcaLocalStorage = localStorage.getItem(MARCA_LOCAL)
  const ajena = [dato.marcaIndexedDB, dato.marcaLocalStorage].some((m) => m && !m.startsWith(`${ROL} ·`))
  dato.marcaAjena = ajena
  lineas.push(`Marca de este origen: «${marcaPropia}»`)
  lineas.push(`${marca(!ajena)} Este origen no ve marcas de la otra página de prueba`)
  const nombreOtro = otroModo === 'instalada' ? 'la app instalada' : 'la página del navegador'
  lineas.push(
    dato.marcaDelOtroModo
      ? `· Aquí se ve la marca de ${nombreOtro}: los dos comparten los datos.`
      : `· No hay marca de ${nombreOtro}. Si ya pulsaste este botón allí, no comparten los datos.`,
  )
  lineas.push('Abre ahora la otra página de prueba en este mismo móvil y pulsa este botón allí: no debe aparecer esta marca.')

  await anotar((r) => r.almacenamiento.push(dato))
  mostrar('r-almacenamiento', lineas)
}

// ---------------------------------------------------------------------------
// 5. Passkey y PRF
// ---------------------------------------------------------------------------

async function crearPasskey() {
  if (await leer('passkey')) {
    if (!confirm('Ya hay una passkey de prueba. ¿Crear otra? La anterior seguirá en el gestor de contraseñas hasta que la borres.')) return
  }
  const credencial = await navigator.credentials.create({
    publicKey: {
      challenge: aleatorios(32),
      rp: { name: 'Prueba Consona' },
      user: { id: aleatorios(16), name: 'prueba-consona-borrar', displayName: 'Prueba Consona · borrar al terminar' },
      pubKeyCredParams: [
        { type: 'public-key', alg: ALGORITMOS.ED25519 },
        { type: 'public-key', alg: ALGORITMOS.ES256 },
      ],
      authenticatorSelection: { residentKey: 'required', userVerification: 'required' },
      attestation: 'none',
      timeout: 120_000,
      extensions: { prf: { eval: { first: SAL_PRF } }, credProps: true },
    },
  })
  const respuesta = credencial.response
  const extensiones = credencial.getClientExtensionResults()
  const spki = typeof respuesta.getPublicKey === 'function' ? respuesta.getPublicKey() : null
  const algoritmo = typeof respuesta.getPublicKeyAlgorithm === 'function' ? respuesta.getPublicKeyAlgorithm() : null

  const passkey = {
    id: aBase64url(credencial.rawId),
    spki: spki ? aBase64url(spki) : null,
    algoritmo,
    creada: new Date().toISOString(),
  }
  await guardar('passkey', passkey)
  await borrar('registro-prf')

  const creacion = {
    modo: modo(),
    algoritmo: algoritmo === ALGORITMOS.ED25519 ? 'Ed25519' : algoritmo === ALGORITMOS.ES256 ? 'ES256' : String(algoritmo),
    clavePublicaDisponible: Boolean(spki),
    prfActivada: extensiones.prf?.enabled ?? null,
    prfEnLaCreacion: Boolean(extensiones.prf?.results?.first),
    credencialResidente: extensiones.credProps?.rk ?? null,
  }
  await anotar((r) => {
    r.passkey.creacion = creacion
    r.passkey.desbloqueos = []
  })
  mostrar('r-passkey', [
    '✓ Passkey creada',
    `Algoritmo: ${creacion.algoritmo}`,
    `${marca(creacion.clavePublicaDisponible)} La app recibe la clave pública para verificar en local`,
    `${marca(creacion.prfActivada === true)} PRF activada para esta passkey${creacion.prfActivada === null ? ' (el navegador no lo dice)' : ''}`,
    'Ahora pulsa «Desbloquear».',
  ])
}

async function desbloquear() {
  const passkey = await leer('passkey')
  if (!passkey) {
    mostrar('r-passkey', ['Primero crea la passkey de prueba.'])
    return
  }
  const desafio = aleatorios(32)
  const credencial = await navigator.credentials.get({
    publicKey: {
      challenge: desafio,
      rpId: location.hostname,
      allowCredentials: [{ type: 'public-key', id: deBase64url(passkey.id) }],
      userVerification: 'required',
      timeout: 120_000,
      extensions: { prf: { eval: { first: SAL_PRF } } },
    },
  })
  const respuesta = credencial.response
  const lineas = []
  const registro = { modo: modo(), fecha: new Date().toISOString() }

  // Verificación local completa (CON-030 §8)
  if (passkey.spki) {
    const clavePublica = await importarClavePublica(deBase64url(passkey.spki), passkey.algoritmo)
    const verificacion = await verificarAsercion({
      asercion: {
        idCredencial: aBytes(credencial.rawId),
        datosAutenticador: aBytes(respuesta.authenticatorData),
        datosCliente: aBytes(respuesta.clientDataJSON),
        firma: aBytes(respuesta.signature),
      },
      desafioEsperado: desafio,
      origenEsperado: location.origin,
      rpId: location.hostname,
      idCredencial: deBase64url(passkey.id),
      clavePublica,
      algoritmo: passkey.algoritmo,
    })
    registro.verificacion = verificacion
    lineas.push(
      verificacion.ok
        ? `✓ Firma, desafío, origen, sitio y verificación del usuario comprobados en local (contador ${verificacion.contador})`
        : `✗ La verificación local falla: ${verificacion.motivo}`,
    )
  } else {
    registro.verificacion = { ok: false, motivo: 'sin-clave-publica' }
    lineas.push('✗ No hay clave pública para verificar en local')
  }

  // PRF: clave de los datos derivada del desbloqueo (D-14)
  const salidaPrf = credencial.getClientExtensionResults().prf?.results?.first
  registro.prfDisponible = Boolean(salidaPrf)
  if (!salidaPrf) {
    lineas.push('✗ PRF no disponible en este desbloqueo: los datos no se pueden ligar al desbloqueo')
  } else {
    const huellaPrf = await huella(salidaPrf)
    const clave = await derivarClaveReposo(salidaPrf)
    const guardado = await leer('registro-prf')
    registro.huellaPrf = huellaPrf
    if (!guardado) {
      const nonce = aleatorios(12)
      const cifrado = await crypto.subtle.encrypt({ name: 'AES-GCM', iv: nonce }, clave, utf8('Registro sintético de prueba'))
      await guardar('registro-prf', { nonce, cifrado, huellaPrf, fecha: registro.fecha })
      registro.registroCifrado = true
      lineas.push(`✓ PRF disponible (huella ${huellaPrf}). Registro inventado cifrado con la clave del desbloqueo.`)
      lineas.push('Cierra la app, bloquea el móvil, vuelve y pulsa «Desbloquear» otra vez.')
    } else {
      registro.mismaHuella = guardado.huellaPrf === huellaPrf
      try {
        const claro = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: guardado.nonce }, clave, guardado.cifrado)
        registro.descifrado = deUtf8(claro) === 'Registro sintético de prueba'
      } catch {
        registro.descifrado = false
      }
      lineas.push(`${marca(registro.mismaHuella)} Misma huella de PRF que el ${guardado.fecha} (${huellaPrf})`)
      lineas.push(`${marca(registro.descifrado)} El registro cifrado en otro desbloqueo se descifra`)
    }
  }
  lineas.push('La clave derivada de PRF no se guarda: sin un nuevo desbloqueo, el registro no se puede leer.')

  await anotar((r) => r.passkey.desbloqueos.push(registro))
  mostrar('r-passkey', lineas)
}

async function borrarPasskey() {
  const passkey = await leer('passkey')
  const lineas = []
  if (passkey && typeof PublicKeyCredential.signalUnknownCredential === 'function') {
    try {
      await PublicKeyCredential.signalUnknownCredential({ rpId: location.hostname, credentialId: passkey.id })
      lineas.push('✓ Se ha pedido al gestor de contraseñas que borre la passkey de prueba.')
    } catch (error) {
      lineas.push(`✗ El navegador no ha aceptado la petición de borrado: ${error?.message ?? error}`)
    }
  } else if (passkey) {
    lineas.push('· Este navegador no puede pedir el borrado automático.')
  }
  await borrar('passkey')
  await borrar('registro-prf')
  lineas.push(
    'Comprueba que ya no está, y si sigue, bórrala a mano:',
    '· iPhone: app Contraseñas (o Ajustes > Contraseñas), busca «Prueba Consona».',
    '· Android: Ajustes > Google > Gestor de contraseñas, o el gestor que uses.',
  )
  mostrar('r-passkey', lineas)
}

// ---------------------------------------------------------------------------
// 6. CSP
// ---------------------------------------------------------------------------

async function comprobarCsp() {
  const violaciones = []
  const escuchar = (e) => violaciones.push({ directiva: e.effectiveDirective || e.violatedDirective, bloqueado: e.blockedURI })
  document.addEventListener('securitypolicyviolation', escuchar)

  let conexionBloqueada = false
  try {
    await fetch('https://example.com/consona-prueba-csp', { cache: 'no-store' })
  } catch {
    conexionBloqueada = true
  }

  const scriptBloqueado = await new Promise((resolver) => {
    const s = document.createElement('script')
    s.src = 'https://example.com/consona-prueba-csp.js'
    s.onload = () => resolver(false)
    s.onerror = () => resolver(true)
    document.head.append(s)
    setTimeout(() => resolver(true), 3000)
  })

  await new Promise((r) => setTimeout(r, 300))
  document.removeEventListener('securitypolicyviolation', escuchar)

  const dato = { modo: modo(), conexionBloqueada, scriptBloqueado, violaciones }
  await anotar((r) => r.csp.push(dato))
  const directivas = new Set(violaciones.map((v) => v.directiva))
  mostrar('r-csp', [
    `${marca(conexionBloqueada)} La conexión con otro servidor se bloquea${directivas.has('connect-src') ? ' (connect-src)' : ''}`,
    `${marca(scriptBloqueado)} El script de otro sitio no se carga${directivas.has('script-src-elem') || directivas.has('script-src') ? ' (script-src)' : ''}`,
    `Avisos de la política registrados: ${violaciones.length}`,
  ])
}

// ---------------------------------------------------------------------------
// 7 y 8. Observaciones manuales
// ---------------------------------------------------------------------------

let modoTapar = 'ninguno'
let temporizadorDato = null

/** Aplica la forma de proteger el dato elegida en la sección 7. */
function aplicarModoTapar() {
  const dato = document.getElementById('dato-sintetico')
  const botonVer = document.getElementById('b-ver-dato')
  clearTimeout(temporizadorDato)
  document.body.classList.remove('cubierto')
  const soloAlTocar = modoTapar === 'solo-al-tocar'
  dato.hidden = soloAlTocar
  botonVer.hidden = !soloAlTocar
}

function tapar() {
  if (modoTapar === 'segundo-plano' || modoTapar === 'perder-foco') document.body.classList.add('cubierto')
}

function destapar() {
  document.body.classList.remove('cubierto')
}

function prepararObservaciones() {
  for (const opcion of document.querySelectorAll('input[name="modo-tapar"]')) {
    opcion.addEventListener('change', () => {
      modoTapar = opcion.value
      aplicarModoTapar()
      anotar((r) => (r.manual.ultimoModoProbado = modoTapar))
    })
  }

  // Al pasar a segundo plano (versión 1): solo visibilitychange
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') tapar()
    else if (modoTapar !== 'perder-foco') destapar()
  })
  // Al perder el foco: blur y pagehide pueden llegar antes que visibilitychange
  window.addEventListener('blur', () => {
    if (modoTapar === 'perder-foco') tapar()
  })
  window.addEventListener('pagehide', () => {
    if (modoTapar === 'perder-foco') tapar()
  })
  window.addEventListener('focus', () => {
    if (modoTapar === 'perder-foco') destapar()
  })

  // Mostrarlo solo 5 segundos al tocarlo
  document.getElementById('b-ver-dato').addEventListener('click', () => {
    const dato = document.getElementById('dato-sintetico')
    dato.hidden = false
    clearTimeout(temporizadorDato)
    temporizadorDato = setTimeout(() => {
      if (modoTapar === 'solo-al-tocar') dato.hidden = true
    }, 5000)
  })

  const nombres = [
    'selector-ninguno',
    'selector-segundo-plano',
    'selector-perder-foco',
    'selector-solo-al-tocar-enseguida',
    'selector-solo-al-tocar-esperando',
    'sincronizada',
  ]
  for (const nombre of nombres) {
    for (const opcion of document.querySelectorAll(`input[name="${nombre}"]`)) {
      if (resultados.manual[nombre] === opcion.value) opcion.checked = true
      opcion.addEventListener('change', () => anotar((r) => (r.manual[nombre] = opcion.value)))
    }
  }
  aplicarModoTapar()
}

// ---------------------------------------------------------------------------
// 9. Resultados
// ---------------------------------------------------------------------------

async function copiar() {
  const texto = JSON.stringify(resultados, null, 2)
  const aviso = document.getElementById('m-copiado')
  try {
    await navigator.clipboard.writeText(texto)
    aviso.textContent = 'Copiado. Pégalo en un mensaje.'
  } catch {
    const area = document.getElementById('t-resultados')
    area.focus()
    area.select()
    aviso.textContent = 'No se ha podido copiar solo: el texto está seleccionado, cópialo a mano.'
  }
}

async function borrarTodo() {
  if (!confirm('¿Borrar todos los resultados y datos de prueba de esta página? La passkey hay que borrarla aparte.')) return
  localStorage.removeItem(MARCA_LOCAL)
  await borrarBase()
  location.reload()
}

// ---------------------------------------------------------------------------
// Arranque
// ---------------------------------------------------------------------------

async function iniciar() {
  await cargarResultados()
  pintarResultados()
  prepararObservaciones()
  prepararInstalar()
  alPulsar('b-cifrado', comprobarCifrado)
  alPulsar('b-pbkdf2', medirPbkdf2)
  alPulsar('b-almacenamiento', comprobarAlmacenamiento)
  alPulsar('b-crear', crearPasskey)
  alPulsar('b-desbloquear', desbloquear)
  alPulsar('b-borrar-passkey', borrarPasskey)
  alPulsar('b-csp', comprobarCsp)
  alPulsar('b-copiar', copiar)
  alPulsar('b-borrar-todo', borrarTodo)
  await comprobarEntorno()
}

iniciar().catch((error) => {
  console.error(error)
  mostrar('r-entorno', [`✗ No se ha podido iniciar: ${error?.message ?? error}`])
})
