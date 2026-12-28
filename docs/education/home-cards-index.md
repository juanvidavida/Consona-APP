# Consona — Tarjetas de orientación de la home: índice

**Issue:** JUA-23.
**Estado:** Borrador para revisión de producto. Las tres fases nuevas **se incluyen en el alcance de la revisión clínica de JUA-16** (decisión del 05-11-2026), pendientes de envío.
**Público y tono:** la pareja que acompaña, en segunda persona, con alfabetización menstrual y sin paternalismo. Se habla de «tu pareja».
**No habilita:** registros, inferencias, datos reales ni cambios del motor de estimación. `src/App.jsx` solo se actualiza con versiones aprobadas.

> La home muestra tres tarjetas de orientación para la fase estimada del día: «Qué pasa en su cuerpo», «Qué no asumir» y «Cómo acompañar», en este orden: primero el conocimiento y al final la acción propia. Este índice reúne las reglas comunes y enlaza el documento versionado de cada fase. Hasta el 11-11-2026 eran cuatro: «Cómo acompañar» fusiona «Qué puedes preguntarle» y «Qué te toca a ti».

## 1. Documentos por fase

| Fase | Documento | Estado |
|---|---|---|
| Menstruación | [`home-cards-menstruation-v0.7.0.md`](./home-cards-menstruation-v0.7.0.md) | Borrador, tras la revisión clínica de JUA-16. La v0.6.0 es A4 del paquete v2 |
| Fase folicular | [`home-cards-follicular-v0.7.0.md`](./home-cards-follicular-v0.7.0.md) | Borrador, tras la revisión clínica de JUA-16. La v0.6.0 es A5 del paquete v2 |
| Ventana ovulatoria estimada | [`home-cards-ovulatory-v0.7.0.md`](./home-cards-ovulatory-v0.7.0.md) | Borrador, tras la revisión clínica de JUA-16. La v0.6.0 es A6 del paquete v2 |
| Fase lútea | [`home-cards-luteal-v0.6.0.md`](./home-cards-luteal-v0.6.0.md) | Borrador, tras la revisión clínica de JUA-16. La v0.5.0 es A7 del paquete v2 |

El documento de la fase lútea **no se modificó** en JUA-23. Desde su v0.2.0 (JUA-19, 10-11-2026) aplica también las reglas comunes; desde su v0.5.0, H-01 a H-10.

Para revisar las cuatro fases a la vez: [`home-cards-review-pack-v0.5.0.md`](./home-cards-review-pack-v0.5.0.md). Es una copia generada; los cambios se hacen en el documento de cada fase. Recoge las v0.4.0 del paquete v1. Las tarjetas del paquete v2 (menstruación, folicular y ventana ovulatoria v0.6.0, lútea v0.5.0) están reunidas en el compendio [`docs/review/jua-16-v2/ARTEFACTOS_EN_REVISION.md`](../review/jua-16-v2/ARTEFACTOS_EN_REVISION.md).

## 2. Qué conjunto se muestra cada día

Un único conjunto de tarjetas por fase, sin subfases (especificación del panel, §3.2, decisión del 19-10-2026). Las duraciones vienen de JUA-27 (`docs/research/JUA-27-duraciones-referencia.md`, en `main` desde el PR #12).

| Fase en la rueda | Cuándo | Fuente |
|---|---|---|
| Menstruación | Desde un inicio de sangrado confirmado, durante la duración que declare la persona afectada o, si no la declara, los días 1 a 5. | ME-01, DA-06; JUA-27 §6 |
| Fase folicular | Después de la menstruación, hasta la ventana ovulatoria estimada. Sus tarjetas no dan por hecho que el sangrado haya terminado ni que continúe. | ME-05 |
| Ventana ovulatoria estimada | El segmento de la rueda, de L−14 a L−12 respecto del inicio previsto de la siguiente menstruación (L). | RU-05; JUA-27 §3.3 |
| Fase lútea | El resto, hasta el día antes de la siguiente menstruación. | RU-05b; JUA-27 §2 |
| ~~Días previos a la menstruación~~ | *Retirado el 28-12-2026* (revisión clínica de JUA-16; panel v1.6.3). Las tarjetas de la fase lútea siguen igual toda la fase. | Antes IT-01, IT-09; JUA-27 §5 |

Los límites exactos entre segmentos los fija la especificación del panel y el motor (CON-032), no este documento. Las tarjetas siguen la fase rotulada en la rueda ese día. Los estados excepcionales (anticoncepción hormonal, embarazo, lactancia y otros) se rigen por la sección 5 de la especificación y quedan fuera de JUA-23.

## 3. Reglas comunes

Generalizan las reglas H-01 a H-05 de la fase lútea a todas las fases. No cambian el texto del documento de la fase lútea.

| ID | Regla |
|---|---|
| H-01 | Las tres tarjetas son las mismas durante toda la fase. No cambian según el día del ciclo, la cercanía de la menstruación ni ningún dato local. *(28-12-2026)* Sin excepciones: la duración de la menstruación ya no depende de lo que declare ella (M-02 de la menstruación v0.7.0). |
| H-02 | Las tarjetas no nombran diagnósticos (SPM, TDPM, dismenorrea, endometriosis, anemia u otros) y no presentan cambios físicos o emocionales como algo que tu pareja vaya a tener o esté teniendo (C-01). |
| H-03 | Cualquier mención de variabilidad usa «algunas mujeres», «puede» e información general (C-02). |
| H-04 | Las tarjetas no enlazan directamente a la pantalla SPM/TDPM ni cambian de color o de tono según la fase (C-03, U-03). |
| H-05 | Ninguna tarjeta menciona ni sugiere deseo sexual, actividad sexual, consentimiento, límites ni disponibilidad. |
| H-06 | Sin fertilidad, «días seguros», probabilidad de embarazo, ovulación confirmada ni cifras en días. *(28-12-2026, revisión clínica de JUA-16)* Única excepción: la duración general de la menstruación, «unos 5 días, aunque cambia de una mujer a otra» (M-02). Las de la fase folicular («entre 15 y 20 días») y la lútea («unos 12 días») se retiran. |
| H-07 | «Qué no asumir» y «Cómo acompañar» hablan de lo que haces tú, no de lo que debe hacer tu pareja. Sin consejos para gestionar, calmar o evitar a tu pareja, ni recomendaciones de salud (medicamentos, calor, ejercicio). |
| H-08 | Ninguna tarjeta atribuye a la fase energía, ánimo, rendimiento, capacidad ni conducta (`01-cycle-phases`, `08-health-energy`, `12-health-emotional-cognitive` EC-01, EC-02). |
| H-09 | **Soberanía de ella sobre su experiencia** (16-11-2026, JUA-49). Lo que ella cuenta de cómo vive su ciclo prevalece sobre cualquier dato general, en un sentido o en otro. Se puede proponer organizar actividades o planes teniendo en cuenta la fase o el ciclo cuando nace de una conversación entre los dos y de cómo lo expresa ella: «si ella te ha contado que…», «si lo habéis hablado y ella quiere…». Sigue prohibido recomendarlo a partir de la fase sola, sin que ella lo haya expresado («aprovecha», «como está en la fase…»), y presentar la fase como causa de su estado (H-08; SGL-02). La app no guarda lo que ella cuenta (ADR-002): el texto lo plantea en condicional y quien lo recuerda es él. |
| H-10 | **Pistas condicionales en «Cómo acompañar»** (07-12-2026, JUA-16, paquete v2). Además de la pregunta y del gesto propio, «Cómo acompañar» puede dar una pista sobre lo que varía de una mujer a otra en esa fase, con base en la investigación de JUA-36. Siempre parte de lo que ella haya contado («si te ha contado que…», H-09) y termina con una salida para cuando no ha contado nada. Nunca presenta un cambio como algo que ella tendrá (H-02), no es una lista de síntomas, no recomienda medidas de salud (H-07) y no nombra diagnósticos. Cada fase usa una pista distinta, para que «Cómo acompañar» no se repita entre fases. |
| H-11 | *(28-12-2026, revisión clínica de JUA-16, PR-01 y PR-13)* En la pantalla de inicio, las tres tarjetas van bajo el título «Sobre la fase estimada» (antes, «Para hoy»), con una nota siempre visible: «Información general. No te dice cómo está tu pareja.» El título no sugiere que hablen de cómo está ella hoy. |
| H-12 | *(28-12-2026, revisión clínica de JUA-16, PR-12 y PR-13)* Las tarjetas se muestran en versión compacta: el antetítulo, el título y la primera frase, y el resto al tocar «Leer más». La nota de H-11 garantiza el aviso aunque estén plegadas. La longitud se comprobará con usuarios en el piloto antes de recortar texto. |

## 4. Criterios de aceptación de JUA-23

1. Un documento versionado por fase nueva, con el texto exacto y el antetítulo de cada tarjeta.
2. Este índice, con las reglas comunes y el criterio de qué conjunto se muestra.
3. Cada afirmación corporal en la tabla de trazabilidad, con fuente auditada en JUA-10 o JUA-27. Lo que no tenga auditoría propia se marca y pasa a decisión abierta.
4. Exclusiones comprobadas en cada documento.
5. Tono de Consona: segunda persona, la pareja que acompaña, sin paternalismo.
6. Cada fase nueva incluida **expresamente** en la revisión clínica de JUA-16, con lo que debe valorar la persona revisora.
7. `src/App.jsx` sin cambios.
8. El documento de la fase lútea sin cambios.

## 5. Historial

### 28-12-2026 (revisión clínica de JUA-16)

- Documentos por fase: menstruación, folicular y ventana ovulatoria v0.7.0, y lútea v0.6.0. Las versiones del paquete v2 se conservan sin cambios.
- H-01 y H-06: sin la duración declarada por ella ni las cifras de las fases folicular y lútea.
- Nuevas H-11 («Sobre la fase estimada» y su nota) y H-12 (versión compacta).

### 07-12-2026 (paquete v2 de JUA-16)

- La primera persona revisora no ha podido hacer la revisión clínica; las tarjetas se revisan en el paquete v2.
- Nueva regla común H-10: pistas condicionales en «Cómo acompañar», para que no se repita entre fases y ayude a acompañar según cómo vive ella su ciclo.
- Tarjetas de la menstruación, folicular y ventana ovulatoria en v0.6.0 y de la fase lútea en v0.5.0, con una pista propia en cada fase. Son A4 a A7 del paquete v2, en el orden del ciclo.

### 25-11-2026

- H-03 dice «algunas mujeres» (D-07). M-03 cambia igual en las tarjetas v0.5.0 de la menstruación; el texto de las tarjetas no cambia. Las v0.4.0 siguen congeladas.

### 16-11-2026 (JUA-49)

- Nueva regla común H-09, soberanía de ella sobre su experiencia: se puede proponer organizarse teniendo en cuenta la fase o el ciclo cuando nace de lo que hablan los dos y de cómo lo expresa ella. SGF-02 se reformula igual.
- Tarjetas de la menstruación, folicular y ventana ovulatoria en v0.5.0: un gesto práctico en «Cómo acompañar» y, en la folicular, la reformulación de «No hace falta organizar nada en función de su ciclo». La fase lútea no cambia: ya tenía el gesto de flexibilidad.
- Las v0.4.0 se conservan sin cambios porque son A3, A4 y A5 del paquete de JUA-16. El paquete de revisión no se regenera hasta la segunda ronda.

### [0.1.0] — 05-11-2026

- Índice inicial: documentos por fase, criterio de selección y reglas comunes H-01 a H-08.
- 06-11-2026: tarjetas de las tres fases nuevas en versión 0.2.0, con trazabilidad a la investigación de JUA-36.
- Decisiones del 05-11-2026: excepción de la duración de la menstruación en H-01 y H-06; las tres fases nuevas entran en JUA-16.
- 11-11-2026: orden «Qué pasa en su cuerpo», «Qué no asumir», «Cómo acompañar»; antetítulo «Comunicación y tu parte». Tarjetas en v0.4.0; paquete regenerado como v0.5.0.
- 11-11-2026: tres tarjetas por fase; «Cómo acompañar» fusiona «Qué puedes preguntarle» y «Qué te toca a ti». Sin acrónimos en los documentos.
- 11-11-2026: H-06 admite el intervalo de la fase folicular y la duración aproximada de la fase lútea. Tarjetas de la menstruación, folicular y lútea en v0.3.0; paquete regenerado como v0.4.0.
- 10-11-2026: la fase lútea pasa a `home-cards-luteal-v0.4.0.md`, que adopta las reglas comunes; paquete de revisión regenerado como v0.3.0.
