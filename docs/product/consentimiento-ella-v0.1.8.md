# CON-033 · Consentimiento de ella en Consona Ella

| Campo | Valor |
|---|---|
| Issue | JUA-28 (CON-033). Relacionadas: JUA-41 (app de ella), JUA-22 (revisión jurídica), JUA-44 (violencia tecnológica y EIPD), JUA-66 (catalán) |
| Versión | v0.1.8 · 29 dic 2026 |
| Estado | **Propuesta para revisar.** Producto decidió D-01 y D-02 el 22-12 (apartado 10). Después la revisan la persona jurista (JUA-22) y la persona experta en violencia (JUA-44); el catalán, una persona nativa (JUA-66). |
| Construido en | Demostración de la app de ella con datos ficticios, `prototipo/demo-ella/` (PR #106). El apartado 11 dice en qué se diferencia de esta especificación. |
| Fuentes | ADR-001 §3 y C3 · [CON-007](../security/CON-007_AUTORIZACION_REVOCACION_Y_OFFLINE.md) · [CON-030](../security/CON-030_ARQUITECTURA_PRIMERA_VERSION.md) §2.1, §2.2, §6 y §8 · [JUA-42](../security/JUA-42_REVISION_ARQUITECTONICA_MODELO_E.md) §1.1, §4.2 y §4.3.1 · [CON-013](../security/CON-013_VIOLENCIA_TECNOLOGICA.md) V-08 a V-12 · [Panel](./panel-principal-v1.1.0.md) DA-01 a DA-11 · [Mapa de pantallas](./mapa-de-pantallas.md) 0.2 |
| No habilita | Datos reales, persistencia real ni piloto. La implementación sigue sujeta a ADR-001 (C1 a C10), JUA-13 y la ruta crítica del modelo E. |

**Convenciones.** Los textos van en castellano (ES) y catalán (CA). Cada texto lleva su estado: **aprobado** (con su origen), **de CON-030** o **de JUA-42** (textos de ejemplo de esos documentos, pendientes de revisión) o **propuesta** (nuevo en esta especificación). El catalán de las propuestas es un borrador para JUA-66. Las llaves `{…}` son valores calculados.

---

## 1. Qué cambia respecto a la descripción de JUA-28

La incidencia se escribió en octubre y noviembre, antes del modelo E. Desde entonces varias de sus preguntas tienen respuesta:

| Punto de JUA-28 | Hoy | Origen |
|---|---|---|
| Paso de los datos al móvil de él (opciones 1 a 3, D-18) | **Resuelto.** Los datos de ella se quedan en su móvil. A él le llega, cifrado de extremo a extremo por el servidor intermediario, solo el **resultado** de lo que ella comparte. No hay traspaso por QR ni entrada de fechas en el móvil de él. | JUA-42 (opción 3), ADR-003, CON-030 §5.3 y D-12 |
| Requisito 9 de CON-008 («el dispositivo de control no pide ni guarda datos de ciclo») | **Modificado:** el móvil de ella guarda sus fechas. | JUA-42 §1.3 |
| Lista de alcances | **Tres:** la fase, la cuenta atrás y el calendario, que incluye el historial de 6 ciclos (DA-10). | CON-030 §2.1 y §5.3 |
| Franja de edad | **Fuera.** No se pide ni le llega a él. | D4 de la revisión del 08-12 (PR #92) |
| Variables de ADR-002 | **Fuera de la primera versión:** el piloto no tiene aprendizaje local. | Decisión del 01-12-2026 |
| Frecuencia (D-17) | Un consentimiento inicial, sin renovación ni recordatorios. | DA-08 |
| Duraciones con valor marcado (D-20) | Sin nada marcado de antemano, con «No lo sé». | CON-007 §4.1 |
| Textos en inglés | **Fuera:** solo castellano y catalán en el piloto. | Simplificación hacia el piloto; hipótesis JUA-67 |
| Onboarding de él (0.1a a 0.1c) | Fuera de esta especificación: va en la app de él. Aquí solo se fija que el consentimiento **nunca** se da en el móvil de él. | Panel §4.1; mapa de pantallas D-04 |

## 2. Reglas

| ID | Regla | Origen |
|---|---|---|
| CS-01 | **En su móvil y solo ella.** El consentimiento se da en la app de ella, nunca en la de él. Ninguna declaración de él («mi pareja sabe que uso la app») lo sustituye. | ADR-001 §3; CON-007 §1 |
| CS-02 | **Emparejar no es consentir.** Tras emparejar, ella no comparte nada hasta que elige. | CON-030 §5.2; CON-007 M-06 |
| CS-03 | **Denegación por defecto.** Sin una decisión de ella, ningún alcance sale de su móvil. | CON-007, invariante 1 |
| CS-04 | **Antes de decidir, la explicación.** Qué se guarda y dónde, para qué, qué no puede concluir Consona, cómo dejar de compartir y el límite sin conexión, en la misma pantalla y antes de los alcances. | CON-007, invariante 2; ADR-001 §3.1 |
| CS-05 | **Uno a uno y sin nada marcado.** Cada alcance tiene su «Compartir» y su «No compartir», ninguno elegido de antemano. Aceptar uno no activa otro. | CON-007 §2.1 e invariante 3 |
| CS-06 | **Junto a cada alcance, lo que él puede deducir**, no solo lo que ve. | CON-030 §2.1 (D2, parte 2) |
| CS-07 | **Ver antes de decidir.** Desde la pantalla de consentimiento, ella puede ver exactamente lo que vería él con lo que está eligiendo, calculado en su móvil, sin red y sin guardar nada. | CON-030 §2.1 (N-01) |
| CS-08 | **Rechazar pesa lo mismo que aceptar.** Mismo tamaño, mismo estilo y mismo nivel. Rechazar no pide passkey ni explicaciones. | Mapa de pantallas 0.2 |
| CS-09 | **Rechazar no se nota más que no haber decidido.** La app de él muestra lo mismo si ella rechaza, si aún no ha elegido o si su sobre no ha llegado: «Emparejados, sin datos». | CON-015 D-B; mapa de pantallas, riesgo de 0.2 |
| CS-10 | **Contra la coerción.** El mensaje de V-11 va en la bienvenida, en esta pantalla, antes de los alcances, y en la ayuda. | CON-013 V-11 |
| CS-11 | **Aceptar y ampliar piden passkey;** dejar de compartir, en cualquiera de sus formas, no. | CON-030 §8, D-15 |
| CS-12 | **Sin renovación.** No se vuelve a preguntar ni se recuerda. Ella lo revisa cuando quiere desde su pantalla principal. | DA-08; CON-007, invariante 7 |
| CS-13 | **Lo que no puede impedir, se dice.** Capturas o apuntes de él fuera de la app, y que el borrado en su móvil espera a que él abra la app con conexión. | CON-013 §1.4 y E-12; CON-007 §6 |
| CS-14 | **Ningún alcance prohibido.** Ni deseo, actividad o consentimiento sexual, límites, disponibilidad, notas libres, nombres, contactos, ubicación o conducta. Tampoco observación de la pareja ni inferencias. | CON-007 §2.1 y §10.1 |

## 3. Flujo

```mermaid
flowchart TD
  A0["A.0 · Bienvenida<br/>confirma que tiene 18 años o más<br/>«Empezar» crea su passkey"] --> INI["Pantalla principal<br/>sus reglas, sin vínculo"]
  INI -->|"Invitar"| INV["Código de invitación<br/>8 caracteres, 10 minutos"]
  INV -->|"él lo escribe en su app"| COD["Código de 6 cifras<br/>los dos lo confirman"]
  COD -->|"ella confirma con passkey"| C02["0.2 · Qué quieres compartir<br/>(primer consentimiento)"]
  C02 -->|"Rechazar"| P0["Emparejados<br/>sin compartir nada"]
  C02 -->|"Aceptar (passkey)"| P1["Comparte lo elegido<br/>sale en el sobre del día"]
  P0 & P1 -->|"Cambiar lo que compartes"| C02b["0.2 · Cambiar lo que compartes"]
  C02b -->|"si quita algo"| V12["Antes de confirmar (V-12)<br/>así lo verá a partir de ahora"]
  C02b -->|"si solo añade (passkey)"| P1
  V12 -->|"Confirmar (passkey)"| P1
  V12 -->|"Dejar de compartir del todo"| FIN["Cierre del vínculo<br/>sin passkey"]
  P1 -->|"Dejar de compartir ya / Dejar que caduque"| FIN
```

* Ella puede apuntar sus reglas antes de emparejar. Lo que apunta es suyo: no sale de su móvil mientras no comparta nada (apartado 6).
* Cualquiera de los dos puede invitar (CON-030 D-07); el consentimiento y la confirmación del código siempre se hacen en la app de ella.
* Si su móvil no tiene bloqueo de pantalla, la app le pide activarlo **antes de compartir nada** (CON-030 §8). Si no lo activa, puede rechazar, pero no aceptar.

## 4. Pantalla 0.2 · Qué quieres compartir

Mismo contenido en el primer consentimiento y al cambiarlo, salvo donde se indica. Por este orden:

### 4.1. Título

| | ES | CA | Estado |
|---|---|---|---|
| Primera vez | Qué quieres compartir | Què vols compartir | Propuesta |
| Al cambiarlo | Cambiar lo que compartes | Canviar el que comparteixes | Propuesta |

### 4.2. Antes de nada (V-11)

> ES: Consona no es una app de control. Tú decides qué compartes y puedes dejar de hacerlo cuando quieras. No tienes que aceptar presiones ni nada que te haga sentir incómoda.
> CA: Consona no és una app de control. Tu decideixes què comparteixes i pots deixar de fer-ho quan vulguis. No has d'acceptar pressions ni res que et faci sentir incòmoda.

**Aprobado** por producto el 17-12 (CON-013 V-11); el catalán, pendiente de JUA-66.

### 4.3. La promesa, con «Más información»

> ES: Tú decides qué compartes. Tus datos viajan cifrados de extremo a extremo: nosotros no podemos leerlos.
> CA: Tu decideixes què comparteixes. Les teves dades viatgen xifrades d'extrem a extrem: nosaltres no les podem llegir.

**De JUA-42** §4.2; es la pregunta 4 de JUA-42 §4.6 para la revisión jurídica (JUA-22). «Más información», desplegable, con tres párrafos:

> ES: Solo vemos que llega un mensaje cifrado y cuándo, no lo que contiene. Guardamos solo el último, hasta que llega uno nuevo. Si en 90 días no nos llega nada de tu app, porque no la abres o porque has dejado que caduque, borramos el mensaje y el vínculo, y para volver a compartir hará falta emparejar de nuevo.
> CA: Només veiem que arriba un missatge xifrat i quan, no què conté. En guardem només l'últim, fins que n'arriba un de nou. Si en 90 dies no ens arriba res de la teva app, perquè no l'obres o perquè l'has deixat caducar, esborrem el missatge i el vincle, i per tornar a compartir caldrà emparellar-vos de nou.

**De JUA-42** §4.2, adaptado: decía «si ninguno de los dos abre Consona en {plazo}», pero desde el 10-12 solo cuentan los envíos de ella (CON-030 §6.5), y una pausa (V-08) no envía nada.

> ES: El cifrado te protege frente a nosotros y frente a quien vea la red, no frente a tu pareja: lo que compartes, él lo ve en su app.
> CA: El xifratge et protegeix davant nostre i de qui vegi la xarxa, no davant la teva parella: el que comparteixes, ell ho veu a la seva app.

**De JUA-42** §4.2 (G-01).

> ES: La app se actualiza sola, sin avisarte. Si alguien con acceso a nuestro servidor te sirviera una versión alterada, podrías no notarlo, y en la visita siguiente podría volver la normal sin dejar rastro.
> CA: L'app s'actualitza sola, sense avisar-te. Si algú amb accés al nostre servidor et servís una versió alterada, podries no notar-ho, i a la visita següent podria tornar la normal sense deixar rastre.

**De CON-030** §9.2 (CE-05).

### 4.4. Antes de elegir (solo en el primer consentimiento)

La explicación previa de CS-04. **Propuesta**, a partir de CON-030 y CON-007; en la demostración, «texto de la demostración».

| Qué cubre | ES | CA |
|---|---|---|
| Qué y dónde | Tus fechas se quedan en este móvil. A tu pareja solo le llega el resultado de lo que elijas aquí, calculado en tu móvil y cifrado de extremo a extremo: el servidor por el que pasa no puede leerlo. | Les teves dates es queden en aquest mòbil. A la teva parella només li arriba el resultat del que triïs aquí, calculat al teu mòbil i xifrat d'extrem a extrem: el servidor per on passa no el pot llegir. |
| Para qué | Sirve para que tu pareja entienda mejor el ciclo y te acompañe preguntando, sin suponer. | Serveix perquè la teva parella entengui millor el cicle i t'acompanyi preguntant, sense suposar. |
| Qué no puede concluir | Consona no sabe cómo te sientes ni lo deduce. Es una estimación: no diagnostica y no sirve para evitar ni para buscar un embarazo. | Consona no sap com et sents ni ho dedueix. És una estimació: no diagnostica i no serveix per evitar ni per buscar un embaràs. |
| Cómo dejar de compartir | Puedes dejar de compartir cuando quieras, sin passkey y sin dar explicaciones. | Pots deixar de compartir quan vulguis, sense passkey i sense donar explicacions. |
| Límite sin conexión | Si dejas de compartir sin conexión, o tu pareja no abre su app con conexión, puede seguir viendo lo último hasta la fecha que te enseña Consona, 30 días como mucho. | Si deixes de compartir sense connexió, o la teva parella no obre la seva app amb connexió, pot continuar veient l'últim fins a la data que et mostra Consona, 30 dies com a màxim. |
| Lo que queda fuera | Lo que tu pareja copie fuera de la app, como una captura, queda fuera de Consona. | El que la teva parella copiï fora de l'app, com una captura, queda fora de Consona. |

### 4.5. Los alcances, uno a uno

Cada alcance en su propio bloque: título, lo que él puede deducir y dos opciones, «Compartir» y «No compartir», ninguna marcada en el primer consentimiento. Al cambiarlo, aparece marcado lo que ya comparte. Orden fijo: fase, cuenta atrás, calendario.

| Alcance | Título (propuesta) | Lo que él puede deducir (de CON-030 §2.1) |
|---|---|---|
| `fase` | ES: La fase de cada día · CA: La fase de cada dia | ES: Tu pareja verá tu fase de cada día y la de las próximas semanas. Con eso puede saber cuándo empieza cada regla que apuntes, cuánto suelen durar tus ciclos y si pasa la fecha prevista sin que apuntes una regla. · CA: La teva parella veurà la teva fase de cada dia i la de les properes setmanes. Amb això pot saber quan comença cada regla que apuntis, quant solen durar els teus cicles i si passa la data prevista sense que apuntis cap regla. |
| `cuentaAtras` | ES: La cuenta atrás de la próxima regla · CA: El compte enrere de la propera regla | ES: Tu pareja verá cuántos días faltan, más o menos, para tu próxima regla. Con eso puede saber cuánto suelen durar tus ciclos y si pasa la fecha prevista sin que apuntes una regla. · CA: La teva parella veurà quants dies falten, més o menys, per a la teva propera regla. Amb això pot saber quant solen durar els teus cicles i si passa la data prevista sense que apuntis cap regla. |
| `calendario` | ES: El calendario de tus reglas · CA: El calendari de les teves regles | ES: Tu pareja verá las fechas y la duración de tus seis últimas reglas, y la próxima prevista. Si la prevista desaparece sin que apuntes una regla, puede notarlo. · CA: La teva parella veurà les dates i la durada de les teves sis últimes regles, i la propera prevista. Si la prevista desapareix sense que apuntis cap regla, ho pot notar. |

| Opción | ES | CA | Estado |
|---|---|---|---|
| Sí | Compartir | Compartir | Propuesta |
| No | No compartir | No compartir | Propuesta |

Junto al alcance `fase`, debajo de lo que él puede deducir, una nota **propuesta** (revisión clínica de JUA-16, BIE-03; bienvenida v0.1.2, D-05). Consona no pregunta por el método anticonceptivo ni por ninguna medicación (decisión de producto del 28-12-2026), así que se lo dice a ella:

> ES: Si usas un anticonceptivo hormonal que impide la ovulación, el sangrado no es una menstruación y las fases que verá tu pareja no corresponderán a lo que pasa en tu cuerpo.
> CA: Si fas servir un anticonceptiu hormonal que impedeix l'ovulació, el sagnat no és una menstruació i les fases que veurà la teva parella no correspondran al que passa al teu cos.

Debajo de los tres, dos avisos **de CON-030** (§2.1 y §2.2):

> ES: Aunque no compartas el calendario, con la fase o la cuenta atrás tu pareja puede ir conociendo tus fechas con el tiempo.
> CA: Encara que no comparteixis el calendari, amb la fase o el compte enrere la teva parella pot anar coneixent les teves dates amb el temps.

> ES: Tu pareja no ve los cambios al momento: le llegan en uno o dos días, si abres Consona. Lo que dejes de compartir le llega enseguida.
> CA: La teva parella no veu els canvis al moment: li arriben en un o dos dies, si obres Consona. El que deixis de compartir li arriba de seguida.

### 4.6. Ver lo que puede ver tu pareja

Un enlace que abre la vista previa con lo que esté eligiendo; un alcance sin elegir cuenta como «No compartir».

| | ES | CA | Estado |
|---|---|---|---|
| Enlace | Ver lo que puede ver tu pareja → | Veure el que pot veure la teva parella → | Propuesta *(v0.1.5: antes, «verá»; revisión clínica de JUA-16, SUG-07)* |
| Sin reglas apuntadas | Ejemplo con datos inventados: todavía no has apuntado ninguna regla. | Exemple amb dades inventades: encara no has apuntat cap regla. | De CON-030 §2.1 |

La vista usa las pantallas de la app de él con el mismo resultado que iría en el sobre, y debajo dice sus límites (CON-030 §2.1). Propuesta:

| ES | CA |
|---|---|
| Muestra lo que tu pareja puede ver, no lo que está mirando. Consona no sabe si abre su app ni cuándo, y no se lo dice a nadie. | Mostra el que la teva parella pot veure, no el que està mirant. Consona no sap si obre la seva app ni quan, i no ho diu a ningú. |
| Es una simulación hecha en tu móvil con tus datos, no una confirmación de lo que conserva su app. | És una simulació feta al teu mòbil amb les teves dades, no una confirmació del que conserva la seva app. |
| Lo que tu pareja tenga apuntado fuera de la app, como una captura o una nota, queda fuera. | El que la teva parella tingui apuntat fora de l'app, com una captura o una nota, queda fora. |

### 4.7. Lo que lee tu pareja

*(v0.1.6)* El bloque BIE-06 de la [bienvenida](../education/bienvenida-v0.1.3.md), con su texto exacto y el botón «Ver todo lo que lee tu pareja». Va aquí, antes de los botones, y siempre en su pantalla principal, debajo de «Qué compartes».

El botón abre, en solo lectura, las mismas pantallas y el mismo texto que la app de él (B-07): la bienvenida (BIE-01 a BIE-04, con el mensaje contra la coerción que él lee en el primer paso), «Cómo funciona» (RUE-04 a RUE-09 de [`rueda-ciclo-v0.1.3.md`](../education/rueda-ciclo-v0.1.3.md)), las tarjetas de las cuatro fases, las cuatro pantallas de «Comprender» y «Antes de la regla», con sus fuentes.

Es contenido fijo: no usa sus datos, no pide desbloquear, no usa la red y no anota qué se abre. Al volver al consentimiento, lo que estuviera eligiendo sigue igual. Delante del índice, dos frases **propuestas**, porque los textos están escritos para él:

> ES: Es lo que lee tu pareja en su app, palabra por palabra. Está escrito para tu pareja: donde dice «tu pareja», habla de ti.
> CA: És el que llegeix la teva parella a la seva app, paraula per paraula. Està escrit per a la teva parella: on diu «la teva parella», parla de tu.

> ES: Es contenido general, igual para todo el mundo: no usa tus datos. Consona no te dice qué ha leído tu pareja, ni le dice que tú lo has abierto.
> CA: És contingut general, igual per a tothom: no fa servir les teves dades. Consona no et diu què ha llegit la teva parella, ni li diu que tu ho has obert.

### 4.8. Botones

| | ES | CA | Comportamiento |
|---|---|---|---|
| Primera vez | Rechazar · Aceptar | Rebutjar · Acceptar | «Aceptar» se activa cuando los tres alcances tienen respuesta y pide passkey. «Rechazar» no pide nada: ella sigue emparejada sin compartir (D-01, decidido el 22-12). |
| Al cambiarlo | Cancelar · Guardar los cambios | Cancel·lar · Desar els canvis | «Guardar» pide passkey. Si quita algo, antes pasa por el aviso de V-12 (apartado 5.3). |

Debajo, una nota **propuesta**:

> ES: Para aceptar, elige «Compartir» o «No compartir» en cada apartado: no hay nada marcado de antemano.
> CA: Per acceptar, tria «Compartir» o «No compartir» a cada apartat: no hi ha res marcat d'entrada.

## 5. Qué pasa con cada decisión

### 5.1. Por alcance

| Decisión | En el móvil de ella | Qué sale | En el móvil de él |
|---|---|---|---|
| **Aceptar** (passkey) | Guarda el alcance con la fecha de hoy («desde») y lo anota en los cambios recientes. | El resultado de ese alcance, en el sobre del día, que el servidor intermediario publica a las 01:01. | Lo ve a partir de la publicación, si abre su app con conexión. |
| **Rechazar** o dejarlo en «No compartir» | No guarda nada de ese alcance. | Nada de ese alcance. | No hay campo para él. No puede distinguir «rechazado» de «sin datos» (CS-09). |
| **Ampliar** más tarde (passkey) | Como aceptar, con su propia fecha «desde». | En el sobre siguiente: como mucho uno al día (CON-030 §6.1). | Lo ve al día siguiente como pronto. |
| **Quitar** un alcance (passkey, tras V-12) | Lo borra de lo que comparte y lo anota en los cambios recientes. | **Al momento**, un sobre sin ese alcance, que el servidor intermediario publica sin esperar a las 01:01. | Al aceptar ese sobre, bloquea y borra el resultado del alcance (CON-007 §10.2). Nota que ha desaparecido (US-04, inherente). |

### 5.2. Todo a la vez

Las dos formas de dejar de compartir del todo, las dos **sin passkey** (CON-013 V-08, CON-030 D-15). Textos **de CON-030** §2.2:

> ES: Dejar de compartir ya: tu pareja deja de verlo en cuanto abra su app con conexión.
> CA: Deixar de compartir ara: la teva parella deixa de veure-ho tan bon punt obri la seva app amb connexió.

> ES: Dejar que caduque: no se envía nada más. Tu pareja ve lo último hasta el {fecha} y después, nada. Puedes reanudar o dejar de compartir cuando quieras.
> CA: Deixar que caduqui: no s'envia res més. La teva parella veu l'últim fins al {fecha} i després, res. Pots reprendre o deixar de compartir quan vulguis.

«Dejar de compartir ya» cierra el vínculo: para volver hace falta emparejar de nuevo y un consentimiento nuevo, sin datos heredados (CON-007, invariante 10; JUA-42 §4.3.1). «Dejar que caduque» es una pausa dentro del vínculo; reanudar pide passkey.

### 5.3. Antes de quitar algo (V-12)

Antes de pedir la passkey, la app le enseña cómo lo verá él a partir de entonces y le ofrece dejar de compartir del todo. Texto **de CON-030** §2.2:

> ES: Así lo verá tu pareja a partir de ahora. Notará que ya no está {lo que retiras}. · Dejar de compartir del todo
> CA: Així ho veurà la teva parella a partir d'ara. Notarà que ja no hi és {el que retires}. · Deixar de compartir del tot

Con más de un alcance, en plural: «Notará que ya no están la fase y el calendario» (CA: «Notarà que ja no hi són la fase i el calendari»).

### 5.4. Lo que ve ella después

El indicador permanente de su pantalla principal (CON-030 §2.2, V-04 y D-11) dice qué comparte, desde cuándo y hasta cuándo lo ve él; los cambios recientes, los últimos 90 días (US-05). Sus textos están en CON-030 §2.2 y no se repiten aquí.

## 6. Lo que es de ella y no es un alcance

Sus datos se quedan en su móvil y no necesitan consentimiento para guardarse ahí; solo sale el resultado de los alcances que comparte.

| Dato | Regla | Origen |
|---|---|---|
| Inicios de regla, con su duración si la sabe | Ella los apunta, corrige o borra con passkey. Se guardan los 7 últimos inicios (6 ciclos). Borrar es borrar: no hay papelera. | DA-01, DA-11; CON-030 §6.3 (PD-01) |
| «Solo para mí» | Una regla marcada así cuenta para su estimación y no para lo que le llega a él. | CON-013 V-10 |
| Duración habitual del ciclo y de la regla | Opcionales, sin nada marcado y con «No lo sé». Declararlas o cambiarlas pide passkey. Ajustan su estimación; a él solo le llega el resultado (D-02, decidido el 22-12). Detalle debajo. | DA-01, DA-06, DA-07 |
| Consentimiento por alcance, fechas «desde» y cambios recientes | Solo en su móvil. Ningún registro de consentimiento viaja (apartado 7). | CON-007 §10.2; CON-030 §2.2 |

### Duraciones habituales

Decidido por producto el 28-12. Todos los textos son **propuesta**.

| | ES | CA |
|---|---|---|
| Título | Tus duraciones habituales | Les teves durades habituals |
| Ciclo | Cuánto suele durar tu ciclo, de un inicio de regla al siguiente | Quant sol durar el teu cicle, d'un inici de regla al següent |
| Regla | Cuántos días suele durar tu regla | Quants dies sol durar la teva regla |
| Explicación | Son opcionales y se quedan en este móvil. Ajustan tu estimación; a tu pareja solo le llega el resultado. | Són opcionals i es queden en aquest mòbil. Ajusten la teva estimació; a la teva parella només li arriba el resultat. |
| Aviso | Si indicas cuánto suele durar tu regla, tu pareja puede deducirlo. | Si indiques quant sol durar la teva regla, la teva parella ho pot deduir. |

* **El aviso** (producto, 29-12) va justo debajo de la explicación, en su pantalla principal y donde lo indica. Que ningún campo la nombre no impide deducirla: los días de menstruación de la fase cambian con ella y, en el calendario, una regla sin duración apuntada la lleva. Lo del ciclo ya lo dicen los textos de 4.5.
* **Opciones:** «No lo sé» (lo que aparece si no ha indicado nada) y días enteros: el ciclo, de 15 a 60; la regla, de 1 a 10. Los márgenes solo descartan errores: no son rangos clínicos, y la app no dice si un valor es normal (DA-07).
* **Cómo se usan** (DA-06): la regla dura lo que apuntó en la última; si no lo apuntó, la duración habitual; si tampoco, 5 días. El ciclo es el valor central de sus ciclos si hay dos o más; si no, el habitual; si tampoco, 29 días.
* **En el calendario que ve él**, una regla sin duración apuntada lleva la habitual, o 5 días, marcada como referencia: no es la de esa regla.
* **Le llegan** con el sobre del día siguiente, como cualquier cambio de sus datos (5.1). Ningún campo del sobre las nombra.

**De dónde sale cada duración.** Debajo de sus duraciones, la app de ella dice qué valor usa su estimación y de dónde sale (DA-06). Si el ciclo indicado y el calculado no coinciden, dice los dos y no califica la diferencia.

| Caso | ES | CA |
|---|---|---|
| Ciclo calculado | Tu estimación usa un ciclo de {n} días, calculado con tus {k} últimos ciclos. | La teva estimació fa servir un cicle de {n} dies, calculat amb els teus {k} últims cicles. |
| Indicado y distinto del calculado (se añade) | Indicaste {d} días: con dos ciclos o más se usa el calculado. Puedes cambiar lo que indicaste. | Vas indicar {d} dies: amb dos cicles o més es fa servir el calculat. Pots canviar el que vas indicar. |
| Ciclo indicado | Tu estimación usa el ciclo que indicaste, {d} días: todavía no hay dos ciclos para calcularlo. | La teva estimació fa servir el cicle que vas indicar, {d} dies: encara no hi ha dos cicles per calcular-lo. |
| Ciclo de referencia | Tu estimación usa una referencia general de {n} días, no la tuya: todavía no hay dos ciclos para calcularlo. | La teva estimació fa servir una referència general de {n} dies, no la teva: encara no hi ha dos cicles per calcular-lo. |
| Regla apuntada | La regla cuenta {n} días: los que apuntaste en la última. | La regla compta {n} dies: els que vas apuntar a l'última. |
| Regla habitual | La regla cuenta {n} días: la duración habitual que indicaste. | La regla compta {n} dies: la durada habitual que vas indicar. |
| Regla de referencia | La regla cuenta {n} días, una referencia general: no apuntaste cuántos duró la última. | La regla compta {n} dies, una referència general: no vas apuntar quants va durar l'última. |

Sin ninguna regla apuntada no hay estimación y no se dice nada. Con 1, «1 día».

* **En la app de él no se dice de dónde sale.** Habría que añadirlo al sobre, y sería un dato nuevo sobre ella: él sabría si ha indicado duraciones o si tiene pocas reglas apuntadas. Si se quiere, es una decisión aparte, con la persona experta (JUA-44), que cambiaría lo que él puede deducir (4.5) y la EIPD.
* **Umbral provisional:** el estimador del prototipo calcula el ciclo con dos ciclos; el panel habla de 3 a 6 (RU-05). Lo fija el motor auditado (CON-032), y el texto «dos ciclos» cambia con él.

### Aviso antes de borrar una regla

Borrar una regla pide confirmarlo y, después, la passkey. El aviso parte de JUA-42 §1.1, sin la papelera, que desapareció el 11-12. JUA-42 decía «la próxima vez que abra Consona», pero desde el envío diario (CON-030 §6.1) un borrado le llega a él con el envío siguiente, en uno o dos días. Por eso se reescribe y depende de la situación (producto, 28-12). Todos los textos son **propuesta**.

Siempre:

> ES: ¿Borrar esta regla? No se puede deshacer.
> CA: Esborrar aquesta regla? No es pot desfer.

Y debajo, según el caso:

| Caso | ES | CA |
|---|---|---|
| Comparte algún alcance, su pareja tiene un envío vigente y la regla no es «solo para mí» | Se borrará también del móvil de tu pareja con el próximo envío: en uno o dos días, si abres Consona. | També s'esborrarà del mòbil de la teva parella amb el proper enviament: d'aquí a un o dos dies, si obres Consona. |
| En pausa («Dejar que caduque», 5.2), con un envío vigente | Tu pareja puede seguir viéndola hasta el {fecha}, como todo lo que compartiste; después, nada. · Dejar de compartir ya | La teva parella la pot continuar veient fins al {fecha}, com tot el que vas compartir; després, res. · Deixar de compartir ara |
| Cerrando el vínculo, o recién cerrado, mientras él aún puede ver el último envío | Tu pareja puede seguir viéndola como máximo hasta el {fecha}, como todo lo que compartiste; después, nada. | La teva parella la pot continuar veient com a màxim fins al {fecha}, com tot el que vas compartir; després, res. |
| Regla «solo para mí», sin vínculo, emparejados sin compartir nada, o sin ningún envío vigente | Nada más: él no la tiene. | |

* {fecha} es la vigencia del último envío, la misma que da el indicador (5.4).
* En pausa no sale ningún envío para borrarla: rompería la pausa (V-08) y le diría a él que ella ha hecho algo. En su lugar, el aviso ofrece «Dejar de compartir ya», como el de V-12 ofrece dejar de compartir del todo (5.3).
* «Puede seguir viéndola», y no «la sigue viendo», porque la app no sabe si la regla iba en el último envío: pudo apuntarla después.
* **Límite conocido:** si ella marcó la regla como «solo para mí» hoy, él la tiene hasta el envío siguiente, pero el aviso no lo dice; ese envío la quita igualmente. Lo mismo con un vínculo anterior que aún pueda verse: el aviso no lo menciona.

## 7. Registro del consentimiento

* Su móvil guarda, por alcance, si lo comparte y desde qué día, y los cambios de los últimos 90 días con fecha y hora. Se borra con «Borrar todo» (CON-030 §2.2, US-07).
* No viaja ningún registro de consentimiento. Él solo recibe los alcances compartidos, y el servidor intermediario, un sobre cifrado de tamaño fijo.
* Consona no conoce la identidad de nadie (DA-09). La app solo puede afirmar «confirmado en su dispositivo con su desbloqueo».

**Pregunta abierta para JUA-22** (pregunta 3 de JUA-42 §4.6): si eso basta para acreditar el consentimiento explícito (arts. 7.1 y 9.2.a del RGPD).

## 8. Requisitos antes de la pantalla 0.2

| Requisito | Regla | Origen |
|---|---|---|
| Edad | 18 años o más, confirmado en la bienvenida (A.0). | D-03 |
| App instalada | Obligatoria en iPhone y Android: sin instalar, el navegador puede borrar sus datos. | CON-030 D-03 |
| Passkey | Creada al empezar, con verificación del usuario. | CON-030 §8 |
| Bloqueo de pantalla | Si no hay, se le pide activarlo antes de aceptar. | CON-030 §8; JUA-42 §5 |
| Vínculo | Emparejadas con el código de 6 cifras confirmado en los dos móviles. | CON-030 §5.2 |

**Casilla de edad (A.0).** *(v0.1.8, decisión de producto del 29-12-2026.)* Va en la bienvenida, encima de «Empezar», sin marcar. «Empezar» no se activa hasta que ella la marca. La app no guarda la edad ni la fecha de nacimiento, y él no recibe nada de esto. Es una declaración: la app no comprueba la edad.

> ES: Tengo 18 años o más.
> CA: Tinc 18 anys o més.

**Aprobado** en castellano (BIE-05 de la [bienvenida](../education/bienvenida-v0.1.3.md), el mismo texto que marca él). El catalán es un borrador para JUA-66.

## 9. Trazabilidad

| Requisito | Dónde se cumple |
|---|---|
| ADR-001 §3.1, explicación previa | 4.4 (CS-04) |
| ADR-001 §3.2, decisión directa, no una casilla de la pareja | CS-01, 4.7 |
| ADR-001 C3, consentimiento directo, comprensible y granular | CS-04 a CS-08, 4.5 |
| ADR-001 C4 y C5, retirada y caso sin conexión | 5.1 a 5.3, 4.4 (límite sin conexión) |
| ADR-002 P2, granular por categoría y fuente | No aplica en la primera versión: sin variables (apartado 1). |
| CON-007, invariantes 1 a 3 | CS-03 a CS-05 |
| CON-007, invariantes 4, 5, 9 y 10 | 5.1 y 5.2; los aplica el protocolo (pruebas del prototipo PA-05, PA-40 y PA-45) |
| CON-007 §2.1, alcances prohibidos | CS-14 |
| CON-007 §6, mensajes honestos | 4.4, 5.2, 6 (aviso al borrar) |
| CON-008 y ADR-003, nada en claro por el servidor intermediario | 5.1, 7 |
| CON-013 V-08, V-10, V-11, V-12 | 5.2, 6, 4.2, 5.3 |
| CON-030 §2.1, vista previa y lo que él deduce | 4.5, 4.6 |
| Panel DA-01 a DA-03, DA-06 y DA-07 | 6 (con D-02) |
| Panel DA-08 y DA-09 | CS-12; 7 |
| Panel DA-10 (historial) | Alcance `calendario` (4.5) |

## 10. A decidir

| ID | Pregunta | Propuesta | Quién |
|---|---|---|---|
| D-01 | **«Rechazar» en el primer consentimiento:** ¿deja el vínculo sin compartir nada o lo cierra? JUA-42 §4.3.1 evitó dejar «credenciales dormidas» al retirar el consentimiento; un vínculo sin alcances se parece. | **Decidido por producto (22-12): mantenerlo abierto**, como hace la demostración: emparejar no es consentir (CS-02), ella puede decidir más tarde sin repetir el emparejamiento, y él no distingue rechazar de no haber decidido (CS-09). Salir sigue a un toque: «Dejar de compartir ya». Si no lo usa, el vínculo se borra a los 90 días sin envíos (CON-030 §6.5). | Producto (decidido); lo valida JUA-44 |
| D-02 | **Duraciones habituales:** DA-03 pedía un alcance propio para las fechas y otro para las duraciones. En el modelo E no viajan ni unas ni otras: solo el resultado. | **Decidido por producto (22-12): datos de ella, sin alcance** (apartado 6). Se quedan en su móvil como sus fechas, y la explicación previa ya lo dice (4.4, «Qué y dónde»). Añadidas a la app simulada de ella el 28-12 (apartado 6). | Producto (decidido) |
| D-03 | **Edad mínima en la app de ella.** La de él pide 18 años o más (0.1c); la de ella no preguntaba la edad. | **Decidido por producto (29-12): pedir también 18 o más**, con una casilla sin marcar en la bienvenida y sin guardar la edad (apartado 8). | Producto (decidido); JUA-22 dirá si basta con la declaración |
| D-04 | **Aviso al ampliar lo compartido** (US-05, CON-030 §2.2): la revisión propuso un retraso y un aviso. El retraso ya existe (sobre del día siguiente). | Sin aviso adicional; el indicador y los cambios recientes ya lo muestran en la siguiente apertura. | JUA-44 |
| D-05 | **Textos «propuesta»** de los apartados 4 a 6. | Revisarlos con la persona experta de JUA-44 y la persona jurista de JUA-22; el catalán, con JUA-66. | JUA-44, JUA-22, JUA-66 |

## 11. Construido en la demostración

La [demostración de la app de ella](../../prototipo/demo-ella/) (PR #106) sigue esta especificación salvo en:

| Diferencia | Tarea |
|---|---|
| ~~Sin «Más información» de 4.3.~~ | Hecho el 28-12 (PR #109). |
| Sin comprobación de bloqueo de pantalla ni de instalación (apartado 8): en un navegador no se puede saber. | Queda para la app real; en la demostración, una nota. |
| ~~Sin duraciones habituales (D-02).~~ | Hecho el 28-12, con de dónde sale cada duración (apartado 6). |
| ~~Sin aviso antes de borrar una regla (apartado 6).~~ | Hecho el 28-12, con los casos de la v0.1.1. |
| ~~Sin «Lo que lee tu pareja» (4.7).~~ | Hecho el 29-12, con el contenido en un módulo común a las dos demostraciones ([`prototipo/contenido/`](../../prototipo/contenido/)). |
| Solo en castellano. | Catalán tras JUA-66. |

## 12. Criterios de aceptación de JUA-28

| Criterio | Estado |
|---|---|
| Especificación versionada con el flujo, el texto exacto de la explicación previa, la lista cerrada de alcances y el comportamiento de aceptación, rechazo, modificación y retirada de cada uno | Este documento (apartados 3 a 6), pendiente de revisión |
| Trazabilidad a ADR-001, ADR-002, CON-007 y CON-008, sin ampliar sus límites | Apartado 9 |
| Revisión arquitectónica del paso de los datos al móvil de él | Hecha en JUA-42 y CON-030 (apartado 1) |
| Ningún alcance para deseo, actividad o consentimiento sexual, límites, disponibilidad, notas libres, nombres, contactos ni ubicación | CS-14 |
| Franja de edad como alcance propio | **Ya no aplica:** se quitó el 17-12 (D4) |

## Historial

| Versión | Fecha | Cambio |
|---|---|---|
| v0.1.8 | 29 dic 2026 | Apartado 8: casilla «Tengo 18 años o más» en la bienvenida, sin guardar la edad (D-03, decidida por producto). |
| v0.1.7 | 29 dic 2026 | Apartado 6: aviso de que su pareja puede deducir la duración habitual de su regla si la indica. |
| v0.1.6 | 29 dic 2026 | Nuevo apartado 4.7: «Lo que lee tu pareja» (BIE-06 y B-07 de la bienvenida), aquí y en la pantalla principal; los botones pasan al 4.8. |
| v0.1.5 | 28 dic 2026 | Apartado 4.6: «Ver lo que puede ver tu pareja», sin afirmar que lo recibe (revisión clínica de JUA-16, SUG-07). |
| v0.1.4 | 28 dic 2026 | Apartado 4.5: el calendario muestra solo la próxima regla prevista (revisión clínica de JUA-16; CON-030 §2.1, al día). |
| v0.1.3 | 28 dic 2026 | Apartado 4.5: nota sobre los anticonceptivos hormonales junto al alcance `fase` (revisión clínica de JUA-16; sin preguntar por el método). |
| v0.1.2 | 28 dic 2026 | Apartado 6: duraciones habituales (opciones, cómo se usan, textos) y, en la app de ella, de dónde sale cada duración de su estimación (DA-06); en la de él no. D-02 y apartado 11, al día. |
| v0.1.1 | 28 dic 2026 | Apartado 6: el aviso antes de borrar una regla se reescribe (le llega a él con el envío siguiente, no al abrir su app) y cambia según el caso: compartiendo, en pausa, cerrando el vínculo o sin nada que él tenga. Apartado 11: «Más información» y el aviso, hechos en la demostración. |
| v0.1.0 | 22 dic 2026 | Primera versión, a partir del modelo E (CON-030, JUA-42), de las decisiones de CON-013 y de la demostración de la app de ella (PR #106). Producto decide D-01 («Rechazar» deja el vínculo abierto) y D-02 (duraciones sin alcance). |
