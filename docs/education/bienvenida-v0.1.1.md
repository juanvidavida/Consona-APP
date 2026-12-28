# Consona — Bienvenida de las dos apps v0.1.1

**Issue:** JUA-16 (paquete v2, decisión de producto del 07-12-2026). Sustituye al borrador de bienvenida de la maqueta.
**Estado:** Borrador para revisión de producto. Aplica a BIE-03 la revisión clínica del paquete v2 de JUA-16 ([`docs/review/jua-16-v2/`](../review/jua-16-v2/)) sobre la previsión (PRV-04 y PRV-05 no aceptados; [`home-prevision-v0.1.4.md`](./home-prevision-v0.1.4.md)). La v0.1.0 es el artefacto A1 y se conserva sin cambios.
**Público y tono:** BIE-01 a BIE-05, la persona que acompaña, en segunda persona; BIE-06, ella, en segunda persona. Frases breves, sin paternalismo y sin presentar nada como obligatorio salvo la confirmación final.
**Reglas:** especificación del panel §4.1 (onboarding) y §4.2 («Cómo funciona») ([`panel-principal-v1.1.0.md`](../product/panel-principal-v1.1.0.md)); reglas comunes de las tarjetas H-05 y H-09 ([`home-cards-index.md`](./home-cards-index.md)); U-02 y U-03 de «Antes de la regla» ([`spm-tdpm-v0.8.1.md`](./spm-tdpm-v0.8.1.md)).
**No habilita:** registros, notas, texto libre, preferencias ni datos nuevos. La conversación de BIE-04 no se guarda.

> Este documento fija el texto exacto de la bienvenida: los cuatro pasos y la confirmación que lee él antes del primer panel con datos, y el bloque con el que la app de ella le enseña lo mismo. Cualquier cambio exige una nueva versión.

## 1. Reglas propias

| ID | Regla |
|---|---|
| B-01 | La bienvenida de él se muestra una vez, antes del primer panel con datos, y se puede volver a leer desde «Cómo funciona». |
| B-02 | El texto es el mismo para todas las personas y no depende de la fase, de la fecha ni de ningún dato (U-02). |
| B-03 | BIE-02 resume los principios de «Antes de la regla» y la enlaza como lectura opcional. Leerla no es obligatorio para continuar, y la pantalla de inicio sigue sin enlazarla (U-03). Es un tercer enlace estático a «Antes de la regla», además de los dos de U-01; se añadirá a U-01 en su próxima versión. |
| B-04 | La confirmación de BIE-05 no se presenta como una renuncia a derechos y no sustituye el consentimiento de ella (§4.1; ADR-001). |
| B-05 | La conversación de BIE-04 es una propuesta. Consona no la registra: sin notas, texto libre ni casillas de «ya lo hemos hablado» (ADR-002). Ella decide qué cuenta y cuándo. |
| B-06 | Nada en la bienvenida menciona ni sugiere deseo sexual, actividad sexual, consentimiento sexual, límites ni disponibilidad (H-05). |
| B-07 | La app de ella puede mostrar, en solo lectura, exactamente lo que lee él en BIE-01 a BIE-04 (BIE-06). Así los dos parten de la misma información. |

## 2. Texto

### BIE-01 · Qué es Consona

**Dónde:** paso 1 de 4 de la bienvenida de él.

> **Qué es Consona**
> Consona te ayuda a entender el ciclo menstrual de tu pareja para acompañarla mejor, preguntando en lugar de suponer.
> **Qué hace**
> - Explica qué pasa en el cuerpo en cada fase del ciclo.
> - Estima en qué momento del ciclo está, con las fechas que ella decide compartir desde su propia app.
> - Te da ideas para conversar y para hacer tu parte.
> **Qué no hace**
> - No diagnostica.
> - No es un método anticonceptivo.
> - No te dice cómo se siente ella, qué le pasa ni qué quiere.

### BIE-02 · Lo que la fase no te dice

**Dónde:** paso 2 de 4. El enlace abre «Antes de la regla» y vuelve a este paso.

> **Antes de empezar**
> - La fase describe lo que pasa en general en el cuerpo, no lo que le pasa a tu pareja. No te dice qué siente ni qué necesita.
> - En promedio, el ánimo varía poco a lo largo del ciclo, y muchas mujeres no notan ningún cambio ligado a él.
> - La imagen de la mujer «premenstrual» irritable o fuera de control es un estereotipo. Explicar un enfado por el ciclo resta valor a lo que ella siente.
> - Ella es quien mejor sabe cómo vive su ciclo. Lo que te cuente vale más que cualquier fecha.
> - En «Comprender» y en «Antes de la regla» encontrarás cuándo conviene buscar ayuda profesional o urgente.
> Leer «Antes de la regla»

### BIE-03 · Cómo calcula Consona

**Dónde:** paso 3 de 4.

> **Cómo calcula Consona**
> - Usa las fechas de inicio de la regla que ella registra y decide compartir.
> - Muestra intervalos, nunca un día exacto: los ciclos cambian de una mujer a otra y de un mes a otro.
> - La estimación se recalcula cuando ella registra una regla nueva, así que puede cambiar.
> - Si pasa la fecha prevista sin una fecha nueva, Consona deja de estimar hasta que haya una.
> - Con algunos métodos anticonceptivos no hay fases que mostrar.
> - No sirve para evitar ni para buscar un embarazo.

### BIE-04 · Una conversación para empezar

**Dónde:** paso 4 de 4.

> **Una conversación para empezar**
> Consona funciona mejor si antes habláis. No hace falta hablarlo todo de una vez, y ella decide qué te cuenta y cuándo; también puede preferir no hablar de ello. Algunas preguntas que pueden servir:
> - «¿Hay algo de tu ciclo que te gustaría que yo supiera?»
> - «¿Hay días en que te viene bien que cambiemos algo, o prefieres que todo siga igual?»
> - «Si algún día lo pasas mal, ¿cómo te gustaría que te lo preguntara?»
> - «¿Hay algo que preferirías que no diera por hecho?»
> Consona no guarda lo que habléis. Lo que ella te cuente lo recuerdas tú, y puede cambiar con el tiempo.

### BIE-05 · Confirmación

**Dónde:** al final del paso 4. «Ir a Hoy» se activa con las dos casillas.

> - Tengo 18 años o más.
> - He leído cómo calcula Consona y lo que la fase no me dice.
> Esto no sustituye el consentimiento de tu pareja: ella decide desde su propia app qué compartir.

### BIE-06 · Lo que lee tu pareja (app de ella)

**Dónde:** en la app de ella, en la bienvenida o en el consentimiento inicial (el lugar exacto lo fija CON-033, JUA-28), y siempre en «Lo que compartes». El enlace abre BIE-01 a BIE-04 en solo lectura.

> **Lo que lee tu pareja**
> Antes de empezar, Consona le explica a tu pareja que la fase no dice cómo te sientes ni qué necesitas, que el estereotipo de la mujer «premenstrual» no se sostiene y que lo que tú cuentes vale más que cualquier fecha. También le propone hablar contigo sobre cómo vives tu ciclo, si tú quieres.
> Ver lo que lee tu pareja

## 3. Trazabilidad

| Bloque | Afirmación | Base |
|---|---|---|
| BIE-01 | Qué hace y qué no hace Consona. | Especificación del panel §4.1; ADR-002; `01-cycle-phases` (límites). |
| BIE-02 | La fase no dice qué siente ni qué necesita. | SPM-04; `12-health-emotional-cognitive` EC-02; H-08. |
| BIE-02 | El ánimo varía poco en promedio; muchas mujeres no notan cambios. | SPM-04; JUA-36: LU-A10 y LU-A11, ME-A15. |
| BIE-02 | El estereotipo «premenstrual» y su daño. | SPM-05; JUA-36: LU-A12, ME-A17; decisión de nombrarlo en varias piezas (D-06 de «Antes de la regla»). |
| BIE-02 | Ella es la autoridad sobre su experiencia. | SPM-05, SPM-07; JUA-36: ME-A18; H-09. |
| BIE-03 | Fechas que ella comparte, intervalos, recálculo, sin estimación pasada la fecha prevista sin una fecha nueva, anticoncepción, no anticonceptivo. | Especificación del panel §4.1 y §4.2; CA-01, CA-04; PRV-03 y PRV-07 de la previsión v0.1.4 (revisión clínica de JUA-16); JUA-36: OV-A07, OV-A08. |
| BIE-04 | Preguntar en lugar de suponer; respetar que prefiera no hablar. | SPM-07; T-03 de «Antes de la regla»; H-09. |
| BIE-05 | Confirmación sin renuncia de derechos; el consentimiento de ella es aparte. | Especificación del panel §4.1; ADR-001. |
| BIE-06 | Transparencia hacia ella sobre lo que lee él. | CON-013 (JUA-44): el diseño no supone que él actúe siempre a favor de ella. |

## 4. Exclusiones comprobadas

La v0.1.1 no contiene:

- diagnósticos, cifras de prevalencia ni listas de síntomas;
- nada que convierta la fase en una explicación de cómo está ella;
- consejos para gestionar, calmar o evitar a la pareja;
- deseo, actividad sexual, consentimiento sexual, límites ni disponibilidad;
- nada que se guarde de la conversación ni que pida datos nuevos.

## 5. Qué debe valorar la persona revisora

- Si BIE-02 resume con fidelidad «Antes de la regla» y si nombrar el estereotipo al empezar ayuda o puede predisponer a pensar en él.
- Si la conversación de BIE-04 puede presionar a ella a contar más de lo que quiere, y si alguna pregunta conviene cambiarla.
- Si BIE-03 deja claro que Consona no sirve como método anticonceptivo.
- Si BIE-06 le da a ella una idea suficiente de lo que lee su pareja.

## 6. Decisiones

| ID | Decisión | Estado |
|---|---|---|
| D-01 | «Antes de la regla» es clave para entender Consona, pero su ubicación era secundaria. Obligar a leerla al empezar pondría primero una pantalla sobre problemas premenstruales, el marco que Consona desmiente. | **Decidida (07-12-2026), a confirmar en la revisión:** sus principios van en BIE-02 y la pantalla queda enlazada como lectura opcional. |
| D-02 | Cómo personalizar el acompañamiento sin datos nuevos (alternativa C de la revisión de producto del 07-12-2026). | **Decidida (07-12-2026), a confirmar en la revisión:** una conversación para empezar (BIE-04), que Consona no registra. |
| D-03 | Que ella sepa qué lee él. | **Decidida (07-12-2026), a confirmar en la revisión:** BIE-06 en la app de ella. |

## 7. Historial

### [0.1.1] — 28-12-2026

- BIE-03: «Si pasa la fecha prevista sin una fecha nueva, Consona deja de estimar hasta que haya una», en lugar de «la estimación es menos fiable y Consona lo indica» (revisión clínica de JUA-16, PRV-04 y PRV-05 de la previsión).
- La v0.1.0 (A1 del paquete v2) se conserva sin cambios.

### [0.1.0] — 07-12-2026

- Primera versión. Parte del borrador de bienvenida de la maqueta y añade los principios de «Antes de la regla» (BIE-02), la conversación para empezar (BIE-04) y el bloque de la app de ella (BIE-06).
