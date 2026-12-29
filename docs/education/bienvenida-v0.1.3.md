# Consona — Bienvenida de las dos apps v0.1.3

**Issue:** JUA-16 (paquete v2, decisión de producto del 07-12-2026). Sustituye al borrador de bienvenida de la maqueta.
**Estado:** Borrador para revisión de producto. Aplica la revisión clínica del paquete v2 de JUA-16 ([`docs/review/jua-16-v2/`](../review/jua-16-v2/)): la de la bienvenida (BIE-01 a BIE-06, decisiones de producto del 28-12) y, en BIE-03, la de la previsión (PRV-04 y PRV-05 no aceptados; [`home-prevision-v0.1.6.md`](./home-prevision-v0.1.7.md)). La v0.1.0 es el artefacto A1 y se conserva sin cambios.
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
| B-07 | La app de ella puede mostrar, en solo lectura, todo el contenido que lee él: la bienvenida (BIE-01 a BIE-04), «Cómo funciona», «Comprender», «Antes de la regla» y las tarjetas de las cuatro fases (BIE-06). Así los dos parten de la misma información. Es contenido fijo: no muestra datos ni lo que él ha abierto. |
| B-08 | Consona no pregunta por el método anticonceptivo ni por ninguna medicación: no es un dato que necesite el piloto. BIE-03 y el consentimiento de ella explican qué pasa con los anticonceptivos hormonales (decisión de producto del 28-12-2026). |

## 2. Texto

### BIE-01 · Qué es Consona

**Dónde:** paso 1 de 4 de la bienvenida de él.

> **Qué es Consona**
> Consona te ayuda a entender el ciclo menstrual de tu pareja para acompañarla mejor, preguntando en lugar de suponer.
> **Qué hace**
> - Explica qué pasa en el cuerpo en cada fase del ciclo.
> - Estima en qué fase del ciclo está, a partir de las fechas de sus reglas. El cálculo se hace en el móvil de ella, y tú solo ves lo que decide compartir. Es una estimación: puede no corresponder a la fase real.
> - Te da ideas para conversar y para hacer tu parte.
> **Qué no hace**
> - No diagnostica.
> - No es un método anticonceptivo.
> - No te dice cómo se siente ella, qué le pasa ni qué quiere.

### BIE-02 · Lo que la fase no te dice

**Dónde:** paso 2 de 4. El enlace abre «Antes de la regla» y vuelve a este paso.

> **Antes de empezar**
> - La fase describe lo que pasa en general en el cuerpo, no lo que le pasa a tu pareja. No te dice qué siente ni qué necesita.
> - El ánimo y los síntomas varían de una mujer a otra y de un ciclo a otro: no se pueden deducir de una fecha.
> - Atribuir un enfado o un mal día al ciclo es un estereotipo muy extendido, y resta valor a lo que ella siente.
> - Ella es quien mejor sabe cómo vive su ciclo. Lo que te cuente vale más que cualquier fecha.
> - En «Comprender» y en «Antes de la regla» encontrarás cuándo conviene buscar ayuda profesional o urgente.
> Leer «Antes de la regla»

### BIE-03 · Cómo calcula Consona

**Dónde:** paso 3 de 4.

> **Cómo calcula Consona**
> - El cálculo se hace en el móvil de ella, a partir de las fechas de inicio de sus reglas. A tu móvil solo llega lo que ella decide compartir.
> - El día del ciclo se cuenta desde el inicio de la última regla registrada. La fase es una estimación a partir de esas fechas.
> - Muestra intervalos, nunca un día exacto: los ciclos cambian de una mujer a otra y de un mes a otro.
> - La estimación se recalcula cuando ella registra una regla nueva, así que puede cambiar.
> - Si pasa la fecha prevista sin una fecha nueva, Consona deja de estimar hasta que haya una.
> - Algunos anticonceptivos hormonales impiden la ovulación. Con ellos, el sangrado no es una menstruación y las fases que muestra Consona no corresponden a lo que pasa en su cuerpo.
> - No sirve para evitar ni para buscar un embarazo.

### BIE-04 · Una conversación para empezar

**Dónde:** paso 4 de 4.

> **Una conversación para empezar**
> Si los dos queréis, podéis hablar antes de empezar. No hace falta hablarlo todo de una vez, y ella decide qué te cuenta y cuándo; también puede preferir no hablar de ello. Algunas preguntas que pueden servir:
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

**Dónde:** en la app de ella, en la bienvenida o en el consentimiento inicial (el lugar exacto lo fija CON-033, JUA-28), y siempre en «Lo que compartes». El enlace abre en solo lectura todo el contenido que lee él (B-07).

> **Lo que lee tu pareja**
> Antes de empezar, Consona le explica a tu pareja que la fase no dice cómo te sientes ni qué necesitas, que el ánimo no se deduce de una fecha, que atribuir un mal día al ciclo es un estereotipo y que lo que tú cuentes vale más que cualquier fecha. También le propone hablar contigo sobre cómo vives tu ciclo, si los dos queréis.
> Ver todo lo que lee tu pareja

## 3. Trazabilidad

| Bloque | Afirmación | Base |
|---|---|---|
| BIE-01 | Qué hace y qué no hace Consona; la fase estimada puede no ser la real. | Especificación del panel §4.1; ADR-002; `01-cycle-phases` (límites: con fechas no se sabe cuándo hubo ovulación); revisión clínica de JUA-16. |
| BIE-02 | La fase no dice qué siente ni qué necesita. | SPM-04; `12-health-emotional-cognitive` EC-02; H-08. |
| BIE-02 | El ánimo y los síntomas varían de una mujer a otra y de un ciclo a otro, y no se deducen de una fecha. | Revisión clínica de JUA-16 (su texto, con «mujer» por la decisión de usar «mujeres» en las afirmaciones generales); SPM-04; JUA-36: LU-A10 y LU-A11, ME-A15. |
| BIE-02 | Atribuir un mal día al ciclo es un estereotipo y resta valor a lo que ella siente. | SPM-05; JUA-36: LU-A12, ME-A17; decisión de nombrarlo en varias piezas (D-06 de «Antes de la regla»), aquí sin recrear la imagen del mito (D-04). |
| BIE-02 | Ella es la autoridad sobre su experiencia. | SPM-05, SPM-07; JUA-36: ME-A18; H-09. |
| BIE-03 | El cálculo en el móvil de ella y lo que llega al de él (CON-030 §5.3 y D-12); día contado frente a fase estimada; intervalos, recálculo, sin estimación pasada la fecha prevista sin una fecha nueva; anticonceptivos hormonales que impiden la ovulación y sangrado que no es menstruación; no anticonceptivo. | Revisión clínica de JUA-16 (BIE-03, PRV-04 y PRV-05); especificación del panel §4.1 y §4.2; CA-01, CA-04; PRV-03 y PRV-07 de la previsión v0.1.4; JUA-36: OV-A07, OV-A08. |
| BIE-04 | Preguntar en lugar de suponer; la conversación es opcional para los dos; respetar que prefiera no hablar. | SPM-07; T-03 de «Antes de la regla»; H-09; revisión clínica de JUA-16. |
| BIE-05 | Confirmación sin renuncia de derechos; el consentimiento de ella es aparte. | Especificación del panel §4.1; ADR-001. |
| BIE-06 | Transparencia hacia ella sobre todo lo que lee él. | CON-013 (JUA-44): el diseño no supone que él actúe siempre a favor de ella; revisión clínica de JUA-16. |

## 4. Exclusiones comprobadas

La v0.1.2 no contiene:

- diagnósticos, cifras de prevalencia ni listas de síntomas;
- nada que convierta la fase en una explicación de cómo está ella;
- consejos para gestionar, calmar o evitar a la pareja;
- deseo, actividad sexual, consentimiento sexual, límites ni disponibilidad;
- nada que se guarde de la conversación ni que pida datos nuevos, tampoco el método anticonceptivo ni ninguna medicación;
- la imagen del mito («irritable», «fuera de control»), que se desmiente sin recrearla.

## 5. Qué debe valorar la persona revisora

- Si BIE-02 resume con fidelidad «Antes de la regla» y si nombrar el estereotipo al empezar ayuda o puede predisponer a pensar en él.
- Si la conversación de BIE-04 puede presionar a ella a contar más de lo que quiere, y si alguna pregunta conviene cambiarla.
- Si BIE-03 deja claro que Consona no sirve como método anticonceptivo.
- Si BIE-06 le da a ella una idea suficiente de lo que lee su pareja.

## 6. Decisiones

| ID | Decisión | Estado |
|---|---|---|
| D-01 | «Antes de la regla» es clave para entender Consona, pero su ubicación era secundaria. Obligar a leerla al empezar pondría primero una pantalla sobre problemas premenstruales, el marco que Consona desmiente. | **Decidida (07-12-2026), a confirmar en la revisión:** sus principios van en BIE-02 y la pantalla queda enlazada como lectura opcional. |
| D-02 | Cómo personalizar el acompañamiento sin datos nuevos (alternativa C de la revisión de producto del 07-12-2026). | **Confirmada en la revisión clínica (28-12-2026), con un cambio:** la conversación (BIE-04), que Consona no registra, es opcional para los dos: «Si los dos queréis, podéis hablar antes de empezar». |
| D-03 | Que ella sepa qué lee él. | **Confirmada en la revisión clínica (28-12-2026), con un cambio:** BIE-06 da acceso a todo el contenido que lee él, no solo a la bienvenida (B-07). |
| D-04 | Nombrar el estereotipo al empezar ¿ayuda o predispone a pensar en él? La revisión clínica propone evitarlo y decir que el ánimo y los síntomas no se deducen de una fecha. | **Decidida (28-12-2026):** se incorpora su frase y el estereotipo se mantiene, sin recrear la imagen del mito y entre dos datos: primero la frase de la revisión, después el estereotipo y al final que lo que ella cuente vale más que cualquier fecha. Sigue en varias piezas (D-06 de «Antes de la regla»). |
| D-05 | La revisión clínica recuerda que algunos anticonceptivos impiden la ovulación y que el sangrado no siempre es menstruación. Con los datos solo en el móvil de ella, ninguna pantalla pregunta por el método, así que Consona no puede dejar de mostrar fases en ese caso. | **Decidida (28-12-2026):** no se pregunta por el método ni por ninguna medicación (piloto lo más sencillo posible). Se dice en BIE-03 y, a ella, junto al alcance «fase» del consentimiento (CON-033). |

## 7. Historial

### [0.1.3] — 29-12-2026

- BIE-01 y BIE-03 decían que ella comparte sus fechas. En el modelo E las fechas se quedan en su móvil, donde se hace el cálculo, y a él solo le llega lo que ella decide compartir (CON-030 §5.3 y D-12). Es una corrección de producto, sin cambios clínicos: ella puede leer los textos de él (BIE-06) y no debían contradecir los suyos.
- No dicen que él no vea ninguna fecha: si ella comparte el calendario, ve las de sus reglas. Tampoco enumeran lo que se puede compartir, para no señalarle lo que ella no comparte (CON-015 D-B).
- B-07 incluye «Cómo funciona».

### [0.1.2] — 28-12-2026

Revisión clínica de JUA-16 (BIE-01 a BIE-04 y BIE-06, aceptados con cambios; BIE-05, aceptado). Sus propuestas se valoran una a una; las cinco se incorporan, con un ajuste en BIE-02.

- BIE-01: «Es una estimación: puede no corresponder a la fase real».
- BIE-02: su frase («el ánimo y los síntomas varían… no se pueden deducir de una fecha») sustituye a la del promedio; el estereotipo se mantiene sin recrear la imagen del mito (D-04).
- BIE-03: día contado frente a fase estimada; los anticonceptivos hormonales que impiden la ovulación, en lugar de «no hay fases que mostrar», que Consona no puede saber (D-05).
- BIE-04: la conversación deja de presentarse como requisito.
- BIE-06: resumen al día y acceso a todo el contenido que lee él (B-07). Nueva regla B-08.

### [0.1.1] — 28-12-2026

- BIE-03: «Si pasa la fecha prevista sin una fecha nueva, Consona deja de estimar hasta que haya una», en lugar de «la estimación es menos fiable y Consona lo indica» (revisión clínica de JUA-16, PRV-04 y PRV-05 de la previsión).
- La v0.1.0 (A1 del paquete v2) se conserva sin cambios.

### [0.1.0] — 07-12-2026

- Primera versión. Parte del borrador de bienvenida de la maqueta y añade los principios de «Antes de la regla» (BIE-02), la conversación para empezar (BIE-04) y el bloque de la app de ella (BIE-06).
