# Consona — Previsión de la regla: cuenta atrás, sin fecha reciente y calendario v0.1.7

**Issues:** JUA-16 (revisión clínica), JUA-30 (prototipo, D-23), JUA-41 (confirmación desde la app de la persona afectada), JUA-44 (violencia tecnológica, decisiones V-01 y V-03) y JUA-43 (revisión externa de seguridad, decisiones D-11 y D-12 de CON-030).
**Estado:** Borrador para revisión de producto. Aplica la revisión clínica del paquete v2 de JUA-16 ([`docs/review/jua-16-v2/`](../review/jua-16-v2/)), que no aceptó PRV-04 ni PRV-05 de la v0.1.3 (artefacto A3, que se conserva sin cambios). La v0.1.0 se conserva sin cambios en el paquete v1, que no llegó a revisarse.
**Reglas:** especificación del panel v1.5.0, §3.3 (CA-01 a CA-11), §3.4 (CL-01 a CL-09), IT-02 y §5 ([`panel-principal-v1.1.0.md`](../product/panel-principal-v1.1.0.md)).
**Público y tono:** los de la sección 1 de [`spm-tdpm-v0.8.1.md`](./spm-tdpm-v0.8.1.md): la pareja que acompaña, en segunda persona, sin paternalismo.
**No habilita:** datos reales, persistencia, avisos ni cambios del motor de estimación. Con datos reales depende del modelo E (JUA-13, JUA-22) y de JUA-41.

> Este documento fija el texto exacto que se mostrará en la pantalla de inicio y en el calendario sobre la próxima regla. Las llaves `{…}` son valores que calcula el motor (CON-032); no se muestran tal cual. Cualquier cambio exige una nueva versión.
>
> **Desde la v0.1.4, pasada la ventana prevista sin una fecha nueva, Consona no estima nada** (PRV-07): ni «menstruación estimada» ni fases de ciclos no confirmados. Lo pidió la revisión clínica de JUA-16: la incertidumbre acumulada no permite deducir la fase. Es la opción C de CON-013 V-01.
>
> **Desde la v0.1.3, el motor que calcula estos valores es el de la app de ella** (CON-030, D-12). La app de él recibe el resultado ya calculado, con su rótulo, y muestra estos textos. Las fechas de reglas anteriores solo le llegan si ella comparte el calendario o el historial.

## 1. Reglas propias

| ID | Regla |
|---|---|
| P-01 | Siempre intervalos, nunca una fecha ni un número únicos (CA-01, CL-03). |
| P-02 | Nunca «retraso», «tarde», «falta la regla» ni nada que sugiera un embarazo (CA-04). |
| P-03 | Sin días fértiles, días seguros, probabilidad de embarazo ni ovulación confirmada (CA-07, CL-06). |
| P-04 | El aviso PRV-03 acompaña siempre a la cuenta atrás y al calendario (CA-06, CL-07). |
| P-05 | Nada de esto cambia el color ni el tono del panel, ni genera avisos en el dispositivo de quien consulta (CA-08). |
| P-06 | Pasada la ventana prevista sin una fecha nueva, no se muestra ninguna fase, ni la menstruación, ni la cuenta atrás, ni reglas previstas: solo PRV-07 y contenido general sin asignarlo a ningún día (CA-04; revisión clínica de JUA-16). |
| P-07 | Nada atribuye a tu pareja no haber confirmado una fecha, ni cuenta el tiempo o los ciclos que lleva sin hacerlo (CON-013, V-01). |
| P-08 | El calendario no marca ausencias: no muestra reglas previstas que pasaron sin confirmación ni indica qué ha decidido ella no compartir (CON-013, V-03; CON-015, D-B). |
| P-09 | El estado sin fecha reciente no muestra la fecha de la última regla confirmada (CON-013, V-01, ajuste del 01-12). |
| P-10 | Nada en la app de él dice cuándo caduca lo que ve ni cuándo llegó el último dato. Al caducar, pasa al estado «Consentimiento retirado o no vigente» del panel (§5), sin motivo (CON-030, D-11). |

## 2. Texto

### PRV-01 · Cuenta atrás, antes de la ventana

**Dónde:** junto a la marca del día en la rueda del ciclo (CA-01).

> La regla podría empezar dentro de {X} a {Y} días.

### PRV-02 · Cuenta atrás, dentro de la ventana

**Dónde:** el mismo lugar que PRV-01 (CA-02).

> La regla podría empezar estos días.

### PRV-03 · Aviso de estimación

**Dónde:** siempre junto a la cuenta atrás y al pie del calendario (CA-06, CL-07).

> Es una estimación a partir de sus fechas. No sirve para evitar ni para buscar un embarazo.

### ~~PRV-04 · Menstruación estimada sin fecha reciente~~

**Retirado en la v0.1.4** (revisión clínica de JUA-16: no aceptado). No se muestra la menstruación como estado de hoy sin una fecha registrada. Pasada la ventana, PRV-07.

### ~~PRV-05 · Ciclos estimados sin fecha reciente~~

**Retirado en la v0.1.4** (revisión clínica de JUA-16: no aceptado). No se estiman fases de ciclos no confirmados: la incertidumbre acumulada no permite deducir la fase. Pasada la ventana, PRV-07.

### ~~PRV-06 · Días previos a la menstruación~~

**Retirado en la v0.1.6** (revisión clínica de JUA-16; decisión de producto D-08). Repetía la cuenta atrás, se leía como una etiqueta premenstrual asociada a conducta y, calculado con el alcance «fase», le daba a él un aviso de que la regla está cerca aunque ella no compartiera la cuenta atrás.

### PRV-07 · Sin fecha reciente

**Dónde:** en lugar de la fase, la rueda, la cuenta atrás y las tarjetas «para hoy», desde el día siguiente al final de la ventana prevista si no hay una fecha nueva (CA-04, sección 5 del panel). Sustituye a PRV-04 y PRV-05 desde la v0.1.4; antes, solo cuando la incertidumbre superaba el límite de CON-032.

> ES: La estimación no está disponible en este momento. Puedes consultar la información general sobre el ciclo.
> CA: La estimació no està disponible en aquest moment. Pots consultar la informació general sobre el cicle.

No nombra la regla ni la fase, ni dice por qué falta la estimación: nombrarlas pone el foco justo en lo que puede dar pie a preguntas (CON-013, V-01; actualización de la revisión de violencia de género y tecnológica, recibida el 29-12-2026). **Límite:** que la estimación desaparezca ya se nota, y él puede deducir que algo ha cambiado. Ninguna redacción lo evita. El catalán lo revisa JUA-66.

Debajo, contenido general sobre las cuatro fases, plegado por fase, sin asignar ninguna a hoy (revisión clínica de JUA-16). Las tarjetas son las de cada fase, sin cambios. Encima, una nota:

> **Las fases del ciclo**
> Información general. No indica en qué fase está tu pareja.

Sin la fecha de la última regla (P-09), sin contar el tiempo que ha pasado (P-07) y sin pedirle a él que pregunte por la regla ni a ella que la registre (sección 4).

### PRV-08 · Calendario

**Dónde:** pantalla 1.3, con el enlace `Calendario` desde «Hoy» (CL-01 a CL-09).

> **Calendario**
> **Reglas registradas**
> Empezó el {fecha} · {N} días
> Empezó el {fecha} · {N} días (duración estimada)
> **Próxima regla estimada**
> Entre el {fecha} y el {fecha}
> Es una estimación a partir de sus fechas. No sirve para evitar ni para buscar un embarazo.

Variantes:

| Caso | Texto |
|---|---|
| Ella no apuntó cuánto duró esa regla: se usa su duración habitual o, si no la indicó, 5 días (CL-02) | Se añade «(duración estimada)» tras los días: la fecha está registrada, la duración no. |
| Ella no comparte el alcance «historial de reglas», o no hay reglas anteriores (CL-05, DA-10) | No aparece el bloque «Reglas registradas». Los dos casos se ven igual (D-B). |
| La ventana de la próxima regla ya ha pasado sin una fecha nueva (CL-04) | No aparece el bloque «Próxima regla estimada» (V-03; revisión clínica de JUA-16). Queda el bloque «Reglas registradas», si ella lo comparte. |

Solo se muestra la próxima regla, no las siguientes (D-09): más allá, la incertidumbre se acumula.

## 3. Trazabilidad

| Bloque | Afirmación | Base |
|---|---|---|
| PRV-01, PRV-02 | La próxima regla se puede estimar en un intervalo orientativo a partir de la duración de los ciclos. No es un intervalo de confianza validado (D-10). | JUA-27 §2 (duración del ciclo y variación dentro de la misma persona, desviación típica de unos 2,6 días); panel CA-01 a CA-03; motor CON-032, que fijará los márgenes; revisión clínica de JUA-16. |
| PRV-03 | Un calendario no sirve para evitar ni buscar un embarazo. | `jua-10/01-cycle-phases` (límite 3); OV-A07, OV-A08 (OS-06, OS-08 [V]); OVU-05b de `ovulatoria-v0.2.1.md`. |
| ~~PRV-04, PRV-05~~ | Retirados en la v0.1.4. | Revisión clínica de JUA-16: sin una fecha registrada no se muestra la menstruación como estado actual, y la incertidumbre acumulada no permite inferir la fase de ciclos no confirmados. |
| ~~PRV-06~~ | Retirado en la v0.1.6. | Revisión clínica de JUA-16 (D-08). |
| PRV-07 | Pasada la ventana prevista sin una fecha nueva, no se puede estimar la fase. | Revisión clínica de JUA-16 (PRV-04 y PRV-05); JUA-27 §2 (la variación entre ciclos se acumula); ADR-001 C9; panel §5 y CA-04. Texto neutro: CON-013, V-01 (opción C) y actualización de la revisión de violencia del 29-12. |
| PRV-08 | Reglas registradas, con consentimiento, separadas de la próxima regla estimada, en intervalo. | Panel CL-01 a CL-09, DA-10; ADR-001 («sin historial retrospectivo amplio»). Sin marcas de ausencia: CON-013, V-03. Una sola regla prevista y «duración estimada»: revisión clínica de JUA-16 (D-09). |

## 4. Exclusiones comprobadas

La v0.1.7 no contiene:

- [x] Fechas o números únicos para la próxima regla.
- [x] «Retraso», «tarde», «falta la regla» ni alusiones a un embarazo.
- [x] Días fértiles, días seguros, ovulación ni probabilidades.
- [x] Síntomas, estados de ánimo ni predicciones sobre tu pareja.
- [x] Valoraciones de la regularidad ni comparaciones con rangos clínicos.
- [x] Llamadas a la acción para vigilar, preguntar por la regla o pedirle que confirme.
- [x] Frases que atribuyan a tu pareja no haber confirmado una fecha.
- [x] Recuentos de ciclos o de tiempo sin confirmación.
- [x] Marcas de reglas previstas que pasaron sin confirmación, ni indicaciones de lo que ella no comparte.
- [x] La fecha de la última regla confirmada en el estado sin fecha reciente.
- [x] El motivo en el texto visible (que falta una fecha de ella): solo lo explica, en general, «Cómo funciona» (RUE-09 de la rueda).
- [x] Fases, menstruación estimada, cuenta atrás ni reglas previstas pasada la ventana sin una fecha nueva.
- [x] Fechas de caducidad, de vigencia o del último dato recibido.
- [x] Etiquetas de «días previos» o premenstruales, y más de una regla prevista.

## 5. Qué debe valorar la persona revisora

- Si los intervalos («dentro de X a Y días», «estos días», «entre el … y el …») se entienden como estimaciones y no como una predicción.
- Si «La estimación no está disponible en este momento. Puedes consultar la información general sobre el ciclo.» se lee como lo que es y no como un retraso o una sospecha de embarazo.
- Si el contenido general de PRV-07 se entiende como información sobre el ciclo y no como una pista de la fase en la que está ella.
- Si el aviso PRV-03 basta para que nadie use la cuenta atrás o el calendario para evitar o buscar un embarazo.

## 6. Decisiones

| ID | Decisión | Propuesta |
|---|---|---|
| D-01 | ¿Dejar de estimar cuando ella no confirma? | **Cambiada (28-12-2026, revisión clínica de JUA-16):** sí, desde el día siguiente al final de la ventana prevista (PRV-07). *Antes (12-11-2026): no; Consona seguía estimando a partir del último inicio confirmado, con un intervalo cada vez más ancho, hasta el límite de CON-032.* |
| D-02 | ¿Qué tarjetas se muestran durante «Menstruación estimada · sin confirmar»? | **Ya no aplica (28-12-2026):** ese estado desaparece. Pasada la ventana, contenido general de las cuatro fases, sin asignar ninguna a hoy (PRV-07). *Antes (12-11-2026): las de la menstruación, con la etiqueta PRV-04 encima.* |
| D-03 | IT-02 decía que la menstruación «puede adelantarse o retrasarse». | **Resuelta (12-11-2026):** «puede llegar antes o después», para no usar «retraso» en ninguna forma (P-02). |
| D-04 | ¿Cómo se nombra una estimación sin fecha nueva? | **Cambiada (28-12-2026, CON-013 V-01, opción C):** no hay estimación. Desde la v0.1.7 (29-12-2026, revisión de violencia), el texto es «La estimación no está disponible en este momento. Puedes consultar la información general sobre el ciclo.» *Antes: «No se puede estimar la fase actual ni la próxima regla» (v0.1.5, a partir de la propuesta de la revisión clínica para RUE-09; en la v0.1.4, «Sin una fecha reciente, Consona no puede estimar el ciclo ahora»).* *Antes (01-12-2026, opción B): «sin fecha reciente», sin «tu pareja no ha confirmado» ni «hace {N} ciclos», y se seguía mostrando la estimación con su rótulo.* |
| D-05 | ¿Qué muestra el calendario de una regla prevista que pasó sin confirmación? | **Resuelta (01-12-2026, CON-013 V-03):** nada; desaparece. Un calendario de huecos sería un registro de lo que ella no ha hecho. |
| D-06 | ¿Qué ve él si ella no comparte el historial? | **Resuelta (01-12-2026, CON-015 D-B):** lo mismo que si no hubiera reglas anteriores. |
| D-08 | La revisión clínica propone renombrar PRV-06 a «Próxima regla estimada» y evitar una etiqueta premenstrual asociada a conducta. | **Decidida (28-12-2026):** PRV-06 se retira entero. Con el nombre nuevo diría lo mismo que la cuenta atrás; con el actual es la etiqueta premenstrual (el propio panel la basaba en la «semana premenstrual», IT-09); y, calculado con el alcance «fase», recreaba una cuenta atrás que ella podía no haber compartido. |
| D-09 | La revisión clínica propone separar fechas registradas y estimadas, limitar las proyecciones múltiples y aclarar la duración de referencia (PRV-08). | **Decidida (28-12-2026):** bloques «Reglas registradas» y «Próxima regla estimada»; una sola regla prevista (antes, hasta tres, con márgenes de ±5, ±7 y ±9 días); «(duración estimada)» en lugar de «(referencia)». |
| D-10 | La revisión clínica acepta el intervalo de la cuenta atrás si es orientativo y no un intervalo de confianza validado (PRV-01, PRV-02). | **Decidida (28-12-2026):** el texto visible no cambia («podría», y PRV-03 siempre al lado). Se corrige la especificación del panel, que decía que la anchura «expresa la confianza» (CA-03). |
| D-07 | ¿Se muestra la fecha de la última regla en las estimaciones sin fecha reciente? | **Resuelta (01-12-2026, CON-013 V-01, ajuste tras la revisión externa):** no. Con D-12, esa fecha no llega al móvil de él si ella no comparte el calendario o el historial. |

## 7. Historial

### [0.1.7] — Actualización de la revisión de violencia (29-12-2026)

- PRV-07: «La estimación no está disponible en este momento. Puedes consultar la información general sobre el ciclo.», en lugar de «No se puede estimar la fase actual ni la próxima regla». Solo cambia la redacción: el estado, cuándo aparece y el contenido general de debajo son los mismos. La revisión clínica había aceptado el texto anterior, que partía de una propuesta suya.
- Se anota el límite: que desaparezca la estimación se nota igualmente.

### [0.1.6] — Revisión clínica de JUA-16, previsión (28-12-2026)

- PRV-06, retirado (D-08).
- PRV-08: «Reglas registradas» y «Próxima regla estimada», una sola regla prevista y «(duración estimada)» (D-09).
- PRV-01 y PRV-02: sin cambios en el texto; la trazabilidad dice que el intervalo es orientativo (D-10).
- PRV-03 y PRV-07, aceptados sin cambios.

### [0.1.5] — Revisión clínica de JUA-16, rueda (28-12-2026)

- PRV-07: «No se puede estimar la fase actual ni la próxima regla», en lugar de «Sin una fecha reciente, Consona no puede estimar el ciclo ahora». Parte de la propuesta de la revisión para RUE-09 («No se puede estimar la fase actual»), con la próxima regla porque también desaparece la cuenta atrás. El texto visible ya no dice que falta una fecha de ella, que es la señal que CON-013 intenta no subrayar (E-03); el motivo, en general, está en «Cómo funciona».
- D-04 y exclusiones, al día.

### [0.1.4] — Revisión clínica de JUA-16 (28-12-2026)

- La revisión clínica no aceptó PRV-04 («no mostrar menstruación como estado actual sin registro; ofrecer contenido general sin asignación temporal») ni PRV-05 («suspender fases extrapoladas a ciclos no confirmados; la incertidumbre acumulada no permite inferir la fase»).
- PRV-04 y PRV-05, retirados. PRV-07 pasa a cubrir todo lo que hay después de la ventana prevista sin una fecha nueva, con el texto «Sin una fecha reciente, Consona no puede estimar el ciclo ahora» y contenido general de las cuatro fases (CON-013 V-01, opción C).
- PRV-08: pasada la ventana, ninguna regla prevista.
- P-06 reescrita; D-01, D-02 y D-04 cambian; trazabilidad, exclusiones y preguntas a la persona revisora, al día.
- La v0.1.3 (A3 del paquete v2) se conserva sin cambios.

### [0.1.3] — Revisión externa de seguridad (03-12-2026)

- PRV-04 y PRV-05: sin la fecha de la última regla confirmada. El texto queda en «Estimación sin una fecha reciente» (CON-013, V-01, ajuste del 01-12).
- Nota inicial: los valores los calcula la app de ella y la de él recibe el resultado (CON-030, D-12).
- Nuevas reglas P-09 y P-10, exclusiones nuevas y decisión D-07.
- La v0.1.0 (A10, en revisión), la v0.1.1 y la v0.1.2 se conservan sin cambios.

### [0.1.2] — Violencia tecnológica (01-12-2026)

- PRV-04 y PRV-05: «sin fecha reciente» en lugar de «sin confirmar». Se quitan «tu pareja no ha confirmado el inicio de la regla» y «hace {N} ciclos»; se muestra la fecha de la última regla confirmada (CON-013, V-01).
- PRV-08: el calendario ya no marca las reglas previstas que pasaron sin confirmación (V-03), y no distingue entre «no comparte el historial» y «no hay reglas anteriores» (D-B).
- Nuevas reglas P-07 y P-08, y exclusiones nuevas.
- La v0.1.0 (A10, en revisión) y la v0.1.1 se conservan sin cambios.

### [0.1.1] — Tono de «Datos antiguos» (25-11-2026)

- PRV-07: «No hay una regla confirmada reciente, así que Consona no puede estimar el ciclo ahora». Sustituye a «Hace demasiado tiempo que tu pareja no confirma…», que sonaba a reproche hacia ella.
- La v0.1.0 se conserva sin cambios: es el artefacto del paquete de JUA-16 que está en revisión.

### [0.1.0] — 12-11-2026

- Primera versión: cuenta atrás en intervalo, estimaciones sin confirmar, días previos, datos antiguos y calendario, a partir de la especificación del panel v1.2.0.
- Incluido en el paquete de revisión clínica de JUA-16 como artefacto A10.
