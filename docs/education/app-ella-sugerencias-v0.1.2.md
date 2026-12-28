# Consona — App de ella: sugerencias de actualización v0.1.2

**Issues:** JUA-41 (app mínima de la persona afectada), JUA-48 (motor de estimación), JUA-42 (revisión arquitectónica, pregunta 4) y JUA-43 (revisión externa de seguridad, decisión D-11 de CON-030).
**Estado:** Borrador para revisión de producto. Aplica la revisión clínica del paquete v2 de JUA-16 ([`docs/review/jua-16-v2/`](../review/jua-16-v2/)), decisiones de producto del 28-12-2026, y pone al día lo que cambió desde el 03-12 (envío diario, alcances, estimación tras la ventana). La v0.1.1 es el artefacto A13 y se conserva sin cambios; la v0.1.0, también.
**Reglas:** especificación del panel v1.5.0, DA-11, §3.5 y §3.6 ([`panel-principal-v1.1.0.md`](../product/panel-principal-v1.1.0.md)). Código: [`src/motor/sugerencia.js`](../../src/motor/sugerencia.js).
**Público y tono:** la persona afectada, en segunda persona. Frases breves, sin urgencia, sin culpa y sin mencionar a su pareja como quien espera.
**Idiomas:** castellano (ES) y catalán (CA). El catalán necesita la revisión de una persona nativa antes del piloto.
**No habilita:** datos reales ni persistencia. Depende del modelo E (JUA-13) y de la revisión arquitectónica (JUA-42).

> Este documento fija el texto exacto de las sugerencias que la app de ella muestra **dentro de la app**, al abrirla o al volver a ella. No hay notificaciones push ni avisos programados (decisión de producto del 13-11-2026). Las llaves `{…}` son valores calculados; no se muestran tal cual. Cualquier cambio exige una nueva versión.

## 1. Reglas propias

| ID | Regla |
|---|---|
| S-01 | Una sugerencia es una invitación, nunca una obligación. Siempre se puede posponer con «Ahora no». |
| S-02 | La falta de registro solo significa que falta información. Nunca se interpreta como ausencia de regla, retraso ni embarazo, y nunca se dice «retraso». |
| S-03 | Ninguna sugerencia menciona a su pareja como alguien que espera, pide o necesita la fecha. |
| S-04 | Ninguna sugerencia pide ampliar lo que comparte ni renovar el consentimiento (DA-08). |
| S-05 | En la app de ella no se afirma que su pareja haya recibido o leído nada sin evidencia técnica (JUA-42): «lo ve hasta el», que es un máximo, y «previsualización». |
| S-06 | Sin sugerencias cuando no comparte nada. *(v0.1.2: antes, «ni cuando no comparte el alcance «fechas»», que ya no existe; y con anticoncepción que impida estimar la fase, estado que el piloto no usa porque no pregunta por el método.)* |
| S-07 | Sin «Aún no ha empezado» en el piloto. |

## 2. Texto

### SUG-01 · Sin ninguna regla registrada

**Cuándo:** el motor devuelve «datos insuficientes» y ella comparte algún alcance.

> ES: Todavía no has registrado ninguna regla. Si quieres, añade el día en que empezó la última. Puedes guardarla solo para ti: registrar no obliga a compartir.
> CA: Encara no has registrat cap regla. Si vols, afegeix el dia en què va començar l'última. La pots guardar només per a tu: registrar no obliga a compartir.

### SUG-02 · Dentro del intervalo previsto

**Cuándo:** estado normal y hoy está dentro del intervalo previsto para la próxima regla. Es discreta: no se destaca más que el resto.

> ES: Si te ha venido la regla, puedes registrarla.
> CA: Si t'ha vingut la regla, la pots registrar.

### SUG-03 · Pasado el intervalo sin registro

**Cuándo:** pasada la ventana prevista sin una fecha nueva (estado sin estimación; *v0.1.2: antes, «menstruación estimada sin confirmar, estimación sin confirmar o datos antiguos», que se retiraron con PRV-04 y PRV-05 de la previsión*).

> ES: Tu última regla registrada empezó el {fecha}. Si has tenido otra desde entonces, puedes añadirla.
> CA: La teva última regla registrada va començar el {fecha}. Si n'has tingut una altra des d'aleshores, la pots afegir.

### SUG-04 · Sugerencia neutral

**Cuándo:** el motor no puede calcular un intervalo vigente («fuera de vigencia») y han pasado 21 días o más desde el último inicio registrado. No se aplica a los estados en los que el producto ha decidido no ofrecer previsiones (S-06).

> ES: ¿Quieres revisar tus fechas? Tu última regla registrada empezó el {fecha}.
> CA: Vols revisar les teves dates? La teva última regla registrada va començar el {fecha}.

### SUG-05 · Acciones

**Cuándo:** con SUG-01 a SUG-04. «Corregir última fecha» solo aparece si hay alguna registrada.

> ES: Registrar fecha | Ahora no | Corregir última fecha
> CA: Registrar la data | Ara no | Corregir l'última data

### SUG-06 · Hasta cuándo lo ve tu pareja

**Cuándo:** siempre que comparte algo, debajo del indicador de lo que comparte (panel §3.6, V-04). Sustituye a «Última información enviada» y «Pendiente de enviar» de la v0.1.0. `{fecha}` es la fecha de vigencia del último sobre que el relé ha aceptado: 30 días después de su emisión (CON-030, D-11). No cambia mientras la app está abierta.

Si el último envío ha llegado al servidor:

> ES: Tu pareja puede verlo como máximo hasta el {fecha}. Se renueva una vez al día, cuando abres Consona con conexión.
> CA: La teva parella ho pot veure com a màxim fins al {fecha}. Es renova un cop al dia, quan obres Consona amb connexió.

Si el último envío ha fallado o ha abierto la app sin conexión:

> ES: No se ha podido actualizar. Tu pareja puede verlo como máximo hasta el {fecha}.
> CA: No s'ha pogut actualitzar. La teva parella ho pot veure com a màxim fins al {fecha}.

Dice «como máximo»: no afirma que su pareja lo esté viendo ni que lo haya recibido (S-05). Él no ve ninguna fecha. Debajo, «Más información», plegado:

> ES: Es la fecha en que la app de tu pareja deja de mostrarlo, aunque no la abra. Si dejas de compartir antes, deja de verlo en cuanto abra su app con conexión. Lo que haya copiado fuera de la app, como una captura, queda fuera de Consona.
> CA: És la data en què l'app de la teva parella deixa de mostrar-ho, encara que no l'obri. Si deixes de compartir abans, deixa de veure-ho tan bon punt obri la seva app amb connexió. El que hagi copiat fora de l'app, com una captura, queda fora de Consona.

### SUG-07 · Previsualización

**Cuándo:** título del bloque «Así puede verlo tu pareja», en segundo término.

> ES: Previsualización: esto es lo que podrá ver tu pareja con lo que compartes.
> CA: Previsualització: això és el que podrà veure la teva parella amb el que comparteixes.

### SUG-08 · Lo que no significa no registrar

**Cuándo:** bajo SUG-03 y SUG-04.

> ES: Si no registras una fecha, Consona no saca ninguna conclusión: solo le falta información.
> CA: Si no registres cap data, Consona no en treu cap conclusió: només li falta informació.

### SUG-09 · Su estado

**Cuándo:** en la pantalla de inicio de ella, si el motor calcula un intervalo vigente.

> ES: Próxima regla estimada: entre el {fecha} y el {fecha2}.
> CA: Propera regla estimada: entre el {fecha} i el {fecha2}.

Debajo, siempre:

> ES: Es una estimación a partir de tus fechas. No sirve para evitar ni para buscar un embarazo.
> CA: És una estimació a partir de les teves dates. No serveix per evitar ni per buscar un embaràs.

## 3. Parámetros

| Parámetro | Valor inicial | Naturaleza |
|---|---|---|
| Días para la sugerencia neutral (SUG-04) | 21 | De experiencia de uso, no clínico. Se ajusta sin tocar el motor. |
| Días que dura «Ahora no» | 7 | De experiencia de uso. El aplazamiento vale para esa sugerencia y ese último inicio: si cambia cualquiera de los dos, se anula. |

Los días se cuentan desde el inicio de la regla registrada, como fecha de calendario, no desde la última apertura ni desde el momento del registro.

## 4. Exclusiones comprobadas

La v0.1.2 no contiene:

- [x] «Retraso», «tarde», «falta la regla» ni alusiones a un embarazo.
- [x] Menciones a la pareja como alguien que espera o pide la fecha.
- [x] Peticiones de compartir más datos o de renovar el consentimiento.
- [x] Afirmaciones de que la pareja ha recibido o leído la información.
- [x] Urgencia, culpa, rachas ni métricas de uso.
- [x] Edad ni otras variables.

## 5. Qué debe valorar la persona revisora

- Si SUG-03 y SUG-08 evitan que la falta de registro se lea como un retraso o una sospecha de embarazo.
- Si el tono de SUG-02 es lo bastante discreto.
- Si el catalán es natural (revisión por una persona nativa).
- Si SUG-06 se entiende como un máximo y no como la garantía de que su pareja deja de tener los datos. Lo revisa también la persona experta de JUA-44.

## 6. Decisiones

| ID | Decisión | Estado |
|---|---|---|
| D-01 | Revisión clínica de JUA-16 (SUG-01, SUG-04, SUG-06, SUG-07 y SUG-09 aceptados con cambios; PR-27). | **Decidida (28-12-2026):** SUG-01 separa registrar de compartir (puede guardarla solo para sí, V-10); SUG-06 dice «como máximo», «una vez al día», y su «Más información» explica la renovación, la retirada y las copias externas; SUG-07 dice «podrá ver»; SUG-09 lleva el aviso de estimación y de que no sirve como anticonceptivo; SUG-02 se presenta sin realce. **Se desestiman:** que SUG-04 deje de reaparecer hasta una fecha nueva («Ahora no» ya la hace opcional, y que vuelva a salir ayuda a mantener las fechas al día, que es lo que hace útil la estimación); y reforzar en SUG-03 y SUG-08 que no registrar no es un retraso, porque obligaría a escribir «retraso», que S-02 prohíbe, y SUG-08 ya dice que solo falta información. |

## 7. Historial

### [0.1.2] — 28-12-2026 (revisión clínica de JUA-16)

- SUG-01, SUG-06, SUG-07 y SUG-09, según D-01. SUG-02, sin realce en la presentación. SUG-04, sin cambios.
- Al día con lo decidido desde el 03-12: «una vez al día» en SUG-06 (envío diario, CON-030 §6.1), «algún alcance» en SUG-01 y S-06, y el «Cuándo» de SUG-03 tras la retirada de PRV-04 y PRV-05.
- La v0.1.1 (A13 del paquete v2) se conserva sin cambios.


### [0.1.1] — 03-12-2026

- SUG-06 pasa a decir hasta cuándo lo ve su pareja, con la fecha de vigencia del último sobre aceptado, y avisa si no se ha podido actualizar (CON-030, D-11, decidido el 01-12). Sustituye a «Última información enviada» y «Pendiente de enviar».
- S-05 ajustada.
- La v0.1.0 se conserva sin cambios.

### [0.1.0] — 13-11-2026

- Primera versión, a partir de la decisión de producto del 13-11-2026: sugerencias dentro de la app de ella, evaluadas por un motor local, sin notificaciones push ni avisos programados.
