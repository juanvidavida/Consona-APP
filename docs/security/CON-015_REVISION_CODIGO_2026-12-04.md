# CON-015 — Revisión del código del prototipo (04-12-2026)

**Qué es:** una revisión de seguridad del código del [prototipo técnico](../../prototipo/README.md) (JUA-65), hecha antes de la revisión independiente (JUA-64). Sirve para que la persona revisora no pierda horas en lo que se podía encontrar sin ella.

**Quién la hace:** Claude (Anthropic), el mismo asistente que escribió buena parte del código. **No es independiente** y no sustituye a la revisión humana de JUA-64. Igual que la [revisión externa](./CON-015_REVISION_EXTERNA_2026-12-01.md) del 01-12, la hizo una IA.

**Alcance:** `prototipo/protocolo/`, `prototipo/rele-simulado/` y `prototipo/apps-simuladas/` (unas 2 400 líneas), y las pruebas que los cubren. Se ha leído todo el código, se han comprobado los fallos con pruebas y se ha medido la cobertura. El banco de dispositivos no entra.

**Resultado:** 14 hallazgos.

* **Corregidos en el mismo cambio (RC-01 a RC-04).** Dos son de severidad media y muestran que dos pruebas del modelo de amenazas, PA-38 y PA-46, se daban por buenas sin probar lo que dicen.
* **Propuestas aprobadas y aplicadas el mismo día (RC-05 a RC-10),** con un cambio en RC-05 que se explica en el apartado 3.
* **Informativos (RC-11 a RC-13).**
* **Uno más encontrado al aplicar las propuestas (RC-14),** corregido.

## 1. Cómo se ha revisado

* **Lectura completa** de los 20 módulos, con estas preguntas: ¿cumple lo que dice CON-030?, ¿qué pasa con entradas hostiles?, ¿qué pasa si dos cosas ocurren a la vez?, ¿qué pasa si una respuesta se pierde?
* **Comprobación de cada sospecha con una prueba** antes de darla por hallazgo.
* **Cobertura** con `node --test --experimental-test-coverage`.

  | Momento | Líneas | Ramas | Funciones |
  |---|---|---|---|
  | Antes de los cambios | 98,2 % | 88,1 % | 97,9 % |
  | Después de RC-01 a RC-04 | 98,6 % | 88,8 % | 99,0 % |
  | Después de RC-05 a RC-14 | 98,7 % | 89,0 % | 99,0 % |

  Las líneas sin cubrir se han revisado una a una. Desde ahora, GitHub Actions falla si la cobertura baja de 95 % de líneas, 85 % de ramas o 95 % de funciones (`npm run test:cobertura`).
* **Análisis estático con CodeQL** (consultas `security-extended`) sobre el JavaScript y los flujos de GitHub Actions, en cada PR y cada lunes (`.github/workflows/codeql.yml`). Sus resultados se ven en la pestaña *Security* del repositorio. El 04-12 no había alertas en el código del protocolo ni de las apps simuladas. La del servidor local del banco de dispositivos (carrera entre comprobar y leer un archivo) se corrigió con el laboratorio. Había otras 7 en dos maquetas de diseño en HTML, fuera del prototipo: `docs/review/jua-16/BOCETO.html`, que pertenece al paquete congelado de JUA-16, y `docs/product/mapa-de-pantallas.html`.

  Son exportaciones de Claude Design, con un empaquetador que desempaqueta la maqueta en el navegador. Sus alertas corresponden a su uso previsto:
  * Lo que se envía a otra ventana es el texto de la propia maqueta, ya público.
  * El destino solo queda abierto cuando el archivo se abre desde el disco, donde el navegador no da un origen con el que restringirlo.
  * El HTML que se interpreta sale del propio archivo.

  Corregirlas impediría ver la maqueta abierta en local. Por eso, desde el 04-12, las exportaciones de diseño (`docs/product/*.html` y `docs/review/**`) se excluyen del análisis (`.github/codeql/codeql-config.yml`), y esas alertas se cerraron en GitHub como «no se corregirá», con esta explicación.

## 2. Hallazgos corregidos

| # | Severidad | Hallazgo | Corrección | Prueba |
|---|---|---|---|---|
| RC-01 | Media | **Dos aperturas a la vez de la app de ella emitían el mismo sobre dos veces, con la misma clave** (AM-49, PA-46). El emisor leía su estado antes de entrar en el bloqueo, así que el bloqueo ordenaba dos emisiones que partían del mismo número. Consecuencias: la clave del sobre 1 cifraba dos contenidos distintos, el servidor intermediario rechazaba el segundo y el indicador de ella decía «no actualizado» sin motivo. Entre pestañas reales pasaría lo mismo, porque cada una leería su copia del estado. La prueba PA-46 pasaba porque probaba el emisor solo, con un único objeto compartido, y no la app. | El estado se lee y se guarda **dentro** del bloqueo (`EmisorSobres` con `leerEstado` y `guardarEstado`). En el navegador, eso significa leer y escribir IndexedDB con el Web Lock tomado. Si ella deja de compartir mientras se emite, el sobre no sale. | [`pa-46-dos-pestanas.test.js`](../../prototipo/pruebas/pa-46-dos-pestanas.test.js): dos aperturas a la vez, dos «pestañas» que comparten almacenamiento y dejar de compartir durante la emisión. |
| RC-02 | Media | **El límite de intentos de emparejamiento no se aplicaba** (AM-01, H-07, PA-38). Las funciones existían y PA-38 las probaba, pero ninguna de las dos apps las usaba: se podía abrir una sesión tras otra sin aviso ni bloqueo. PA-38 pide probarlo «con un servidor intermediario simulado que corta el emparejamiento», y no se hacía. | Las dos apps aplican el límite al abrir una sesión. Cuentan como fallo cancelar, que el código no coincida y dejar una sesión a medias, que es lo que deja un servidor intermediario que corta. Tras dos fallos seguidos, la sesión lleva un aviso; tras tres, la app no abre otra durante una hora. Un emparejamiento completo pone la cuenta a cero. | [`pa-38-limite-de-intentos.test.js`](../../prototipo/pruebas/pa-38-limite-de-intentos.test.js): el servidor intermediario corta cuatro veces; cancelaciones en las dos apps. |
| RC-03 | Baja | **Dos reintentos de cierre a la vez rompían la máquina de estados.** Si ella dejaba de compartir mientras la app se abría, los dos caminos enviaban el cierre y el segundo intentaba pasar de `sin_vinculo` a `sin_vinculo`. El cierre llegaba, pero la app lanzaba un error. | Tras enviar el cierre, la app solo cambia de estado si sigue en cierre pendiente con el mismo buzón. Igual en la app de él. | `pa-46-dos-pestanas.test.js`, «dos reintentos de cierre a la vez». |
| RC-04 | Baja | **Faltaba una prueba:** ninguna probaba un sobre con la firma de ella que no se descifra con la clave de su número (motivo `cifrado-o-contenido`). | Prueba nueva. Ese sobre se descarta sin tocar el estado, y el sobre bueno con el mismo número entra después. | [`pa-50-datos-malformados.test.js`](../../prototipo/pruebas/pa-50-datos-malformados.test.js). |

## 3. Propuestas aprobadas y aplicadas el 04-12

El usuario aprobó las seis el mismo día. Ninguna permitía leer los datos de ella ni hacerse pasar por ella: afectaban a cuánto dura lo que él ve, a la disponibilidad o a la coherencia de los mensajes.

| # | Severidad | Hallazgo | Qué se ha hecho | Prueba |
|---|---|---|---|---|
| RC-05 | Media | **La app de él no comprobaba que la vigencia fuera coherente.** Aceptaba cualquier fecha de vigencia firmada por ella. Con el reloj de ella adelantado, o con el de él atrasado antes de recibir nada, el sobre duraba más de 30 días: un año de desfase, un año más. | La app de él descarta el sobre si la vigencia no es exactamente la emisión más 30 días (`fechas-incoherentes`), o si la emisión va más de **24 horas** por delante de su reloj (`emision-futura`). La cota real se alarga, como mucho, esas 24 horas. **Cambio sobre la propuesta:** la app de ella no deja de enviar cuando su reloj va hacia atrás, sino que lo avisa en el indicador (`relojDudoso`). Bloquear el envío le habría impedido hacer llegar una retirada parcial durante tanto tiempo como hubiera ido adelantado el reloj, y no protegía nada que la regla de la app de él no proteja ya. | [`rc-05-06-relojes.test.js`](../../prototipo/pruebas/rc-05-06-relojes.test.js) |
| RC-06 | Baja | **Cualquier retroceso del reloj de él dejaba la vista en neutro,** aunque fueran segundos de un ajuste automático de hora. | Se toleran **5 minutos** de retroceso. La vigencia se compara con la fecha más alta vista, no con el reloj atrasado, así que retrasarlo dentro de la tolerancia no gana nada. | `rc-05-06-relojes.test.js` |
| RC-07 | Baja | **Crear el buzón no exigía ninguna prueba de quién lo pedía.** Quien conociera la ranura podía adelantarse y hacer fallar el emparejamiento. | El servidor intermediario comprueba que la clave de escritura y las de cierre son las publicadas en la ranura, y `crear_buzon` lleva una firma con la clave de escritura de ella (`pruebaCreacion`). Confirmar el código sigue sin prueba, porque adelantarse ahí solo hace fallar el emparejamiento y la app de ella comprueba la prueba de posesión de él. | [`rc-07-08-crear-buzon.test.js`](../../prototipo/pruebas/rc-07-08-crear-buzon.test.js) |
| RC-08 | Baja | **Si se perdía la respuesta a `crear_buzon`,** el reintento fallaba y había que emparejar de nuevo. | Si el buzón ya existe con los mismos datos y la firma es válida, el servidor intermediario responde «ok» sin cambiar nada. Con otros datos, error. | `rc-07-08-crear-buzon.test.js` |
| RC-09 | Baja | **`put_envelope` y `close` distinguen «no existe» de «prueba no válida».** Solo lo aprovecha quien ya conoce la referencia de 256 bits (él o el servidor intermediario), que puede saberlo igualmente. | **Aceptado.** Se corrige el comentario de `rele.js`, que decía que ningún error revela si un buzón existe. | — |
| RC-10 | Baja | **El indicador de ella desaparecía en cuanto el servidor intermediario decía que el buzón estaba cerrado o no existía.** Si el servidor intermediario mentía, él seguía viendo el último sobre hasta su vigencia y ella ya no sabía hasta cuándo. | La app de ella conserva solo la fecha de vigencia y el indicador dice «pudo verlo como máximo hasta el {fecha}» hasta que pasa. | [`recorrido-completo.test.js`](../../prototipo/pruebas/recorrido-completo.test.js) |

**Hallazgo nuevo al aplicarlas (RC-14, baja, corregido).** Para probar RC-05 hubo que corregir las pruebas generativas: atrasaban un único reloj para las dos apps, cuando la amenaza (AM-40) es que él atrase el suyo. Ahora el reloj de él va por separado, puede atrasarse y corregirse, y el invariante I1 comprueba también la cota en la hora real. Las secuencias nuevas encontraron un fallo: si él pedía cerrar dos veces sin conexión, la segunda rompía la máquina de estados. Ahora la segunda petición reintenta el cierre. Prueba: [`pa-40-49-cierre-pendiente.test.js`](../../prototipo/pruebas/pa-40-49-cierre-pendiente.test.js).

**Límite que queda:** si el reloj de ella va adelantado más de 24 horas, la app de él descarta sus sobres, pero la de ella no puede saberlo y su indicador sigue diciendo hasta cuándo los ve él. El error va en el sentido prudente: ella cree que él ve más de lo que ve.

## 4. Informativos

* **RC-11. El contador de firmas de la passkey no se comprueba.** Las passkeys sincronizadas suelen dar siempre 0, así que el contador no sirve para detectar copias. CON-030 §8 no lo menciona: conviene decir allí que no se usa y por qué.
* **RC-12. La copia valida la estructura, pero no el tipo de cada dato.** Por ejemplo, la duración de una regla o los ajustes de él. El riesgo es bajo, porque solo se restaura en la propia app y con un código de 128 bits. Conviene validarlo cuando exista el esquema definitivo de los datos.
* **RC-13. La forma interna de cada alcance no se valida;** solo se comprueba qué alcances llegan. Ya figuraba en «Lo que el prototipo no hace» y está pendiente (punto 4 de la preparación de JUA-64).

## 5. Lo que se ha comprobado y está bien

Sirve para que la persona revisora sepa qué se ha mirado. No sustituye a su revisión.

* **Emparejamiento:**
  * La app que invita no puede completarlo sin comprobar el compromiso.
  * El registro incluye ranura, nonce, versión, papeles y todas las claves públicas, con longitudes fijas.
  * La prueba de posesión incluye el papel, así que no se puede devolver la del otro.
  * Se rechazan un secreto X25519 nulo y dos apps con el mismo papel.
  * El sesgo del código de 6 cifras (64 bits módulo un millón) es despreciable, menor que 2⁻⁴⁴.
* **Sobre:**
  * La firma cubre la referencia del buzón, así que un sobre no sirve en otro buzón.
  * Los datos asociados del cifrado incluyen versión, referencia y número.
  * El número de la cabecera y el del contenido tienen que coincidir.
  * La app de él comprueba el salto antes de la firma y la firma antes de avanzar la cadena, así que un sobre falso no le hace calcular nada caro.
  * El estado solo cambia si el sobre se acepta.
* **Claves:**
  * Una etiqueta HKDF por uso.
  * Claves privadas no extraíbles.
  * El secreto compartido se sobrescribe con ceros tras derivar.
* **Servidor intermediario:**
  * Esquema cerrado, que comprueba también que la operación es propia del esquema (`Object.hasOwn`).
  * Todas las respuestas tienen el mismo tamaño.
  * La lectura no cambia el buzón.
  * La escritura exige un número mayor que el último.
  * El cierre es idempotente.
* **Passkey:** se comprueban credencial, tipo, desafío, origen, `crossOrigin`, identificador del sitio, presencia, verificación y firma. Para ES256, la firma se convierte de DER con comprobación de longitudes.
* **Comparaciones de secretos:** sin salida temprana. JavaScript no garantiza tiempo constante, y así consta en el README.

## 6. Qué cambia en otros documentos

* **CON-030 §5.5:**
  * el emisor de sobres lee y guarda su estado dentro del bloqueo;
  * las dos apps aplican el límite de intentos;
  * un reintento de cierre solo cambia el estado si sigue pendiente.
* **[Prototipo](../../prototipo/README.md):** PA-38 y PA-46 actualizadas, 189 pruebas, cobertura y CodeQL.
* **[Garantías declaradas](./CON-030_GARANTIAS_DECLARADAS.md):** recoge RC-05 a RC-10 en las garantías afectadas.
* **[Paquete de la revisión independiente](./JUA-64_ENCARGO_REVISION_INDEPENDIENTE.md):** pide a la persona revisora una opinión sobre RC-05 a RC-10, ya aplicadas.
