# Prototipo técnico del envío cifrado de la app de ella a la de él (modelo E)

Hay dos apps, una para cada persona. Los datos de ella (las fechas de su regla) solo se guardan en su móvil. Al de él solo llega el resultado de lo que ella decide compartir, cifrado de extremo a extremo, a través de un servidor intermediario que no puede leerlo. Los documentos internos llaman a este diseño «modelo E».

Código del protocolo que describe [CON-030](../docs/security/CON-030_ARQUITECTURA_PRIMERA_VERSION.md), con las pruebas del [modelo de amenazas](../docs/security/CON-015_MODELO_DE_AMENAZAS.md) (CON-015) y de la [matriz de CON-007](../docs/security/CON-007_MATRIZ_DE_PRUEBAS.md). Sigue el [plan del prototipo](../docs/security/CON-030_PLAN_PROTOTIPO.md). Seguimiento en JUA-65; la revisión independiente, en JUA-64.

> **Terminología.** Desde el 09-12-2026 los documentos dicen «servidor intermediario» donde antes decían «relé» (traducción literal de *relay*). Los nombres del código no cambian: `rele-simulado/`, `Rele`, `ReleMalicioso`.

> **Prototipo con datos sintéticos.** No habilita datos reales, servidor intermediario desplegado ni piloto. No está integrado en las apps de Consona, y no se integra hasta la puerta 3 de la [ruta crítica](../docs/governance/ruta-critica-modelo-e.md).

> **Para quien revise.** El diseño, el código y las pruebas los escribe el mismo equipo. Que las pruebas pasen no demuestra que el diseño sea seguro: muestra que el código hace lo que el diseño dice. Por eso hace falta que lo revise alguien de fuera del equipo.
>
> Qué se pide y en qué orden leerlo, en el [encargo de la revisión](../docs/security/JUA-64_ENCARGO_REVISION_INDEPENDIENTE.md). Qué afirma el diseño, garantía por garantía, en las [garantías declaradas](../docs/security/CON-030_GARANTIAS_DECLARADAS.md). Lo que ya se encontró al revisar este código, en la [revisión del código del 04-12](../docs/security/CON-015_REVISION_CODIGO_2026-12-04.md).

## Por dónde empezar

Unas 3 200 líneas de protocolo, servidor intermediario simulado y apps simuladas, sin dependencias, y unas 5 400 de pruebas. Aparte, el laboratorio, las dos demostraciones y el contenido educativo, que no hace falta leer para revisar el protocolo. Orden de lectura recomendado:

1. **CON-030, apartados 5 a 8 y 10**, con el **§5.5**, que recoge lo que el código ha concretado o corregido del documento.
2. [`protocolo/emparejamiento.js`](./protocolo/emparejamiento.js): registro, compromiso, código de 6 cifras y prueba de posesión. Es donde más pesa la revisión criptográfica (preguntas 1 y 2 del paquete de JUA-64).
3. [`protocolo/claves.js`](./protocolo/claves.js) y [`protocolo/sobre.js`](./protocolo/sobre.js): derivación, cadena de claves, formato y firma del sobre.
4. [`protocolo/lector.js`](./protocolo/lector.js) y [`protocolo/vigencia.js`](./protocolo/vigencia.js): qué acepta la app de él y cuándo deja de mostrar nada.
5. [`rele-simulado/rele.js`](./rele-simulado/rele.js) y [`rele-simulado/esquema.js`](./rele-simulado/esquema.js): lo que el servidor intermediario guarda y comprueba, y nada más. [`rele-simulado/publicacion.js`](./rele-simulado/publicacion.js): la hora a la que publica los sobres, las 01:01 peninsulares.
6. [`apps-simuladas/`](./apps-simuladas/): las dos apps, con el cierre pendiente y la passkey. Sin copia de seguridad desde el 10-12 (D3b).
7. [`pruebas/generativas.test.js`](./pruebas/generativas.test.js): los invariantes que se comprueban con secuencias al azar.

## Verlo funcionar: el laboratorio

Solo hace falta Node 24 o posterior, sin instalar dependencias. Desde la carpeta del proyecto (con `git clone` o con **Code → Download ZIP** en GitHub):

```
node prototipo/laboratorio/servir.mjs     # o npm run laboratorio; abre http://localhost:4310
```

El [laboratorio](./laboratorio/) es una página que hace funcionar este mismo código en el navegador, sin reescribir nada del protocolo. Muestra lado a lado:

* **la app de ella:** su indicador, sus datos y lo que guarda del vínculo;
* **el servidor intermediario:** lo único que guarda, un buzón con bytes cifrados de tamaño fijo;
* **la app de él:** lo que vería en pantalla, el motivo con el que acepta o descarta cada sobre y lo que guarda.

Se puede emparejar, compartir, dejar de compartir, cerrar, pasar días, atrasar el reloj de él y hacer que el servidor intermediario se porte mal. Cinco **guiones** muestran un caso de principio a fin; `?guion=N` (del 1 al 5) abre la página ejecutando uno, útil para enlazarlo. Un registro anota cada mensaje.

Usa datos sintéticos de 2001 y la passkey sintética de las pruebas, y no guarda nada al cerrar la página. Hace falta un navegador reciente con X25519 y Ed25519 en Web Crypto. La lógica está en [`laboratorio/escenario.js`](./laboratorio/escenario.js) y la prueba [`laboratorio.test.js`](./pruebas/laboratorio.test.js) ejecuta sus guiones, para que no se desvíe del protocolo.

## La app de él, como la vería él: la demostración

Con el mismo servidor, en http://localhost:4310/prototipo/demo-el/. La [demostración](./demo-el/) monta el laboratorio y dibuja solo la app de él: la bienvenida en cuatro pasos, «Hoy» con la rueda, la cuenta atrás y las tarjetas de la fase, «Comprender» (Cómo funciona, las cuatro pantallas de fase, «Antes de la regla» y sus fuentes), el calendario, Control de datos, la pantalla bloqueada, el estado neutro y el emparejamiento. Un panel plegable hace de ella: elegir qué comparte, apuntar una regla (también «solo para mí», V-10), dejar que caduque (V-08), dejar de compartir y pasar días. Empieza con un ejemplo en la fase lútea; «Empezar de cero» lleva a la bienvenida.

Lo que se muestra sale de [`demo-el/presentacion.js`](./demo-el/presentacion.js), con los textos de la previsión (home-prevision v0.1.6: pasada la ventana sin una fecha nueva, sin estimación y con contenido general de las fases) y de V-11. Los textos que no tienen documento aprobado están marcados en el código como «texto de la demostración». Solo deduce la duración del ciclo para dibujar la rueda, a partir de las fases que recibe, como podría hacerlo él (CON-030 §2.1). La prueba es [`demo-el.test.js`](./pruebas/demo-el.test.js). El contenido educativo está aparte, en [`contenido/`](./contenido/) (más abajo). Misma paleta que las maquetas v3 y tipografía del sistema; no sustituye a la app de `src/`.

## La app de ella, como la vería ella: la demostración

Con el mismo servidor, en http://localhost:4310/prototipo/demo-ella/. La [demostración](./demo-ella/) dibuja solo Consona Ella, la app de ella: bienvenida (A.0), invitación con el código de 8 caracteres y comprobación del código de 6 cifras, consentimiento con la promesa y su «Más información» plegado (CON-033 §4.3) y por alcances sin nada marcado y con lo que él puede deducir de cada uno (0.2, CON-030 §2.1), la vista «así lo verá tu pareja», el aviso antes de retirar algo (V-12), sus reglas con «solo para mí» (V-10) y el aviso antes de borrar una, que cambia según lo que él pueda tener, sus duraciones habituales con de dónde sale cada duración de su estimación (CON-033 §6), las sugerencias dentro de la app (SUG-01 a SUG-05), el indicador permanente, los cambios recientes, las dos formas de dejar de compartir (V-08) y la ayuda (A.3) con la salida rápida y «borrar todo». Un panel plegable hace de él (escribir el código, confirmarlo, abrir su app, cerrar el vínculo) y maneja el tiempo y la conexión. Empieza de cero; el panel lleva también a un ejemplo ya emparejado.

Lo que se muestra sale de [`demo-ella/presentacion.js`](./demo-ella/presentacion.js). La vista de lo que ve él usa las mismas piezas que la demostración de él ([`demo-el/vistas.js`](./demo-el/vistas.js)). Los textos aprobados se comprueban letra por letra contra CON-030, CON-013, la especificación del consentimiento (CON-033) y las sugerencias v0.1.1; los que no tienen documento están marcados como «texto de la demostración». La prueba es [`demo-ella.test.js`](./pruebas/demo-ella.test.js). Solo en castellano: el catalán espera a JUA-66.

## El contenido educativo, común a las dos demostraciones

La bienvenida, «Cómo funciona», las tarjetas, las cuatro pantallas de «Comprender» y «Antes de la regla» están en [`contenido/contenido.js`](./contenido/contenido.js), **generado** desde `docs/education/` por [`scripts/contenido/generar.mjs`](../scripts/contenido/generar.mjs): no se edita a mano. [`contenido/lectura.js`](./contenido/lectura.js) lo dibuja, igual en las dos apps: en la de él es «Comprender»; en la de ella, «Ver todo lo que lee tu pareja» (BIE-06), en solo lectura y sin desbloquear, porque no hay datos.

Al publicar una versión nueva de un documento, se cambia su nombre en el generador y se ejecuta `node scripts/contenido/generar.mjs`. La prueba [`contenido.test.js`](./pruebas/contenido.test.js) falla si el módulo no está al día, si no usa la última versión o si sobra o falta una línea respecto al documento.

## Ejecutar las pruebas

```
npm ci
npm run test:protocolo
npm run test:cobertura   # las mismas, con informe de cobertura
```

Hace falta Node 24 o posterior. Son 363 pruebas y tardan unos segundos, sin red ni datos externos. Se ejecutan en cada PR (`.github/workflows/pruebas.yml`), que falla si la cobertura baja de 95 % de líneas, 85 % de ramas o 95 % de funciones. El 29-12 estaba en 99,3 %, 93,5 % y 99,2 %. Además, CodeQL analiza el código en cada PR y cada lunes (`.github/workflows/codeql.yml`).

## Estado

| Fase | Qué | Estado |
|---|---|---|
| 1 | [Banco de dispositivos](./banco-dispositivos/README.md) y verificación local de passkeys | Probado el 03-12 en Android, iPhone y Mac ([resultados](./banco-dispositivos/resultados/README.md)) |
| 2 | Núcleo del protocolo: emparejamiento, claves, sobre, vigencia, pruebas de posesión | Hecho el 04-12 |
| 3 | Servidor intermediario simulado y recorrido completo | Hecho el 04-12 |
| 4 | Cierre, copia, estados y pruebas generativas | Hecho el 04-12 |
| 5 | Entrega para la revisión: esta guía y el paquete de JUA-64 | Hecho el 04-12 |
| — | [Revisión del código](../docs/security/CON-015_REVISION_CODIGO_2026-12-04.md), cobertura mínima y CodeQL | Hecho el 04-12: RC-01 a RC-10 y RC-14 corregidos o aplicados |
| — | [Laboratorio del protocolo](./laboratorio/) | Hecho el 04-12 |

## Del diseño al código

| CON-030 | Archivo | Pruebas |
|---|---|---|
| §5.1 Inventario y derivación de claves (HKDF con etiqueta por uso) | [`protocolo/claves.js`](./protocolo/claves.js) | [`claves.test.js`](./pruebas/claves.test.js) |
| §5.2 Emparejamiento: registro, compromiso, código de 6 cifras, prueba de posesión, límite de intentos | [`protocolo/emparejamiento.js`](./protocolo/emparejamiento.js) | [`emparejamiento.test.js`](./pruebas/emparejamiento.test.js), PA-01, PA-02, PA-38, PA-50 |
| §5.2 Código de invitación: la ranura de 40 bits en 8 caracteres de base 32 de Crockford (14-12) | [`protocolo/codigo-invitacion.js`](./protocolo/codigo-invitacion.js) | [`codigo-invitacion.test.js`](./pruebas/codigo-invitacion.test.js), PA-04 |
| §5.3 Sobre: formato fijo, cifrado, firma, cadena de claves, número | [`protocolo/sobre.js`](./protocolo/sobre.js) | PA-07, PA-08, PA-10, PA-46, PA-50 |
| §5.3, §6.2 Vigencia de 30 días, fecha más alta vista y coherencia de fechas (D-11, H-03, RC-05, RC-06) | [`protocolo/vigencia.js`](./protocolo/vigencia.js) | [`vigencia-y-posesion.test.js`](./pruebas/vigencia-y-posesion.test.js), [`rc-05-06-relojes.test.js`](./pruebas/rc-05-06-relojes.test.js), PA-29, PA-33 |
| §6.2 Qué acepta la app de él y cuándo pasa al estado neutro | [`protocolo/lector.js`](./protocolo/lector.js) | PA-05, PA-29, PA-33, PA-34, PA-45, PA-50 |
| §5.3 Emisión de sobres de uno en uno entre pestañas | [`protocolo/bloqueo.js`](./protocolo/bloqueo.js) y `EmisorSobres` en `sobre.js` | PA-46 |
| §5.4 Pruebas de posesión ante el servidor intermediario | [`protocolo/pruebas-posesion.js`](./protocolo/pruebas-posesion.js) | [`vigencia-y-posesion.test.js`](./pruebas/vigencia-y-posesion.test.js), PA-07 |
| §5.3 y D-12 Resultado de cada alcance, calculado en el móvil de ella | [`protocolo/resultado.js`](./protocolo/resultado.js) (estimador provisional, P-5) | PA-15, PA-17, PA-18, PA-48 |
| §8 Verificación local de cada aserción (X-08) | [`protocolo/webauthn.js`](./protocolo/webauthn.js) · `verificarAsercion` | [`webauthn.test.js`](./pruebas/webauthn.test.js) (parte automática de PA-20) |
| §4.2 y D-14 Clave en reposo derivada de PRF | [`protocolo/webauthn.js`](./protocolo/webauthn.js) · `derivarClaveReposo` | [`webauthn.test.js`](./pruebas/webauthn.test.js); en dispositivo, PA-39 |
| Codificación de bytes | [`protocolo/codificacion.js`](./protocolo/codificacion.js) | Cubierta por las anteriores |
| §10.1 Esquema cerrado de `POST /v1/coordination` y respuestas de tamaño fijo (H-09) | [`rele-simulado/esquema.js`](./rele-simulado/esquema.js) | PA-37 |
| §10 Servidor intermediario: ranuras, buzones, cierre, inactividad y métricas (D-06, D-09); creación del buzón firmada y repetible (RC-07, RC-08) | [`rele-simulado/rele.js`](./rele-simulado/rele.js) | PA-04, PA-11, PA-12, PA-13, PA-51, [`rc-07-08-crear-buzon.test.js`](./pruebas/rc-07-08-crear-buzon.test.js) |
| CON-015 §8.1 Servidor intermediario malicioso: inaccesible, respuestas perdidas, `not_available`, sobre repetido, cierre oculto | [`rele-simulado/modos-maliciosos.js`](./rele-simulado/modos-maliciosos.js) | PA-09, PA-29, PA-43, PA-44 |
| §5.2 Emparejamiento a través del servidor intermediario | [`apps-simuladas/sesion-emparejamiento.js`](./apps-simuladas/sesion-emparejamiento.js) | [`recorrido-completo.test.js`](./pruebas/recorrido-completo.test.js), PA-21 |
| §2.2, §6.1, §6.4 App de ella: envío, indicador, cierre pendiente (D-11, D-15, X-01) | [`apps-simuladas/app-ella.js`](./apps-simuladas/app-ella.js) | PA-40, PA-43, PA-49 |
| §6.1, §10.1 Un sobre al día, emisión sin hora y publicación a las 01:01; las retiradas, al momento (D2 parte 1, 17-12) | `abrir` y `compartir` en [`apps-simuladas/app-ella.js`](./apps-simuladas/app-ella.js); [`rele-simulado/publicacion.js`](./rele-simulado/publicacion.js) | PA-52 |
| §2.2 Dos formas de dejar de compartir: «dejar que caduque» (pausa) y reanudar (CON-013 V-08, 17-12) | `dejarQueCaduque` y `reanudar` en [`apps-simuladas/app-ella.js`](./apps-simuladas/app-ella.js) | PA-53 |
| §2.2 Registrar sin compartir: regla «solo para mí» (CON-013 V-10, 17-12) | `calcularAlcances` en [`protocolo/resultado.js`](./protocolo/resultado.js); `registrarRegla` y `marcarSoloParaMi` en [`apps-simuladas/app-ella.js`](./apps-simuladas/app-ella.js) | PA-54, generativas (I7) |
| Duraciones habituales de ella, sin alcance (CON-033 §6, D-02; panel DA-06) | `declararDuraciones` en [`apps-simuladas/app-ella.js`](./apps-simuladas/app-ella.js); `duracionesUsadas` en [`protocolo/resultado.js`](./protocolo/resultado.js) | [`duraciones-habituales.test.js`](./pruebas/duraciones-habituales.test.js), PA-20 |
| §2.2 Aviso al retirar algo: cómo lo verá él a partir de entonces (CON-013 V-12, 17-12) | `antesDeRetirar` en [`apps-simuladas/app-ella.js`](./apps-simuladas/app-ella.js) | [`v-12-aviso-al-retirar.test.js`](./pruebas/v-12-aviso-al-retirar.test.js) |
| §2.1 Vista previa: lo que le llega a él, antes de compartir (N-01) | `vistaPrevia` en [`apps-simuladas/app-ella.js`](./apps-simuladas/app-ella.js) | [`n-01-vista-previa.test.js`](./pruebas/n-01-vista-previa.test.js) |
| §6.2, §6.4 App de él: lectura, estado neutro, borrado, cierre, sesión de visualización (D-C, X-15) | [`apps-simuladas/app-el.js`](./apps-simuladas/app-el.js) | PA-09, PA-29, PA-30, PA-31, PA-44, PA-49 |
| §7 Sin copia de seguridad (D3b, 10-12): un móvil nuevo empareja de nuevo y ella vuelve a apuntar su última regla | — | PA-06, PA-32 |
| §8 Passkey antes de cada acción sensible; dejar de compartir sin ella (D-15) | [`apps-simuladas/desbloqueo.js`](./apps-simuladas/desbloqueo.js) | PA-03, PA-20, PA-30 |
| CON-007 §10.3 Máquina de estados del vínculo | [`protocolo/estados.js`](./protocolo/estados.js) | [`estados.test.js`](./pruebas/estados.test.js) y las generativas |
| §5.2 Un vínculo a la vez: la app de ella cierra el actual antes de emparejar de nuevo (D-10) | `nuevaSesion` y `emparejarDeNuevo` en la app de ella; `completarVinculo` en la de él | PA-25, PA-47 y «Un vínculo a la vez» (`pa-40-49-cierre-pendiente.test.js`) |
| CON-007 §10 Escenarios propios de este diseño (modelo E) | Las dos apps y el servidor intermediario | [`m-01-06-modelo-e.test.js`](./pruebas/m-01-06-modelo-e.test.js) |
| CON-015 §8.1 Secuencias al azar con invariantes | [`pruebas/generativas.test.js`](./pruebas/generativas.test.js) | 25 semillas de 60 pasos, con recuento de cobertura |

## Las 54 pruebas de CON-015

| PA | Cómo | Dónde | Estado |
|---|---|---|---|
| PA-01 | Automática | [`pa-01-sustitucion-tras-compromiso.test.js`](./pruebas/pa-01-sustitucion-tras-compromiso.test.js) | Pasa |
| PA-02 | Automática | [`pa-02-sustitucion-antes-del-compromiso.test.js`](./pruebas/pa-02-sustitucion-antes-del-compromiso.test.js) | Pasa |
| PA-03 | Automática | [`pa-03-20-passkey.test.js`](./pruebas/pa-03-20-passkey.test.js) | Pasa |
| PA-04 | Automática | [`pa-04-ranura-caducada.test.js`](./pruebas/pa-04-ranura-caducada.test.js) | Pasa |
| PA-05 | Automática | [`pa-05-sobre-antiguo-o-repetido.test.js`](./pruebas/pa-05-sobre-antiguo-o-repetido.test.js) | Pasa |
| PA-06 | Automática | [`pa-06-25-32-41-42-47-movil-nuevo.test.js`](./pruebas/pa-06-25-32-41-42-47-movil-nuevo.test.js) | Pasa |
| PA-07 | Automática | [`pa-07-sobre-falso-de-el.test.js`](./pruebas/pa-07-sobre-falso-de-el.test.js) | Pasa |
| PA-08 | Automática | [`pa-08-sobre-alterado-y-opaco.test.js`](./pruebas/pa-08-sobre-alterado-y-opaco.test.js) | Pasa |
| PA-09 | Automática | [`pa-09-not-available.test.js`](./pruebas/pa-09-not-available.test.js) | Pasa |
| PA-10 | Automática | [`pa-10-tamano-fijo.test.js`](./pruebas/pa-10-tamano-fijo.test.js) | Pasa |
| PA-11, PA-12 | Automática | [`pa-11-12-metricas-y-metadatos.test.js`](./pruebas/pa-11-12-metricas-y-metadatos.test.js) | Pasa |
| PA-13 | Automática | [`pa-13-21-referencia-fija-y-movil-nuevo.test.js`](./pruebas/pa-13-21-referencia-fija-y-movil-nuevo.test.js) | Pasa |
| PA-14 | Revisión | Respuestas del proveedor del servidor intermediario (CON-030 §10.3) | Pendiente de las respuestas de IONOS |
| PA-15 | Automática | [`pa-15-no-compartido-igual-a-sin-datos.test.js`](./pruebas/pa-15-no-compartido-igual-a-sin-datos.test.js) | Pasa |
| PA-16 | Revisión | Textos de la app de él | Pendiente: no hay textos definitivos |
| PA-17 | Automática | [`pa-17-cuenta-atras-sin-negativos.test.js`](./pruebas/pa-17-cuenta-atras-sin-negativos.test.js) | Pasa |
| PA-18 | Automática | [`pa-18-historial-maximo.test.js`](./pruebas/pa-18-historial-maximo.test.js) | Pasa |
| PA-19 | Dispositivo | [Banco de dispositivos](./banco-dispositivos/resultados/README.md), sección 7 | Hecho en Android e iPhone: la vista de apps muestra el dato aunque se tape |
| PA-20 | Automática y dispositivo | [`pa-03-20-passkey.test.js`](./pruebas/pa-03-20-passkey.test.js), [`webauthn.test.js`](./pruebas/webauthn.test.js) y banco, sección 5 | Pasa; en dispositivo, verificación local correcta en Android, iPhone y Mac |
| PA-21 | Automática | [`pa-13-21-referencia-fija-y-movil-nuevo.test.js`](./pruebas/pa-13-21-referencia-fija-y-movil-nuevo.test.js) | Pasa |
| PA-22 | Automática (CI) | [Entrega](../.github/workflows/entrega.yml): dos construcciones desde cero con `npm ci` | Pasa con la app actual, en el mismo entorno (11-12, CE-01); falta en entornos distintos y con las apps reales |
| PA-23 | Dispositivo | Banco, sección 6 | Hecho en Android y en Safari y Chrome del Mac |
| PA-24 | Automática y fuera del prototipo | [`scripts/entrega/entrega.test.js`](../scripts/entrega/entrega.test.js): `comprobar-servido.js` detecta un archivo cambiado y una cabecera que falta o se repite | La comparación pasa (11-12, CE-01); falta programarla fuera del servidor de la app |
| PA-25 | Automática | [`pa-06-25-32-41-42-47-movil-nuevo.test.js`](./pruebas/pa-06-25-32-41-42-47-movil-nuevo.test.js) | Pasa |
| PA-26 | — | — | Retirada el 10-12 (D3b: sin copia de seguridad) |
| PA-27 | Dispositivo | Banco, paso opcional del README | Sin hacer |
| PA-28 | Dispositivo | Banco, sección 8 | Hecho: la passkey se sincroniza en Android (Google) e iPhone (iCloud, visible en el Mac) |
| PA-29 | Automática | [`pa-29-31-44-vigencia-con-rele.test.js`](./pruebas/pa-29-31-44-vigencia-con-rele.test.js) y [`pa-33-reloj-atrasado.test.js`](./pruebas/pa-33-reloj-atrasado.test.js) | Pasa |
| PA-30 | Automática y dispositivo | [`pa-30-sesion-de-visualizacion.test.js`](./pruebas/pa-30-sesion-de-visualizacion.test.js) | Pasa la parte automática; falta comprobar en dispositivo qué queda al desinstalar |
| PA-31 | Automática | [`pa-29-31-44-vigencia-con-rele.test.js`](./pruebas/pa-29-31-44-vigencia-con-rele.test.js) | Pasa |
| PA-32 | Automática | [`pa-06-25-32-41-42-47-movil-nuevo.test.js`](./pruebas/pa-06-25-32-41-42-47-movil-nuevo.test.js) | Pasa |
| PA-33 | Automática | [`pa-33-reloj-atrasado.test.js`](./pruebas/pa-33-reloj-atrasado.test.js) | Pasa |
| PA-34 | Automática | [`pa-34-secreto-hacia-delante.test.js`](./pruebas/pa-34-secreto-hacia-delante.test.js) | Pasa |
| PA-35 | Dispositivo | Banco, secciones 4 y 5 | Hecho en Android (almacenamiento y passkeys separados); en iPhone, sin probar |
| PA-36 | — | — | Retirada (la marca de cambio de móvil desapareció con D-10) |
| PA-37 | Automática | [`pa-37-respuestas-tamano-fijo.test.js`](./pruebas/pa-37-respuestas-tamano-fijo.test.js) | Pasa |
| PA-38 | Automática | [`pa-38-limite-de-intentos.test.js`](./pruebas/pa-38-limite-de-intentos.test.js) | Pasa, con las dos apps y un servidor intermediario que corta. Hasta el 04-12 solo se probaba la función y las apps no aplicaban el límite (RC-02) |
| PA-39 | Dispositivo | Banco, sección 5 | Hecho: PRF disponible y estable en Android e iPhone |
| PA-40 | Automática | [`pa-40-49-cierre-pendiente.test.js`](./pruebas/pa-40-49-cierre-pendiente.test.js) | Pasa |
| PA-41, PA-42 | — | — | Retiradas el 10-12 (D3b: sin copia de seguridad) |
| PA-43 | Automática | [`pa-43-51-respuesta-perdida-y-tras-cierre.test.js`](./pruebas/pa-43-51-respuesta-perdida-y-tras-cierre.test.js) | Pasa |
| PA-44 | Automática | [`pa-29-31-44-vigencia-con-rele.test.js`](./pruebas/pa-29-31-44-vigencia-con-rele.test.js) | Pasa |
| PA-45 | Automática | [`pa-45-retirada-parcial.test.js`](./pruebas/pa-45-retirada-parcial.test.js) | Pasa |
| PA-46 | Automática | [`pa-46-dos-pestanas.test.js`](./pruebas/pa-46-dos-pestanas.test.js) | Pasa con la cola local y con la app de ella. Hasta el 04-12 la app podía emitir dos veces el mismo sobre (RC-01). Falta probar Web Locks en un navegador |
| PA-47 | Automática | [`pa-06-25-32-41-42-47-movil-nuevo.test.js`](./pruebas/pa-06-25-32-41-42-47-movil-nuevo.test.js) | Pasa |
| PA-48 | Automática | [`pa-48-solo-el-resultado.test.js`](./pruebas/pa-48-solo-el-resultado.test.js) | Pasa |
| PA-49 | Automática | [`pa-40-49-cierre-pendiente.test.js`](./pruebas/pa-40-49-cierre-pendiente.test.js) | Pasa |
| PA-50 | Automática | [`pa-50-datos-malformados.test.js`](./pruebas/pa-50-datos-malformados.test.js) | Pasa |
| PA-51 | Automática | [`pa-43-51-respuesta-perdida-y-tras-cierre.test.js`](./pruebas/pa-43-51-respuesta-perdida-y-tras-cierre.test.js) | Pasa |
| PA-52 | Automática | [`us-02-08-12-envio-diario.test.js`](./pruebas/us-02-08-12-envio-diario.test.js) | Pasa (17-12). Con el código anterior fallan 9 de sus 13 pruebas |
| PA-53 | Automática | [`v-08-dejar-que-caduque.test.js`](./pruebas/v-08-dejar-que-caduque.test.js) | Pasa (17-12). V-08, «dejar que caduque» |
| PA-54 | Automática | [`v-10-solo-para-mi.test.js`](./pruebas/v-10-solo-para-mi.test.js) | Pasa (17-12). V-10, regla «solo para mí» |

**Publicación a las 01:01 en las pruebas.** Casi todas las pruebas de extremo a extremo tratan de otra cosa (cierre, vigencia, passkey…) y usan un servidor intermediario simulado que entrega cada sobre en cuanto llega (`publicarAlMomento` en [`pruebas/ayudas-rele.js`](./pruebas/ayudas-rele.js)). El servidor intermediario real no tiene esa opción. PA-52, PA-11, las pruebas generativas y el laboratorio usan la publicación real.

Además: **M-01 a M-06** de la matriz de CON-007, en [`m-01-06-modelo-e.test.js`](./pruebas/m-01-06-modelo-e.test.js), y las **pruebas generativas**, 25 secuencias de 60 pasos que comprueban siete invariantes tras cada paso (I7, desde el 17-12: una regla «solo para mí» no sale nunca). Para comprobar que detectan fallos, el 04-12 se estropearon a propósito dos cosas: la vigencia desactivada en la app de él hizo fallar I1, y el marcador de cierre ignorado, I5 en 6 de las 25 semillas. Con el código del 17-12 (publicación a las 01:01, «pasa más de un mes», la pausa de V-08 y las reglas «solo para mí» de V-10), la vigencia desactivada hace saltar I1 en 8 de las 25; el marcador ignorado, I5 en 2 de las 25 (1000 y 1013), y quitar el filtro de las reglas «solo para mí», I7 en 22 de las 25: las secuencias cambian cuando cambia el código, así que el número no es fijo, pero el fallo se sigue detectando. Repetido el 29-12, con las mismas cifras.

## Lo que el código ha cambiado en el diseño

CON-030 §5.5 recoge todo lo que el código ha concretado. Lo más relevante para la revisión:

* **Hueco corregido en el cierre (§6.4):** cuando él cerraba, la app de ella no se enteraba, porque solo escribe en el buzón. Ahora el servidor intermediario responde «cerrado» a un `put_envelope` con una `write_proof` válida.
* **El compromiso del emparejamiento es obligatorio en el código:** la app que invita no puede completar el emparejamiento sin comprobarlo.
* **Safari no guarda claves X25519** en IndexedDB (banco de dispositivos). El diseño ya no las guardaba; ahora es una regla explícita (§5.1).
* **Fechas, creación del buzón e indicador (RC-05 a RC-10, aprobadas el 04-12):** la app de él descarta sobres con fechas incoherentes o emitidos más de 24 horas por delante de su reloj, y tolera 5 minutos de retroceso; crear el buzón exige la firma de ella y se puede repetir; tras un cierre, el indicador de ella dice hasta cuándo pudo verlo él. Detalle en CON-030 §5.5.
* **Concurrencia (revisión del código del 04-12):** el emisor de sobres lee y guarda su estado dentro del bloqueo (RC-01); las dos apps aplican el límite de intentos de emparejamiento (RC-02); un reintento de cierre solo cambia el estado si el cierre sigue pendiente (RC-03).
* El sobre mide 8 293 bytes, con 8 192 de contenido provisionales; los sobres se numeran desde 1; la app de él no avanza la cadena más de 10 000 pasos de una vez; el código de 6 cifras sale del hash del registro.

## Lo que el prototipo no hace

* **No hay servidor intermediario real** ni servicio desplegado, y falta el esquema formal `consona-coordination-v1` (CON-030 §14).
* **Las apps simuladas no tienen interfaz** ni guardan nada en IndexedDB: su estado vive en memoria. El almacenamiento cifrado con PRF solo se ha probado en el banco de dispositivos.
* **La forma interna de cada alcance no se valida en detalle**; solo qué alcances llegan.
* **El cálculo de la fase es provisional** (P-5), no el motor auditado (JUA-48).
* **La passkey de las pruebas es sintética.** La verificación con passkeys de verdad se ha hecho en el banco de dispositivos.
* **JavaScript no garantiza tiempo constante** ni permite borrar de forma fiable un secreto de la memoria; el código lo intenta donde puede (comparaciones sin salida temprana, `fill(0)` del secreto compartido).
* **Pendiente en dispositivo:** PA-27, la parte de desinstalación de PA-30, PA-35 en iPhone, PA-46 con Web Locks reales y la salida rápida (US-07): cómo se abre el buscador delante de la app instalada y que el selector de apps muestre la pantalla vacía (CON-030 §2.2).
* **Relojes desfasados:** la cota de 30 días puede alargarse hasta 24 horas, el margen que admite la app de él (RC-05). Si el reloj de ella va adelantado más de eso, la app de él descarta sus sobres y la de ella no puede saberlo.
* **Fuera del prototipo:** PA-14 y PA-16, que son revisiones. PA-22 y PA-24 tienen ya su parte automática en `scripts/entrega/` (CE-01); lo demás depende de las apps publicadas.

## Lo que debe respetar la interfaz real

* **La app de él muestra los datos de ella solo desde `pantalla()`**, que aplica la sesión de visualización de 5 minutos (CON-030 §6.2, punto 7). `abrir()` también devuelve los alcances, para las pruebas, pero la interfaz no debe pintarlos desde ahí: se saltaría la sesión (revisión del 08-12).
* **La vista previa de la app de ella sale de `vistaPrevia()`**, no de un cálculo aparte: así es exactamente lo que le llega a él (CON-030 §2.1, N-01). Si devuelve `ejemplo: true`, la pantalla tiene que decir que son datos inventados.
* **Una respuesta que no se puede leer cuenta como fallo de red**, como en `rele-simulado/red.js`: un portal cautivo o un proxy no debe interrumpir la apertura ni un cierre pendiente.

## Reglas del código

* Solo Web Crypto nativa, sin dependencias de ejecución. El mismo código funciona en el navegador y en Node.
* Cada módulo dice qué apartado de CON-030 implementa y qué pruebas lo cubren.
* Si el código obliga a precisar CON-030, se corrige el documento en el mismo cambio.
* Comentarios en castellano. Mejor obvio que ingenioso.
