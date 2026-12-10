# CON-030 — Garantías declaradas del envío cifrado de la app de ella a la de él (modelo E)

**El diseño:** hay dos apps, una para cada persona. Los datos de ella (las fechas de su regla) solo se guardan en su móvil. Al de él solo llega el resultado de lo que ella decide compartir, cifrado de extremo a extremo, a través de un servidor intermediario que no puede leerlo. Los documentos internos lo llaman «modelo E».

**Para qué sirve:** reúne en un solo sitio todo lo que el diseño afirma que garantiza. De cada garantía dice frente a quién, con qué mecanismo, en qué código, con qué prueba y con qué supuestos. Así la revisión independiente (JUA-64) puede comprobarlas una a una y responder si el protocolo «demuestra las garantías que se le atribuyen».

**Estado:** 04-12-2026, con el prototipo de JUA-65 y la [revisión del código](./CON-015_REVISION_CODIGO_2026-12-04.md) del mismo día, incluidas RC-05 a RC-10, aplicadas. Si una garantía y CON-030 no coinciden, manda CON-030, y la diferencia es un hallazgo.

## Cómo leer la tabla

* **Frente a quién:** los actores de [CON-015 §4](./CON-015_MODELO_DE_AMENAZAS.md#4-actores).
  * AC-1: él, si quiere controlar.
  * AC-2: otra persona con acceso físico.
  * AC-3: quien opera el servidor intermediario.
  * AC-4: el proveedor de alojamiento.
  * AC-5: un atacante en la red.
  * AC-6: un atacante remoto.
  * AC-7: un dispositivo comprometido.
* **Base:** de dónde sale la confianza en la garantía.
  * **Prueba:** una prueba automática lo comprueba en el prototipo.
  * **Dispositivo:** se ha comprobado en móviles reales con el [banco de dispositivos](../../prototipo/banco-dispositivos/resultados/README.md).
  * **Argumento:** se razona en CON-030, pero no hay demostración formal. Que una prueba pase muestra que el código hace lo que dice el diseño, no que el diseño sea seguro.
* **Rutas:** el código está en `prototipo/` y las pruebas en `prototipo/pruebas/`.
* **Supuesto común a todas:** el código que ejecuta cada móvil es el publicado. Lo que pasa si no lo es se trata en CON-030 §9 y en el bloque E de CON-015 (AM-25 a AM-27): es la frontera débil del diseño (FC-4).

## 1. Emparejamiento

| # | Garantía | Frente a | Amenazas | Mecanismo | Código | Pruebas | Base | Supuestos y límites |
|---|---|---|---|---|---|---|---|---|
| G-01 | Si las dos personas comparan el código de 6 cifras y coincide, nadie está en medio del emparejamiento, salvo con una probabilidad de una entre un millón por intento. | AC-3, AC-5 | AM-01, AM-03 | La app invitada se compromete con sus claves públicas y un nonce antes de ver las de la que invita. El registro canónico incluye ranura, nonce, papeles y todas las claves. El código sale del hash del registro (CON-030 §5.2). | `protocolo/emparejamiento.js`: `prepararCompromiso`, `verificarCompromiso`, `construirRegistro`, `codigoCorto`, `completarEmparejamiento` | PA-01, PA-02, `emparejamiento.test.js` | Prueba y argumento | Las personas comparan el código de verdad, por un canal que el servidor intermediario no controla: en persona o por voz. Se supone SHA-256 resistente a segunda preimagen. No hay análisis formal: es la pregunta 1 de la revisión. |
| G-02 | Nadie puede acumular intentos de emparejamiento: tras dos fallos seguidos, la app avisa; tras tres, no deja abrir otra sesión durante una hora. | AC-3, AC-5 | AM-01 (H-07) | Cuentan como fallo una cancelación, un código que no coincide y una sesión que queda a medias (§5.2). | `apps-simuladas/app-ella.js` y `app-el.js`: `nuevaSesion`, `cancelarEmparejamiento`; `protocolo/emparejamiento.js`: `INTENTOS` | PA-38 | Prueba | Corregido el 04-12 (RC-02): antes no se aplicaba. La cuenta vive en el móvil; borrar los datos de la app la reinicia. |
| G-03 | Solo la app de ella confirma el emparejamiento y da el consentimiento, y para confirmar pide passkey. La app de él no tiene ninguna acción para hacerlo. | AC-1, AC-2 | AM-02, AM-23 | La confirmación y el consentimiento están solo en la app de ella, con desbloqueo (§5.2, §8). | `apps-simuladas/app-ella.js`: `confirmarCodigo`; `desbloqueo.js` | PA-03, PA-20 | Prueba | Si él conoce el código de desbloqueo del móvil de ella y la passkey lo acepta, puede confirmar con el móvil de ella (residual de AM-23). |
| G-04 | Antes de activar el vínculo, cada app comprueba que la otra ha obtenido el mismo secreto. La prueba de una no sirve como prueba de la otra. | — | — | Prueba de posesión: un HMAC del papel y del hash del registro, con la clave de confirmación (§5.2). | `protocolo/emparejamiento.js`: `verificarPrueba`; `sesion-emparejamiento.js`: `verificarOtro` | `emparejamiento.test.js`, PA-02 | Prueba | Es una confirmación de claves: impide que un error o una manipulación que deje a las dos apps con secretos distintos active el vínculo. **No protege frente a quien se pone en medio** (servidor intermediario o atacante en la red): tiene los dos secretos y puede calcular las dos pruebas. Frente a eso solo protege la comparación del código de 6 cifras (G-01). |
| G-05 | Las claves del vínculo son distintas para cada uso y quedan ligadas a ese emparejamiento. | AC-3 | AM-01, AM-41 | HKDF-SHA-256 con una etiqueta por uso y el hash del registro como sal (§5.1). | `protocolo/claves.js` | `claves.test.js` | Prueba | Las claves X25519 viven solo en memoria durante el emparejamiento (§5.1). Safari no sabe guardarlas. |

## 2. Contenido de los sobres

| # | Garantía | Frente a | Amenazas | Mecanismo | Código | Pruebas | Base | Supuestos y límites |
|---|---|---|---|---|---|---|---|---|
| G-06 | Ni el servidor intermediario ni el proveedor pueden leer lo que ella comparte. | AC-3, AC-4, AC-5 | AM-06, AM-08 | AES-256-GCM con la clave del sobre; el servidor intermediario no tiene ninguna clave (§5.3). | `protocolo/sobre.js`: `crearSobre`, `descifrarSobre` | PA-08 | Prueba | El código servido no está modificado (bloque E). Se supone que Web Crypto funciona como promete. |
| G-07 | La app de él solo acepta sobres firmados por ella para ese buzón. Él no puede escribir en nombre de ella. | AC-1, AC-3 | AM-05 | Firma Ed25519 de ella sobre la etiqueta, la referencia y todo el sobre. `write_proof` con la clave de escritura de ella (§5.3, §5.4). | `protocolo/sobre.js`: `verificarFirmaSobre`; `lector.js`; `pruebas-posesion.js` | PA-07, PA-08 | Prueba | La clave pública de firma de ella llega a él dentro del registro autenticado por el código (G-01). |
| G-08 | El tamaño no revela qué comparte ella ni cuánto. Todos los sobres miden 8 293 bytes y todas las respuestas del servidor intermediario, 12 288 caracteres. | AC-3, AC-4, AC-5 | AM-09 (en parte), H-09 | Contenido rellenado hasta un tamaño fijo y respuestas con relleno (§5.3, §10.1). | `protocolo/sobre.js`; `rele-simulado/esquema.js`: `respuesta` | PA-10, PA-37 | Prueba | No oculta cuándo se envía ni cuántas veces (residual de AM-09 y AM-10). |
| G-09 | Al móvil de él solo llega el resultado de lo que ella comparte, y nada de lo que no comparte. Un alcance no compartido no se distingue de uno sin datos. Las fechas de ella solo llegan si comparte el calendario. | AC-1 | AM-48, AM-17, AM-18 | El resultado de cada alcance se calcula en el móvil de ella (D-12, D-B). El contenido solo admite los campos y alcances previstos (CON-007 §10.1). | `protocolo/resultado.js`: `calcularAlcances`; `sobre.js`: `validarContenido` | PA-15, PA-17, PA-18, PA-48, M-01 | Prueba | La forma interna de cada alcance aún no se valida (RC-13). El cálculo de la fase es provisional (P-5). |
| G-10 | Quien robe el estado actual de un móvil no puede leer sobres anteriores que alguien haya guardado, si la app de él ya los aceptó. | AC-1, AC-2, AC-3 | AM-41 (H-05) | Clave encadenada en cada sobre; la anterior se descarta (§5.3). | `protocolo/claves.js`: `avanzarClave`, `claveDelSobre`; `lector.js` | PA-34 | Prueba | Solo cubre los sobres que la app de él ha aceptado. Si el servidor intermediario le impide avanzar (por ejemplo, devolviéndole siempre un sobre antiguo, que él rechaza) y guarda los sobres nuevos de ella, quien robe después el estado del móvil de él puede descifrarlos: desde su clave se derivan todas las siguientes. Exige a la vez un servidor intermediario malicioso y un robo posterior del móvil. Cubrirlo exigiría que la cadena avanzara también con el tiempo, no solo con cada sobre; queda fuera del piloto. La clave que guarda ella es la del sobre que está en el servidor intermediario (residual de AM-41). JavaScript no garantiza que un secreto se borre de la memoria. El servidor intermediario guarda solo el último sobre. |
| G-11 | Ningún número ni ninguna clave de sobre se usa dos veces, aunque la app de ella esté abierta en varias pestañas. | — | AM-49 | Las emisiones se hacen de una en una con un bloqueo; el estado se lee y se guarda dentro de él (§5.3). | `protocolo/sobre.js`: `EmisorSobres`; `bloqueo.js`; `app-ella.js`: `abrir` | PA-46 | Prueba | Corregido el 04-12 (RC-01): antes no se cumplía en la app. Falta probar Web Locks en un navegador real. |

## 3. Frescura, retirada y cierre

| # | Garantía | Frente a | Amenazas | Mecanismo | Código | Pruebas | Base | Supuestos y límites |
|---|---|---|---|---|---|---|---|---|
| G-12 | Un sobre antiguo o repetido no vuelve a mostrarse, aunque el servidor intermediario lo entregue otra vez. | AC-3 | AM-04, AM-50 | Número creciente, en claro y dentro del contenido firmado. La app de él rechaza un número igual o menor, y el servidor intermediario también (§5.3, §5.4). | `protocolo/lector.js`: `aceptarSobre`; `rele-simulado/rele.js`: `op_put_envelope` | PA-05, M-02 | Prueba | El número y la fecha más alta vista se conservan mientras dura el vínculo (AM-50). |
| G-13 | Ningún sobre se muestra más de 30 días después de emitirse, responda o no el servidor intermediario. Atrasar el reloj del móvil de él no lo alarga. | AC-1, AC-3 | AM-35, AM-40, AM-45 | Vigencia firmada por ella. La app de él guarda la fecha más alta que ha visto (D-11, H-03). | `protocolo/vigencia.js`: `evaluarVigencia`, `evaluarEmision`; `lector.js` | PA-29, PA-31, PA-33, M-04, `rc-05-06-relojes.test.js`, generativas (I1) | Prueba | La app de él solo acepta sobres con vigencia igual a emisión más 30 días y emitidos como mucho 24 horas por delante de su reloj, así que un reloj desfasado alarga la cota **como mucho 24 horas** (RC-05). Tolera 5 minutos de retroceso sin alargar nada (RC-06). No detecta un reloj detenido a propósito, que se restaure el almacenamiento ni una app modificada (X-15). |
| G-14 | Ella siempre puede dejar de compartir desde su app, sin passkey y sin conexión. Al momento se borra lo que permite escribir o leer, y el cierre se reintenta hasta que el servidor intermediario lo acepta. | AC-1, AC-3 | AM-16, AM-43, AM-51 | D-15; cierre pendiente (X-01). | `apps-simuladas/app-ella.js`: `dejarDeCompartir`, `reintentarCierre` | PA-20, PA-40, M-03, M-05 | Prueba | Mientras no hay conexión, él sigue viendo el último sobre hasta su vigencia, y la app de ella le dice esa fecha. |
| G-15 | Cuando el cierre llega al servidor intermediario, la app de él lo borra todo en su siguiente consulta: al abrirse, al volver a primer plano o al desbloquear la vista, que se cierra sola cada 5 minutos. | AC-1, AC-3 | AM-35, AM-37, AM-52 | Marcador de cierre durante 30 días. Sesión de visualización (D-C). | `apps-simuladas/app-el.js`: `abrir`, `borrarTodo`, `pantalla`, `desbloquearVista` | PA-09, PA-30, PA-44, PA-49, generativas (I5) | Prueba | Una app de él modificada puede ignorar el cierre; entonces la única cota es la vigencia (G-13). Si el servidor intermediario dice que el buzón está cerrado, el indicador de ella sigue diciendo hasta cuándo pudo verlo él (RC-10). |
| G-16 | Un vínculo a la vez: antes de un emparejamiento nuevo, la app de ella cierra el anterior, y el móvil anterior deja de servir para leer. | AC-1, AC-2 | AM-46 | Claves nuevas en cada emparejamiento. La app de ella solo empareja sin vínculo ni cierre pendiente; «emparejar de nuevo» cierra antes el actual (§5.2, D-10, 09-12). La de él guarda el cierre de su vínculo anterior en una lista de cierres pendientes. | `app-ella.js`: `nuevaSesion`, `emparejarDeNuevo`; `app-el.js`: `completarVinculo`, `enviarCierresPendientes` | PA-06, PA-25, PA-47; «Un vínculo a la vez» en `pa-40-49-cierre-pendiente.test.js` | Prueba | — |
| G-17 | Si ella deja de compartir un alcance, desaparece con el siguiente sobre, y un sobre anterior no lo devuelve. | AC-1, AC-3 | AM-50 | Cada sobre lleva el estado completo; el número es creciente (§6.1). | `app-ella.js`: `compartir`, `abrir`; `lector.js` | PA-45, M-02 | Prueba | Hasta que ella abre su app, él ve el último sobre mientras siga vigente. |

## 4. Servidor intermediario y metadatos

| # | Garantía | Frente a | Amenazas | Mecanismo | Código | Pruebas | Base | Supuestos y límites |
|---|---|---|---|---|---|---|---|---|
| G-18 | El servidor intermediario guarda lo mínimo: el último sobre, su número, los verificadores, el día de la última actividad y, tras un cierre, el marcador durante 30 días. No guarda IP, cabeceras ni horas por buzón. | AC-3, AC-4 | AM-11, AM-12, AM-13 | Modelo de datos de CON-030 §10.2 (D-06). | `rele-simulado/rele.js` | PA-11, PA-12 | Prueba | Corregido el 10-12: antes guardaba la hora exacta del cierre; ahora, solo el día, y los 30 días del marcador se cuentan desde el inicio de ese día. Es un servidor intermediario simulado. El real y su proveedor tienen logs propios: PA-14 espera las respuestas de IONOS. |
| G-19 | El servidor intermediario rechaza cualquier petición con campos de más, de menos o con otra forma. | AC-5, AC-6 | AM-54 | Esquema cerrado (§10.1). | `rele-simulado/esquema.js`: `validarPeticion` | PA-37, PA-50 | Prueba | Falta el esquema formal `consona-coordination-v1` (CON-030 §14). |
| G-20 | Nadie más que ella puede escribir en el buzón, nadie más que él puede leerlo, solo ellos dos pueden cerrarlo y no se puede repetir una escritura antigua. | AC-1, AC-3, AC-5 | AM-05, AM-49 | `write_proof`, `read_proof` y `close_proof` (§5.4). El servidor intermediario solo acepta números mayores. | `protocolo/pruebas-posesion.js`; `rele-simulado/rele.js` | PA-07, PA-43, PA-51, `vigencia-y-posesion.test.js`, `rc-07-08-crear-buzon.test.js` | Prueba | Crear el buzón exige la firma de ella y las claves publicadas en la ranura (RC-07). El servidor intermediario, por definición, puede negarse a todo (disponibilidad). |
| G-21 | Las métricas solo dan totales, sin referencias, y no se pueden consultar con menos de 10 buzones. | AC-3 | AM-12, AM-53 | D-09 (§10.4). | `rele-simulado/rele.js`: `consultarMetricas` | PA-11 | Prueba | Con pocas parejas y conocimiento del contexto, siempre cabe alguna inferencia (X-18). |

## 5. Dispositivo y passkey

| # | Garantía | Frente a | Amenazas | Mecanismo | Código | Pruebas | Base | Supuestos y límites |
|---|---|---|---|---|---|---|---|---|
| G-22 | Cada acción sensible exige una aserción de passkey comprobada entera en el móvil: desafío nuevo, origen, identificador del sitio, credencial, presencia, verificación del usuario y firma. | AC-1, AC-2 | AM-23 | §8, X-08. | `protocolo/webauthn.js`: `verificarAsercion`; `apps-simuladas/desbloqueo.js` | PA-20, `webauthn.test.js`; banco, sección 5 | Prueba y dispositivo | Una passkey sincronizada puede usarse desde otro dispositivo de la misma cuenta (AM-32). El contador de firmas no se comprueba (RC-11). |
| G-23 | Con PRF, los datos guardados en el móvil solo se pueden leer después de desbloquear. | AC-2, AC-7 | AM-33 (H-04) | La clave de los datos se deriva de la salida PRF de la passkey (D-14, §4.2). | `protocolo/webauthn.js`: `derivarClaveReposo` | PA-39; banco, sección 5 | Dispositivo | Solo probado en el banco: las apps simuladas no guardan nada. No protege mientras la app está desbloqueada. |
| G-24 | Las dos apps, en orígenes distintos, no comparten almacenamiento, Service Worker ni passkeys. | AC-1, AC-2 | AM-42 (H-06) | Un origen por app (§0). | Banco de dispositivos | PA-35 | Dispositivo | Hecho en Android; en iPhone, pendiente. |

## 6. Copia de seguridad

| # | Garantía | Frente a | Amenazas | Mecanismo | Código | Pruebas | Base | Supuestos y límites |
|---|---|---|---|---|---|---|---|---|
| G-25 | La copia no lleva el vínculo ni los consentimientos. Restaurarla no comparte nada ni reactiva un vínculo cerrado. | AC-1, AC-2 | AM-44 (X-02, X-03) | D-10; lista cerrada de campos por papel (§7). | `protocolo/copia.js`: `validarDatos`; `app-ella.js` y `app-el.js`: `restaurarCopia` | PA-26, PA-32, PA-41, PA-42, M-06 | Prueba | — |
| G-26 | La copia solo se abre con el código de 128 bits que genera la app. Una copia alterada, de otra versión o con parámetros fuera de rango se rechaza. | AC-1, AC-2 | AM-31, AM-54 | AES-256-GCM con la cabecera como datos asociados; PBKDF2 con 600 000 iteraciones (§7). | `protocolo/copia.js` | PA-26 | Prueba | Si él encuentra la copia y el código, tiene todos los datos de ella (residual de AM-31). |

## 7. Lo que el diseño no garantiza

Se dice para que nadie lo dé por supuesto:

* **Que el código servido no esté modificado** (AM-25 a AM-27). Las medidas de CON-030 §9.3 reducen el riesgo, pero si el código está modificado ninguna de las garantías anteriores se sostiene.
* **Nada frente a capturas de pantalla, fotos o notas** fuera de la app (AM-24), ni frente a un móvil con software malicioso (AM-29).
* **Nada frente a la presión dentro de la pareja** (AM-14 a AM-17). Las medidas son de producto y de lenguaje, no criptográficas, y las revisa JUA-44.
* **Que no se vea cuándo ni con qué frecuencia** se usan las apps (AM-09, AM-10).
* **Tiempo constante ni borrado fiable de secretos en memoria:** JavaScript no los ofrece.
