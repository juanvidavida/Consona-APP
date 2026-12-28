# Consona — Tarjetas de la home en la ventana ovulatoria estimada v0.7.0

**Issue:** JUA-23. Versión 0.5.0: JUA-49. Versión 0.6.0: JUA-16 (paquete v2). Versión 0.7.0: revisión clínica de JUA-16.
**Estado:** Borrador para revisión de producto. Aplica la revisión clínica del paquete v2 de JUA-16 ([`docs/review/jua-16-v2/`](../review/jua-16-v2/)), decisiones de producto del 28-12-2026. La v0.6.0 es el artefacto A6 y se conserva sin cambios. Sustituye a la v0.5.0. La v0.4.0 se conserva sin cambios en el paquete v1, que no llegó a revisarse.
**Reglas comunes:** H-01 a H-10 de [`home-cards-index.md`](./home-cards-index.md).
**Cuándo se muestra:** en el segmento de la rueda de L−14 a L−12 respecto del inicio previsto de la siguiente menstruación (RU-05; JUA-27 §3.3).
**Sustituye a:** el texto provisional del prototipo, [`src/App.jsx`](../../src/App.jsx) (JUA-5), que mostraba en todas las fases el texto de la fase lútea.
**No habilita:** registros, inferencias, datos reales ni cambios del motor de estimación.

> Este documento fija el texto exacto de las tres tarjetas cuando la home muestra la ventana ovulatoria estimada. Es la fase con más riesgo de lectura errónea (fertilidad, deseo), por eso tiene más reglas propias. Cualquier cambio exige una nueva versión y su revisión contra las reglas comunes del índice.

## 1. Reglas propias de la fase

| ID | Regla |
|---|---|
| O-01 | Siempre «ventana ovulatoria estimada». Nunca «día de ovulación», «estás ovulando», «días fértiles», «periodo fértil» ni «días seguros» (RU-03; JUA-27 §3.4). |
| O-02 | Se explica que la ventana es un cálculo por fechas: no detecta ni confirma la ovulación, ni que ocurra en todos los ciclos. |
| O-03 | Se dice expresamente que la ventana no sirve para buscar ni para evitar un embarazo. Las tarjetas no dan más información de fertilidad; la relación entre ovulación y embarazo se explica en la pantalla educativa (OVU-05). La salud reproductiva es contenido válido (decisión del 06-11-2026). |
| O-04 | H-05 se aplica sin excepción, también en «Qué no asumir»: no se nombra el deseo ni el atractivo, ni siquiera para desmentirlo. |
| O-05 | No se mencionan señales corporales de la ovulación (moco cervical, dolor ovulatorio, temperatura), porque invitarían a observar el cuerpo de tu pareja. |
| O-06 | Sin cifras en días. |

## 2. Texto de las tarjetas

### Qué pasa en su cuerpo

**Antetítulo:** Conocimiento general

> La ovulación es el momento en que un ovario libera un óvulo. No es una fase de varios días, sino un hecho puntual cuyo momento cambia de un ciclo a otro. Esta ventana marca un momento aproximado, calculado hacia atrás desde la fecha prevista de la siguiente regla.
> Es solo un cálculo: no detecta si la ovulación ha ocurrido ni cuándo, y no sirve para buscar ni para evitar un embarazo.

### Qué no asumir

**Antetítulo:** Antiestereotipo

> Que la app marque esta ventana no dice nada de cómo se siente tu pareja, de lo que quiere ni de cómo está vuestra relación. Es una fecha calculada, no algo que le esté pasando ni una señal para actuar.

### Cómo acompañar

**Antetítulo:** Comunicación y tu parte

> «¿Cómo te encuentras hoy? ¿Hay algo en lo que te pueda echar una mano?»
> Lo que te cuente dice mucho más que cualquier fecha del calendario.
> Si te ha contado que a mitad de ciclo a veces se encuentra peor, pregúntale si quiere cambiar algo de lo que teníais previsto. Si no, la ventana no te dice cómo está.
> Mantén tus compromisos y tu parte de las tareas, como cualquier otra semana.

## 3. Cambios respecto al prototipo

El prototipo no tiene texto propio de la ventana ovulatoria: muestra en todas las fases la «Qué pasa en su cuerpo» de la fase lútea y unas «Qué puedes preguntarle», «Qué te toca a ti» y «Qué no asumir» genéricas.

| Tarjeta | Cambio | Motivo |
|---|---|---|
| Qué pasa en su cuerpo | Texto nuevo: la ovulación como hecho puntual y la ventana como cálculo, con su límite para el embarazo. | El texto del prototipo describe la fase lútea; O-01 a O-03. |
| Cómo acompañar · pregunta | La pregunta genérica pasa a una oferta de ayuda abierta. | Variar la conversación entre fases sin referirse al ciclo. |
| Cómo acompañar · pista | Si ella ha contado que a mitad de ciclo a veces se encuentra peor, preguntarle si quiere cambiar planes; si no, la ventana no dice cómo está. | — | H-09, H-10; JUA-36: OV-A11 (una minoría empeora a mitad de ciclo; la mayoría no tiene un patrón propio de esta fase). Sin señales del cuerpo (O-05) ni nada sexual (H-05, O-04). |
| Cómo acompañar · acción propia | La logística general se concreta en compromisos, tareas y planes o decisiones pendientes. | Acción propia concreta; mostrar que nada cambia por la fecha. «Un plan o» se añade en la v0.5.0 (D-08). |
| Qué no asumir | Se sustituye «Una fase estimada no explica…» por «no es una señal para actuar», sin nombrar el deseo. | O-04: el estereotipo de esta fase es sexual y H-05 impide nombrarlo. **JUA-36:** OV-A10, OV-A11; SGO-01. |

## 4. Trazabilidad

| Tarjeta | Afirmación | Fuente | Base auditada |
|---|---|---|---|
| Qué pasa en su cuerpo · definición | La ovulación es la liberación de un óvulo por un ovario; es un evento, no una fase de duración fija. | [1] [2] | `01-cycle-phases` (afirmación auditada de consenso clínico; definición de ovulación y nota de taxonomía). **JUA-36:** OV-A01, OV-A02. |
| Qué pasa en su cuerpo · variación | Su momento cambia de un ciclo a otro. | [3] [4] | `01-cycle-phases` (variación dentro de la misma persona, Najmabadi); JUA-27 §3.2. En `main` desde el PR #12. **JUA-36:** OV-A03 (el día 14 es un mito). |
| Qué pasa en su cuerpo · cálculo | La ventana se calcula hacia atrás desde la fecha prevista de la siguiente regla. | [5] | JUA-27 §3.3 y §3.4 (ventana `[L−14, L−12]`). En `main` desde el PR #12. **JUA-36:** OV-A04, OV-A05. |
| Qué pasa en su cuerpo · límite | No detecta ni confirma la ovulación; no sirve para buscar ni evitar un embarazo. | [1] [6] | `01-cycle-phases` (límites 2 y 3: «no detecta ni confirma»; «nunca sustituye […] método anticonceptivo»). **JUA-36:** OV-A06, OV-A07, OV-A08 (uso real de las apps en España, Universidad de Granada) y OV-A12. |
| Cómo acompañar · pregunta | Pregunta abierta en lugar de suposición. | — | `CONSONA_ESPECIFICACION_PANEL_PRINCIPAL.md` §3; ADR-002 §5. |
| Cómo acompañar · acción propia | Acción propia sobre compromisos, tareas, planes y decisiones. | — | `CONSONA_ESPECIFICACION_PANEL_PRINCIPAL.md` §3; revisión de producto del 13-11-2026 (JUA-49). |
| Qué no asumir | Una fase no explica estados, deseos ni conducta. | [6] [7] | `01-cycle-phases` (límite 4 y afirmación sobre atribución causal); `12-health-emotional-cognitive` EC-02. **JUA-36:** OV-A10, OV-A11; SGO-01. |

## 5. Exclusiones comprobadas

La v0.5.0 no contiene:

- [x] «Día de ovulación», «estás ovulando», «días fértiles», «periodo fértil» ni «días seguros».
- [x] Probabilidad de embarazo ni uso de la ventana para buscarlo o evitarlo (solo el aviso de que no sirve para eso).
- [x] Señales corporales de la ovulación.
- [x] Cifras en días.
- [x] Deseo sexual, atractivo, actividad sexual, consentimiento, límites ni disponibilidad, tampoco para negarlos.
- [x] Energía, ánimo o conducta atribuidos a la fase.
- [x] Consejos para gestionar, calmar o evitar a tu pareja.

## 6. Decisiones

| ID | Decisión | Propuesta |
|---|---|---|
| D-01 | El estereotipo más extendido de esta fase es sexual. «Qué no asumir» podría desmentirlo de forma directa, pero H-05 impide nombrarlo. | **Aceptada (05-11-2026):** no se nombra (O-04), aunque en la fase folicular sí se nombran los estereotipos: H-05 prevalece. «Qué no asumir» lo cubre con «lo que quiere» y «no es una señal para actuar». La persona revisora valora si basta. |
| D-02 | «Qué pasa en su cuerpo» menciona el embarazo para decir que la ventana no sirve para ello. Es la única mención a la fertilidad en las tarjetas. | **Aceptada (05-11-2026):** se mantiene como límite de seguridad, no como información de fertilidad. Coherente con `01-cycle-phases`, límite 3. |
| D-03 | «Cuándo es más probable» podía leerse como una precisión que la ventana no tiene: contiene la ovulación en ~37–58 % de los ciclos (JUA-27 §2). | **Aceptada (05-11-2026):** «Qué pasa en su cuerpo» dice «marca un momento aproximado». |
| D-04 | Como en la fase folicular, «óvulo» en lugar de «ovocito». | **Aceptada (05-11-2026):** igual que D-01 de la fase folicular. |
| D-05 | La trazabilidad del cálculo cita el dossier de JUA-27, que no está en `main`. | **Aceptada (05-11-2026):** se mantiene la cita con su PR. Revisar la ruta cuando se fusione el PR #12. **Cerrada (10-11-2026):** el PR #12 está fusionado y la ruta `docs/research/JUA-27-duraciones-referencia.md` es válida. |
| D-06 | Las tarjetas «Qué puedes preguntarle» y «Qué te toca a ti» resultaban redundantes entre sí y entre fases, y los acrónimos de las tarjetas dificultaban la lectura. | **Resuelta (11-11-2026):** se fusionan en «Cómo acompañar» (antetítulo «Conversación y acción propia»): una pregunta abierta y un gesto propio ligado al tema de la fase, nunca al estado de ella. La home pasa a tres tarjetas. Los documentos usan los títulos de las tarjetas en lugar de acrónimos |
| D-08 | La revisión de producto del 13-11-2026 pidió más protagonismo para lo práctico. Es la fase con más riesgo de lectura errónea (fertilidad, deseo): una frase nueva sobre planificar podría leerse en esa clave. | **Resuelta (16-11-2026, JUA-49):** cambio mínimo, sin frase nueva: «Si tenéis un plan o una decisión pendiente, sácalo tú». La planificación con la previsión se queda en la fase folicular y en las ideas para hoy (JUA-50). |
| D-07 | El orden de las tarjetas iba de la información a la acción y de vuelta a una advertencia; el antetítulo «Conversación y acción propia» se quedaba corto; el gesto de la menstruación daba por hecho que la pareja vive junta. | **Resuelta (11-11-2026):** orden «Qué pasa en su cuerpo» → «Qué no asumir» → «Cómo acompañar», de modo que el conocimiento va primero y la tarjeta termina en una acción propia; antetítulo «Comunicación y tu parte»; «lo que compartís» en lugar de «en casa». |
| D-09 | Las tarjetas «Cómo acompañar» de las cuatro fases eran casi iguales y no ayudaban a acompañar a cada mujer según cómo vive su ciclo (revisión de producto del 07-12-2026). | **Decidida (07-12-2026), a confirmar en la revisión:** «Cómo acompañar» añade una pista condicional sobre lo que varía de una mujer a otra en la ventana ovulatoria estimada, siempre a partir de lo que ella haya contado (H-09, H-10) y con una salida si no ha contado nada. El gesto propio se acorta para no repetirse entre fases. |

| D-10 | La revisión clínica pide que la ventana no confirme la ovulación y evitar asociar decisiones pendientes a la fase. | **Decidida (28-12-2026):** «Qué pasa en su cuerpo» ya dice que la ventana no detecta la ovulación ni sirve para buscar o evitar un embarazo: sin cambios. En «Cómo acompañar», «Si tenéis un plan o una decisión pendiente, sácalo tú» podía leerse como que esta fase es el momento de decidir, o algo peor; pasa a un gesto que no depende de la fase: «como cualquier otra semana». |

## 7. Qué debe valorar la persona revisora

- Si la definición de «Qué pasa en su cuerpo» es correcta y si «un momento aproximado» describe bien la ventana (D-03).
- Si el aviso sobre el embarazo es suficiente y no da información de fertilidad (D-02).
- Si «Qué no asumir» cubre el estereotipo sexual sin nombrarlo (D-01).
- Si la pista de «Cómo acompañar» («si te ha contado que a mitad de ciclo a veces se encuentra peor…») es adecuada en la fase con más riesgo de lectura errónea (D-09).

## 8. Historial

### [0.1.0] — 05-11-2026

- Primera versión de las cuatro tarjetas de la ventana ovulatoria estimada.
- Reglas propias O-01 a O-06, sobre las comunes H-01 a H-08.
- Cinco decisiones, todas aceptadas el 05-11-2026.

### [0.2.0] — 06-11-2026

- Trazabilidad apuntada a la investigación de base de JUA-36 (`docs/research/fases/`, rama de JUA-36). **Sin cambios en el texto de las tarjetas**: la investigación lo confirma.
- O-03 precisa que la explicación de la ventana fértil está en la pantalla educativa y que la salud reproductiva es contenido válido.
- La rueda mantiene «Ventana ovulatoria estimada», sin «fértil» (decisión del 06-11-2026).
- Pantalla educativa asociada: `ovulatoria-v0.2.1.md` (rama de JUA-36).

### [0.2.0] — Enmienda del 10-11-2026

- Trazabilidad: JUA-27 (PR #12) ya está en `main`.
- **Sin cambios en el texto de las tarjetas**, por eso conservan la versión.

### [0.2.0] — Enmienda del 11-11-2026

- Referencias a las versiones nuevas de las demás tarjetas y pantallas. **Sin cambios en el texto de las tarjetas**: no tenían afirmaciones generales con «personas» (D-07 de la pantalla SPM/TDPM).

### [0.3.0] — Tres tarjetas (11-11-2026)

- «Qué puedes preguntarle» y «Qué te toca a ti» se fusionan en «Cómo acompañar», con la pregunta de antes y el gesto de la antigua «Qué te toca a ti», sin cambios. No se usa el gesto de OVU-07 sobre anticoncepción: en la home, durante la ventana, podría leerse como una señal de fertilidad (H-05, H-06).
- Los documentos usan los títulos de las tarjetas en lugar de los acrónimos.

### [0.4.0] — Orden y antetítulo (11-11-2026)

- Orden de las tarjetas: «Qué pasa en su cuerpo», «Qué no asumir» y «Cómo acompañar».
- «Cómo acompañar» lleva el antetítulo «Comunicación y tu parte».

### [0.5.0] — 16-11-2026 (JUA-49)

- «Cómo acompañar»: «Si tenéis una decisión pendiente, sácala tú» pasa a «Si tenéis un plan o una decisión pendiente, sácalo tú» (D-08). De 53 a 56 palabras.
- La v0.4.0 se conserva sin cambios: es el artefacto A5 del paquete de JUA-16.

### [0.5.0] — Enmienda del 07-12-2026

- Para el paquete v2 de JUA-16, cuyo compendio omite las secciones de cambios e historial: la base de JUA-36 de «Qué no asumir» pasa también a la trazabilidad.
- Cabecera: reglas comunes H-01 a H-09 y «Sustituye a» en lugar de «Parte de», que se leía como si a esta versión le faltara texto propio.
- **El texto de las tarjetas no cambia.**

### [0.6.0] — 07-12-2026 (JUA-16, paquete v2)

- «Cómo acompañar» añade una pista condicional («si te ha contado que…») sobre lo que varía de una mujer a otra en esta fase, con una salida si no ha contado nada, y acorta el gesto propio para no repetirse entre fases (D-09).
- Reglas comunes H-01 a H-10.
- «Qué pasa en su cuerpo» y «Qué no asumir» no cambian. La v0.5.0 se conserva.

### [0.7.0] — 28-12-2026 (revisión clínica de JUA-16)

- La revisión acepta «Qué no asumir», y «Qué pasa en su cuerpo» y «Cómo acompañar» con cambios.
- «Cómo acompañar»: «Mantén tus compromisos y tu parte de las tareas, como cualquier otra semana», sin la decisión pendiente (D-10).
- La sección de la pantalla de inicio que reúne las tarjetas pasa a llamarse «Sobre la fase estimada», con la nota «Información general. No te dice cómo está tu pareja.», y las tarjetas se muestran en versión compacta (H-11 y H-12 del índice).
- La v0.6.0 (A6 del paquete v2) se conserva sin cambios.

## Referencias

1. ACOG — Fertility Awareness-Based Methods of Family Planning. <https://www.acog.org/womens-health/faqs/fertility-awareness-based-methods-of-family-planning>
2. Schmalenberger et al. — How to study the menstrual cycle: Practical tools and recommendations. <https://pmc.ncbi.nlm.nih.gov/articles/PMC8363181/>
3. Najmabadi et al. — Menstrual bleeding, cycle length, and follicular and luteal phase lengths in women without known subfertility: A pooled analysis of three cohorts. <https://pmc.ncbi.nlm.nih.gov/articles/PMC8495765/>
4. Bull et al. — Real-world menstrual cycle characteristics of more than 600,000 menstrual cycles. <https://www.nature.com/articles/s41746-019-0152-7>
5. NHS — Periods and fertility in the menstrual cycle (revisada el 05-01-2023). <https://www.nhs.uk/conditions/periods/fertility-in-the-menstrual-cycle/>
6. Allen et al. — Determining Menstrual Phase in Human Biobehavioral Research: A Review with Recommendations. <https://pmc.ncbi.nlm.nih.gov/articles/PMC4821777/>
7. Mood and the Menstrual Cycle: A Review of Prospective Data Studies (2012). <https://www.sciencedirect.com/science/article/pii/S1550857912001349>
