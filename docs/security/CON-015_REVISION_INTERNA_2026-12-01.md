# CON-015 — Revisión interna de seguridad

**Fecha:** 1 de diciembre de 2026
**Incidencia:** JUA-43 / CON-015
**Artefactos revisados:** [CON-015](./CON-015_MODELO_DE_AMENAZAS.md) (modelo de amenazas) y los apartados 2, 4 a 8 y 10 de [CON-030](./CON-030_ARQUITECTURA_PRIMERA_VERSION.md) (arquitectura), en el commit `44ce650`.

**Naturaleza de la revisión:** revisión interna de diseño asistida, hecha por quien redactó el modelo de amenazas, a petición de producto. Busca fallos en los flujos y en las mitigaciones. **No es** la revisión de seguridad independiente que pide JUA-43 ni una prueba de implementación. No autoriza nada.

## 1. Resultado

**Conforme con condiciones.** *Actualización del 01-12-2026: producto aprobó todas las correcciones y se aplicaron el mismo día en CON-030 (H-01 a H-10), en CON-015 (bloque H, amenazas AM-38 a AM-42 y pruebas PA-31 a PA-39) y en la EIPD (RD-03, RD-04 y RD-06).* *Actualización del 03-12-2026: la [revisión externa](./CON-015_REVISION_EXTERNA_2026-12-01.md) mostró que varias correcciones solo cubrían el caso sencillo. H-01, H-02 y H-11 ya no están resueltos tal como se propuso aquí: los sustituyen las decisiones D-10 y D-13 de CON-030. El estado de cada hallazgo está en el apartado 6.* El diseño general se sostiene: el cifrado de extremo a extremo, el emparejamiento con compromiso previo, las pruebas de posesión y la ausencia de datos por buzón están bien planteados. Pero hay **dos fallos de diseño de severidad alta** que hay que corregir en CON-030 antes del prototipo. Los dos hacen que la retirada o el borrado de ella no lleguen al móvil de él, o que él pierda los datos sin motivo.

| Severidad | Hallazgos |
|---|---|
| Alta | H-01, H-02 |
| Media | H-03, H-04, H-05, H-06, H-10 |
| Baja | H-07, H-08, H-09, H-11 |

*Corregido el 03-12-2026 (X-22): H-10 figuraba como baja en esta tabla y como media en su detalle. Vale la media.*

## 2. Hallazgos

### H-01 · Alta · La rotación de la referencia del buzón borra los datos de él sin motivo

**Dónde:** CON-030 §5.4 y §6.2.

**Qué pasa:** la referencia del buzón se deriva del secreto compartido **y del periodo en curso**, y rota cada 30 días. Pero solo la app de ella la rota, al abrirse. Si ella no abre su app cuando empieza un periodo nuevo, la app de él calcula la referencia nueva, no encuentra nada y recibe `not_available`. Según §6.2, eso **borra los datos de ella** en el móvil de él, como si hubiera retirado el consentimiento.

**Consecuencia:** cada vez que cambia el periodo, si ella tarda en abrir su app, él pierde los datos y hay que emparejar de nuevo. Además, el borrado por `not_available` deja de significar algo: no se distinguiría una retirada de un descuido.

**Corrección propuesta:** que la **referencia siguiente viaje dentro del sobre**, cifrada. La app de él consulta siempre la referencia que conoce. Cuando ella rota, escribe en la nueva y borra la anterior en la misma petición, y el sobre nuevo ya lleva la siguiente. Si ella no abre su app, la referencia no cambia y no se pierde nada. El periodo de 30 días pasa a ser «como máximo una rotación cada 30 días, en la siguiente apertura de ella».

### H-02 · Alta · Tras recuperar su app, los sobres de ella se rechazan y sus borrados no llegan

**Dónde:** CON-030 §5.3 y §7; CON-015 AM-04 y D-A.

**Qué pasa:** la app de él rechaza cualquier sobre con un contador igual o menor que el último aceptado. Si ella recupera su app desde una copia de seguridad, el contador vuelve al valor de la fecha de la copia, que es menor que el último que él aceptó. **Todos sus sobres nuevos se rechazan.**

**Consecuencia:** de privacidad, no solo de disponibilidad. Lo que ella borre o corrija después de recuperar **no se aplica nunca en el móvil de él**, que sigue mostrando el último estado aceptado. Ella cree que ha borrado algo y no es así.

**Corrección propuesta:** un contador en dos partes, **(época, número)**, firmado dentro del sobre. Cada recuperación de ella sube la época en uno y reinicia el número. La app de él acepta un sobre si la época es mayor, o si es igual y el número es mayor. Como ella firma el sobre, ni el servidor intermediario ni él pueden subir la época por su cuenta.

### H-03 · Media · La caducidad sin conexión se puede evitar atrasando el reloj

**Dónde:** CON-030 §6.2, punto 5; decisión D-D.

**Qué pasa:** la app de él cuenta 30 días sin poder consultar el buzón con el reloj del móvil. Si él atrasa el reloj, el plazo no se cumple nunca.

**Corrección propuesta:** la app guarda la fecha más alta que ha visto. Si el reloj marca una fecha anterior, considera el plazo cumplido y borra. No es perfecto (puede detener el reloj del todo), pero obliga a hacerlo a propósito y con más esfuerzo. Se dice en la EIPD como residual.

### H-04 · Media · El desbloqueo para ver protege la pantalla, no los datos

**Dónde:** CON-030 §4.2 y §8; decisión D-C.

**Qué pasa:** el desbloqueo con passkey se comprueba en la propia app, pero la clave que cifra los datos en el móvil se puede usar sin desbloqueo. Es una puerta de interfaz. Protege frente a quien coge el móvil y abre la app, pero no frente a quien puede inspeccionar el navegador (por ejemplo, en un ordenador desbloqueado).

**Corrección propuesta:** evaluar en el prototipo la extensión **PRF de WebAuthn**. Permite derivar la clave de cifrado en reposo del propio desbloqueo, de modo que sin desbloqueo los datos no se pueden descifrar. Hay que comprobar su soporte en iOS y Android dentro de una PWA instalada. Si no lo hay, se mantiene el diseño actual y se dice así, sin prometer más.

### H-05 · Media · No hay secreto hacia delante

**Dónde:** CON-030 §5.1 y §5.3.

**Qué pasa:** la clave de los sobres se deriva una vez, en el emparejamiento, y no cambia. Si alguien hubiera guardado sobres antiguos (por ejemplo, de copias de seguridad del proveedor, AM-08) y más tarde obtuviera la clave de uno de los móviles, podría leerlos todos.

**Corrección propuesta:** encadenar la clave en cada rotación del buzón (H-01): la clave nueva se deriva de la anterior con HKDF y la anterior se borra. Así, quien obtenga la clave actual no puede leer sobres de periodos anteriores. Cuesta poco y no cambia nada más.

### H-06 · Media · No está definido si las dos apps comparten origen

**Dónde:** CON-030 §0 y §2 (el servidor intermediario tiene un origen único; las apps, no se dice).

**Qué pasa:** si la app de él y la de ella se sirven desde el mismo origen, comparten almacenamiento, Service Worker y passkeys. Un fallo en la app de él, que es más grande, afectaría al almacenamiento de la de ella en un mismo navegador, y las dos tendrían la misma superficie de ataque.

**Corrección propuesta:** **un origen distinto para cada app** (por ejemplo, dos subdominios), cada uno con su CSP, su Service Worker y su passkey. Encaja con D-01 (la app de ella, mínima) y con V-09 (nombre discreto).

### H-07 · Baja · Un atacante en medio puede forzar reintentos del emparejamiento

**Dónde:** CON-030 §5.2; AM-01.

**Qué pasa:** cada intento da a un atacante en medio una probabilidad de uno entre un millón de acertar el código. Si provoca fallos «de red» y la pareja reintenta, suma intentos.

**Corrección propuesta:** las apps cuentan los emparejamientos fallidos o cancelados. Tras dos fallos seguidos, avisan de que puede haber un problema y recomiendan esperar o emparejar en otra red.

### H-08 · Baja · El servidor intermediario puede falsificar el aviso de cambio de móvil

**Dónde:** CON-030 §7 (D-08); AM-20.

**Qué pasa:** la marca de cambio de móvil la deja el servidor intermediario, y la app de ella se fía de él. Un servidor intermediario malicioso podría mostrarla sin que haya pasado nada, para crear desconfianza.

**Corrección propuesta:** la app de él, al recuperar, deja la marca acompañada de un código de autenticación derivado del secreto compartido. La app de ella lo comprueba y descarta las marcas sin código válido.

### H-09 · Baja · El tamaño de las respuestas del servidor intermediario delata eventos

**Dónde:** CON-030 §6; AM-09.

**Qué pasa:** el sobre tiene tamaño fijo, pero las respuestas no: un sobre, un marcador de cierre, `not_available` o la respuesta de ella con la marca de D-08 tienen tamaños distintos. Quien observa el tráfico cifrado puede distinguirlas.

**Corrección propuesta:** respuestas de tamaño fijo, con relleno, como los sobres.

### H-10 · Media · El servidor intermediario ve qué dos direcciones IP forman una pareja

**Dónde:** CON-030 §10; AM-11.

**Qué pasa:** aunque no registre IP, el servidor intermediario recibe en memoria las peticiones de ella y de él al mismo buzón. Quien pueda observarlo en directo (el proveedor, Imunify, o un servidor intermediario modificado) puede saber que esas dos conexiones son pareja. Es un metadato de la relación, no solo de cada persona.

**Corrección propuesta:** documentarlo en AM-11 y en la EIPD (RD-06). Para una versión posterior, valorar un intermediario que oculte la IP (por ejemplo, Oblivious HTTP).

### H-11 · Baja · Quien tenga la copia de él puede dejarle sin acceso

**Dónde:** CON-030 §7; AM-30.

**Qué pasa:** al recuperar con la copia de él, se invalida el móvil anterior, que recibe `not_available` y borra. Quien robe la copia y el código puede dejar sin datos a él, además de leer los sobres.

**Corrección propuesta:** ninguna adicional. Ella recibe el aviso de D-08 (H-08 lo hace fiable). Se añade a AM-30 como consecuencia.

## 3. Lo que se ha comprobado y se sostiene

* **Emparejamiento:** el compromiso previo impide que el servidor intermediario pruebe claves hasta acertar el código. Con H-07, el residual es el que dice AM-01.
* **Firma de ella y prueba de escritura:** él no puede escribir sobres en su nombre (AM-05).
* **Sobre de tamaño fijo en cada apertura:** cumple lo que promete frente al servidor intermediario (AM-09). Lo complementa H-09.
* **Métricas:** sin referencias de buzón ni horas, con umbral (AM-12).
* **Integridad del código:** las medidas y sus límites están descritos con honestidad (bloque E).

## 4. Qué hay que cambiar (aplicado el 01-12-2026)

| Documento | Cambio |
|---|---|
| CON-030 §5.3, §5.4, §6.2, §7 | H-01 (referencia siguiente en el sobre), H-02 (época y número), H-03 (fecha más alta vista), H-05 (clave encadenada), H-08 (marca autenticada), H-09 (respuestas de tamaño fijo). |
| CON-030 §0 y §2 | H-06 (un origen por app). |
| CON-030 §8 y §14 | H-04 (evaluar PRF en el prototipo). |
| CON-015 | Nuevas amenazas o residuales para H-01 a H-11, y pruebas nuevas en el apartado 8. |
| EIPD | H-03 y H-10 en los riesgos RD-04 y RD-06. |

## 5. Lo que sigue pendiente

La revisión de seguridad independiente que exige JUA-43. Esta revisión interna no la sustituye, y la revisión externa del 01-12, hecha por otra IA, tampoco.

## 6. Estado tras la revisión externa (03-12-2026)

| H | Estado | Por qué |
|---|---|---|
| H-01 | **Sustituido por D-13.** | La referencia siguiente en el sobre resolvía el caso inicial, pero no las rotaciones perdidas ni las respuestas que no llegan (X-07). La referencia pasa a ser fija durante el vínculo. |
| H-02 | **Sustituido por D-10.** | La época se repetía si ella restauraba dos veces la misma copia, y una copia antigua podía reactivar un permiso retirado (X-02, X-03). El vínculo ya no se recupera: móvil nuevo, emparejamiento nuevo. |
| H-03 | Se mantiene, con la vigencia de D-11. | La fecha más alta vista ahora protege la vigencia firmada. No detecta un reloj detenido ni una restauración del almacenamiento (X-15). |
| H-04 | **Reforzado por D-14.** | PRF pasa de evaluarse a ser obligatoria en el piloto si el prototipo confirma soporte; verificación WebAuthn completa (X-08). |
| H-05 | Se mantiene, ampliado. | La clave se encadena en cada sobre, no en cada rotación; el secreto compartido se borra tras el emparejamiento; inventario de claves en CON-030 §5.1 (X-12). |
| H-06 | Conforme. | — |
| H-07 | **Reforzado.** | El aviso no limitaba los intentos. Ahora, tras tres fallos, la app no deja emparejar durante un tiempo, y el emparejamiento está especificado entero (X-04). |
| H-08 | **Sin efecto.** | La marca de cambio de móvil desaparece con D-10. |
| H-09 | Conforme, como mitigación parcial. | El tamaño fijo no oculta tiempos, frecuencia ni códigos de estado. |
| H-10 | Residual, en la EIPD (RD-06). | Severidad media (X-22). Ahora con referencia fija (D-13). |
| H-11 | **Sin efecto.** | La copia de él ya no lleva el vínculo (D-10), y el móvil anterior no conserva acceso a un vínculo nuevo (X-06). |
