# Consona — Previsión de la regla: cuenta atrás, estimaciones sin fecha reciente y calendario v0.1.3

**Issues:** JUA-30 (prototipo, D-23), JUA-41 (confirmación desde la app de la persona afectada), JUA-44 (violencia tecnológica, decisiones V-01 y V-03) y JUA-43 (revisión externa de seguridad, decisiones D-11 y D-12 de CON-030).
**Estado:** Borrador para revisión de producto. Versión de trabajo posterior a la v0.1.2. La v0.1.0 se conserva sin cambios porque es el artefacto A10 del paquete de revisión clínica de JUA-16, en revisión. Los cambios de la v0.1.1, la v0.1.2 y esta versión irán a la segunda ronda de revisión clínica.
**Reglas:** especificación del panel v1.5.0, §3.3 (CA-01 a CA-11), §3.4 (CL-01 a CL-09), IT-02 y §5 ([`panel-principal-v1.1.0.md`](../product/panel-principal-v1.1.0.md)).
**Público y tono:** los de la sección 1 de [`spm-tdpm-v0.8.1.md`](./spm-tdpm-v0.8.1.md): la pareja que acompaña, en segunda persona, sin paternalismo.
**No habilita:** datos reales, persistencia, avisos ni cambios del motor de estimación. Con datos reales depende del modelo E (JUA-13, JUA-22) y de JUA-41.

> Este documento fija el texto exacto que se mostrará en la pantalla de inicio y en el calendario sobre la próxima regla. Las llaves `{…}` son valores que calcula el motor (CON-032); no se muestran tal cual. Cualquier cambio exige una nueva versión.
>
> **Desde la v0.1.3, el motor que calcula estos valores es el de la app de ella** (CON-030, D-12). La app de él recibe el resultado ya calculado, con su rótulo, y muestra estos textos. Las fechas de reglas anteriores solo le llegan si ella comparte el calendario o el historial.

## 1. Reglas propias

| ID | Regla |
|---|---|
| P-01 | Siempre intervalos, nunca una fecha ni un número únicos (CA-01, CL-03). |
| P-02 | Nunca «retraso», «tarde», «falta la regla» ni nada que sugiera un embarazo (CA-05). |
| P-03 | Sin días fértiles, días seguros, probabilidad de embarazo ni ovulación confirmada (CA-07, CL-06). |
| P-04 | El aviso PRV-03 acompaña siempre a la cuenta atrás y al calendario (CA-06, CL-07). |
| P-05 | Nada de esto cambia el color ni el tono del panel, ni genera avisos en el dispositivo de quien consulta (CA-08). |
| P-06 | Las estimaciones sin fecha reciente llevan siempre su etiqueta, también sobre las tarjetas (CA-04, CA-05). |
| P-07 | Nada atribuye a tu pareja no haber confirmado una fecha, ni cuenta el tiempo o los ciclos que lleva sin hacerlo (CON-013, V-01). |
| P-08 | El calendario no marca ausencias: no muestra reglas previstas que pasaron sin confirmación ni indica qué ha decidido ella no compartir (CON-013, V-03; CON-015, D-B). |
| P-09 | Las estimaciones sin fecha reciente no muestran la fecha de la última regla confirmada (CON-013, V-01, ajuste del 01-12). |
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

### PRV-04 · Menstruación estimada sin fecha reciente

**Dónde:** en el estado del ciclo, en el centro de la rueda y encima de las tarjetas de la menstruación, cuando la ventana prevista ha pasado sin una fecha nueva (CA-04).

> Menstruación estimada · sin fecha reciente
> Estimación sin una fecha reciente.

### PRV-05 · Ciclos estimados sin fecha reciente

**Dónde:** en el estado del ciclo y encima de las tarjetas de la fase, cuando Consona sigue estimando a partir del último inicio confirmado (CA-05). `{Fase}` es el nombre de la fase estimada.

> {Fase} · estimación sin fecha reciente
> Estimación sin una fecha reciente. Cuanto más tiempo pasa, menos fiable es.

### PRV-06 · Días previos a la menstruación

**Dónde:** bajo el estado del ciclo, en los 7 días previos al inicio previsto (IT-01, IT-02). La explicación se abre desde la indicación.

> Días previos a la menstruación · estimación
> Calculado a partir de la duración de ciclos anteriores confirmados. La siguiente menstruación puede llegar antes o después.

### PRV-07 · Datos antiguos

**Dónde:** en lugar de la fase, la rueda y la cuenta atrás, cuando la incertidumbre supera el límite de CON-032 (CA-05d, sección 5).

> No hay una regla confirmada reciente, así que Consona no puede estimar el ciclo ahora.

### PRV-08 · Calendario

**Dónde:** pantalla 1.3, con el enlace `Calendario` desde «Hoy» (CL-01 a CL-09).

> **Calendario**
> **Reglas anteriores**
> Empezó el {fecha} · {N} días
> Empezó el {fecha} · {N} días (referencia)
> **Próximas reglas**
> Entre el {fecha} y el {fecha}
> Es una estimación a partir de sus fechas. No sirve para evitar ni para buscar un embarazo.

Variantes:

| Caso | Texto |
|---|---|
| La duración es la de referencia de 5 días, porque ella no declaró la suya (CL-02) | Se añade «(referencia)» tras los días. |
| Ella no comparte el alcance «historial de reglas», o no hay reglas anteriores (CL-05, DA-10) | No aparece el bloque «Reglas anteriores». Los dos casos se ven igual (D-B). |
| La ventana de una regla prevista ya ha pasado sin confirmación (CL-04) | Esa regla deja de mostrarse. Las siguientes se muestran con su intervalo, más ancho (V-03). |

## 3. Trazabilidad

| Bloque | Afirmación | Base |
|---|---|---|
| PRV-01, PRV-02 | La próxima regla se puede estimar en un intervalo a partir de la duración de los ciclos. | JUA-27 §2 (duración del ciclo y variación dentro de la misma persona, desviación típica de unos 2,6 días); panel CA-01 a CA-03; motor CON-032. |
| PRV-03 | Un calendario no sirve para evitar ni buscar un embarazo. | `jua-10/01-cycle-phases` (límite 3); OV-A07, OV-A08 (OS-06, OS-08 [V]); OVU-05b de `ovulatoria-v0.2.1.md`. |
| PRV-04, PRV-05 | Sin una fecha nueva, la estimación es cada vez menos fiable. | Panel ME-04, CA-04 a CA-05d; JUA-27 §2. Texto neutro y sin la fecha de la última regla: CON-013, V-01. |
| PRV-06 | La siguiente menstruación puede llegar antes o después. | Panel IT-01 a IT-03; JUA-27 §5. |
| PRV-07 | La estimación tiene un límite de caducidad. | ADR-001 C9 (caducidad del motor); panel §5 y CA-05d. |
| PRV-08 | Reglas pasadas confirmadas, con consentimiento, y previstas en intervalo. | Panel CL-01 a CL-09, DA-10; ADR-001 («sin historial retrospectivo amplio»). Sin marcas de ausencia: CON-013, V-03. |

## 4. Exclusiones comprobadas

La v0.1.3 no contiene:

- [x] Fechas o números únicos para la próxima regla.
- [x] «Retraso», «tarde», «falta la regla» ni alusiones a un embarazo.
- [x] Días fértiles, días seguros, ovulación ni probabilidades.
- [x] Síntomas, estados de ánimo ni predicciones sobre tu pareja.
- [x] Valoraciones de la regularidad ni comparaciones con rangos clínicos.
- [x] Llamadas a la acción para vigilar, preguntar por la regla o pedirle que confirme.
- [x] Frases que atribuyan a tu pareja no haber confirmado una fecha.
- [x] Recuentos de ciclos o de tiempo sin confirmación.
- [x] Marcas de reglas previstas que pasaron sin confirmación, ni indicaciones de lo que ella no comparte.
- [x] La fecha de la última regla confirmada en los estados sin fecha reciente.
- [x] Fechas de caducidad, de vigencia o del último dato recibido.

## 5. Qué debe valorar la persona revisora

- Si los intervalos («dentro de X a Y días», «estos días», «entre el … y el …») se entienden como estimaciones y no como una predicción.
- Si «sin fecha reciente» y «estimación sin una fecha reciente» se leen como lo que son y no como un retraso o una sospecha de embarazo.
- Si, sin la fecha de la última regla, PRV-04 y PRV-05 siguen dejando claro que la estimación es menos fiable.
- Si el aviso PRV-03 basta para que nadie use la cuenta atrás o el calendario para evitar o buscar un embarazo.
- Si es adecuado mostrar las tarjetas de la menstruación durante «Menstruación estimada · sin fecha reciente», con la etiqueta encima.

## 6. Decisiones

| ID | Decisión | Propuesta |
|---|---|---|
| D-01 | ¿Dejar de estimar cuando ella no confirma? | **Resuelta (12-11-2026):** no. Consona sigue estimando a partir del último inicio confirmado, con la etiqueta «sin confirmar» y un intervalo cada vez más ancho, hasta el límite de CON-032 (CA-05 a CA-05d). |
| D-02 | ¿Qué tarjetas se muestran durante «Menstruación estimada · sin confirmar»? | **Resuelta (12-11-2026):** las de la menstruación, con la etiqueta PRV-04 encima. Se pregunta a la persona revisora. |
| D-03 | IT-02 decía que la menstruación «puede adelantarse o retrasarse». | **Resuelta (12-11-2026):** «puede llegar antes o después», para no usar «retraso» en ninguna forma (P-02). |
| D-04 | ¿Cómo se nombra una estimación sin fecha nueva? | **Resuelta (01-12-2026, CON-013 V-01):** «sin fecha reciente», sin «tu pareja no ha confirmado» ni «hace {N} ciclos». Se sigue mostrando la estimación con su rótulo. |
| D-05 | ¿Qué muestra el calendario de una regla prevista que pasó sin confirmación? | **Resuelta (01-12-2026, CON-013 V-03):** nada; desaparece. Un calendario de huecos sería un registro de lo que ella no ha hecho. |
| D-06 | ¿Qué ve él si ella no comparte el historial? | **Resuelta (01-12-2026, CON-015 D-B):** lo mismo que si no hubiera reglas anteriores. |
| D-07 | ¿Se muestra la fecha de la última regla en las estimaciones sin fecha reciente? | **Resuelta (01-12-2026, CON-013 V-01, ajuste tras la revisión externa):** no. Con D-12, esa fecha no llega al móvil de él si ella no comparte el calendario o el historial. |

## 7. Historial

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
