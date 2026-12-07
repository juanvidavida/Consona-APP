# Consona — Artefactos sometidos a la revisión clínica de JUA-16 (paquete v2)

**Para qué sirve:** reunir en un solo documento, para leerlo de principio a fin, los artefactos A1 a A13 del paquete v2 de revisión clínica de JUA-16, en el orden en que se encuentran en la app, y el índice de reglas de las tarjetas.
**Qué es:** una copia generada con `scripts/revision/gencompendio.py`. Los documentos de origen, en `docs/education/`, son la fuente de verdad, y su SHA-256 se comprobó al generar esta copia. Si hay diferencias, mandan los documentos de origen. Cualquier cambio se hace allí y este documento se vuelve a generar.
**Generado:** 07-12-2026.
**Cómo responder:** con el [formulario de revisión](./FORMULARIO_REVISION.md). Explicación del paquete en el [README](./README.md). Para ver dónde va cada texto en la app, abre la [maqueta](./MAQUETA.html).

> **Cómo leer.** Cada artefacto empieza por una ficha; después, lo que debe valorar la persona revisora, con las preguntas del formulario que le tocan; las decisiones que se le piden confirmar; y el texto que verá la persona usuaria. Al final, el resto del documento: reglas, trazabilidad, exclusiones, decisiones cerradas y referencias. Se omiten las secciones de cambios e historial, que cuentan cómo se llegó a cada texto; los documentos completos están en el repositorio.

> **Estado de las decisiones.** *A confirmar en la revisión:* el equipo de producto la ha tomado y el texto ya la aplica, pero depende de un criterio sanitario, así que puedes confirmarla o pedir que cambie. *Cerrada:* no depende de la revisión clínica (es de producto, de datos o técnica), aunque puedes comentarla. *Pendiente de producto:* aún no está decidida y no forma parte de esta revisión. Los documentos anteriores al 07-12-2026 dicen «Resuelta» o «Aceptada»; aquí se clasifican según remitan o no a la revisión clínica.

> Las referencias numeradas [1], [2]… remiten a la lista del final de **cada** artefacto. Los identificadores de bloque (BIE-02, SPM-03…) no se muestran en la app.

## Preguntas generales

Valen para todos los artefactos. Se responden en la sección 4 del formulario.

- **PR-01.** **General.** ¿Hay alguna formulación que pueda llevar a la pareja a interpretar, anticipar o explicar el estado de la persona que menstrúa a partir de la fase?
- **PR-02.** **Estereotipo.** SPM-05, LUT-06 y la tarjeta «Qué no asumir» de la fase lútea nombran el estereotipo de la mujer «premenstrual» irritable o fuera de control para desmentirlo. ¿Se lee como desmentido, también en la pantalla de inicio durante los días previos a la regla, o puede reforzarlo?
- **PR-03.** **General.** Las afirmaciones generales hablan de «mujeres» (antes, «personas»). ¿Es adecuado para el contenido clínico?

## Índice

- [A1 · Bienvenida de las dos apps](#a1) — v0.1.0
  - [Ficha](#a1-ficha)
  - [Qué debe valorar la persona revisora](#a1-valorar)
  - [Decisiones que se te piden confirmar](#a1-confirmar)
  - [Texto que se muestra](#a1-texto)
  - [Más detalle: reglas, trazabilidad, exclusiones y referencias](#a1-detalle)
- [A2 · Cómo dibuja Consona el ciclo: la rueda y «Cómo funciona»](#a2) — v0.1.0
  - [Ficha](#a2-ficha)
  - [Qué debe valorar la persona revisora](#a2-valorar)
  - [Decisiones que se te piden confirmar](#a2-confirmar)
  - [Texto que se muestra](#a2-texto)
  - [Más detalle: reglas, trazabilidad, exclusiones y referencias](#a2-detalle)
- [A3 · Previsión de la regla: cuenta atrás, estimaciones sin fecha reciente y calendario](#a3) — v0.1.3
  - [Ficha](#a3-ficha)
  - [Qué debe valorar la persona revisora](#a3-valorar)
  - [Decisiones que se te piden confirmar](#a3-confirmar)
  - [Texto que se muestra](#a3-texto)
  - [Más detalle: reglas, trazabilidad, exclusiones y referencias](#a3-detalle)
- [A4 · Tarjetas de la pantalla de inicio en la menstruación](#a4) — v0.6.0
  - [Ficha](#a4-ficha)
  - [Qué debe valorar la persona revisora](#a4-valorar)
  - [Decisiones que se te piden confirmar](#a4-confirmar)
  - [Texto que se muestra](#a4-texto)
  - [Más detalle: reglas, trazabilidad, exclusiones y referencias](#a4-detalle)
- [A5 · Tarjetas de la pantalla de inicio en la fase folicular](#a5) — v0.6.0
  - [Ficha](#a5-ficha)
  - [Qué debe valorar la persona revisora](#a5-valorar)
  - [Decisiones que se te piden confirmar](#a5-confirmar)
  - [Texto que se muestra](#a5-texto)
  - [Más detalle: reglas, trazabilidad, exclusiones y referencias](#a5-detalle)
- [A6 · Tarjetas de la pantalla de inicio en la ventana ovulatoria estimada](#a6) — v0.6.0
  - [Ficha](#a6-ficha)
  - [Qué debe valorar la persona revisora](#a6-valorar)
  - [Decisiones que se te piden confirmar](#a6-confirmar)
  - [Texto que se muestra](#a6-texto)
  - [Más detalle: reglas, trazabilidad, exclusiones y referencias](#a6-detalle)
- [A7 · Tarjetas de la pantalla de inicio en fase lútea](#a7) — v0.5.0
  - [Ficha](#a7-ficha)
  - [Qué debe valorar la persona revisora](#a7-valorar)
  - [Decisiones que se te piden confirmar](#a7-confirmar)
  - [Texto que se muestra](#a7-texto)
  - [Más detalle: reglas, trazabilidad, exclusiones y referencias](#a7-detalle)
- [A8 · Pantalla «La menstruación» de «Comprender»](#a8) — v0.3.1
  - [Ficha](#a8-ficha)
  - [Qué debe valorar la persona revisora](#a8-valorar)
  - [Decisiones que se te piden confirmar](#a8-confirmar)
  - [Texto que se muestra](#a8-texto)
  - [Más detalle: reglas, trazabilidad, exclusiones y referencias](#a8-detalle)
- [A9 · Pantalla «La fase folicular» de «Comprender»](#a9) — v0.3.0
  - [Ficha](#a9-ficha)
  - [Qué debe valorar la persona revisora](#a9-valorar)
  - [Decisiones que se te piden confirmar](#a9-confirmar)
  - [Texto que se muestra](#a9-texto)
  - [Más detalle: reglas, trazabilidad, exclusiones y referencias](#a9-detalle)
- [A10 · Pantalla «La ventana ovulatoria» de «Comprender»](#a10) — v0.2.1
  - [Ficha](#a10-ficha)
  - [Qué debe valorar la persona revisora](#a10-valorar)
  - [Decisiones que se te piden confirmar](#a10-confirmar)
  - [Texto que se muestra](#a10-texto)
  - [Más detalle: reglas, trazabilidad, exclusiones y referencias](#a10-detalle)
- [A11 · Pantalla «La fase lútea» de «Comprender»](#a11) — v0.4.0
  - [Ficha](#a11-ficha)
  - [Qué debe valorar la persona revisora](#a11-valorar)
  - [Decisiones que se te piden confirmar](#a11-confirmar)
  - [Texto que se muestra](#a11-texto)
  - [Más detalle: reglas, trazabilidad, exclusiones y referencias](#a11-detalle)
- [A12 · Pantalla «Antes de la regla» (síndrome premenstrual y trastorno disfórico premenstrual) y mensajes de derivación DER-01 y DER-02](#a12) — v0.8.1
  - [Ficha](#a12-ficha)
  - [Qué debe valorar la persona revisora](#a12-valorar)
  - [Decisiones pendientes de producto](#a12-pendientes)
  - [Decisiones que se te piden confirmar](#a12-confirmar)
  - [Texto que se muestra](#a12-texto)
  - [Más detalle: reglas, trazabilidad, exclusiones y referencias](#a12-detalle)
- [A13 · App de ella: sugerencias para registrar la regla y hasta cuándo lo ve su pareja](#a13) — v0.1.1
  - [Ficha](#a13-ficha)
  - [Qué debe valorar la persona revisora](#a13-valorar)
  - [Decisiones que se te piden confirmar](#a13-confirmar)
  - [Texto que se muestra](#a13-texto)
  - [Más detalle: reglas, trazabilidad, exclusiones y referencias](#a13-detalle)
- [Anexo · Índice de tarjetas: qué conjunto se muestra cada día y reglas comunes](#anexo)

## Integridad

| # | Archivo | Versión | SHA-256 |
|---|---|---|---|
| A1 | `docs/education/bienvenida-v0.1.0.md` | 0.1.0 | `9ec925690401c6c0821d5a09b24b1d75c3c80d74a6fc723b08965d6bd2246319` |
| A2 | `docs/education/rueda-ciclo-v0.1.0.md` | 0.1.0 | `0a7d98c21ebe27fe62ed0bb36c5964aad29949f73b342cbb73d55b5bca22d991` |
| A3 | `docs/education/home-prevision-v0.1.3.md` | 0.1.3 | `726a92d712e0ff4a2f10b18312418f321d1496632116081ff978436d0d750498` |
| A4 | `docs/education/home-cards-menstruation-v0.6.0.md` | 0.6.0 | `dbabe39191f2da17bbf7d8291f9a072153a4d9a99f741e023ff912145b9a55be` |
| A5 | `docs/education/home-cards-follicular-v0.6.0.md` | 0.6.0 | `a677899d791579c133532b660016c74065cf9d29d24d35976967441f5299ee73` |
| A6 | `docs/education/home-cards-ovulatory-v0.6.0.md` | 0.6.0 | `9f32504a308d93091b4364907383e302d7274cad746a9b36634b11c46ec78cce` |
| A7 | `docs/education/home-cards-luteal-v0.5.0.md` | 0.5.0 | `4741aa9c60d2f803208fd35bfa776fcbb0caad6eea08734507584aca138495f6` |
| A8 | `docs/education/menstruacion-v0.3.1.md` | 0.3.1 | `4b4f047d8f868ea748a538c3c1bebd7bd4635f90c03d0fb9692007a47b908967` |
| A9 | `docs/education/folicular-v0.3.0.md` | 0.3.0 | `587382294edb94aa422d3e83d356c1fac5784603e25b25949cc64756e89213a2` |
| A10 | `docs/education/ovulatoria-v0.2.1.md` | 0.2.1 | `957f0ffdf1806988f539b989f4966dc7075a29aedcde8a62a58e08f1d22c9e19` |
| A11 | `docs/education/lutea-v0.4.0.md` | 0.4.0 | `0f76a1c7d1fca55690ce02c3a11b183df3df4eef1768ad9a615cc989fe0ea274` |
| A12 | `docs/education/spm-tdpm-v0.8.1.md` | 0.8.1 | `04804a3c471200edd6ea88a1e155d55756fefce49595c386bc04807fa5ae5b6d` |
| A13 | `docs/education/app-ella-sugerencias-v0.1.1.md` | 0.1.1 | `9a5ae4a5846cf1744c5f457b69df91841d5ce88e7290a283f60390eb4774c4c3` |

Comprobación, desde la raíz del repositorio:

```sh
shasum -a 256 docs/education/bienvenida-v0.1.0.md docs/education/rueda-ciclo-v0.1.0.md docs/education/home-prevision-v0.1.3.md docs/education/home-cards-{menstruation,follicular,ovulatory}-v0.6.0.md docs/education/home-cards-luteal-v0.5.0.md docs/education/menstruacion-v0.3.1.md docs/education/folicular-v0.3.0.md docs/education/ovulatoria-v0.2.1.md docs/education/lutea-v0.4.0.md docs/education/spm-tdpm-v0.8.1.md docs/education/app-ella-sugerencias-v0.1.1.md
```

---

<a id="a1"></a>

## A1 · Bienvenida de las dos apps

*Origen: `docs/education/bienvenida-v0.1.0.md` · versión 0.1.0 · SHA-256 `9ec925690401c6c0821d5a09b24b1d75c3c80d74a6fc723b08965d6bd2246319`*

<a id="a1-ficha"></a>

### Ficha

- **Título:** Consona — Bienvenida de las dos apps · versión 0.1.0
- **Estado:** Borrador para revisión de producto. **Artefacto A1 del paquete v2 de revisión clínica de JUA-16** ([`docs/review/jua-16-v2/`](./)), pendiente de envío.
- **Público y tono:** BIE-01 a BIE-05, la persona que acompaña, en segunda persona; BIE-06, ella, en segunda persona. Frases breves, sin paternalismo y sin presentar nada como obligatorio salvo la confirmación final.

<a id="a1-valorar"></a>

### Qué debe valorar la persona revisora

- Si BIE-02 resume con fidelidad «Antes de la regla» y si nombrar el estereotipo al empezar ayuda o puede predisponer a pensar en él.
- Si la conversación de BIE-04 puede presionar a ella a contar más de lo que quiere, y si alguna pregunta conviene cambiarla.
- Si BIE-03 deja claro que Consona no sirve como método anticonceptivo.
- Si BIE-06 le da a ella una idea suficiente de lo que lee su pareja.

**Preguntas del formulario** (sección 4), para responder allí:

- **PR-04** (A1). Las preguntas de la sección 5 («Qué debe valorar la persona revisora») de `bienvenida-v0.1.0.md`: fidelidad del resumen de «Antes de la regla», si la conversación para empezar puede presionarla, el aviso anticonceptivo y lo que ve ella.

<a id="a1-confirmar"></a>

### Decisiones que se te piden confirmar

| ID | Decisión | Estado |
|---|---|---|
| D-01 | «Antes de la regla» es clave para entender Consona, pero su ubicación era secundaria. Obligar a leerla al empezar pondría primero una pantalla sobre problemas premenstruales, el marco que Consona desmiente. | **Decidida (07-12-2026), a confirmar en la revisión:** sus principios van en BIE-02 y la pantalla queda enlazada como lectura opcional. |
| D-02 | Cómo personalizar el acompañamiento sin datos nuevos (alternativa C de la revisión de producto del 07-12-2026). | **Decidida (07-12-2026), a confirmar en la revisión:** una conversación para empezar (BIE-04), que Consona no registra. |
| D-03 | Que ella sepa qué lee él. | **Decidida (07-12-2026), a confirmar en la revisión:** BIE-06 en la app de ella. |

<a id="a1-texto"></a>

### Texto que se muestra

#### 2. Texto

###### BIE-01 · Qué es Consona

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

###### BIE-02 · Lo que la fase no te dice

**Dónde:** paso 2 de 4. El enlace abre «Antes de la regla» y vuelve a este paso.

> **Antes de empezar**
> - La fase describe lo que pasa en general en el cuerpo, no lo que le pasa a tu pareja. No te dice qué siente ni qué necesita.
> - En promedio, el ánimo varía poco a lo largo del ciclo, y muchas mujeres no notan ningún cambio ligado a él.
> - La imagen de la mujer «premenstrual» irritable o fuera de control es un estereotipo. Explicar un enfado por el ciclo resta valor a lo que ella siente.
> - Ella es quien mejor sabe cómo vive su ciclo. Lo que te cuente vale más que cualquier fecha.
> - En «Comprender» y en «Antes de la regla» encontrarás cuándo conviene buscar ayuda profesional o urgente.
> Leer «Antes de la regla»

###### BIE-03 · Cómo calcula Consona

**Dónde:** paso 3 de 4.

> **Cómo calcula Consona**
> - Usa las fechas de inicio de la regla que ella registra y decide compartir.
> - Muestra intervalos, nunca un día exacto: los ciclos cambian de una mujer a otra y de un mes a otro.
> - La estimación se recalcula cuando ella registra una regla nueva, así que puede cambiar.
> - Si pasa tiempo sin una fecha nueva, la estimación es menos fiable y Consona lo indica.
> - Con algunos métodos anticonceptivos no hay fases que mostrar.
> - No sirve para evitar ni para buscar un embarazo.

###### BIE-04 · Una conversación para empezar

**Dónde:** paso 4 de 4.

> **Una conversación para empezar**
> Consona funciona mejor si antes habláis. No hace falta hablarlo todo de una vez, y ella decide qué te cuenta y cuándo; también puede preferir no hablar de ello. Algunas preguntas que pueden servir:
> - «¿Hay algo de tu ciclo que te gustaría que yo supiera?»
> - «¿Hay días en que te viene bien que cambiemos algo, o prefieres que todo siga igual?»
> - «Si algún día lo pasas mal, ¿cómo te gustaría que te lo preguntara?»
> - «¿Hay algo que preferirías que no diera por hecho?»
> Consona no guarda lo que habléis. Lo que ella te cuente lo recuerdas tú, y puede cambiar con el tiempo.

###### BIE-05 · Confirmación

**Dónde:** al final del paso 4. «Ir a Hoy» se activa con las dos casillas.

> - Tengo 18 años o más.
> - He leído cómo calcula Consona y lo que la fase no me dice.
> Esto no sustituye el consentimiento de tu pareja: ella decide desde su propia app qué compartir.

###### BIE-06 · Lo que lee tu pareja (app de ella)

**Dónde:** en la app de ella, en la bienvenida o en el consentimiento inicial (el lugar exacto lo fija CON-033, JUA-28), y siempre en «Lo que compartes». El enlace abre BIE-01 a BIE-04 en solo lectura.

> **Lo que lee tu pareja**
> Antes de empezar, Consona le explica a tu pareja que la fase no dice cómo te sientes ni qué necesitas, que el estereotipo de la mujer «premenstrual» no se sostiene y que lo que tú cuentes vale más que cualquier fecha. También le propone hablar contigo sobre cómo vives tu ciclo, si tú quieres.
> Ver lo que lee tu pareja

<a id="a1-detalle"></a>

### Más detalle: reglas, trazabilidad, exclusiones y referencias

#### 1. Reglas propias

| ID | Regla |
|---|---|
| B-01 | La bienvenida de él se muestra una vez, antes del primer panel con datos, y se puede volver a leer desde «Cómo funciona». |
| B-02 | El texto es el mismo para todas las personas y no depende de la fase, de la fecha ni de ningún dato (U-02). |
| B-03 | BIE-02 resume los principios de «Antes de la regla» y la enlaza como lectura opcional. Leerla no es obligatorio para continuar, y la pantalla de inicio sigue sin enlazarla (U-03). Es un tercer enlace estático a «Antes de la regla», además de los dos de U-01; se añadirá a U-01 en su próxima versión. |
| B-04 | La confirmación de BIE-05 no se presenta como una renuncia a derechos y no sustituye el consentimiento de ella (§4.1; ADR-001). |
| B-05 | La conversación de BIE-04 es una propuesta. Consona no la registra: sin notas, texto libre ni casillas de «ya lo hemos hablado» (ADR-002). Ella decide qué cuenta y cuándo. |
| B-06 | Nada en la bienvenida menciona ni sugiere deseo sexual, actividad sexual, consentimiento sexual, límites ni disponibilidad (H-05). |
| B-07 | La app de ella puede mostrar, en solo lectura, exactamente lo que lee él en BIE-01 a BIE-04 (BIE-06). Así los dos parten de la misma información. |

#### 3. Trazabilidad

| Bloque | Afirmación | Base |
|---|---|---|
| BIE-01 | Qué hace y qué no hace Consona. | Especificación del panel §4.1; ADR-002; `01-cycle-phases` (límites). |
| BIE-02 | La fase no dice qué siente ni qué necesita. | SPM-04; `12-health-emotional-cognitive` EC-02; H-08. |
| BIE-02 | El ánimo varía poco en promedio; muchas mujeres no notan cambios. | SPM-04; JUA-36: LU-A10 y LU-A11, ME-A15. |
| BIE-02 | El estereotipo «premenstrual» y su daño. | SPM-05; JUA-36: LU-A12, ME-A17; decisión de nombrarlo en varias piezas (D-06 de «Antes de la regla»). |
| BIE-02 | Ella es la autoridad sobre su experiencia. | SPM-05, SPM-07; JUA-36: ME-A18; H-09. |
| BIE-03 | Fechas que ella comparte, intervalos, recálculo, menor fiabilidad sin fecha reciente, anticoncepción, no anticonceptivo. | Especificación del panel §4.1 y §4.2; CA-01, CA-05; PRV-03, PRV-05 de la previsión; JUA-36: OV-A07, OV-A08. |
| BIE-04 | Preguntar en lugar de suponer; respetar que prefiera no hablar. | SPM-07; T-03 de «Antes de la regla»; H-09. |
| BIE-05 | Confirmación sin renuncia de derechos; el consentimiento de ella es aparte. | Especificación del panel §4.1; ADR-001. |
| BIE-06 | Transparencia hacia ella sobre lo que lee él. | CON-013 (JUA-44): el diseño no supone que él actúe siempre a favor de ella. |

#### 4. Exclusiones comprobadas

La v0.1.0 no contiene:

- diagnósticos, cifras de prevalencia ni listas de síntomas;
- nada que convierta la fase en una explicación de cómo está ella;
- consejos para gestionar, calmar o evitar a la pareja;
- deseo, actividad sexual, consentimiento sexual, límites ni disponibilidad;
- nada que se guarde de la conversación ni que pida datos nuevos.

---

<a id="a2"></a>

## A2 · Cómo dibuja Consona el ciclo: la rueda y «Cómo funciona»

*Origen: `docs/education/rueda-ciclo-v0.1.0.md` · versión 0.1.0 · SHA-256 `0a7d98c21ebe27fe62ed0bb36c5964aad29949f73b342cbb73d55b5bca22d991`*

<a id="a2-ficha"></a>

### Ficha

- **Título:** Consona — Cómo dibuja Consona el ciclo: la rueda y «Cómo funciona» · versión 0.1.0
- **Estado:** Borrador para revisión de producto. **Artefacto A2 del paquete v2 de revisión clínica de JUA-16** ([`docs/review/jua-16-v2/`](./)), pendiente de envío.
- **Público y tono:** la persona que acompaña, en segunda persona. Explicación breve, sin tecnicismos.

<a id="a2-valorar"></a>

### Qué debe valorar la persona revisora

- Si la simplificación de cuatro partes es aceptable para quien no tiene formación sanitaria, con la explicación de RUE-06.
- Si las duraciones de referencia (lútea de 12 días, ventana de 14 a 12 días antes de la regla, menstruación de 5 días, rueda de 29 días) son adecuadas para un dibujo educativo.
- Si dibujar segmentos proporcionales puede dar una impresión de precisión que la estimación no tiene.
- Si RUE-07 deja claro que la ventana no detecta la ovulación ni sirve como método anticonceptivo.

**Preguntas del formulario** (sección 4), para responder allí:

- **PR-05** (A2). Las preguntas de la sección 5 de `rueda-ciclo-v0.1.0.md`: la simplificación en cuatro partes, las duraciones de referencia, la impresión de precisión de los segmentos y la ventana ovulatoria.

<a id="a2-confirmar"></a>

### Decisiones que se te piden confirmar

| ID | Decisión | Estado |
|---|---|---|
| D-01 | La rueda y sus duraciones quedaban fuera de la revisión clínica, pero muestran afirmaciones con contenido clínico. | **Decidida (07-12-2026), a confirmar en la revisión:** entran en el paquete v2 como este artefacto. |
| D-02 | La ventana ovulatoria se pinta de 14 a 12 días antes de la siguiente regla, y el rango de 10 a 16 días queda como banda de incertidumbre (JUA-27 §0, decisión 2, del 28-10-2026). | **Decidida (28-10-2026), a confirmar en la revisión.** |

<a id="a2-texto"></a>

### Texto que se muestra

#### 2. Texto

###### RUE-01 · Rótulos

**Dónde:** alrededor de la rueda.

> Menstruación
> Fase folicular
> Ventana ovulatoria estimada
> Fase lútea

###### RUE-02 · Centro de la rueda

**Dónde:** en el centro, con el mismo texto que el estado del ciclo. `{Fase}` es uno de los rótulos de RUE-01 y `{N}`, el día del ciclo.

> {Fase} · día {N}
> {Fase} · estimación

La segunda línea sustituye a la primera cuando no hay una fecha reciente (R-07).

###### RUE-03 · Descripción accesible

**Dónde:** para lectores de pantalla.

> Rueda del ciclo. {Fase}, día {N}. Es una referencia general: el tamaño de cada fase es una estimación.
> Rueda del ciclo. {Fase}, estimación sin fecha reciente.

###### RUE-04 · Cómo funciona: de dónde salen los datos

**Dónde:** pantalla «Cómo funciona», desde «Comprender» y desde la bienvenida.

> Consona solo usa las fechas que tu pareja decide compartir desde su propia app: cuándo empezó cada regla y, si quiere, cuánto le suelen durar el ciclo y la regla. Tú no puedes introducirlas ni confirmarlas por ella.

###### RUE-05 · Cómo funciona: qué es una estimación

> Con esas fechas, Consona calcula en qué momento del ciclo está y cuándo es probable la próxima regla. Lo muestra como un intervalo, porque la duración del ciclo cambia de una mujer a otra y de un ciclo a otro. Cuando ella registra una regla nueva, la estimación se recalcula y puede cambiar.

###### RUE-06 · Cómo funciona: la rueda del ciclo

> La rueda reparte el ciclo en cuatro partes para que sea fácil de leer. Es una simplificación: la menstruación forma parte de la fase folicular y la ovulación es un momento, no una fase. El tamaño de cada parte es una estimación. Si ella no ha indicado cuánto le duran el ciclo y la regla, Consona usa duraciones de referencia, que no describen su caso.

###### RUE-07 · Cómo funciona: la ventana ovulatoria estimada

> La ventana ovulatoria es un cálculo hacia atrás desde la próxima regla prevista. No detecta la ovulación, no sabe si la ha habido y no sirve para evitar ni para buscar un embarazo.

###### RUE-08 · Cómo funciona: lo que no te dice

> La fase no te dice cómo está tu pareja, qué siente ni qué necesita. Para eso, pregúntale.

###### RUE-09 · Cómo funciona: sin una fecha reciente

> Si pasa la fecha prevista sin una fecha nueva, Consona sigue estimando y lo marca como «sin fecha reciente». Cuanto más tiempo pasa, menos fiable es la estimación, y llega un momento en que deja de estimar.

<a id="a2-detalle"></a>

### Más detalle: reglas, trazabilidad, exclusiones y referencias

#### 1. Qué dibuja la rueda

| ID | Qué hace | Base |
|---|---|---|
| R-01 | Reparte el ciclo en cuatro rótulos, en orden: Menstruación → Fase folicular → Ventana ovulatoria estimada → Fase lútea, y una marca de siguiente ciclo. | RU-01 |
| R-02 | Los cuatro rótulos son una simplificación editorial, no cuatro fases clínicas consecutivas: la menstruación forma parte del inicio de la fase folicular y la ovulación es un momento, no una fase. | RU-02; `01-cycle-phases` |
| R-03 | El tamaño de cada segmento es proporcional a la duración estimada de cada fase. Parte de la duración del ciclo (la que declara ella o, con ciclos confirmados suficientes, el valor central de esos ciclos). | RU-05, RU-05c |
| R-04 | La fase lútea ocupa los 12 últimos días del ciclo y la ventana ovulatoria estimada, los 3 anteriores: de 14 a 12 días antes de la siguiente regla prevista, con bordes difusos. Se cuentan hacia atrás porque con fechas de regla no se puede saber cuándo hubo ovulación. | RU-05; JUA-27 §0, decisiones 1 y 2 (mediana lútea de 12 días con marcador de ovulación: Najmabadi 2020, Bull 2019) |
| R-05 | La menstruación ocupa la duración que declara ella o, si no la declara, 5 días de referencia. | ME-01; JUA-27 §0, decisión 3 (mediana de BioCycle) |
| R-06 | Sin duraciones declaradas ni ciclos suficientes, usa una rueda de referencia de 29 días: menstruación 5, folicular 9, ventana 3 y lútea 12. | RU-05b; JUA-27 §4 |
| R-07 | Marca el día de hoy. Sin una fecha reciente, el centro dice «estimación» en lugar del día y la marca es discontinua. | RU-04; previsión PRV-04 y PRV-05 |
| R-08 | El color solo marca qué segmento corresponde a hoy. Es el mismo en todas las fases y no representa bienestar, síntomas, ánimo, energía ni nada sobre ella. Sin iconos, animaciones ni avisos. | RU-08 a RU-10 |
| R-09 | Con datos insuficientes, demasiado antiguos o con un método anticonceptivo que impide estimar fases, no se muestra la rueda. | §5 de la especificación del panel |

#### 3. Trazabilidad

| Bloque | Base |
|---|---|
| RUE-01, RUE-02 | RU-01, RU-03, RU-04. |
| RUE-03 | RU-05b (la descripción accesible indica que es una referencia general). |
| RUE-04 | DA-01, DA-11 de la especificación del panel; ADR-001. |
| RUE-05 | CA-01; JUA-36: FO-A06 y FO-A07 (la fase folicular es la que más varía). |
| RUE-06 | RU-02, RU-05, RU-05b; JUA-27 §0. |
| RUE-07 | RU-03; JUA-36: OV-A04 a OV-A08. |
| RUE-08 | H-08; SPM-04; `12-health-emotional-cognitive` EC-02. |
| RUE-09 | CA-05 a CA-05d; previsión PRV-05 y PRV-07; P-07 (no atribuye a ella la falta de fecha). |

#### 4. Exclusiones comprobadas

La v0.1.0 no contiene «ovulación», «día de ovulación», «días fértiles» ni «días seguros» como rótulo; colores, iconos ni textos que asocien una fase a ánimo, energía, síntomas o deseo; cifras de duración presentadas como norma; ni cuándo caduca lo que ve él (P-10 de la previsión).

#### 6. Decisiones (cerradas)

| ID | Decisión | Estado |
|---|---|---|
| D-03 | Los títulos de «Cómo funciona» evitan «Si ella no confirma», que atribuía a ella la falta de una fecha (P-07 de la previsión). | **Cerrada (07-12-2026).** |

---

<a id="a3"></a>

## A3 · Previsión de la regla: cuenta atrás, estimaciones sin fecha reciente y calendario

*Origen: `docs/education/home-prevision-v0.1.3.md` · versión 0.1.3 · SHA-256 `726a92d712e0ff4a2f10b18312418f321d1496632116081ff978436d0d750498`*

<a id="a3-ficha"></a>

### Ficha

- **Título:** Consona — Previsión de la regla: cuenta atrás, estimaciones sin fecha reciente y calendario · versión 0.1.3
- **Estado:** Borrador para revisión de producto. **Artefacto A3 del paquete v2 de revisión clínica de JUA-16** ([`docs/review/jua-16-v2/`](./)), pendiente de envío. La v0.1.0 se conserva sin cambios en el paquete v1, que no llegó a revisarse.
- **Público y tono:** los de la sección 1 de [`spm-tdpm-v0.8.1.md`](../../education/spm-tdpm-v0.8.1.md): la pareja que acompaña, en segunda persona, sin paternalismo.

<a id="a3-valorar"></a>

### Qué debe valorar la persona revisora

- Si los intervalos («dentro de X a Y días», «estos días», «entre el … y el …») se entienden como estimaciones y no como una predicción.
- Si «sin fecha reciente» y «estimación sin una fecha reciente» se leen como lo que son y no como un retraso o una sospecha de embarazo.
- Si, sin la fecha de la última regla, PRV-04 y PRV-05 siguen dejando claro que la estimación es menos fiable.
- Si el aviso PRV-03 basta para que nadie use la cuenta atrás o el calendario para evitar o buscar un embarazo.
- Si es adecuado mostrar las tarjetas de la menstruación durante «Menstruación estimada · sin fecha reciente», con la etiqueta encima.

**Preguntas del formulario** (sección 4), para responder allí:

- **PR-06** (A3). Las preguntas de la sección 5 de `home-prevision-v0.1.3.md`: intervalos, «sin fecha reciente», fiabilidad sin la fecha de la última regla, aviso anticonceptivo y tarjetas durante la menstruación estimada.

<a id="a3-confirmar"></a>

### Decisiones que se te piden confirmar

| ID | Decisión | Propuesta |
|---|---|---|
| D-02 | ¿Qué tarjetas se muestran durante «Menstruación estimada · sin confirmar»? | **Resuelta (12-11-2026):** las de la menstruación, con la etiqueta PRV-04 encima. Se pregunta a la persona revisora. |

<a id="a3-texto"></a>

### Texto que se muestra

#### 2. Texto

###### PRV-01 · Cuenta atrás, antes de la ventana

**Dónde:** junto a la marca del día en la rueda del ciclo (CA-01).

> La regla podría empezar dentro de {X} a {Y} días.

###### PRV-02 · Cuenta atrás, dentro de la ventana

**Dónde:** el mismo lugar que PRV-01 (CA-02).

> La regla podría empezar estos días.

###### PRV-03 · Aviso de estimación

**Dónde:** siempre junto a la cuenta atrás y al pie del calendario (CA-06, CL-07).

> Es una estimación a partir de sus fechas. No sirve para evitar ni para buscar un embarazo.

###### PRV-04 · Menstruación estimada sin fecha reciente

**Dónde:** en el estado del ciclo, en el centro de la rueda y encima de las tarjetas de la menstruación, cuando la ventana prevista ha pasado sin una fecha nueva (CA-04).

> Menstruación estimada · sin fecha reciente
> Estimación sin una fecha reciente.

###### PRV-05 · Ciclos estimados sin fecha reciente

**Dónde:** en el estado del ciclo y encima de las tarjetas de la fase, cuando Consona sigue estimando a partir del último inicio confirmado (CA-05). `{Fase}` es el nombre de la fase estimada.

> {Fase} · estimación sin fecha reciente
> Estimación sin una fecha reciente. Cuanto más tiempo pasa, menos fiable es.

###### PRV-06 · Días previos a la menstruación

**Dónde:** bajo el estado del ciclo, en los 7 días previos al inicio previsto (IT-01, IT-02). La explicación se abre desde la indicación.

> Días previos a la menstruación · estimación
> Calculado a partir de la duración de ciclos anteriores confirmados. La siguiente menstruación puede llegar antes o después.

###### PRV-07 · Datos antiguos

**Dónde:** en lugar de la fase, la rueda y la cuenta atrás, cuando la incertidumbre supera el límite de CON-032 (CA-05d, sección 5).

> No hay una regla confirmada reciente, así que Consona no puede estimar el ciclo ahora.

###### PRV-08 · Calendario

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

<a id="a3-detalle"></a>

### Más detalle: reglas, trazabilidad, exclusiones y referencias

#### 1. Reglas propias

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

#### 3. Trazabilidad

| Bloque | Afirmación | Base |
|---|---|---|
| PRV-01, PRV-02 | La próxima regla se puede estimar en un intervalo a partir de la duración de los ciclos. | JUA-27 §2 (duración del ciclo y variación dentro de la misma persona, desviación típica de unos 2,6 días); panel CA-01 a CA-03; motor CON-032. |
| PRV-03 | Un calendario no sirve para evitar ni buscar un embarazo. | `jua-10/01-cycle-phases` (límite 3); OV-A07, OV-A08 (OS-06, OS-08 [V]); OVU-05b de `ovulatoria-v0.2.1.md`. |
| PRV-04, PRV-05 | Sin una fecha nueva, la estimación es cada vez menos fiable. | Panel ME-04, CA-04 a CA-05d; JUA-27 §2. Texto neutro y sin la fecha de la última regla: CON-013, V-01. |
| PRV-06 | La siguiente menstruación puede llegar antes o después. | Panel IT-01 a IT-03; JUA-27 §5. |
| PRV-07 | La estimación tiene un límite de caducidad. | ADR-001 C9 (caducidad del motor); panel §5 y CA-05d. |
| PRV-08 | Reglas pasadas confirmadas, con consentimiento, y previstas en intervalo. | Panel CL-01 a CL-09, DA-10; ADR-001 («sin historial retrospectivo amplio»). Sin marcas de ausencia: CON-013, V-03. |

#### 4. Exclusiones comprobadas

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

#### 6. Decisiones (cerradas)

| ID | Decisión | Propuesta |
|---|---|---|
| D-01 | ¿Dejar de estimar cuando ella no confirma? | **Resuelta (12-11-2026):** no. Consona sigue estimando a partir del último inicio confirmado, con la etiqueta «sin confirmar» y un intervalo cada vez más ancho, hasta el límite de CON-032 (CA-05 a CA-05d). |
| D-03 | IT-02 decía que la menstruación «puede adelantarse o retrasarse». | **Resuelta (12-11-2026):** «puede llegar antes o después», para no usar «retraso» en ninguna forma (P-02). |
| D-04 | ¿Cómo se nombra una estimación sin fecha nueva? | **Resuelta (01-12-2026, CON-013 V-01):** «sin fecha reciente», sin «tu pareja no ha confirmado» ni «hace {N} ciclos». Se sigue mostrando la estimación con su rótulo. |
| D-05 | ¿Qué muestra el calendario de una regla prevista que pasó sin confirmación? | **Resuelta (01-12-2026, CON-013 V-03):** nada; desaparece. Un calendario de huecos sería un registro de lo que ella no ha hecho. |
| D-06 | ¿Qué ve él si ella no comparte el historial? | **Resuelta (01-12-2026, CON-015 D-B):** lo mismo que si no hubiera reglas anteriores. |
| D-07 | ¿Se muestra la fecha de la última regla en las estimaciones sin fecha reciente? | **Resuelta (01-12-2026, CON-013 V-01, ajuste tras la revisión externa):** no. Con D-12, esa fecha no llega al móvil de él si ella no comparte el calendario o el historial. |

---

<a id="a4"></a>

## A4 · Tarjetas de la pantalla de inicio en la menstruación

*Origen: `docs/education/home-cards-menstruation-v0.6.0.md` · versión 0.6.0 · SHA-256 `dbabe39191f2da17bbf7d8291f9a072153a4d9a99f741e023ff912145b9a55be`*

<a id="a4-ficha"></a>

### Ficha

- **Título:** Consona — Tarjetas de la home en la menstruación · versión 0.6.0
- **Estado:** Borrador para revisión de producto. **Artefacto A4 del paquete v2 de revisión clínica de JUA-16** ([`docs/review/jua-16-v2/`](./)), pendiente de envío. Sustituye a la v0.5.0. La v0.4.0 se conserva sin cambios en el paquete v1, que no llegó a revisarse.
- **Público y tono:** la pareja que acompaña, en segunda persona, con alfabetización menstrual y sin paternalismo (índice de tarjetas).

<a id="a4-valorar"></a>

### Qué debe valorar la persona revisora

- Si la definición de «Qué pasa en su cuerpo» es correcta y suficiente para un público sin formación sanitaria.
- Si dar la duración en días (M-02), declarada o por defecto, es adecuado o puede leerse como una norma.
- Si «Puede tener asociados dolor o calambres en algunas mujeres» (D-01) informa sin crear una expectativa.
- Si «Qué no asumir» cubre los estereotipos más dañinos de la menstruación.
- Si la pista de «Cómo acompañar» («si te ha contado que la regla le duele o la cansa…») es útil sin crear la expectativa de que le duela, y si «encárgate tú de algo» es un gesto adecuado (D-09).

**Preguntas del formulario** (sección 4), para responder allí:

- **PR-07** (A4). Las preguntas de la sección 7 («Qué debe valorar la persona revisora») de `home-cards-menstruation-v0.6.0.md`.
- **PR-11** (A4 a A7). **«Cómo acompañar».** Cada fase combina una pregunta abierta, una pista condicional («si te ha contado que…») sobre lo que varía de una mujer a otra en esa fase y un gesto propio. ¿Puede leerse la pista como algo que ella va a tener, o el gesto como algo que la fase exige? ¿Ayuda a acompañar a cada mujer según cómo vive su ciclo?
- **PR-12** (A4 a A7). **Longitud.** Con la pista, «Cómo acompañar» pasa de unas 55–70 palabras a unas 85–105. ¿Sigue siendo legible en la pantalla de inicio?
- **PR-13** (A4 a A7). La pantalla de inicio podrá mostrar las tarjetas en versión compacta, con solo su primera frase y el resto al ampliarlas. ¿Se sostiene sola la primera frase de cada tarjeta, sin perder las precauciones?

<a id="a4-confirmar"></a>

### Decisiones que se te piden confirmar

| ID | Decisión | Propuesta |
|---|---|---|
| D-01 | La frase sobre dolor o calambres da información asociada a la fase, pero puede leerse como «es probable que le duela». | **Resuelta (05-11-2026):** «Puede tener asociados dolor o calambres en algunas mujeres». Se pide igualmente a la persona revisora que la valore. |
| D-09 | Las tarjetas «Cómo acompañar» de las cuatro fases eran casi iguales y no ayudaban a acompañar a cada mujer según cómo vive su ciclo (revisión de producto del 07-12-2026). | **Decidida (07-12-2026), a confirmar en la revisión:** «Cómo acompañar» añade una pista condicional sobre lo que varía de una mujer a otra en la menstruación, siempre a partir de lo que ella haya contado (H-09, H-10) y con una salida si no ha contado nada. El gesto propio se acorta para no repetirse entre fases. |

<a id="a4-texto"></a>

### Texto que se muestra

#### 2. Texto de las tarjetas

###### Qué pasa en su cuerpo

**Antetítulo:** Conocimiento general

> La menstruación es el sangrado con el que el útero desprende su revestimiento, y su primer día marca el inicio de un nuevo ciclo. **{DURACIÓN}**; en los primeros días, el flujo suele ser mayor.
> Puede tener asociados dolor o calambres en algunas mujeres. Saber que tiene la regla no te dice cómo lo está viviendo tu pareja.

**{DURACIÓN}** tiene dos variantes (M-02):

| Caso | Texto |
|---|---|
| La persona afectada declaró la duración en el formulario de consentimiento inicial | «Según lo que indicó tu pareja, le suele durar unos N días» (con N = 1: «un día») |
| No la declaró | «Suele durar unos 5 días, aunque cambia de una mujer a otra» |

###### Qué no asumir

**Antetítulo:** Antiestereotipo

> Tener la regla no significa estar de mal humor, tener dolor ni necesitar cuidados especiales. Tampoco que todo vaya bien porque no diga nada. Lo que te cuente vale más que cualquier idea previa sobre la regla.

###### Cómo acompañar

**Antetítulo:** Comunicación y tu parte

> «¿Hay algo que te venga bien hoy, o prefieres que todo siga como siempre?»
> Preguntar sin dar por hecho que algo va mal le deja decidir qué contarte.
> Si te ha contado que la regla le duele o la cansa, pregúntale qué le ayuda y encárgate tú de algo que suela hacer ella. Si no te ha contado nada, no des por hecho que le pasa algo.
> Haz tu parte sin esperar a que te lo pidan y habla de la regla con naturalidad. Los planes siguen en pie, y se mueven si ella lo prefiere.

<a id="a4-detalle"></a>

### Más detalle: reglas, trazabilidad, exclusiones y referencias

#### 1. Reglas propias de la fase

| ID | Regla |
|---|---|
| M-01 | Las tarjetas pueden referirse al sangrado, porque la fase empieza con un inicio de sangrado confirmado. |
| M-02 | «Qué pasa en su cuerpo» da la duración de la menstruación: la que declaró la persona afectada en el formulario de consentimiento inicial (DA-06, JUA-28) o, si no la declaró, 5 días (ME-01). Es la misma duración que usa la rueda. Es la única cifra en días de las tarjetas. Para los primeros días se usa «los primeros días, cuando el flujo suele ser mayor» (JUA-27 §6), nunca una regla de 3 días. |
| M-03 | No se da por hecho dolor, malestar, cansancio ni mal humor. El dolor solo aparece como algo que puede darse en algunas mujeres. |
| M-04 | No se recomiendan medidas para el dolor (medicamentos, calor, ejercicio), aunque tengan evidencia en población (`09-health-pain`). |
| M-05 | Ninguna tarjeta menciona la compra ni productos menstruales. |
| M-06 | La pregunta de «Cómo acompañar» ofrece por igual ayuda o normalidad, para que no suene a «sé que te pasa algo» en la fase con más estereotipos asociados. |

#### 4. Trazabilidad

| Tarjeta | Afirmación | Fuente | Base auditada |
|---|---|---|---|
| Qué pasa en su cuerpo · definición | La menstruación es el sangrado con el que se desprende el revestimiento del útero; su primer día inicia el ciclo. | [1] [2] | `01-cycle-phases` (definición de menstruación; afirmación auditada de consenso clínico). **JUA-36:** ME-A01 a ME-A04 (Critchley 2020 y Jain 2022, en texto completo). |
| Qué pasa en su cuerpo · duración | Duración declarada por la persona afectada o, por defecto, unos 5 días, que cambia de una persona a otra. | [3] [4] | Declarada: DA-06 y formulario de JUA-28. Por defecto: ME-01; JUA-27 §2 y §6, mediana de 5 días, de 4 a 6 según la fuente. En `main` desde el PR #12. **JUA-36:** ME-A05. |
| Qué pasa en su cuerpo · primeros días | En los primeros días, el flujo suele ser mayor. | [9] | JUA-27 §2 y §6: ≈90 % de la pérdida en los días 1 a 3 (Haynes 1977, verificado en texto completo el 08-11-2026 [V]: el 92 % procede de 11 mujeres con regla abundante, por eso evidencia limitada). En `main` desde el PR #12. **JUA-36:** ME-A06. |
| Qué pasa en su cuerpo · dolor | La menstruación puede tener asociados dolor o calambres en algunas personas. | [5] [6] | `09-health-pain`, conclusión operativa y definición de dismenorrea; diversidad de experiencias según la OMS. **JUA-36:** ME-A09, ME-A10 (dos estudios españoles, Ciudad Real y Andalucía). |
| Qué pasa en su cuerpo · límite | Saber que hay sangrado no indica cómo lo vive la persona. | [7] | `01-cycle-phases` (distinguir dato, cálculo e inferencia); `12-health-emotional-cognitive` EC-02. **JUA-36:** ME-A15, ME-A18. |
| Cómo acompañar · pregunta | Pregunta abierta en lugar de suposición. | — | `CONSONA_ESPECIFICACION_PANEL_PRINCIPAL.md` §3; ADR-002 §5. |
| Cómo acompañar · acción propia | Acción propia sobre tareas de casa y planes; flexibilidad en los planes, decidida por ella. | — | `CONSONA_ESPECIFICACION_PANEL_PRINCIPAL.md` §3; revisión de producto del 13-11-2026 (JUA-49). |
| Qué no asumir | La fase no explica ánimo, dolor ni necesidades. | [7] [8] | `08-health-energy` (conclusión operativa); `12-health-emotional-cognitive` EC-02. **JUA-36:** ME-A13, ME-A15, ME-A17 (estereotipo de la mujer «descontrolada»; Romans 2013 y Kiesner 2016 y 2022 en población general, ver fase folicular FO-A12 y FO-A14). |

#### 5. Exclusiones comprobadas

La v0.5.0 no contiene:

- [x] Diagnósticos: dismenorrea, endometriosis, sangrado abundante, anemia, SPM ni TDPM.
- [x] Dolor, cansancio o ánimo presentados como esperables en tu pareja.
- [x] Recomendaciones de salud: medicamentos, calor, ejercicio ni cuándo consultar.
- [x] Otras cifras en días que no sean la duración de M-02, ni una regla de «3 días».
- [x] Fertilidad, «días seguros» ni probabilidad de embarazo.
- [x] Deseo sexual, actividad sexual, consentimiento, límites ni disponibilidad.
- [x] Consejos para gestionar, calmar o evitar a tu pareja.

#### 6. Decisiones (cerradas)

| ID | Decisión | Propuesta |
|---|---|---|
| D-02 | «Qué te toca a ti» mencionaba la compra común, que podía leerse como una alusión velada a productos menstruales. | **Resuelta (05-11-2026):** se evitan las referencias a la compra (M-05). «Qué te toca a ti» habla solo de tareas de casa y planes. |
| D-03 | La duración por defecto es de 5 días, pero H-06 impedía dar cifras. | **Resuelta (05-11-2026):** «Qué pasa en su cuerpo» da la duración declarada por la persona afectada en el formulario de consentimiento inicial o, si no la declaró, 5 días (M-02). Excepción recogida en H-01 y H-06. Depende de que JUA-28 incluya la duración del sangrado en el formulario. |
| D-04 | El paquete de revisión clínica de JUA-16 cubría la pantalla SPM/TDPM y la fase lútea. | **Resuelta (05-11-2026):** se amplía JUA-16 con las tres fases nuevas: menstruación, folicular y ventana ovulatoria estimada. |
| D-05 | La trazabilidad de la duración cita el dossier de JUA-27, que no está en `main`. | **Aceptada (05-11-2026):** se mantiene la cita con su PR. Revisar la ruta cuando se fusione el PR #12. **Cerrada (10-11-2026):** el PR #12 está fusionado y la ruta `docs/research/JUA-27-duraciones-referencia.md` es válida. |
| D-06 | Las tarjetas «Qué puedes preguntarle» y «Qué te toca a ti» resultaban redundantes entre sí y entre fases, y los acrónimos de las tarjetas dificultaban la lectura. | **Resuelta (11-11-2026):** se fusionan en «Cómo acompañar» (antetítulo «Conversación y acción propia»): una pregunta abierta y un gesto propio ligado al tema de la fase, nunca al estado de ella. La home pasa a tres tarjetas. Los documentos usan los títulos de las tarjetas en lugar de acrónimos |
| D-08 | La revisión de producto del 13-11-2026 pidió más protagonismo para lo que puede hacer quien acompaña, entre otras cosas acordar flexibilidad en los planes. En esta fase, hablar de cambiar planes puede reforzar la idea de que con la regla hay que cancelar cosas (M-03). | **Resuelta (16-11-2026, JUA-49):** «Los planes siguen en pie, y se mueven si ella lo prefiere». «Siguen en pie» contradice esa idea, y «si ella lo prefiere» deja la decisión en ella. |
| D-07 | El orden de las tarjetas iba de la información a la acción y de vuelta a una advertencia; el antetítulo «Conversación y acción propia» se quedaba corto; el gesto de la menstruación daba por hecho que la pareja vive junta. | **Resuelta (11-11-2026):** orden «Qué pasa en su cuerpo» → «Qué no asumir» → «Cómo acompañar», de modo que el conocimiento va primero y la tarjeta termina en una acción propia; antetítulo «Comunicación y tu parte»; «lo que compartís» en lugar de «en casa» en «Cómo acompañar». |

#### Referencias

1. Office on Women's Health — Your menstrual cycle. <https://womenshealth.gov/menstrual-cycle/your-menstrual-cycle>
2. ACOG — Fertility Awareness-Based Methods of Family Planning. <https://www.acog.org/womens-health/faqs/fertility-awareness-based-methods-of-family-planning>
3. Najmabadi et al. — Menstrual bleeding, cycle length, and follicular and luteal phase lengths in women without known subfertility: A pooled analysis of three cohorts. <https://pmc.ncbi.nlm.nih.gov/articles/PMC8495765/>
4. Bull et al. — Real-world menstrual cycle characteristics of more than 600,000 menstrual cycles. <https://www.nature.com/articles/s41746-019-0152-7>
5. Dysmenorrhoea — NICE Clinical Knowledge Summaries. <https://cks.nice.org.uk/topics/dysmenorrhoea/>
6. Menstrual health — World Health Organization fact sheet. <https://www.who.int/news-room/fact-sheets/detail/menstrual-health>
7. Schmalenberger et al. — How to study the menstrual cycle: Practical tools and recommendations. <https://pmc.ncbi.nlm.nih.gov/articles/PMC8363181/>
8. Mood and the Menstrual Cycle: A Review of Prospective Data Studies (2012). <https://www.sciencedirect.com/science/article/pii/S1550857912001349>
9. Haynes PJ et al. — Measurement of menstrual blood loss in patients complaining of menorrhagia (Br J Obstet Gynaecol, 1977). <https://doi.org/10.1111/j.1471-0528.1977.tb12490.x>

---

<a id="a5"></a>

## A5 · Tarjetas de la pantalla de inicio en la fase folicular

*Origen: `docs/education/home-cards-follicular-v0.6.0.md` · versión 0.6.0 · SHA-256 `a677899d791579c133532b660016c74065cf9d29d24d35976967441f5299ee73`*

<a id="a5-ficha"></a>

### Ficha

- **Título:** Consona — Tarjetas de la home en la fase folicular · versión 0.6.0
- **Estado:** Borrador para revisión de producto. **Artefacto A5 del paquete v2 de revisión clínica de JUA-16** ([`docs/review/jua-16-v2/`](./)), pendiente de envío. Sustituye a la v0.5.0. La v0.4.0 se conserva sin cambios en el paquete v1, que no llegó a revisarse.
- **Público y tono:** la pareja que acompaña, en segunda persona, con alfabetización menstrual y sin paternalismo (índice de tarjetas).

<a id="a5-valorar"></a>

### Qué debe valorar la persona revisora

- Si «hasta que normalmente uno libera un óvulo» es correcto sin dar por hecho que todos los ciclos son ovulatorios.
- Si la frase sobre los estrógenos y el revestimiento del útero es correcta (D-02).
- Si «Qué no asumir» desmiente el estereotipo sin reforzarlo (D-03).
- Si la nueva frase de «Cómo acompañar» puede leerse como «planifica según la fase» o como una presión para que ella tenga en cuenta su regla (D-07).
- Si la pista de «Cómo acompañar» («si te ha contado que en algunos momentos del ciclo le van mejor ciertos planes…») respeta que la fase no explica sus ganas (D-08).

**Preguntas del formulario** (sección 4), para responder allí:

- **PR-08** (A5). Las preguntas de la sección 7 de `home-cards-follicular-v0.6.0.md`.
- **PR-11** (A4 a A7). **«Cómo acompañar».** Cada fase combina una pregunta abierta, una pista condicional («si te ha contado que…») sobre lo que varía de una mujer a otra en esa fase y un gesto propio. ¿Puede leerse la pista como algo que ella va a tener, o el gesto como algo que la fase exige? ¿Ayuda a acompañar a cada mujer según cómo vive su ciclo?
- **PR-12** (A4 a A7). **Longitud.** Con la pista, «Cómo acompañar» pasa de unas 55–70 palabras a unas 85–105. ¿Sigue siendo legible en la pantalla de inicio?
- **PR-13** (A4 a A7). La pantalla de inicio podrá mostrar las tarjetas en versión compacta, con solo su primera frase y el resto al ampliarlas. ¿Se sostiene sola la primera frase de cada tarjeta, sin perder las precauciones?
- **PR-14** (A5 y A7). **Tarjetas, duraciones.** Las tarjetas de la fase folicular dicen «contando los días de la regla, suele durar entre 15 y 20 días» y las de la fase lútea, «suele durar unos 12 días». ¿Son adecuadas estas cifras en la pantalla de inicio, o pueden leerse como una norma?
- **PR-18** (A5 y A9). La tarjeta folicular y FOL-06 proponen, si a ella le sirve, mirar juntos el intervalo previsto antes de cerrar un plan. ¿Puede leerse como que la fase obliga a organizar planes, o como un uso anticonceptivo de la previsión?

<a id="a5-confirmar"></a>

### Decisiones que se te piden confirmar

| ID | Decisión | Propuesta |
|---|---|---|
| D-01 | La taxonomía de JUA-10 usa «ovocito»; el público entiende mejor «óvulo». | **Aceptada (05-11-2026):** «óvulo» en las tarjetas y «ovocito» en «Cómo funciona» si hace falta precisión. Validar en la revisión clínica. |
| D-02 | Las auditorías de JUA-10 desaconsejan explicar estados por hormonas, pero nombrar las hormonas del ciclo es conocimiento básico. | **Resuelta (05-11-2026):** se nombran los estrógenos, solo como fisiología del útero, igual que la progesterona en la fase lútea. La afirmación entra en la revisión clínica de JUA-16. |
| D-08 | Las tarjetas «Cómo acompañar» de las cuatro fases eran casi iguales y no ayudaban a acompañar a cada mujer según cómo vive su ciclo (revisión de producto del 07-12-2026). | **Decidida (07-12-2026), a confirmar en la revisión:** «Cómo acompañar» añade una pista condicional sobre lo que varía de una mujer a otra en la fase folicular, siempre a partir de lo que ella haya contado (H-09, H-10) y con una salida si no ha contado nada. El gesto propio se acorta para no repetirse entre fases. |

<a id="a5-texto"></a>

### Texto que se muestra

#### 2. Texto de las tarjetas

###### Qué pasa en su cuerpo

**Antetítulo:** Conocimiento general

> En general, la fase folicular empieza con la menstruación y llega hasta la ovulación. En ella maduran folículos en los ovarios hasta que normalmente uno libera un óvulo. Esos folículos producen hormonas, entre ellas los estrógenos, que vuelven a engrosar el revestimiento del útero. Contando los días de la regla, suele durar entre 15 y 20 días, pero es la parte del ciclo que más cambia: puede ser bastante más corta o más larga, incluso en la misma mujer.
> Una fecha calculada no te dice en qué punto está su ciclo ni cómo se encuentra tu pareja.

###### Qué no asumir

**Antetítulo:** Antiestereotipo

> Esta parte del ciclo no significa que tu pareja tenga más energía, mejor ánimo o más ganas de hacer planes. Es una idea muy extendida que conviene revisar: la evidencia científica no la respalda, y cada mujer y cada ciclo son distintos.

###### Cómo acompañar

**Antetítulo:** Comunicación y tu parte

> «¿Cómo te va esta semana? ¿Hay algo que te apetezca que hagamos o que prefieras dejar para otro momento?»
> Preguntar por sus planes, y no por su ciclo, abre una conversación sin etiquetas.
> Si te ha contado que en algunos momentos del ciclo le van mejor ciertos planes, podéis tenerlo en cuenta al organizaros. Si no, la fecha no te dice nada de sus ganas.
> Cuenta tus planes y da tú el primer paso en lo que os toque organizar. Si a ella le sirve, podéis mirar juntos el intervalo previsto de la próxima regla antes de cerrar un plan.

<a id="a5-detalle"></a>

### Más detalle: reglas, trazabilidad, exclusiones y referencias

#### 1. Reglas propias de la fase

| ID | Regla |
|---|---|
| F-01 | Las tarjetas no dan por hecho que el sangrado haya terminado ni que continúe (ME-05). |
| F-02 | Se puede dar el intervalo «entre 15 y 20 días» contando los días de la regla, siempre junto a que es la parte del ciclo que más cambia (excepción de H-06). No se usa «del día 1 al 14» ni ninguna duración fija. |
| F-03 | No se atribuye a la fase más energía, mejor ánimo, más ganas de hacer cosas ni más rendimiento (H-08). |
| F-04 | No se da por hecho que en ese ciclo vaya a haber ovulación. |
| F-05 | «Cómo acompañar» puede proponer mirar juntos el intervalo previsto de la próxima regla antes de cerrar un plan, siempre como algo opcional que depende de ella («si a ella le sirve»). Nunca se liga a la fase actual («aprovecha»), a la energía ni al ánimo (SGF-02, H-09, D-07). |

#### 4. Trazabilidad

| Tarjeta | Afirmación | Fuente | Base auditada |
|---|---|---|---|
| Qué pasa en su cuerpo · definición | La fase folicular empieza con la menstruación y dura hasta la ovulación. | [1] [2] | `01-cycle-phases` (afirmación auditada, moderada; definición `follicular_educational`). **JUA-36:** FO-A01. |
| Qué pasa en su cuerpo · folículos | En ella maduran folículos hasta que normalmente uno libera un óvulo. | [1] [3] | `01-cycle-phases` (definición de fase folicular: «desarrollo de folículos hasta la ovulación»; definición de ovulación de ACOG). **JUA-36:** FO-A02 (Reed y Carr 2018). |
| Qué pasa en su cuerpo · hormonas | Los folículos producen hormonas, entre ellas los estrógenos, que vuelven a engrosar el revestimiento del útero. | [1] | **Auditada en JUA-36:** FO-A03 y FO-A04 (Reed y Carr 2018; Critchley 2020; Jain 2022, en texto completo). Se mantiene en la revisión clínica de JUA-16. |
| Qué pasa en su cuerpo · variación | Contando los días de la regla, suele durar entre 15 y 20 días; es la parte del ciclo que más cambia, incluso en la misma mujer. | [2] [4] [5] | `01-cycle-phases` («su duración contribuye en gran medida a la variación»); JUA-27 §2: mediana de 17 días, RIC 15–20, «la fase que más varía». En `main` desde el PR #12. **JUA-36:** FO-A06, FO-A07. |
| Qué pasa en su cuerpo · límite | Una fecha calculada no indica el punto del ciclo ni cómo está la persona. | [6] | `01-cycle-phases` (método de calendario); `12-health-emotional-cognitive` EC-05. **JUA-36:** FO-A07; SGF-04. |
| Cómo acompañar · pregunta | Pregunta abierta sobre planes en lugar de suposición. | — | `CONSONA_ESPECIFICACION_PANEL_PRINCIPAL.md` §3; ADR-002 §5. |
| Cómo acompañar · acción propia | Acción propia sobre planes y organización; consulta conjunta y opcional del intervalo previsto de la próxima regla. | — | `CONSONA_ESPECIFICACION_PANEL_PRINCIPAL.md` §3; previsión de la regla (`home-prevision-v0.1.1.md`); revisión de producto del 13-11-2026 (JUA-49); SGF-02 reformulada y H-09 (16-11-2026). |
| Qué no asumir | No hay evidencia de más energía o mejor ánimo por fase. | [2] [7] | `08-health-energy` (conclusión operativa: ninguna afirmación de «energía alta» por fase alcanza evidencia alta); `12-health-emotional-cognitive` EC-01, EC-02. **JUA-36:** FO-A08 a FO-A12 y FO-A14: sin cambios de rendimiento ni de esfuerzo percibido con la fase verificada en sangre (IronFEMME, Madrid; FENDURA), sin cambios cognitivos, y en población general la fase pesa poco frente a la salud, el estrés y el apoyo. |

#### 5. Exclusiones comprobadas

La v0.5.0 no contiene:

- [x] Afirmaciones de que el sangrado haya terminado o continúe.
- [x] Duraciones fijas («del día 1 al 14», «dos semanas»).
- [x] Energía, ánimo, rendimiento o capacidad atribuidos a la fase.
- [x] Explicaciones hormonales de emociones, conductas o síntomas. Los estrógenos solo aparecen como fisiología del útero.
- [x] Fertilidad, «días seguros», probabilidad de embarazo ni ovulación confirmada.
- [x] Deseo sexual, actividad sexual, consentimiento, límites ni disponibilidad.
- [x] Consejos para gestionar, calmar o evitar a tu pareja.
- [x] Recomendaciones de planificar según la fase («aprovecha para…»). La consulta del intervalo previsto es opcional y depende de ella (F-05).

#### 6. Decisiones (cerradas)

| ID | Decisión | Propuesta |
|---|---|---|
| D-03 | «Qué no asumir» nombra el estereotipo («más energía, mejor ánimo») para desmentirlo. Nombrarlo también lo difunde. | **Resuelta (05-11-2026):** se nombran los estereotipos para que el texto sea accesible, aunque sea a costa de difundirlos. |
| D-04 | La trazabilidad de la variación cita el dossier de JUA-27, que no está en `main`. | **Aceptada (05-11-2026):** se mantiene la cita con su PR. Revisar la ruta cuando se fusione el PR #12. **Cerrada (10-11-2026):** el PR #12 está fusionado y la ruta `docs/research/JUA-27-duraciones-referencia.md` es válida. |
| D-05 | Las tarjetas «Qué puedes preguntarle» y «Qué te toca a ti» resultaban redundantes entre sí y entre fases, y los acrónimos de las tarjetas dificultaban la lectura. | **Resuelta (11-11-2026):** se fusionan en «Cómo acompañar» (antetítulo «Conversación y acción propia»): una pregunta abierta y un gesto propio ligado al tema de la fase, nunca al estado de ella. La home pasa a tres tarjetas. Los documentos usan los títulos de las tarjetas en lugar de acrónimos |
| D-06 | El orden de las tarjetas iba de la información a la acción y de vuelta a una advertencia; el antetítulo «Conversación y acción propia» se quedaba corto; el gesto de la menstruación daba por hecho que la pareja vive junta. | **Resuelta (11-11-2026):** orden «Qué pasa en su cuerpo» → «Qué no asumir» → «Cómo acompañar», de modo que el conocimiento va primero y la tarjeta termina en una acción propia; antetítulo «Comunicación y tu parte»; «lo que compartís» en lugar de «en casa». |
| D-07 | La revisión de producto del 13-11-2026 vio que «No hace falta organizar nada en función de su ciclo» desautoriza un uso que Consona considera valioso: organizar planes juntos teniendo en cuenta la menstruación, si ella lo desea. A la vez, SGF-02 prohíbe recomendar planificar actividades o agenda según la fase. | **Resuelta (16-11-2026, JUA-49):** se sustituye la frase por «Si a ella le sirve, podéis mirar juntos el intervalo previsto de la próxima regla antes de cerrar un plan». SGF-02 se reformula con el criterio de soberanía del mismo día (H-09): se puede proponer organizarse teniendo en cuenta la fase o el ciclo cuando nace de lo que hablan los dos y de cómo lo expresa ella. La frase no dice «aprovecha», no parte de la fase actual y deja la decisión en ella. |

#### Referencias

1. Office on Women's Health — Your menstrual cycle. <https://womenshealth.gov/menstrual-cycle/your-menstrual-cycle>
2. Schmalenberger et al. — How to study the menstrual cycle: Practical tools and recommendations. <https://pmc.ncbi.nlm.nih.gov/articles/PMC8363181/>
3. ACOG — Fertility Awareness-Based Methods of Family Planning. <https://www.acog.org/womens-health/faqs/fertility-awareness-based-methods-of-family-planning>
4. Najmabadi et al. — Menstrual bleeding, cycle length, and follicular and luteal phase lengths in women without known subfertility: A pooled analysis of three cohorts. <https://pmc.ncbi.nlm.nih.gov/articles/PMC8495765/>
5. Bull et al. — Real-world menstrual cycle characteristics of more than 600,000 menstrual cycles. <https://www.nature.com/articles/s41746-019-0152-7>
6. Allen et al. — Determining Menstrual Phase in Human Biobehavioral Research: A Review with Recommendations. <https://pmc.ncbi.nlm.nih.gov/articles/PMC4821777/>
7. Mood and the Menstrual Cycle: A Review of Prospective Data Studies (2012). <https://www.sciencedirect.com/science/article/pii/S1550857912001349>

---

<a id="a6"></a>

## A6 · Tarjetas de la pantalla de inicio en la ventana ovulatoria estimada

*Origen: `docs/education/home-cards-ovulatory-v0.6.0.md` · versión 0.6.0 · SHA-256 `9f32504a308d93091b4364907383e302d7274cad746a9b36634b11c46ec78cce`*

<a id="a6-ficha"></a>

### Ficha

- **Título:** Consona — Tarjetas de la home en la ventana ovulatoria estimada · versión 0.6.0
- **Estado:** Borrador para revisión de producto. **Artefacto A6 del paquete v2 de revisión clínica de JUA-16** ([`docs/review/jua-16-v2/`](./)), pendiente de envío. Sustituye a la v0.5.0. La v0.4.0 se conserva sin cambios en el paquete v1, que no llegó a revisarse.
- **Público y tono:** la pareja que acompaña, en segunda persona, con alfabetización menstrual y sin paternalismo (índice de tarjetas).

<a id="a6-valorar"></a>

### Qué debe valorar la persona revisora

- Si la definición de «Qué pasa en su cuerpo» es correcta y si «un momento aproximado» describe bien la ventana (D-03).
- Si el aviso sobre el embarazo es suficiente y no da información de fertilidad (D-02).
- Si «Qué no asumir» cubre el estereotipo sexual sin nombrarlo (D-01).
- Si la pista de «Cómo acompañar» («si te ha contado que a mitad de ciclo a veces se encuentra peor…») es adecuada en la fase con más riesgo de lectura errónea (D-09).

**Preguntas del formulario** (sección 4), para responder allí:

- **PR-09** (A6). Las preguntas de la sección 7 de `home-cards-ovulatory-v0.6.0.md`.
- **PR-11** (A4 a A7). **«Cómo acompañar».** Cada fase combina una pregunta abierta, una pista condicional («si te ha contado que…») sobre lo que varía de una mujer a otra en esa fase y un gesto propio. ¿Puede leerse la pista como algo que ella va a tener, o el gesto como algo que la fase exige? ¿Ayuda a acompañar a cada mujer según cómo vive su ciclo?
- **PR-12** (A4 a A7). **Longitud.** Con la pista, «Cómo acompañar» pasa de unas 55–70 palabras a unas 85–105. ¿Sigue siendo legible en la pantalla de inicio?
- **PR-13** (A4 a A7). La pantalla de inicio podrá mostrar las tarjetas en versión compacta, con solo su primera frase y el resto al ampliarlas. ¿Se sostiene sola la primera frase de cada tarjeta, sin perder las precauciones?

<a id="a6-confirmar"></a>

### Decisiones que se te piden confirmar

| ID | Decisión | Propuesta |
|---|---|---|
| D-01 | El estereotipo más extendido de esta fase es sexual. «Qué no asumir» podría desmentirlo de forma directa, pero H-05 impide nombrarlo. | **Aceptada (05-11-2026):** no se nombra (O-04), aunque en la fase folicular sí se nombran los estereotipos: H-05 prevalece. «Qué no asumir» lo cubre con «lo que quiere» y «no es una señal para actuar». La persona revisora valora si basta. |
| D-09 | Las tarjetas «Cómo acompañar» de las cuatro fases eran casi iguales y no ayudaban a acompañar a cada mujer según cómo vive su ciclo (revisión de producto del 07-12-2026). | **Decidida (07-12-2026), a confirmar en la revisión:** «Cómo acompañar» añade una pista condicional sobre lo que varía de una mujer a otra en la ventana ovulatoria estimada, siempre a partir de lo que ella haya contado (H-09, H-10) y con una salida si no ha contado nada. El gesto propio se acorta para no repetirse entre fases. |

<a id="a6-texto"></a>

### Texto que se muestra

#### 2. Texto de las tarjetas

###### Qué pasa en su cuerpo

**Antetítulo:** Conocimiento general

> La ovulación es el momento en que un ovario libera un óvulo. No es una fase de varios días, sino un hecho puntual cuyo momento cambia de un ciclo a otro. Esta ventana marca un momento aproximado, calculado hacia atrás desde la fecha prevista de la siguiente regla.
> Es solo un cálculo: no detecta si la ovulación ha ocurrido ni cuándo, y no sirve para buscar ni para evitar un embarazo.

###### Qué no asumir

**Antetítulo:** Antiestereotipo

> Que la app marque esta ventana no dice nada de cómo se siente tu pareja, de lo que quiere ni de cómo está vuestra relación. Es una fecha calculada, no algo que le esté pasando ni una señal para actuar.

###### Cómo acompañar

**Antetítulo:** Comunicación y tu parte

> «¿Cómo te encuentras hoy? ¿Hay algo en lo que te pueda echar una mano?»
> Lo que te cuente dice mucho más que cualquier fecha del calendario.
> Si te ha contado que a mitad de ciclo a veces se encuentra peor, pregúntale si quiere cambiar algo de lo que teníais previsto. Si no, la ventana no te dice cómo está.
> Mantén tus compromisos y tu parte de las tareas. Si tenéis un plan o una decisión pendiente, sácalo tú en la conversación en lugar de esperar.

<a id="a6-detalle"></a>

### Más detalle: reglas, trazabilidad, exclusiones y referencias

#### 1. Reglas propias de la fase

| ID | Regla |
|---|---|
| O-01 | Siempre «ventana ovulatoria estimada». Nunca «día de ovulación», «estás ovulando», «días fértiles», «periodo fértil» ni «días seguros» (RU-03; JUA-27 §3.4). |
| O-02 | Se explica que la ventana es un cálculo por fechas: no detecta ni confirma la ovulación, ni que ocurra en todos los ciclos. |
| O-03 | Se dice expresamente que la ventana no sirve para buscar ni para evitar un embarazo. Las tarjetas no dan más información de fertilidad; la relación entre ovulación y embarazo se explica en la pantalla educativa (OVU-05). La salud reproductiva es contenido válido (decisión del 06-11-2026). |
| O-04 | H-05 se aplica sin excepción, también en «Qué no asumir»: no se nombra el deseo ni el atractivo, ni siquiera para desmentirlo. |
| O-05 | No se mencionan señales corporales de la ovulación (moco cervical, dolor ovulatorio, temperatura), porque invitarían a observar el cuerpo de tu pareja. |
| O-06 | Sin cifras en días. |

#### 4. Trazabilidad

| Tarjeta | Afirmación | Fuente | Base auditada |
|---|---|---|---|
| Qué pasa en su cuerpo · definición | La ovulación es la liberación de un óvulo por un ovario; es un evento, no una fase de duración fija. | [1] [2] | `01-cycle-phases` (afirmación auditada de consenso clínico; definición de ovulación y nota de taxonomía). **JUA-36:** OV-A01, OV-A02. |
| Qué pasa en su cuerpo · variación | Su momento cambia de un ciclo a otro. | [3] [4] | `01-cycle-phases` (variación dentro de la misma persona, Najmabadi); JUA-27 §3.2. En `main` desde el PR #12. **JUA-36:** OV-A03 (el día 14 es un mito). |
| Qué pasa en su cuerpo · cálculo | La ventana se calcula hacia atrás desde la fecha prevista de la siguiente regla. | [5] | JUA-27 §3.3 y §3.4 (ventana `[L−14, L−12]`). En `main` desde el PR #12. **JUA-36:** OV-A04, OV-A05. |
| Qué pasa en su cuerpo · límite | No detecta ni confirma la ovulación; no sirve para buscar ni evitar un embarazo. | [1] [6] | `01-cycle-phases` (límites 2 y 3: «no detecta ni confirma»; «nunca sustituye […] método anticonceptivo»). **JUA-36:** OV-A06, OV-A07, OV-A08 (uso real de las apps en España, Universidad de Granada) y OV-A12. |
| Cómo acompañar · pregunta | Pregunta abierta en lugar de suposición. | — | `CONSONA_ESPECIFICACION_PANEL_PRINCIPAL.md` §3; ADR-002 §5. |
| Cómo acompañar · acción propia | Acción propia sobre compromisos, tareas, planes y decisiones. | — | `CONSONA_ESPECIFICACION_PANEL_PRINCIPAL.md` §3; revisión de producto del 13-11-2026 (JUA-49). |
| Qué no asumir | Una fase no explica estados, deseos ni conducta. | [6] [7] | `01-cycle-phases` (límite 4 y afirmación sobre atribución causal); `12-health-emotional-cognitive` EC-02. **JUA-36:** OV-A10, OV-A11; SGO-01. |

#### 5. Exclusiones comprobadas

La v0.5.0 no contiene:

- [x] «Día de ovulación», «estás ovulando», «días fértiles», «periodo fértil» ni «días seguros».
- [x] Probabilidad de embarazo ni uso de la ventana para buscarlo o evitarlo (solo el aviso de que no sirve para eso).
- [x] Señales corporales de la ovulación.
- [x] Cifras en días.
- [x] Deseo sexual, atractivo, actividad sexual, consentimiento, límites ni disponibilidad, tampoco para negarlos.
- [x] Energía, ánimo o conducta atribuidos a la fase.
- [x] Consejos para gestionar, calmar o evitar a tu pareja.

#### 6. Decisiones (cerradas)

| ID | Decisión | Propuesta |
|---|---|---|
| D-02 | «Qué pasa en su cuerpo» menciona el embarazo para decir que la ventana no sirve para ello. Es la única mención a la fertilidad en las tarjetas. | **Aceptada (05-11-2026):** se mantiene como límite de seguridad, no como información de fertilidad. Coherente con `01-cycle-phases`, límite 3. |
| D-03 | «Cuándo es más probable» podía leerse como una precisión que la ventana no tiene: contiene la ovulación en ~37–58 % de los ciclos (JUA-27 §2). | **Aceptada (05-11-2026):** «Qué pasa en su cuerpo» dice «marca un momento aproximado». |
| D-04 | Como en la fase folicular, «óvulo» en lugar de «ovocito». | **Aceptada (05-11-2026):** igual que D-01 de la fase folicular. |
| D-05 | La trazabilidad del cálculo cita el dossier de JUA-27, que no está en `main`. | **Aceptada (05-11-2026):** se mantiene la cita con su PR. Revisar la ruta cuando se fusione el PR #12. **Cerrada (10-11-2026):** el PR #12 está fusionado y la ruta `docs/research/JUA-27-duraciones-referencia.md` es válida. |
| D-06 | Las tarjetas «Qué puedes preguntarle» y «Qué te toca a ti» resultaban redundantes entre sí y entre fases, y los acrónimos de las tarjetas dificultaban la lectura. | **Resuelta (11-11-2026):** se fusionan en «Cómo acompañar» (antetítulo «Conversación y acción propia»): una pregunta abierta y un gesto propio ligado al tema de la fase, nunca al estado de ella. La home pasa a tres tarjetas. Los documentos usan los títulos de las tarjetas en lugar de acrónimos |
| D-08 | La revisión de producto del 13-11-2026 pidió más protagonismo para lo práctico. Es la fase con más riesgo de lectura errónea (fertilidad, deseo): una frase nueva sobre planificar podría leerse en esa clave. | **Resuelta (16-11-2026, JUA-49):** cambio mínimo, sin frase nueva: «Si tenéis un plan o una decisión pendiente, sácalo tú». La planificación con la previsión se queda en la fase folicular y en las ideas para hoy (JUA-50). |
| D-07 | El orden de las tarjetas iba de la información a la acción y de vuelta a una advertencia; el antetítulo «Conversación y acción propia» se quedaba corto; el gesto de la menstruación daba por hecho que la pareja vive junta. | **Resuelta (11-11-2026):** orden «Qué pasa en su cuerpo» → «Qué no asumir» → «Cómo acompañar», de modo que el conocimiento va primero y la tarjeta termina en una acción propia; antetítulo «Comunicación y tu parte»; «lo que compartís» en lugar de «en casa». |

#### Referencias

1. ACOG — Fertility Awareness-Based Methods of Family Planning. <https://www.acog.org/womens-health/faqs/fertility-awareness-based-methods-of-family-planning>
2. Schmalenberger et al. — How to study the menstrual cycle: Practical tools and recommendations. <https://pmc.ncbi.nlm.nih.gov/articles/PMC8363181/>
3. Najmabadi et al. — Menstrual bleeding, cycle length, and follicular and luteal phase lengths in women without known subfertility: A pooled analysis of three cohorts. <https://pmc.ncbi.nlm.nih.gov/articles/PMC8495765/>
4. Bull et al. — Real-world menstrual cycle characteristics of more than 600,000 menstrual cycles. <https://www.nature.com/articles/s41746-019-0152-7>
5. NHS — Periods and fertility in the menstrual cycle (revisada el 05-01-2023). <https://www.nhs.uk/conditions/periods/fertility-in-the-menstrual-cycle/>
6. Allen et al. — Determining Menstrual Phase in Human Biobehavioral Research: A Review with Recommendations. <https://pmc.ncbi.nlm.nih.gov/articles/PMC4821777/>
7. Mood and the Menstrual Cycle: A Review of Prospective Data Studies (2012). <https://www.sciencedirect.com/science/article/pii/S1550857912001349>

---

<a id="a7"></a>

## A7 · Tarjetas de la pantalla de inicio en fase lútea

*Origen: `docs/education/home-cards-luteal-v0.5.0.md` · versión 0.5.0 · SHA-256 `4741aa9c60d2f803208fd35bfa776fcbb0caad6eea08734507584aca138495f6`*

<a id="a7-ficha"></a>

### Ficha

- **Título:** Consona — Tarjetas de la home en fase lútea · versión 0.5.0
- **Estado:** Borrador para revisión de producto. **Artefacto A7 del paquete v2 de revisión clínica de JUA-16** ([`docs/review/jua-16-v2/`](./)), pendiente de envío. La v0.4.0 se conserva sin cambios en el paquete v1, que no llegó a revisarse.
- **Público y tono:** los de la sección 1 de `spm-tdpm-v0.8.1.md`: la pareja que acompaña, en segunda persona, con alfabetización menstrual y sin paternalismo.

<a id="a7-valorar"></a>

### Qué debe valorar la persona revisora

- Si «Hacia el final de esta fase, algunas personas notan cambios físicos o de ánimo, y otras no» informa sin que la pantalla de inicio se lea como un aviso (D-01).
- Si es adecuado nombrar la progesterona y el revestimiento del útero (D-02).
- Si «Qué no asumir» desmiente el estereotipo «premenstrual» sin reforzarlo (D-04).
- Si la pista de «Cómo acompañar» («si te ha contado que los días antes de la regla nota cambios…») es útil sin convertirse en una lista de cosas que vigilar (D-07).

**Preguntas del formulario** (sección 4), para responder allí:

- **PR-10** (A7). Las preguntas de la sección 7 de `home-cards-luteal-v0.5.0.md`, entre ellas la frase sobre cambios al final de la fase, la progesterona y el estereotipo en la pantalla de inicio.
- **PR-11** (A4 a A7). **«Cómo acompañar».** Cada fase combina una pregunta abierta, una pista condicional («si te ha contado que…») sobre lo que varía de una mujer a otra en esa fase y un gesto propio. ¿Puede leerse la pista como algo que ella va a tener, o el gesto como algo que la fase exige? ¿Ayuda a acompañar a cada mujer según cómo vive su ciclo?
- **PR-12** (A4 a A7). **Longitud.** Con la pista, «Cómo acompañar» pasa de unas 55–70 palabras a unas 85–105. ¿Sigue siendo legible en la pantalla de inicio?
- **PR-13** (A4 a A7). La pantalla de inicio podrá mostrar las tarjetas en versión compacta, con solo su primera frase y el resto al ampliarlas. ¿Se sostiene sola la primera frase de cada tarjeta, sin perder las precauciones?
- **PR-14** (A5 y A7). **Tarjetas, duraciones.** Las tarjetas de la fase folicular dicen «contando los días de la regla, suele durar entre 15 y 20 días» y las de la fase lútea, «suele durar unos 12 días». ¿Son adecuadas estas cifras en la pantalla de inicio, o pueden leerse como una norma?

<a id="a7-confirmar"></a>

### Decisiones que se te piden confirmar

| ID | Decisión | Propuesta |
|---|---|---|
| D-01 | La frase «Hacia el final de esta fase, algunas personas notan cambios físicos o de ánimo, y otras no» da información asociada a la fase, pero puede llevar a leer la home como un aviso. | **Resuelta (07-10-2026):** se mantiene y se pide a la persona revisora que la valore expresamente en JUA-16. |
| D-02 | La mención de la progesterona es fisiología general, pero las auditorías de JUA-10 desaconsejan explicar síntomas por hormonas, y la frase no se auditó como afirmación propia. | **Resuelta (07-10-2026)** y **auditada el 10-11-2026** en JUA-36 (LU-A02, evidencia alta). Se mantiene la pregunta a la persona revisora. Alternativa si la revisión lo pide: «el cuerpo prepara el revestimiento del útero», sin nombrar hormonas. |
| D-04 | ¿Nombrar el estereotipo «premenstrual» en la home, además de en las pantallas de la fase lútea y SPM/TDPM? | **Resuelta (10-11-2026):** sí. Explicarlo en más de un sitio refuerza su importancia. «Qué no asumir» lo nombra solo para desmentirlo. Se pregunta a la persona revisora si en la home se lee como desmentido y no como aviso. |
| D-07 | Las tarjetas «Cómo acompañar» de las cuatro fases eran casi iguales y no ayudaban a acompañar a cada mujer según cómo vive su ciclo (revisión de producto del 07-12-2026). | **Decidida (07-12-2026), a confirmar en la revisión:** «Cómo acompañar» añade una pista condicional sobre los cambios que algunas mujeres notan antes de la regla, siempre a partir de lo que ella haya contado (H-09, H-10) y con una salida si no ha contado nada. «Como cualquier otra semana» pasa a «Por lo demás, como cualquier otra semana». |

<a id="a7-texto"></a>

### Texto que se muestra

#### 2. Texto de las tarjetas

###### Qué pasa en su cuerpo

**Antetítulo:** Conocimiento general

> En general, la fase lútea va desde la ovulación hasta la siguiente menstruación. El folículo que liberó el óvulo se transforma en el cuerpo lúteo, que produce sobre todo progesterona: prepara el revestimiento del útero por si hubiera un embarazo. Si no lo hay, bajan las hormonas y empieza la menstruación. Suele durar unos 12 días, y es la parte del ciclo cuya duración menos cambia, aunque también varía.
> Hacia el final de esta fase, algunas mujeres notan cambios físicos o de ánimo, y otras no. Una fecha calculada no confirma que haya habido ovulación ni te dice cómo se encuentra tu pareja.

###### Qué no asumir

**Antetítulo:** Antiestereotipo

> La imagen de la mujer «premenstrual» irritable o fuera de control es un estereotipo, y hace daño. Que se acerque la menstruación no explica cómo se siente tu pareja, qué necesita ni cómo quiere que actúes. Atribuir una tensión al ciclo puede restar valor a lo que te está diciendo: preguntar funciona mejor que suponer.

###### Cómo acompañar

**Antetítulo:** Comunicación y tu parte

> «¿Cómo estás hoy? ¿Hay algo que prefieras que tenga en cuenta?»
> Una pregunta abierta deja espacio para escuchar sin dar nada por hecho. Si prefiere no hablar, también es una respuesta.
> Si te ha contado que los días antes de la regla nota cambios, del cuerpo o del ánimo, pregúntale qué le viene bien esos días en lugar de suponerlo. Si no te ha contado nada, la cercanía de la regla no te dice cómo está.
> Por lo demás, como cualquier otra semana: organiza tus propias responsabilidades, comunica tus planes con claridad y deja margen para ajustar la logística si tu pareja lo pide.

<a id="a7-detalle"></a>

### Más detalle: reglas, trazabilidad, exclusiones y referencias

#### 1. Reglas propias de la fase

Se aplican las reglas comunes H-01 a H-08 del índice. Desde la v0.2.0 sustituyen a las reglas H-01 a H-05 de la v0.1.0, que el índice generalizó. Además:

| ID | Regla |
|---|---|
| L-01 | Las tarjetas no cambian en los días previos a la menstruación ni nombran SPM o TDPM (H-01, H-02; C-01 de la pantalla SPM/TDPM). |
| L-02 | Duración aproximada: «unos 12 días», siempre con «suele» y «también varía», igual que LUT-03 y la rueda (excepción de H-06). Sin «fase lútea corta», «deficiencia lútea» ni «progesterona baja» (SGL-05). |
| L-03 | La progesterona solo aparece como fisiología del útero, nunca para explicar ánimo, energía ni conducta (H-08; SGL-02). |
| L-04 | «Qué no asumir» nombra el estereotipo de la mujer «premenstrual» para desmentirlo (SGL-01). Es la misma idea que LUT-06 de `lutea-v0.4.0.md` y SPM-05 de `spm-tdpm-v0.8.1.md`, repetida a propósito (D-04). |
| L-05 | La fase no se presenta como «la fase mala», ni como una semana que exija un trato especial (SGL-04). |

#### 4. Trazabilidad

| Tarjeta | Afirmación | Fuente | Base auditada |
|---|---|---|---|
| Qué pasa en su cuerpo · definición | La fase lútea va de la ovulación a la siguiente menstruación; el cuerpo lúteo se forma a partir del folículo que liberó el óvulo. | [1] [2] [8] [9] | `01-cycle-phases` (`luteal_educational`). **JUA-36:** LU-A01, LU-A02 (LS-01, LS-02 [V]). |
| Qué pasa en su cuerpo · hormonas | El cuerpo lúteo produce sobre todo progesterona, que prepara el revestimiento del útero por si hubiera un embarazo; sin embarazo, bajan las hormonas y empieza la menstruación. | [8] [9] | **JUA-36:** LU-A02, LU-A03 (LS-01, LS-02, LS-03 [V]), evidencia alta. Antes no estaba auditada como afirmación propia (D-02). |
| Qué pasa en su cuerpo · duración | Suele durar unos 12 días; es la parte del ciclo cuya duración menos cambia, aunque también varía. | [10] | **JUA-36:** LU-A05 (LS-04, LS-07 [V]): en el 58,8 % de las mujeres, la fase lútea varió más de 3 días entre ciclos. «Unos 12 días»: LU-A04 (LS-04, LS-05, LS-06, LS-08 [V]), evidencia moderada; es la duración que dibuja la rueda (JUA-27). Excepción de H-06 desde la v0.3.0. |
| Qué pasa en su cuerpo · variabilidad | Algunas personas notan cambios antes de la menstruación y otras no. | [4] [5] [7] | `audit-07` §4.2; `12-health-emotional-cognitive` EC-02; SPM-02. **JUA-36:** LU-A09 (LS-11), LU-A10 (LS-12 a LS-15). |
| Qué pasa en su cuerpo · límite | Una fecha calculada no confirma que haya habido ovulación ni el estado de una persona. | [3] [6] [11] | `01-cycle-phases` (método de calendario); `12-health-emotional-cognitive` EC-05. **JUA-36:** LU-A06, LU-A07 (LS-10 [V]: al menos uno de cada cuatro ciclos de duración normal sin signos de ovulación). |
| Cómo acompañar · pregunta | Pregunta abierta; respetar que prefiera no hablar. | — | `CONSONA_ESPECIFICACION_PANEL_PRINCIPAL.md` §3; ADR-002 §5; SPM-07. |
| Cómo acompañar · acción propia | Acción propia sobre tareas, planes y logística, sin trato especial por la fase. | — | `CONSONA_ESPECIFICACION_PANEL_PRINCIPAL.md` §3. **JUA-36:** SGL-04. |
| Qué no asumir · estereotipo | La imagen de la mujer «premenstrual» irritable o fuera de control es un estereotipo, y hace daño. | [12] [13] | **JUA-36:** LU-A12 (LS-13, LS-18 [V]); ME-A17 (S-20 [V]: también circula entre hombres); SGL-01. |
| Qué no asumir · atribución | La fase no explica estados ni necesidades; sesgo de atribución. | [5] [7] [12] | `12-health-emotional-cognitive` EC-02, EC-07; SPM-04 y SPM-05. **JUA-36:** LU-A13 (LS-19 [V]). |

#### 5. Exclusiones comprobadas

La v0.4.0 no contiene:

- [x] SPM, TDPM ni ningún término diagnóstico.
- [x] Síntomas presentados como esperables en tu pareja, ni listas de síntomas.
- [x] Explicaciones hormonales de emociones, conductas o síntomas concretos.
- [x] Fertilidad, «días seguros», probabilidad de embarazo ni confirmación de ovulación.
- [x] Duraciones en días distintas de «unos 12 días», ni diagnósticos de fase lútea corta o deficiente.
- [x] Deseo sexual, actividad sexual, consentimiento, límites ni disponibilidad.
- [x] Consejos para gestionar, calmar o evitar a tu pareja.
- [x] El estereotipo «premenstrual» presentado de otra forma que para desmentirlo.

#### 6. Decisiones (cerradas)

| ID | Decisión | Propuesta |
|---|---|---|
| D-03 | JUA-5 está cerrada y no hay una incidencia para el contenido de las tarjetas de la home. | **Resuelta (07-10-2026):** se abre JUA-23 para las tarjetas de todas las fases, relacionada con JUA-16, JUA-19 y JUA-5. |
| D-05 | Las tarjetas «Qué puedes preguntarle» y «Qué te toca a ti» resultaban redundantes entre sí y entre fases, y los acrónimos de las tarjetas dificultaban la lectura. | **Resuelta (11-11-2026):** se fusionan en «Cómo acompañar» (antetítulo «Conversación y acción propia»): una pregunta abierta y un gesto propio ligado al tema de la fase, nunca al estado de ella. La home pasa a tres tarjetas. Los documentos usan los títulos de las tarjetas en lugar de acrónimos |
| D-06 | El orden de las tarjetas iba de la información a la acción y de vuelta a una advertencia; el antetítulo «Conversación y acción propia» se quedaba corto; el gesto de la menstruación daba por hecho que la pareja vive junta. | **Resuelta (11-11-2026):** orden «Qué pasa en su cuerpo» → «Qué no asumir» → «Cómo acompañar», de modo que el conocimiento va primero y la tarjeta termina en una acción propia; antetítulo «Comunicación y tu parte»; «lo que compartís» en lugar de «en casa». |

#### Referencias

1. Office on Women's Health — Your menstrual cycle. <https://womenshealth.gov/menstrual-cycle/your-menstrual-cycle>

2. Schmalenberger et al. — How to study the menstrual cycle: Practical tools and recommendations. <https://pmc.ncbi.nlm.nih.gov/articles/PMC8363181/>

3. Allen et al. — Determining Menstrual Phase in Human Biobehavioral Research: A Review with Recommendations. <https://pmc.ncbi.nlm.nih.gov/articles/PMC4821777/>

4. Premenstrual Syndrome (PMS), FAQ057 — ACOG (revisado 11-2025). <https://www.acog.org/womens-health/faqs/premenstrual-syndrome>

5. Mood and the Menstrual Cycle: A Review of Prospective Data Studies (2012). <https://www.sciencedirect.com/science/article/pii/S1550857912001349>

6. Menstrual cycle effects on cognitive performance: A meta-analysis (2025). <https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0318576>

7. Premenstrual syndrome — NICE Clinical Knowledge Summaries (revisado 09-2024). <https://cks.nice.org.uk/topics/premenstrual-syndrome/>

8. Reed BG, Carr BR. The normal menstrual cycle and the control of ovulation. Endotext (actualizado 05-08-2018). <https://www.ncbi.nlm.nih.gov/books/NBK279054/>

9. Jain V, et al. Uterine bleeding: how understanding endometrial physiology underpins menstrual health. Nat Rev Endocrinol 2022. <https://pmc.ncbi.nlm.nih.gov/articles/PMC9098793/>

10. Najmabadi S, et al. Menstrual bleeding, cycle length, and follicular and luteal phase lengths in women without known subfertility. Paediatr Perinat Epidemiol 2020. <https://pmc.ncbi.nlm.nih.gov/articles/PMC8495765/>

11. Prior JC, et al. Ovulation prevalence in women with spontaneous normal-length menstrual cycles (HUNT3, Norway). PLoS One 2015. <https://pmc.ncbi.nlm.nih.gov/articles/PMC4546331/>

12. Romans SE, et al. Mood and the menstrual cycle. Psychother Psychosom 2013;82(1):53–60. <https://doi.org/10.1159/000339370>

13. Johnston-Robledo I, Chrisler JC. The menstrual mark: menstruation as social stigma. Palgrave Handbook of Critical Menstruation Studies, 2020. <https://doi.org/10.1007/978-981-15-0614-7_17>

---

<a id="a8"></a>

## A8 · Pantalla «La menstruación» de «Comprender»

*Origen: `docs/education/menstruacion-v0.3.1.md` · versión 0.3.1 · SHA-256 `4b4f047d8f868ea748a538c3c1bebd7bd4635f90c03d0fb9692007a47b908967`*

<a id="a8-ficha"></a>

### Ficha

- **Título:** Consona — Pantalla educativa «La menstruación» · versión 0.3.1
- **Estado:** Borrador para revisión de producto. **Artefacto A8 del paquete v2 de revisión clínica de JUA-16** ([`docs/review/jua-16-v2/`](./)), pendiente de envío. La v0.3.0 se conserva sin cambios en el paquete v1, que no llegó a revisarse.
- **Público y tono:** la persona que acompaña, es decir, la pareja de la persona que menstrúa. Los mensajes de seguridad también deben servir si quien lee es la persona que menstrúa.

<a id="a8-valorar"></a>

### Qué debe valorar la persona revisora

**Preguntas del formulario** (sección 4), para responder allí:

- **PR-15** (A8 a A11). **«Lo que ves en Consona».** Las cuatro pantallas de fase explican cómo dibuja la fase la rueda del ciclo y que los cambios de fase son una estimación. ¿Es clara la diferencia entre lo que pasa en el cuerpo y lo que calcula la app?
- **PR-16** (A8). ¿Es adecuada la cifra de dolor menstrual («más de siete de cada diez»), o puede leerse como «lo normal es que le duela»? ¿Ayudaría nombrar la endometriosis al hablar de diagnósticos retrasados? (MEN-04; D-01, D-03)

<a id="a8-confirmar"></a>

### Decisiones que se te piden confirmar

| ID | Decisión | Propuesta |
|---|---|---|
| D-01 | MEN-04 da una cifra de prevalencia («más de siete de cada diez»), ahora de población general española (S-26) y no solo de mujeres jóvenes. Puede leerse como «lo normal es que le duela». | **Resuelta (06-11-2026):** se mantiene la cifra. Se pide igualmente valoración en la revisión clínica. |
| D-03 | MEN-04 alude a los diagnósticos retrasados sin nombrar la endometriosis. | **Resuelta (06-11-2026):** no se nombra la endometriosis. La revisión clínica puede valorar si nombrarla ayuda a reconocer el problema. |
| D-05 | DER-02 habla de «compresas o tampones». Hay otros productos (copa, ropa interior absorbente) con los que el criterio de ACOG no se puede aplicar igual. | **Resuelta (06-11-2026):** DER-02 incluye la copa y la ropa interior absorbente. La equivalencia es una adaptación editorial del criterio de ACOG, que solo habla de compresas y tampones; se apoya en que el NHS incluye la copa en su definición de sangrado abundante (revisado el 19-09-2024). La revisión clínica debe validarla. |

<a id="a8-texto"></a>

### Texto que se muestra

#### 4. Texto de la pantalla

Los identificadores no se muestran en la interfaz.

###### MEN-00 · Título

**La menstruación**

###### MEN-01 · Nota fija

> Consona ofrece educación general. No diagnostica ni sustituye la atención profesional.

###### DER-02 · Ayuda urgente (ver sección 5)

###### MEN-02 · Qué es

El útero tiene un revestimiento interno que, en cada ciclo, se prepara por si hubiera un embarazo. Si no lo hay, bajan las hormonas que lo mantenían y se desprende su capa más superficial: eso es la menstruación. La capa más profunda se queda y regenera el revestimiento en pocos días, sin dejar cicatriz.

Es un proceso que el cuerpo repite ciclo tras ciclo. Su primer día marca el inicio de un nuevo ciclo, y por eso Consona cuenta los días a partir de él.

###### MEN-03 · Cuánto dura

Suele durar unos 5 días, aunque cambia de una mujer a otra y de un ciclo a otro. En los primeros días, el flujo suele ser mayor.

###### MEN-03b · Lo que ves en Consona

En la rueda del ciclo, la menstruación empieza el día en que tu pareja confirma que le ha venido la regla; una fecha prevista no basta. Dura lo que ella haya indicado o, si no lo ha indicado, 5 días como referencia general. Ese día empieza también un ciclo nuevo y la rueda vuelve al principio.

Los días en que la rueda pasa de una fase a otra los calcula Consona a partir de las fechas. Son una estimación, no el momento en que cambia el cuerpo.

###### MEN-04 · El dolor

El dolor menstrual es muy frecuente: en España, más de siete de cada diez mujeres de 15 a 49 años dicen tener dolor con la regla, y casi la mitad necesita medicación para aliviarlo. Se debe sobre todo a unas sustancias, las prostaglandinas, que hacen que el útero se contraiga con fuerza, y suele ser mayor los primeros días. Algunas mujeres notan además cansancio u otras molestias; otras no notan nada.

Que sea frecuente no significa que haya que aguantarlo. Un dolor que impide hacer vida normal, que cambia o que va a más merece consultarse, porque puede tener causas que se pueden tratar. Durante mucho tiempo este dolor se ha tratado como algo normal, también en las consultas, y eso ha retrasado diagnósticos durante años.

###### MEN-05 · Lo que la menstruación no dice

La evidencia científica no muestra que la menstruación cambie la capacidad de concentrarse, razonar o rendir.

El ánimo puede variar a lo largo del ciclo, pero en promedio varía poco, y en el día a día depende mucho más de la salud, del estrés y del apoyo que de la fase. Una media no dice cómo está tu pareja hoy. El estereotipo de que con la regla una mujer está irritable o fuera de control no se sostiene, y hace daño: lleva a no tomarse en serio lo que esa mujer dice o siente.

###### MEN-06 · Lo que no se suele contar

Muchas mujeres siguen con su día a día con dolor sin decir por qué. En España, una de cada cuatro mujeres ha sentido alguna vez que necesitaba faltar al trabajo, a clase o a otra actividad por el dolor o el sangrado de la regla, pero solo una de cada siete lo ha hecho. La mitad cree que faltar por ese motivo puede traerle consecuencias en el trabajo.

En España, la ley reconoce desde 2023 la salud menstrual como parte de la salud sexual y reproductiva y prevé una baja cuando la menstruación es incapacitante por una enfermedad diagnosticada.

###### MEN-07 · Acompañar en consonancia

Tu pareja es quien sabe cómo está. Tu papel no es interpretar su ciclo, sino preguntar, escuchar y hacer tu parte.

Algunas preguntas que dejan espacio:
- «¿Hay algo que te venga bien hoy?»
- «¿Prefieres que todo siga como siempre?»

Hay cosas que dependen de ti: hacer tu parte en lo que compartís sin esperar a que te lo pidan y ajustar los planes según lo que te diga. Hablar de la regla con la misma naturalidad que de cualquier otra cosa, sin bromas ni comentarios, también es hacer tu parte. Si a tu pareja le preocupa su dolor, tomárselo en serio también es acompañar.

###### DER-01 · Cuándo puede ayudar un profesional (ver sección 5)

###### MEN-08 · Fuentes

Esta información se basa en revisiones científicas sobre la fisiología del endometrio (2020 y 2022), metaanálisis sobre el dolor menstrual (2019) y sobre el ciclo y las capacidades cognitivas (2025), la Encuesta de Anticoncepción en España de la Sociedad Española de Contracepción (2024), estudios españoles con estudiantes universitarias (2018 y 2020), un estudio cualitativo realizado en Barcelona (2022), guías del Colegio Americano de Obstetras y Ginecólogos y de la Sociedad de Obstetras y Ginecólogos de Canadá, y la Ley Orgánica 1/2023. Las referencias completas están disponibles en «Fuentes».

#### 5. Mensajes de derivación

Estáticos y siempre visibles en la posición indicada. No se activan por fechas, fase ni registros.

###### DER-01 · Cuándo puede ayudar un profesional

**Posición:** después de MEN-07.

> **Cuándo puede ayudar un profesional**
> Si el dolor le impide hacer vida normal, si cambia o va a más, si el sangrado dura más de una semana, es tan abundante que dificulta el día a día o aparece entre reglas, un profesional sanitario puede valorarlo. El centro de salud es un buen punto de partida.
> La decisión de consultar es suya. Lo que puedes hacer es ofrecerle tu apoyo o tu compañía, si los quiere.

Fuentes: ACOG CPG No. 11 y FAQ de dolor menstrual (cierre de JUA-10); FAQ de ACOG sobre sangrado uterino anormal (`jua-10/13`). El sangrado entre reglas es uno de los parámetros de sangrado anormal de FIGO (S-01, S-03).

###### DER-02 · Ayuda urgente

**Posición:** después de MEN-01, en la primera vista.

> **Si hay un sangrado muy abundante con mareo**
> Si el sangrado empapa cada hora una o más compresas, tampones o prendas de ropa interior absorbente, o llena la copa en una hora, durante más de dos horas seguidas, y además hay mareo, sensación de desmayo, falta de aire o dolor en el pecho, llama al **112**.

Fuente: criterio público de ACOG para acudir a urgencias (`jua-10/13`, consenso clínico), formulado para compresas y tampones. La copa y la ropa interior absorbente son una adaptación editorial (D-05), apoyada en el NHS, *Heavy periods* (revisado el 19-09-2024), que incluye la copa en su definición de sangrado abundante. Pendiente de validación clínica.

<a id="a8-detalle"></a>

### Más detalle: reglas, trazabilidad, exclusiones y referencias

#### 1. Público y tono

**Quién lee:** la persona que acompaña, es decir, la pareja de la persona que menstrúa. Los mensajes de seguridad también deben servir si quien lee es la persona que menstrúa.

**Para qué:** entender qué es la menstruación y qué no dice, para acompañar en consonancia sin interpretar, anticipar ni explicar a la otra persona.

Se aplican las reglas de tono T-01 a T-04 de la pantalla SPM/TDPM (`spm-tdpm-v0.8.1.md`):

- **T-01:** educativo, no paternalista.
- **T-02:** la pareja es la autoridad sobre su propia experiencia.
- **T-03:** preguntar en lugar de suponer.
- **T-04:** lo general habla de «personas»; lo individual, de «tu pareja».

Y las reglas de sesgo SG-01 a SG-07 de `03-sesgo-genero.md`.

#### 2. Ubicación

| ID | Regla |
|---|---|
| U-01 | Es un artículo de «Comprender» (pantalla 2.3), en el índice de «El cuerpo en cada fase». |
| U-02 | El enlace es siempre visible y tiene el mismo texto para todas las personas. No aparece, cambia ni se destaca según la fase estimada, la fecha o cualquier dato local. |
| U-03 | La home no enlaza directamente a esta pantalla ni muestra avisos que remitan a ella. |
| U-04 | Se puede volver al índice de «Comprender» con un control visible y accesible para lector de pantalla. |

###### Coherencia con las tarjetas de la home

Las tarjetas de la menstruación (`home-cards-menstruation-v0.4.0.md`, JUA-23) resumen esta pantalla. Cualquier cambio en una de las dos se revisa contra la otra antes de publicarse.

#### 3. Reglas de la pantalla

| ID | Regla |
|---|---|
| R-01 | El contenido es estático e idéntico para todas las personas. No depende de fechas, fase estimada, registros, consentimiento ni ningún dato. |
| R-02 | La pantalla no pide, muestra ni conserva datos. |
| R-03 | Abrir la pantalla, desplazarse o pulsar un número de ayuda no genera eventos, analítica, telemetría ni comunicación con ningún servidor. |
| R-04 | El mensaje de ayuda urgente (DER-02) aparece en la primera vista, sin desplazarse ni desplegar nada. |
| R-05 | Los números de teléfono se muestran como texto legible; un enlace `tel:` es opcional. |
| R-06 | Sin iconos, colores ni ilustraciones que asocien la menstruación con suciedad, vergüenza, riesgo, gravedad, sexualidad o disponibilidad. |
| R-07 | Sin indicador de «leído», progreso ni rachas (JUA-31). |

#### 6. Trazabilidad

| Bloque | Afirmaciones | Base |
|---|---|---|
| MEN-02 | Fisiología, desencadenante, reparación y día 1 del ciclo | ME-A01 a ME-A04 |
| MEN-03 | Duración típica y flujo de los primeros días | ME-A05, ME-A06 |
| MEN-03b | Inicio confirmado, duración declarada o de 5 días, inicio de un ciclo nuevo; límites entre fases calculados por el motor | Especificación del panel v1.1.2: ME-01, ME-04, DA-06, RU-05; motor de estimación CON-032 (ADR-001 C9); M-02 de JUA-23 |
| MEN-04 | Prevalencia y necesidad de medicación en España, mecanismo, momento del dolor, otras molestias, cuándo consultar y normalización, también en las consultas españolas | ME-A09, ME-A10 (S-26), ME-A12, ME-A16, ME-A19 (S-27) |
| MEN-05 | Sin cambios cognitivos; variación pequeña del ánimo; estereotipo y su efecto | ME-A13, ME-A15, ME-A17 (S-13, S-21) |
| MEN-06 | Seguir con dolor sin decirlo; necesidad de faltar frente a faltar de hecho y temor a consecuencias laborales en España; marco legal español | ME-A11 (S-11, S-26); ME-A20 |
| MEN-07 | Papel de la pareja | ME-A18, ME-A19; SG-06 |
| DER-01 | Criterios de consulta | Cierre de JUA-10 (auditoría 06); `jua-10/13` |
| DER-02 | Criterio de urgencia | `jua-10/13` (ACOG) |

#### 7. Decisiones (cerradas)

| ID | Decisión | Propuesta |
|---|---|---|
| D-02 | MEN-06 citaba un estudio de los Países Bajos porque no había un dato español equivalente. | **Resuelta (06-11-2026):** confirmada la sustitución por los datos españoles de la encuesta de la SEC de 2024 (S-26). |
| D-04 | MEN-07 pide «no hacer bromas sobre la regla». Es una instrucción directa, y T-01 evita el tono de sermón. | **Resuelta (06-11-2026):** se plantea en positivo: «Hablar de la regla con la misma naturalidad que de cualquier otra cosa, sin bromas ni comentarios, también es hacer tu parte». Validar el tono con usuarios del piloto (P-05 del cierre). |

---

<a id="a9"></a>

## A9 · Pantalla «La fase folicular» de «Comprender»

*Origen: `docs/education/folicular-v0.3.0.md` · versión 0.3.0 · SHA-256 `587382294edb94aa422d3e83d356c1fac5784603e25b25949cc64756e89213a2`*

<a id="a9-ficha"></a>

### Ficha

- **Título:** Consona — Pantalla educativa «La fase folicular» · versión 0.3.0
- **Estado:** Borrador para revisión de producto. **Artefacto A9 del paquete v2 de revisión clínica de JUA-16** ([`docs/review/jua-16-v2/`](./)), pendiente de envío. La v0.2.0 se conserva sin cambios en el paquete v1, que no llegó a revisarse.
- **Público y tono:** la persona que acompaña, en segunda persona; mismas reglas de tono que «La menstruación» (A8).

<a id="a9-valorar"></a>

### Qué debe valorar la persona revisora

**Preguntas del formulario** (sección 4), para responder allí:

- **PR-15** (A8 a A11). **«Lo que ves en Consona».** Las cuatro pantallas de fase explican cómo dibuja la fase la rueda del ciclo y que los cambios de fase son una estimación. ¿Es clara la diferencia entre lo que pasa en el cuerpo y lo que calcula la app?
- **PR-17** (A9). ¿Es correcto que la pantalla de la fase folicular no lleve un mensaje de ayuda urgente? (D-01)
- **PR-18** (A5 y A9). La tarjeta folicular y FOL-06 proponen, si a ella le sirve, mirar juntos el intervalo previsto antes de cerrar un plan. ¿Puede leerse como que la fase obliga a organizar planes, o como un uso anticonceptivo de la previsión?

<a id="a9-confirmar"></a>

### Decisiones que se te piden confirmar

| ID | Decisión | Propuesta |
|---|---|---|
| D-01 | La pantalla no lleva un mensaje de ayuda urgente. | **Resuelta (06-11-2026):** no se incluye mensaje de ayuda urgente. Se pide confirmación en la revisión clínica. |

<a id="a9-texto"></a>

### Texto que se muestra

#### 2. Texto de la pantalla

###### FOL-00 · Título

**La fase folicular**

###### FOL-01 · Nota fija

> Consona ofrece educación general. No diagnostica ni sustituye la atención profesional.

###### FOL-02 · Qué es

La fase folicular empieza con la menstruación y llega hasta la ovulación. Durante los primeros días, por tanto, coincide con el sangrado.

En ella maduran varios folículos en los ovarios: pequeñas estructuras que contienen un óvulo inmaduro. Normalmente uno se impone a los demás. Ese folículo produce hormonas, entre ellas los estrógenos, que van aumentando y vuelven a engrosar el revestimiento del útero que se desprendió con la regla. Cuando los estrógenos alcanzan un nivel alto, ponen en marcha la ovulación.

###### FOL-03 · Cuánto dura

Es la parte del ciclo que más cambia: de una mujer a otra, de un ciclo a otro en la misma mujer y con la edad, porque tiende a acortarse con los años. Por eso unos ciclos son más largos que otros.

La idea de que va «del día 1 al 14» es una simplificación de manual. No hay un calendario fijo.

###### FOL-03b · Lo que ves en Consona

En el cuerpo, la fase folicular empieza con la menstruación. En la rueda del ciclo se dibujan por separado, para que veas cuándo hay sangrado: la fase folicular ocupa los días entre el final de la menstruación y la ventana ovulatoria estimada. Como es la parte del ciclo que más cambia, es también la que se alarga o se acorta cuando un ciclo dura más o menos. Es una estimación: Consona no sabe cuándo termina de verdad, porque no sabe cuándo hay ovulación.

Los días en que la rueda pasa de una fase a otra los calcula Consona a partir de las fechas. Son una estimación, no el momento en que cambia el cuerpo.

###### FOL-04 · El mito de la «fase de energía»

Circula mucho la idea de que en esta fase hay más energía, mejor ánimo o más ganas de hacer cosas, y de que conviene organizar el ejercicio, la dieta o la agenda según la fase, como si la fase marcara cuánta energía hay. La evidencia científica no lo respalda.

Incluso en deportistas, con la fase comprobada en análisis de sangre, no se han encontrado cambios en el esfuerzo que perciben ni en lo preparadas que se sienten. Uno de esos estudios se hizo en Madrid con deportistas de resistencia entrenadas. Las revisiones recientes consideran prematuro planificar el entrenamiento según la fase. Tampoco cambian la capacidad de concentrarse ni de razonar.

Eso es lo que muestra la investigación en general. Si tu pareja nota cambios en su caso, lo que ella cuente es lo que vale.

###### FOL-05 · Lo que la fase no dice

No hay evidencia de que en esta fase el ánimo mejore de forma predecible. En estudios con mujeres que registraron cada día cómo se sentían, el ánimo dependía mucho más de su salud, del estrés y del apoyo que tenían que de la fase del ciclo. Y no hay un patrón que valga para todas: algunas mujeres notan cambios en un momento del ciclo, otras en otro y muchas en ninguno.

Un estereotipo que suena positivo funciona igual que uno negativo: da por hecho cómo está alguien y qué puede hacer. Durante mucho tiempo, además, se dejó a las mujeres fuera de muchos estudios con el argumento de que el ciclo complicaba los resultados, y esos huecos se han llenado con mitos.

###### FOL-06 · Acompañar en consonancia

Que el calendario marque esta fase no te dice nada de cómo está tu pareja ni de lo que le apetece. Para saberlo, basta con preguntar.

Algunas preguntas que dejan espacio:
- «¿Cómo te va esta semana?»
- «¿Hay algo que te apetezca hacer o que prefieras dejar para otro momento?»

Y hay una parte que es tuya: contar tus planes, preguntar por los suyos y dar tú el primer paso en lo que os toque organizar juntos. Si a ella le sirve, podéis mirar juntos el intervalo previsto de la próxima regla antes de cerrar un viaje o una excursión. Lo decide ella.

###### DER-01 · Cuándo puede ayudar un profesional (ver sección 3)

###### FOL-07 · Fuentes

Esta información se basa en revisiones científicas sobre la fisiología del ciclo (2018 a 2023), un estudio con más de 600.000 ciclos registrados en una app (2019), un análisis de tres cohortes de seguimiento (2020), revisiones sobre ciclo y ejercicio (2020 y 2023), un estudio de la Universidad Politécnica de Madrid con deportistas (2021) y un metaanálisis sobre ciclo y capacidades cognitivas (2025). Las referencias completas están disponibles en «Fuentes».

#### 3. Mensaje de derivación

###### DER-01 · Cuándo puede ayudar un profesional

**Posición:** después de FOL-06.

> **Cuándo puede ayudar un profesional**
> Que los ciclos varíen es habitual. Si son muy cortos o muy largos, cambian mucho de un mes a otro o la regla deja de venir durante meses, un profesional sanitario puede valorarlo. El centro de salud es un buen punto de partida.
> La decisión de consultar es suya. Lo que puedes hacer es ofrecerle tu apoyo o tu compañía, si los quiere.

Fuente: orientación pública de ACOG sobre sangrado uterino anormal (`jua-10/13-cycle-variability.md`, consenso clínico): ciclos de menos de 21 o más de 35 días, variación de más de 7 a 9 días, o ausencia de menstruación durante 3 a 6 meses.

<a id="a9-detalle"></a>

### Más detalle: reglas, trazabilidad, exclusiones y referencias

#### 1. Público, tono, ubicación y reglas

Iguales que en la pantalla de la menstruación (`menstruacion-v0.3.1.md`, secciones 1 a 3):

- tono T-01 a T-04;
- ubicación U-01 a U-04, como artículo de «Comprender» en «El cuerpo en cada fase»;
- reglas R-01 a R-03, R-05 a R-07.

Se añaden las reglas de sesgo SGF-01 a SGF-05 de `03-sesgo-genero.md`.

**Diferencia con la menstruación:** esta pantalla no lleva un mensaje de ayuda urgente (DER-02), porque la fase no tiene un criterio de urgencia propio. Ver D-01.

###### Coherencia con las tarjetas de la home

Las tarjetas de la fase folicular (`home-cards-follicular-v0.5.0.md`, JUA-23) resumen esta pantalla. Cualquier cambio en una de las dos se revisa contra la otra.

#### 4. Trazabilidad

| Bloque | Afirmaciones | Base |
|---|---|---|
| FOL-02 | Inicio con la menstruación; folículos; estrógenos; revestimiento; ovulación | FO-A01 a FO-A05 |
| FOL-03 | Variabilidad, edad y calendario no fijo | FO-A06, FO-A07; SGF-03, SGF-04 |
| FOL-03b | La menstruación forma parte de la fase folicular, pero la rueda las dibuja por separado; la fase folicular se alarga o se acorta con el ciclo; límites entre fases calculados por el motor | FO-A01, FO-A06; especificación del panel v1.1.2: RU-05, ME-05; motor de estimación CON-032 (ADR-001 C9) |
| FOL-04 | Rendimiento, esfuerzo percibido, planificación y cognición | FO-A08 a FO-A11 (FS-09 a FS-12, FS-14, FS-16) |
| FOL-05 | Ánimo; peso de la salud, el estrés y el apoyo; diferencias individuales; estereotipo positivo; exclusión de la investigación | FO-A12 a FO-A14 (FS-18 a FS-20); SGF-01, SGF-05 |
| FOL-06 | Papel de la pareja; consulta conjunta y opcional del intervalo previsto de la próxima regla | SGF-02 reformulada (16-11-2026) y H-09 de las tarjetas; regla T-02; revisión de producto del 13-11-2026 (JUA-49) |
| DER-01 | Criterios de consulta | `jua-10/13` (ACOG) |

#### 5. Decisiones (cerradas)

| ID | Decisión | Propuesta |
|---|---|---|
| D-02 | FOL-04 menciona que uno de los estudios es español. | **Resuelta (06-11-2026):** se mantiene la mención al estudio español. |
| D-03 | FOL-05 menciona la exclusión de las mujeres de la investigación. Puede leerse como ajeno a la pareja. | **Resuelta (06-11-2026):** se mantiene en una frase; tono a validar en el piloto. |
| D-04 | DER-01 da criterios en términos generales y no las cifras de ACOG. | **Resuelta (06-11-2026):** los criterios se mantienen en términos generales. |
| D-05 | La revisión de producto del 13-11-2026 vio que «No hace falta organizar nada en función de su ciclo» desautoriza un uso que Consona considera valioso: organizar planes juntos teniendo en cuenta la menstruación, si ella lo desea. A la vez, SGF-02 prohíbe recomendar planificar actividades o agenda según la fase, y FOL-04 lo desmiente. | **Resuelta (16-11-2026, JUA-49):** FOL-06 sustituye la frase y añade «Si a ella le sirve, podéis mirar juntos el intervalo previsto de la próxima regla antes de cerrar un viaje o una excursión. Lo decide ella». FOL-04 se precisa para que no parezca que desmiente lo mismo: «como si la fase marcara cuánta energía hay» y «planificar el entrenamiento». SGF-02 se reformula con el criterio de soberanía del mismo día (H-09 de las tarjetas): se puede proponer organizarse teniendo en cuenta la fase o el ciclo cuando nace de lo que hablan los dos y de cómo lo expresa ella. FOL-04 sigue desmintiendo el mito general y termina dejando claro que la experiencia de ella es lo que vale. |

---

<a id="a10"></a>

## A10 · Pantalla «La ventana ovulatoria» de «Comprender»

*Origen: `docs/education/ovulatoria-v0.2.1.md` · versión 0.2.1 · SHA-256 `957f0ffdf1806988f539b989f4966dc7075a29aedcde8a62a58e08f1d22c9e19`*

<a id="a10-ficha"></a>

### Ficha

- **Título:** Consona — Pantalla educativa «La ventana ovulatoria» · versión 0.2.1
- **Estado:** Borrador para revisión de producto. **Artefacto A10 del paquete v2 de revisión clínica de JUA-16** ([`docs/review/jua-16-v2/`](./)), pendiente de envío. La v0.2.0 se conserva sin cambios en el paquete v1, que no llegó a revisarse. Nombre visible decidido el 06-11-2026 (D-01).
- **Público y tono:** la persona que acompaña, en segunda persona; mismas reglas de tono que «La menstruación» (A8).

<a id="a10-valorar"></a>

### Qué debe valorar la persona revisora

**Preguntas del formulario** (sección 4), para responder allí:

- **PR-15** (A8 a A11). **«Lo que ves en Consona».** Las cuatro pantallas de fase explican cómo dibuja la fase la rueda del ciclo y que los cambios de fase son una estimación. ¿Es clara la diferencia entre lo que pasa en el cuerpo y lo que calcula la app?
- **PR-19** (A10). ¿Es adecuado «al menos uno de cada cuatro ciclos» sin ovulación, y explicar la ventana fértil sin cifras de horas ni de probabilidad? (OVU-04 y OVU-05; D-02, D-06)

<a id="a10-confirmar"></a>

### Decisiones que se te piden confirmar

| ID | Decisión | Propuesta |
|---|---|---|
| D-02 | OVU-04 daba una proporción («entre una cuarta parte y un tercio»). Procede de un estudio con edad media de 42 años y una sola medición. | **Resuelta (06-11-2026):** «al menos uno de cada cuatro ciclos», el límite inferior del estudio. Se pide igualmente valoración en la revisión clínica. |
| D-06 | OVU-05 explica la ventana fértil y la supervivencia de los gametos sin cifras de horas ni de probabilidad. | **Resuelta (06-11-2026):** se mantiene sin cifras de horas ni de probabilidad. Se pide igualmente valoración en la revisión clínica. |

<a id="a10-texto"></a>

### Texto que se muestra

#### 2. Texto de la pantalla

###### OVU-00 · Título

**La ventana ovulatoria**

###### OVU-01 · Nota fija

> Consona ofrece educación general. No diagnostica, no detecta la ovulación y no sirve como método anticonceptivo.

###### OVU-02 · Qué es la ovulación

La ovulación es el momento en que un ovario libera un óvulo. No es una fase de varios días, sino un hecho puntual.

Ocurre al final de la fase folicular: cuando los estrógenos llegan a un nivel alto, provocan la subida de otra hormona que, en un día o dos, desencadena la ovulación. Después empieza la fase lútea.

Algunas mujeres notan una molestia leve en un lado del bajo vientre hacia la mitad del ciclo. No sirve para saber si ha habido ovulación, y si el dolor es fuerte o no se pasa, merece consultarse.

###### OVU-03 · Lo que ves en Consona

Consona no sabe cuándo ovula nadie. Lo que ves en la rueda del ciclo es una ventana calculada hacia atrás desde la fecha prevista de la siguiente regla, y por eso tiene los bordes difusos.

Es un momento aproximado. El día de la ovulación cambia mucho de una mujer a otra y de un ciclo a otro, y en bastantes ciclos ocurre antes o después de la ventana. La idea de que la ovulación ocurre el día 14 es un mito: muy pocas mujeres tienen ciclos exactos de 28 días.

Los días en que la rueda pasa de una fase a otra los calcula Consona a partir de las fechas. Son una estimación, no el momento en que cambia el cuerpo.

###### OVU-04 · No todos los ciclos tienen ovulación

Que la regla llegue con regularidad no confirma que haya habido ovulación. En un estudio con población general, al menos uno de cada cuatro ciclos de duración normal no mostraba signos de ovulación. Un ciclo sin ovulación de vez en cuando es frecuente, y la app no puede saber si ha ocurrido.

###### OVU-05 · Ovulación y embarazo

Un embarazo solo es posible en unos pocos días de cada ciclo: los cinco anteriores a la ovulación y el propio día de la ovulación. Es lo que a veces se llama «ventana fértil». Dura eso porque los espermatozoides pueden seguir siendo capaces de fecundar durante varios días; después de la ovulación, en cambio, la posibilidad de embarazo baja muy deprisa.

Pero como el momento de la ovulación no se puede saber por calendario, esos días tampoco. Por eso la ventana que ves en Consona no es una ventana fértil ni sirve para calcularla.

###### OVU-05b · No sirve para buscar ni para evitar un embarazo

Ninguna ventana de calendario, tampoco la de Consona, sirve para saber cuándo es posible un embarazo. Como la ovulación puede adelantarse o retrasarse mucho, hay muy pocos días del ciclo en los que un embarazo sea imposible, incluso el día en que se espera la regla. Hay quien usa los «días fértiles» de su app para decidir cuándo tomar precauciones, y es un riesgo: el calendario no puede saber cuándo ha habido ovulación.

Para evitar un embarazo hace falta un método fiable. Para buscarlo, también ayuda el consejo profesional (ver DER-01).

###### OVU-06 · Lo que la ventana no dice

Que la app marque esta ventana no dice nada de cómo se siente tu pareja, de lo que quiere ni de cómo está vuestra relación. No hay evidencia de que en este momento el ánimo o las capacidades mejoren; de hecho, algunas mujeres se encuentran peor a mitad de ciclo y la mayoría no nota cambios en este momento.

Es una fecha calculada, no algo que le esté pasando ni una señal para actuar.

###### OVU-07 · Acompañar en consonancia

Como cualquier otro día, lo que sirve es preguntar y hacer tu parte.

Algunas preguntas que dejan espacio:
- «¿Cómo te encuentras hoy?»
- «¿Hay algo en lo que te pueda echar una mano?»

Si en algún momento habláis de anticoncepción o de buscar un embarazo, es una conversación a dos que merece información fiable, no el cálculo de una app.

###### DER-01 · Cuándo puede ayudar un profesional (ver sección 3)

###### OVU-08 · Fuentes

Esta información se basa en la fisiología del ciclo (2018), una opinión de comité de la Sociedad Americana de Medicina Reproductiva sobre la ventana fértil (2022), estudios sobre el momento de la ovulación y la fecundación con miles de ciclos (1995 a 2020), un estudio con población general noruega (2015), una revisión sistemática sobre métodos basados en el conocimiento de la fertilidad (2018), un estudio de la Universidad de Granada sobre el uso de apps menstruales (2019) y la Encuesta de Anticoncepción en España de la Sociedad Española de Contracepción (2024). Las referencias completas están disponibles en «Fuentes».

#### 3. Mensaje de derivación

###### DER-01 · Cuándo puede ayudar un profesional

**Posición:** después de OVU-07.

> **Anticoncepción y búsqueda de embarazo**
> Si queréis evitar un embarazo o buscarlo, un profesional sanitario puede orientaros sobre métodos fiables y sobre cómo funciona el ciclo de cada mujer. El centro de salud (medicina de familia o matrona) o un centro de atención a la salud sexual y reproductiva son buenos puntos de partida.

Fuente: `jua-10/01-cycle-phases.md`, límite 3 («nunca sustituye […] método anticonceptivo»); OS-08; OS-09; OS-16 (en España, la mayoría elige su método con un profesional: ginecología, medicina de familia, matrona o centro de planificación).

<a id="a10-detalle"></a>

### Más detalle: reglas, trazabilidad, exclusiones y referencias

#### 1. Público, tono, ubicación y reglas

Iguales que en la pantalla de la menstruación (`menstruacion-v0.3.1.md`, secciones 1 a 3), con dos añadidos:

- **Reglas de la fase:** O-01 a O-06 de las tarjetas de JUA-23, y reglas de sesgo SGO-01 a SGO-05 de `03-sesgo-genero.md`. **Excepción a O-05 en esta pantalla:** OVU-02 menciona el dolor de ovulación (D-05), sin cifras, sin decir si es probable y sin presentarlo como forma de saber si ha habido ovulación. Las tarjetas de la home siguen sin mencionarlo.
- **R-08:** ningún icono, color ni ilustración asociado a la fertilidad, el embarazo, el atractivo o la sexualidad.
- **R-09:** la pantalla incluye siempre información de salud reproductiva: que la ventana no sirve como método anticonceptivo ni para buscar embarazo, y a dónde acudir para informarse (OVU-05, OVU-07, DER-01). Decisión de producto del 06-11-2026 (D-04).

###### Coherencia con la rueda y con las tarjetas de la home

La rueda dibuja la ventana con bordes difusos (JUA-27 §3.4) y las tarjetas de la ventana ovulatoria (`home-cards-ovulatory-v0.4.0.md`, JUA-23) resumen esta pantalla. Cualquier cambio en una de las tres piezas se revisa contra las otras.

#### 4. Trazabilidad

| Bloque | Afirmaciones | Base |
|---|---|---|
| OVU-01 | Límites de la app | O-02, O-03; SGO-02 |
| OVU-02 | Definición y mecanismo; dolor de ovulación sin cifras, sin valor para detectar la ovulación y con cuándo consultar | OV-A01, OV-A02; OV-A17 (OS-20, OS-21, OS-24, OS-25) |
| OVU-03 | Ventana calculada, aproximada; variabilidad; mito del día 14; límites entre fases calculados por el motor | OV-A03 a OV-A05; SGO-03; motor de estimación CON-032 (ADR-001 C9) |
| OVU-04 | Ciclos sin ovulación | OV-A06 (OS-07); SGO-04 |
| OVU-05 | Ventana fértil de seis días; supervivencia de los espermatozoides y caída tras la ovulación; imposibilidad de calcularla por calendario | OV-A12, OV-A13 (OS-14, OS-15); OV-A04 |
| OVU-05b | Límite anticonceptivo; pocos días sin posibilidad de embarazo; uso real de las apps | OV-A07, OV-A08, OV-A14 (OS-06, OS-08, OS-09); SGO-02 |
| OVU-06 | Ánimo, capacidades y estado de la pareja | OV-A11; O-04, SGO-01 |
| OVU-07 | Papel de la pareja | Regla T-02 |
| DER-01 | Derivación | `jua-10/01`; OS-08; OS-16 |

#### 5. Decisiones (cerradas)

| ID | Decisión | Propuesta |
|---|---|---|
| D-01 | Nombre visible de la fase. «Ovulación» a secas es impreciso (es un hecho puntual, no se detecta y sugiere certeza). Se valoró «Ventana ovulatoria y fértil estimada». | **Resuelta (06-11-2026):** la rueda mantiene «Ventana ovulatoria estimada», sin «fértil»; el título de la pantalla es «La ventana ovulatoria»; la relación entre ovulación y embarazo se explica en el texto (OVU-05). |
| D-03 | OVU-05b menciona que hay quien usa las apps para decidir cuándo tomar precauciones. | **Resuelta (06-11-2026):** se mantiene; es el motivo del aviso y está documentado en España (OS-09). |
| D-04 | OVU-07 menciona la conversación sobre anticoncepción. Podía parecer que rozaba el ámbito sexual (H-05). | **Resuelta (06-11-2026):** la salud reproductiva es contenido válido de Consona y debe estar presente. H-05 excluye el deseo, la actividad sexual, el consentimiento sexual, los límites y la disponibilidad, no la anticoncepción ni la búsqueda de embarazo. Presencia garantizada en OVU-05, OVU-07 y DER-01 (R-09). |
| D-05 | La pantalla no mencionaba el dolor de ovulación, que algunas personas notan. | **Resuelta (06-11-2026):** se menciona en OVU-02, sin cifras y sin decir si es probable o no: «Algunas personas notan una molestia leve en un lado del bajo vientre hacia la mitad del ciclo. No sirve para saber si ha habido ovulación, y si el dolor es fuerte o no se pasa, merece consultarse.» Base: OV-A17 (los estudios clásicos con ecografía describen un dolor leve, corto y previo a la ovulación; el NHS, cuándo consultar; la cohorte de endometriosis, por qué el dolor fuerte merece consulta). |

---

<a id="a11"></a>

## A11 · Pantalla «La fase lútea» de «Comprender»

*Origen: `docs/education/lutea-v0.4.0.md` · versión 0.4.0 · SHA-256 `0f76a1c7d1fca55690ce02c3a11b183df3df4eef1768ad9a615cc989fe0ea274`*

<a id="a11-ficha"></a>

### Ficha

- **Título:** Consona — Pantalla educativa «La fase lútea» · versión 0.4.0
- **Estado:** Borrador para revisión de producto. **Incluida en el alcance de la revisión clínica de JUA-16**, pendiente de envío.
- **Público y tono:** la persona que acompaña, en segunda persona; mismas reglas de tono que «La menstruación» (A8).

<a id="a11-valorar"></a>

### Qué debe valorar la persona revisora

**Preguntas del formulario** (sección 4), para responder allí:

- **PR-15** (A8 a A11). **«Lo que ves en Consona».** Las cuatro pantallas de fase explican cómo dibuja la fase la rueda del ciclo y que los cambios de fase son una estimación. ¿Es clara la diferencia entre lo que pasa en el cuerpo y lo que calcula la app?
- **PR-20** (A11). ¿Los ejemplos de cambios premenstruales de LUT-05 pueden leerse como una lista para vigilar a la pareja? (D-02)

<a id="a11-confirmar"></a>

### Decisiones que se te piden confirmar

| ID | Decisión | Propuesta |
|---|---|---|
| D-02 | LUT-05 da ejemplos de cambios premenstruales. Pueden leerse como una lista para vigilar a la pareja. | **Resuelta (06-11-2026):** se mantienen los ejemplos de SPM-03. Se pide valoración en la revisión clínica. |

<a id="a11-texto"></a>

### Texto que se muestra

#### 2. Texto de la pantalla

Los identificadores no se muestran en la interfaz.

###### LUT-00 · Título

**La fase lútea**

###### LUT-01 · Nota fija

> Consona ofrece educación general. No diagnostica ni sustituye la atención profesional.

###### DER-02 · Ayuda urgente (ver sección 3)

###### LUT-02 · Qué es

La fase lútea va desde la ovulación hasta la siguiente menstruación. Después de liberar el óvulo, el folículo que lo contenía se transforma en el cuerpo lúteo, una estructura temporal que produce hormonas, sobre todo progesterona. La progesterona prepara el revestimiento del útero por si hubiera un embarazo.

Si no lo hay, el cuerpo lúteo deja de funcionar al cabo de unos días, bajan las hormonas y el revestimiento se desprende: empieza la menstruación y, con ella, un nuevo ciclo.

###### LUT-03 · Cuánto dura

Suele durar unos 12 días, aunque cambia de una mujer a otra. Varía menos que la fase folicular: cuando un ciclo es más largo o más corto, suele ser porque la fase folicular ha durado más o menos. Aun así, también cambia de un ciclo a otro.

La idea de que dura siempre 14 días es una simplificación que los estudios actuales no confirman.

###### LUT-04 · Lo que ves en Consona

En la rueda del ciclo, Consona dibuja la fase lútea con 12 días, contados hacia atrás desde la fecha prevista de la siguiente regla. Es una estimación: con las fechas de la regla no se puede saber cuándo hubo ovulación, así que tampoco cuándo empezó de verdad esta fase.

Además, en algunos ciclos no hay ovulación, y entonces tampoco hay fase lútea, aunque la rueda la siga dibujando. Un ciclo sin ovulación de vez en cuando es frecuente.

Los días en que la rueda pasa de una fase a otra los calcula Consona a partir de las fechas. Son una estimación, no el momento en que cambia el cuerpo.

###### LUT-05 · Antes de la regla

Hacia el final de esta fase, algunas mujeres notan cambios en el cuerpo o en el ánimo: por ejemplo, dolor, hinchazón o cansancio; irritabilidad, tristeza o tensión; o cambios en el sueño o el apetito. Otras no notan ninguno, y en una misma mujer puede cambiar de un ciclo a otro.

Cuando los cambios se repiten ciclo tras ciclo y afectan de forma importante al día a día, se habla de síndrome premenstrual o, en su forma más intensa y menos frecuente, de trastorno disfórico premenstrual. Son términos clínicos que solo puede valorar un profesional. Los explicamos en [«Antes de la regla»](../../education/spm-tdpm-v0.8.0.md).

###### LUT-06 · Lo que la fase lútea no dice

La evidencia científica no muestra que en esta fase cambie la capacidad de concentrarse, razonar o rendir.

En promedio, el ánimo varía poco a lo largo del ciclo, muchas mujeres no notan ningún cambio ligado a él, y en el día a día pesan mucho más la salud, el estrés y el apoyo.

La imagen de la mujer «premenstrual» irritable, irracional o fuera de control es un estereotipo. Se repite en bromas, anuncios y conversaciones, y por eso parece cierto. Pero cuando se ha estudiado el ánimo día a día sin que las participantes supieran que el estudio trataba del ciclo, ese patrón apenas aparece. Y hace daño: lleva a quitar valor a lo que una mujer dice o siente, y también a no tomarse en serio un malestar real.

###### LUT-07 · Acompañar en consonancia

Que en la rueda aparezca la fase lútea no te dice cómo está tu pareja. Si notas tensión o la notas distinta, pregúntale en lugar de atribuirlo al ciclo: lo que siente tiene sus razones, y tu pareja es quien mejor puede contarlas. Tú puedes ayudar escuchando, preguntando y, si ella quiere, pensando juntos qué le vendría bien. Puedes preguntarle si en ese momento prefiere compañía, espacio o ayuda con algo concreto, sin forzar la conversación: también puede preferir no hablar.

Algunas preguntas que dejan espacio:
- «¿Cómo estás hoy?»
- «¿Te apetece compañía, prefieres estar a tu aire o te echo una mano con algo?»

Y hay una parte que es tuya: cómo respondes, cómo os repartís lo que compartís, sean tareas, planes o tiempo, y no hacer comentarios ni bromas sobre «estar premenstrual».

###### DER-01 · Cuándo puede ayudar un profesional (ver sección 3)

###### LUT-08 · Fuentes

Esta información se basa en revisiones sobre la fisiología del ciclo y del endometrio (2018 a 2022), estudios sobre la duración de las fases con miles de ciclos (2018 a 2024), una opinión de comité de la Sociedad Americana de Medicina Reproductiva (2026), guías del NICE (2024) y del Colegio Americano de Obstetras y Ginecólogos (2023 y 2025), estudios de registro diario del ánimo (2013 a 2025), metaanálisis sobre el ciclo y las capacidades cognitivas (2025), un estudio español con deportistas (2021) y un estudio cualitativo realizado en Barcelona (2022). Las referencias completas están disponibles en «Fuentes».

#### 3. Mensajes de derivación

Estáticos y siempre visibles en la posición indicada. No se activan por fechas, fase ni registros. Reproducen sin cambios los de `spm-tdpm-v0.8.0.md`; si cambian allí, cambian aquí.

###### DER-01 · Cuándo puede ayudar un profesional

**Posición:** después de LUT-07.

> **Cuándo puede ayudar un profesional**
> Si los cambios preocupan a tu pareja, se repiten, son intensos o le dificultan el día a día —trabajo, estudios, relaciones o descanso—, un profesional sanitario puede valorarlos en contexto. El centro de salud es un buen punto de partida.
> La decisión de consultar es suya. Lo que puedes hacer es ofrecerle tu apoyo o tu compañía, si los quiere.

Fuente: DER-01 de `spm-tdpm-v0.8.0.md` (`jua-10/12` EC-07, EC-08; `audit-07` §4.4).

###### DER-02 · Ayuda urgente

**Posición:** después de LUT-01, en la primera vista (R-04).

> **Si hace falta ayuda ahora**
> Si tu pareja te habla de pensamientos de hacerse daño o de suicidio, o alguien no está a salvo, busca ayuda urgente. No esperes a otro momento del ciclo.
> **En España:**
> - **112** · emergencias.
> - **024** · atención a la conducta suicida; gratuita, 24 horas; también atiende a familiares y personas allegadas.
> - **016** · violencia contra las mujeres; gratuito, confidencial, 24 horas; también por WhatsApp en el 600 000 016.
>
> Estos números también son para ti si eres tú quien lo está pasando mal.

Fuente: DER-02 de `spm-tdpm-v0.8.0.md`, verificado en fuentes oficiales el 07-10-2026 (D-03 y D-04 de JUA-19).

<a id="a11-detalle"></a>

### Más detalle: reglas, trazabilidad, exclusiones y referencias

#### 1. Público, tono y reglas

Iguales que en la pantalla de la menstruación (`menstruacion-v0.3.0.md`, secciones 1 a 3): reglas de tono T-01 a T-04, de ubicación U-01 a U-04 y de pantalla R-01 a R-07. Añade:

- **Reglas de sesgo:** SGL-01 a SGL-05 de `../research/fases/lutea/03-sesgo-genero.md`.
- **R-08:** ningún icono, color ni ilustración que presente la fase como «mala», que asocie la fase con enfado, tristeza o peligro, o que la relacione con la sexualidad o la disponibilidad.

###### Coherencia con otras piezas

Esta pantalla se revisa siempre contra estas tres piezas:

- **La pantalla SPM/TDPM** (`spm-tdpm-v0.8.0.md`, JUA-19). Esta pantalla explica la fase entera. La pantalla SPM/TDPM desarrolla los cambios premenstruales y los términos clínicos. LUT-05 resume y enlaza a ella sin repetir sus cifras. El enlace es estático y no cambia según la fase ni ningún dato (U-02). DER-01 y DER-02 reproducen sin cambios sus mensajes de derivación.
- **Las tarjetas de la fase lútea** (`home-cards-luteal-v0.4.0.md`, JUA-19), que resumen esta pantalla.
- **La rueda** (JUA-27), que dibuja la fase lútea con 12 días.

#### 4. Trazabilidad

| Bloque | Afirmaciones | Base |
|---|---|---|
| LUT-01 | Límites de la app | `audit-07` §4 |
| LUT-02 | Definición, cuerpo lúteo, progesterona y final de la fase | LU-A01 a LU-A03 (LS-01, LS-02, LS-03) |
| LUT-03 | Duración típica, menor variación que la folicular, variación entre ciclos, mito de los 14 días | LU-A04, LU-A05 (LS-04 a LS-09) |
| LUT-04 | Fase estimada por calendario; ciclos sin ovulación; límites entre fases calculados por el motor | LU-A06, LU-A07 (JUA-27; LS-10); motor de estimación CON-032 (ADR-001 C9) |
| LUT-05 | Cambios premenstruales variables; SPM y TDPM como términos clínicos | LU-A09 (LS-11); SPM-03 |
| LUT-06 | Sin cambios cognitivos; ánimo con poca variación media; estereotipo y su daño | LU-A10 a LU-A12 (LS-12 a LS-18); SGL-01, SGL-04 |
| LUT-07 | Papel de la pareja; no atribuir al ciclo; preguntar si prefiere compañía, espacio o ayuda | LU-A13 (LS-19); LU-A16 (LS-22): el apoyo de la pareja importa, sin recomendar terapia; SGL-02; T-02; igual que SPM-07 |
| DER-01, DER-02 | Derivación y ayuda urgente | LU-A14; `spm-tdpm-v0.8.0.md` |

#### 5. Exclusiones comprobadas

La v0.1.0 no contiene:

- [x] Umbrales de duración, «fase lútea corta», «deficiencia lútea» ni «progesterona baja».
- [x] Explicaciones de enfados, tristezas, conflictos o decisiones por la fase o por la progesterona.
- [x] «Está premenstrual» u otras etiquetas para la pareja; SPM y TDPM solo como términos clínicos.
- [x] Cifras de prevalencia de SPM o TDPM.
- [x] Temperatura basal u otras señales corporales.
- [x] Tratamientos, suplementos, dietas ni ejercicio.
- [x] Fertilidad, «días seguros» o fechas de ovulación.
- [x] Deseo sexual, actividad sexual, consentimiento, límites ni disponibilidad.
- [x] Formularios, registros o cualquier captura de datos.

#### 6. Decisiones (cerradas)

| ID | Decisión | Propuesta |
|---|---|---|
| D-01 | DER-02 (ayuda urgente) se repite aquí, además de en la pantalla SPM/TDPM. | **Resuelta (06-11-2026):** se mantiene DER-02. |
| D-03 | LUT-04 dice que en algunos ciclos no hay fase lútea aunque la rueda la dibuje. Puede restar confianza en la rueda. | **Resuelta (06-11-2026):** se mantiene, como dato probable y no exacto. |
| D-04 | LUT-05 nombra la pantalla SPM/TDPM sin enlace. La regla U-01 de esa pantalla limita su acceso a «Cómo funciona». | **Resuelta (06-11-2026):** LUT-05 enlaza la pantalla SPM/TDPM con un enlace estático, igual para todas las personas (U-02). La regla U-01 de la pantalla SPM/TDPM se amplía en JUA-19 (PR #9). |
| D-05 | LUT-06 nombra el estereotipo de la mujer «premenstrual». | **Resuelta (06-11-2026):** se mantiene y se explica por qué parece cierto: se repite en bromas, anuncios y conversaciones, y en el estudio diario con el objetivo oculto el patrón apenas aparece (LU-A10, LU-A12; LS-13). |

---

<a id="a12"></a>

## A12 · Pantalla «Antes de la regla» (síndrome premenstrual y trastorno disfórico premenstrual) y mensajes de derivación DER-01 y DER-02

*Origen: `docs/education/spm-tdpm-v0.8.1.md` · versión 0.8.1 · SHA-256 `04804a3c471200edd6ea88a1e155d55756fefce49595c386bc04807fa5ae5b6d`*

<a id="a12-ficha"></a>

### Ficha

- **Título:** Consona — Pantalla educativa «Antes de la regla» (síndrome premenstrual y trastorno disfórico premenstrual) · versión 0.8.1
- **Estado:** Borrador para revisión de producto. **Artefacto A12 del paquete v2 de revisión clínica de JUA-16** ([`docs/review/jua-16-v2/`](./)), pendiente de envío. La v0.8.0 se conserva sin cambios en el paquete v1, que no llegó a revisarse.
- **Público y tono:** la persona que acompaña, es decir, la pareja de la persona que menstrúa. El texto le habla en segunda persona («tú», «tu pareja»). Los mensajes de seguridad también deben servir si quien lee es la persona que menstrúa.

<a id="a12-valorar"></a>

### Qué debe valorar la persona revisora

**Preguntas del formulario** (sección 4), para responder allí:

- **PR-21** (A12). **SPM-06.** El texto cita la prevalencia de TDPM en población general con diagnóstico confirmado: 1,6 % (Reilly et al. 2024; con todas las muestras, 3,2 % confirmado y 7,7 % provisional, con heterogeneidad muy alta). ¿Es adecuado citar esta cifra para ilustrar el límite de las cifras poblacionales, o es preferible omitirla?
- **PR-22** (A12). **SPM-03.** ¿La diferencia entre variabilidad premenstrual, SPM y TDPM es correcta y suficientemente prudente para personas sin formación sanitaria?
- **PR-23** (A12). **DER-01 y DER-02.** ¿Cubren de forma suficiente síntomas intensos, deterioro de las actividades diarias, riesgo inmediato de autolesión y peligro? ¿Falta algún recurso u orientación?
- **PR-24** (A12). **DER-02.** El mensaje urgente se dirige sobre todo a la pareja, pero debe servir también a la persona que menstrúa y a quien lee si lo está pasando mal. ¿Funciona para las tres situaciones?
- **PR-25** (A12). **SPM-05 y LUT-07.** El texto dice que tu pareja «es quien mejor puede contar» lo que le pasa. Un estudio de Barcelona (Holst 2022) recoge que algunas mujeres consideran a su pareja más fiable que ellas mismas para saber si tienen cambios emocionales con el ciclo. ¿Es adecuado el planteamiento, o conviene matizarlo?
- **PR-26** (A12). **SPM-07, LUT-07 y LS-22.** SPM-07 y LUT-07 proponen preguntar si prefiere compañía, espacio o ayuda, y los textos se apoyan en un ensayo con mujeres con trastornos premenstruales confirmados (Ussher y Perz 2017) para decir que el apoyo de la pareja importa. ¿Es adecuado usar ese ensayo así, sin recomendar terapia?

<a id="a12-pendientes"></a>

### Decisiones pendientes de producto

| ID | Decisión | Propuesta |
|---|---|---|
| D-03 | Los recursos 112 y 024, y que el 024 atiende a familiares y personas allegadas, no figuraban en la bibliografía de JUA-10. | **Verificado el 07-10-2026.** 024: Ministerio de Sanidad, para personas con conducta o ideación suicida y para familiares o allegados; gratuito, confidencial, 24 horas, 365 días; chat y lengua de signos; remite al 112 ante emergencia vital inminente [10] [11]. La Resolución de 4 de junio de 2026 mantiene el número y la gratuidad y añade que la llamada no aparece en la factura [12]. 112: número de emergencias gratuito en España y en la UE [13]. El texto de DER-02 es exacto. Verificado de nuevo el 10-11-2026, sin cambios. **Pendiente:** recursos para otros países e idiomas (CON-025). |

<a id="a12-confirmar"></a>

### Decisiones que se te piden confirmar

| ID | Decisión | Propuesta |
|---|---|---|
| D-02 | La cifra del metaanálisis de 2024 (SPM-06) procede de ADR-002 y no pasó por las auditorías de JUA-10. `audit-07` pide retirar del microcopy cifras sin fuente contemporánea y contexto. | **Resuelta (10-11-2026):** el metaanálisis (Reilly et al. 2024) se audita en JUA-36 como LS-21, a partir del resumen de PubMed. La cifra del 3,2 % mezclaba muestras de comunidad, universidad e instituto con una heterogeneidad muy alta (I² = 99 %). SPM-06 pasa a la cifra de población general con diagnóstico confirmado (1,6 %, I² = 26 %), que es la pertinente para el público de Consona. Se mantiene la pregunta P-01 a la persona revisora. Alternativa: eliminar las cifras y dejar solo la primera y la última frase. |

<a id="a12-texto"></a>

### Texto que se muestra

#### 4. Texto de la pantalla

Cada bloque lleva un identificador estable para la revisión y la trazabilidad (sección 6). Los identificadores no se muestran en la interfaz.

###### SPM-00 · Título

**Antes de la regla**

Síndrome premenstrual y trastorno disfórico premenstrual

###### SPM-01 · Nota fija

> Consona ofrece educación general. No diagnostica ni sustituye la atención profesional.

###### SPM-02 · Introducción

En los días previos a la menstruación, algunas mujeres notan cambios en el cuerpo o en el ánimo. Otras no notan ninguno, o los viven de otra manera. Y en una misma mujer pueden variar de un ciclo a otro.

Conocer esta variabilidad ayuda a acompañar sin dar nada por supuesto.

###### DER-02 · Ayuda urgente (ver sección 5)

###### SPM-03 · Tres ideas distintas

**Variabilidad premenstrual**
Cambios que algunas mujeres notan antes de la menstruación: por ejemplo, dolor, hinchazón o cansancio; irritabilidad, tristeza o tensión; o cambios en el sueño o el apetito. Pueden ser leves, ir y venir, o no aparecer. Por sí solos no indican una condición clínica.

**SPM (síndrome premenstrual)**
Es un término clínico. Se usa cuando los cambios se repiten ciclo tras ciclo antes de la menstruación, mejoran cuando esta empieza o poco después, y afectan de forma importante a la vida diaria. Solo un profesional sanitario puede valorarlo.

**TDPM (trastorno disfórico premenstrual)**
Es un término clínico para una forma menos frecuente y más intensa, en la que predominan los cambios emocionales y que afecta de forma importante al trabajo, los estudios o las relaciones. Para valorarlo, los profesionales suelen pedir un registro diario durante al menos dos ciclos.

En inglés se usan las siglas PMS y PMDD. Consona no asigna estos términos a nadie, no muestra criterios clínicos y no convierte ningún dato en una clasificación.

###### SPM-04 · Lo que el día del ciclo puede y no puede decirte

En la pantalla de inicio ves el día del ciclo y la fase, estimados a partir de fechas confirmadas, junto con información general sobre lo que puede ocurrir en el cuerpo durante esa fase.

Esa información sirve para entender mejor el ciclo y tener contexto para conversar. Describe lo que se sabe en general, no lo que le está pasando a tu pareja: no te dice qué siente, qué le pasa ni qué necesita, y no confirma síntomas, su causa ni un diagnóstico.

Que se acerque la menstruación tampoco significa síndrome premenstrual. En promedio, el ánimo varía poco a lo largo del ciclo, y muchas mujeres no notan ningún cambio ligado a él. La evidencia científica no permite predecir el ánimo, la concentración o el comportamiento de una mujer a partir de la fase del ciclo menstrual en la que está.

###### SPM-05 · Antes de atribuirlo al ciclo

La imagen de la mujer «premenstrual» irritable, irracional o fuera de control es un estereotipo. Se repite en bromas, anuncios y conversaciones, también entre hombres, y por eso parece cierto. Pero cuando se ha estudiado el ánimo día a día sin que las participantes supieran que el estudio trataba del ciclo, ese patrón apenas aparece. Y hace daño: lleva a quitar valor a lo que una mujer dice o siente, y también a no tomarse en serio un malestar real.

Los cambios de ánimo, sueño, energía o concentración pueden tener muchas causas, también ajenas al ciclo: el trabajo, el cansancio, la salud, la propia relación. En el día a día, la salud, el estrés y el apoyo pesan mucho más que la fase.

Explicar un enfado o una tristeza por el ciclo, con frases como «son las hormonas», puede restar valor a lo que tu pareja siente o te está diciendo. Lo que le pasa tiene sus razones, y ella es quien mejor puede contarlas. Tú puedes ayudar escuchando, preguntando y, si ella quiere, pensando juntos qué le vendría bien.

###### SPM-06 · Sobre las cifras

Las cifras publicadas sobre el síndrome premenstrual y el trastorno disfórico premenstrual cambian mucho según el grupo estudiado y el método. Un metaanálisis de 2024 encontró que, en población general y con el diagnóstico confirmado por un registro diario de dos ciclos, el trastorno disfórico premenstrual aparecía en torno al 1,6 % de las mujeres. Los estudios con diagnóstico provisional dan cifras bastante más altas.

Una media de grupo no dice nada sobre tu pareja.

###### SPM-07 · Acompañar en consonancia

Acompañar no es interpretar. Es preguntar, escuchar la respuesta y respetarla. Puedes preguntarle si en ese momento prefiere compañía, espacio o ayuda con algo concreto, sin forzar la conversación: también puede preferir no hablar.

Algunas preguntas que dejan espacio:
- «¿Cómo estás hoy?»
- «¿Te apetece compañía, prefieres estar a tu aire o te echo una mano con algo?»
- «¿Prefieres que lo hablemos en otro momento?»

Lo que necesite puede cambiar de un ciclo a otro, o no tener nada que ver con el ciclo. Y también hay una parte que es tuya: cómo respondes, cómo os repartís lo que compartís, sean tareas, planes o tiempo, y cómo cuidas el ambiente cuando estáis juntos.

###### DER-01 · Cuándo hablar con un profesional (ver sección 5)

###### SPM-08 · Fuentes

Esta información se basa en un estudio realizado en Barcelona sobre el estigma de la menstruación (2022), guías del NICE (Reino Unido, 2024), del Colegio Americano de Obstetras y Ginecólogos (2023 y 2025) y del NHS (2024), un metaanálisis sobre la frecuencia del trastorno disfórico premenstrual (2024), estudios de registro diario del ánimo (2012 a 2021), un metaanálisis sobre el ciclo y las capacidades cognitivas (2025), un estudio sobre lo que piensan los hombres de la menstruación (2017) y un ensayo clínico que incluyó a la pareja en la atención a los síntomas premenstruales intensos (2017). Las referencias completas están disponibles en «Fuentes».

#### 5. Mensajes de derivación

Los mensajes son estáticos y se muestran siempre, a todas las personas, en la posición indicada. No se activan por fechas, fase, registros ni palabras introducidas, porque la pantalla no recoge ninguna.

###### DER-01 · Cuándo hablar con un profesional

**Posición:** después de SPM-07.

> **Cuándo puede ayudar un profesional**
> Si los cambios preocupan a tu pareja, se repiten, son intensos o le dificultan el día a día —trabajo, estudios, relaciones o descanso—, un profesional sanitario puede valorarlos en contexto. El centro de salud es un buen punto de partida.
> La decisión de consultar es suya. Lo que puedes hacer es ofrecerle tu apoyo o tu compañía, si los quiere.

###### DER-02 · Ayuda urgente

**Posición:** inmediatamente después de SPM-02, visible en la primera vista (R-04).

> **Si hace falta ayuda ahora**
> Si tu pareja te habla de pensamientos de hacerse daño o de suicidio, o alguien no está a salvo, busca ayuda urgente. No esperes a otro momento del ciclo.
> **En España:**
> - **112** · emergencias.
> - **024** · atención a la conducta suicida; gratuita, 24 horas; también atiende a familiares y personas allegadas.
> - **016** · violencia contra las mujeres; gratuito, confidencial, 24 horas; también por WhatsApp en el 600 000 016.
>
> Estos números también son para ti si eres tú quien lo está pasando mal.

<a id="a12-detalle"></a>

### Más detalle: reglas, trazabilidad, exclusiones y referencias

#### 1. Público y tono

**Quién lee:** la persona que acompaña, es decir, la pareja de la persona que menstrúa. El texto le habla en segunda persona («tú», «tu pareja»). Los mensajes de seguridad también deben servir si quien lee es la persona que menstrúa.

**Para qué:** alfabetización menstrual al servicio de consonar, es decir, actuar en armonía y en consonancia con la pareja. La pantalla ayuda a entender la variabilidad premenstrual para acompañar mejor, no para interpretar, anticipar ni explicar a la otra persona.

| ID | Regla de tono |
|---|---|
| T-01 | Educativo, no paternalista: explica y da contexto sin sermonear, sin «debes» y sin suponer ignorancia o mala intención en quien lee. |
| T-02 | La pareja es la autoridad sobre su propia experiencia. El texto nunca sitúa a quien acompaña como intérprete de lo que ella siente. |
| T-03 | Preguntar en lugar de suponer: las sugerencias son preguntas abiertas o gestos propios, no instrucciones sobre la otra persona. |
| T-04 | Las afirmaciones generales hablan de «mujeres»; lo individual habla de «tu pareja» (decisión del 11-11-2026, D-07). Ninguna media de grupo se presenta como algo que le pasa a ella. |

#### 2. Ubicación

La pantalla es una subpantalla de **«Cómo funciona»**. No es la pantalla de inicio ni forma parte del panel de hoy.

| ID | Regla de acceso |
|---|---|
| U-01 | Se abre desde dos enlaces estáticos. (1) Dentro de «Cómo funciona», en el punto donde se explica que los patrones no diagnostican SPM ni TDPM (`CONSONA_ESPECIFICACION_PANEL_PRINCIPAL.md` §4.2); su implementación corresponde a JUA-7. (2) Desde el bloque LUT-05 de la pantalla «La fase lútea» de «Comprender» (`lutea-v0.4.0.md`, JUA-36). Ninguno de los dos depende de la fase, la fecha ni ningún dato (U-02). |
| U-02 | El enlace es siempre visible y tiene el mismo texto para todas las personas. No aparece, cambia ni se destaca según la fase estimada, la fecha o cualquier dato local. |
| U-03 | La home no enlaza directamente a esta pantalla ni muestra avisos que remitan a ella. |
| U-04 | Desde la pantalla se puede volver a «Cómo funciona» con un control visible y accesible para lector de pantalla. |

###### Coherencia con la pantalla de inicio

La home muestra el día del ciclo, la fase estimada y tres tarjetas de orientación, entre ellas «Qué pasa en su cuerpo», con información general asociada a la fase (`CONSONA_ESPECIFICACION_PANEL_PRINCIPAL.md` §2–3). Esta pantalla explica cómo leer esa información (SPM-04), así que ambas deben mantenerse coherentes.

| ID | Regla de coherencia |
|---|---|
| C-01 | En los días premenstruales estimados, las tarjetas de la home no nombran SPM ni TDPM y no presentan cambios emocionales o físicos como algo que la pareja vaya a tener o esté teniendo. |
| C-02 | Si una tarjeta de la home menciona variabilidad premenstrual, usa el mismo marco que SPM-02 y SPM-04: «algunas mujeres», «puede», información general, no predicción. |
| C-03 | La home no cambia su texto, color ni tarjetas para dirigir a esta pantalla en función de la fase (U-02, U-03). Los únicos caminos son los dos enlaces estáticos de U-01. |
| C-04 | Cualquier cambio en las tarjetas de la home asociadas a la fase lútea o a los días premenstruales se revisa contra esta pantalla antes de publicarse. Ver D-05. |

#### 3. Reglas de la pantalla

| ID | Regla |
|---|---|
| R-01 | El contenido es estático e idéntico para todas las personas. No depende de fechas, fase estimada, registros, consentimiento, pareja ni ningún dato local o remoto. |
| R-02 | La pantalla no pide, muestra ni conserva datos. No hay formularios, campos de texto, casillas, valoraciones ni botones de «le pasa a mi pareja». |
| R-03 | Abrir la pantalla, desplazarse o pulsar un número de ayuda no genera eventos, analítica, telemetría, registros de error ni comunicación con ningún servidor. |
| R-04 | El mensaje de ayuda urgente (DER-02) aparece en la primera vista de la pantalla, sin necesidad de desplazarse ni desplegar nada, con contraste suficiente y sin animaciones, sonidos ni ventanas emergentes. |
| R-05 | Los números de teléfono se muestran como texto legible. Un enlace `tel:` junto al número es opcional y no sustituye al texto. |
| R-06 | La pantalla no muestra estados personales («sin patrón», «patrón posible» u otros). Ver la decisión abierta D-01. |
| R-07 | No se añaden iconos, colores ni ilustraciones que asocien una fase o un síntoma con riesgo, gravedad, sexualidad o disponibilidad. |

#### 6. Trazabilidad

| Bloque | Afirmación | Fuente | Base auditada (JUA-10 y JUA-36) |
|---|---|---|---|
| SPM-01 | Nota de límite educativo. | [5] [7] | `audit-07` §4 (nota fija); se elimina «y un registro personal opcional» porque la pantalla no ofrece registro. |
| SPM-02 | Variabilidad entre personas y entre ciclos. | [1] [3] [5] | `audit-07` §4.2; `12-health-emotional-cognitive` EC-02. |
| SPM-03 · variabilidad | Ejemplos de cambios físicos y emocionales no diagnósticos. | [3] [5] | `audit-07` §3; ejemplos limitados a categorías de la taxonomía y de ADR-002 §3, sin interés sexual ni libido. |
| SPM-03 · SPM | Patrón cíclico, mejora con la menstruación e impacto en la vida diaria. | [1] [2] [5] | `audit-07` §3; ADR-002 §1. |
| SPM-03 · TDPM | Forma menos frecuente e intensa, predominio emocional, registro diario de al menos dos ciclos. | [3] [4] [6] | ADR-002 §1; `12-health-emotional-cognitive` EC-06. **JUA-36:** LS-21 (el diagnóstico confirmado exige un registro diario prospectivo de dos ciclos). |
| SPM-03 · cierre | Consona no asigna términos clínicos. | — | `audit-07` §4.5. |
| SPM-04 | La información de la home por día y fase es general; no informa del estado de la pareja ni predice ánimo, cognición o conducta; la cercanía de la menstruación no equivale a SPM; el ánimo varía poco en promedio y muchas personas no notan cambios ligados al ciclo. | [8] [9] [16] [17] [18] | `12-health-emotional-cognitive` EC-01, EC-02, EC-05; `audit-07` §4.1; `CONSONA_ESPECIFICACION_PANEL_PRINCIPAL.md` §2–3. **JUA-36:** LU-A10 (LS-12 a LS-15) y LU-A11 (LS-16). |
| SPM-05 · estereotipo | El estereotipo de la mujer «premenstrual», su difusión (también entre hombres), el estudio con objetivo oculto y su daño. | [16] [19] [20] [21] | **JUA-36:** LU-A12 (LS-13, LS-18); ME-A17 (S-20, S-21, S-13); SGL-01. Misma redacción que LUT-06 de `lutea-v0.4.0.md`. |
| SPM-05 · causas | Solapamiento con otras causas; peso de la salud, el estrés y el apoyo; sesgo de atribución al ciclo; la pareja puede ayudar escuchando y preguntando, sin interpretar. | [2] [5] [9] [16] [22] | `12-health-emotional-cognitive` EC-02, EC-07 y regla editorial central; «sesgo de atribución» como tema educativo en `CONSONA_DEFINICION_DE_APP.md`. **JUA-36:** LU-A10, LU-A13 (LS-13, LS-19); LU-A16 (LS-22 [V]) para el papel de la pareja. |
| SPM-06 | Prevalencia de TDPM en población general con diagnóstico confirmado (1,6 %); cifras más altas con diagnóstico provisional. | [6] | **JUA-36:** LU-A15 (LS-21 [V-abs], resumen de PubMed). Ver D-02. |
| SPM-07 | Conversación directa, autonomía y responsabilidad propia; preguntar si prefiere compañía, espacio o ayuda, sin forzar la conversación. | [22] | Requisito de producto de JUA-19; ADR-002 §5 («¿Quieres preguntarle cómo está?»); tarjeta «Cómo acompañar» del panel. **JUA-36:** LU-A16 (LS-22 [V]): la comprensión y el apoyo de la pareja importan en cómo se vive la relación. No se usa para recomendar terapia. |
| DER-01 | Consulta ante preocupación, repetición, intensidad o afectación diaria; la decisión es de la pareja. | [5] [7] | `12-health-emotional-cognitive` EC-07, EC-08; `audit-07` §4.4. |
| DER-02 | Ayuda urgente ante ideación suicida, autolesión, violencia o peligro, para la pareja, para terceros y para quien lee. | [7] [10] [11] [12] [13] [14] [15] | `12-health-emotional-cognitive` EC-08 y mensaje de urgencia. 112, 024 y 016 verificados en fuentes oficiales el 07-10-2026 y de nuevo el 10-11-2026 (D-03, D-04). |

#### 7. Exclusiones comprobadas

Lista para comprobar en cada versión. La v0.8.1 no contiene:

- [x] Diagnóstico, clasificación, «posible SPM/TDPM», puntuaciones, umbrales, semáforos ni probabilidades individuales.
- [x] Listas de criterios clínicos o de diagnósticos diferenciales presentadas como autoevaluación o como guía para evaluar a la pareja.
- [x] Tratamientos, fármacos, anticonceptivos, suplementos, dosis, dietas ni ejercicio.
- [x] Predicciones de ánimo, cognición o conducta por fase.
- [x] Deseo sexual, libido, actividad sexual, consentimiento sexual, límites ni disponibilidad, ni como dato ni como ejemplo de síntoma.
- [x] Estados o conclusiones sobre la pareja o sobre quien lee.
- [x] Instrucciones para vigilar, registrar, anticipar o gestionar a la pareja.
- [x] Texto libre, formularios o cualquier captura de datos, incluida la de crisis.
- [x] Referencia al folleto RCOG 2018 ni a Green-top 48 como fuentes vigentes.
- [x] Cifras de síndrome premenstrual. La única cifra es la de trastorno disfórico premenstrual en población general con diagnóstico confirmado (SPM-06).
- [x] Siglas SPM y TDPM fuera de SPM-03.
- [x] Recomendaciones de terapia, aunque se cite el ensayo de Ussher y Perz 2017 (LS-22).
- [x] El estereotipo «premenstrual» presentado de otra forma que para desmentirlo (SGL-01).

#### 8. Decisiones antes de enviar a JUA-16 (cerradas)

| ID | Decisión | Propuesta |
|---|---|---|
| D-01 | ADR-002 §2 dice que la pantalla «comenzará en el estado “No hay un patrón personal identificado”». JUA-19 exige que la pantalla sea independiente de registros e inferencias. | **Resuelta (07-10-2026):** se omite el estado. Se incorporará solo cuando P3–P5 permitan una vista de asociaciones, como versión nueva con revisión clínica propia. |
| D-04 | «Peligro» puede incluir violencia de pareja, riesgo relevante para Consona (ADR-001, P6). | **Resuelta (07-10-2026):** DER-02 incluye el 016 (Ministerio de Igualdad): todas las formas de violencia contra las mujeres; gratuito, confidencial, 24 horas; también por WhatsApp (600 000 016), chat y correo; deriva al 112 en emergencias [14] [15]. Verificado de nuevo el 10-11-2026, sin cambios. El análisis específico de control coercitivo sigue en P6 (JUA-13). |
| D-05 | JUA-16 revisa esta pantalla, pero el texto de la tarjeta «Qué pasa en su cuerpo» en la fase lútea y en los días premenstruales es el primer contacto con este tema y no tiene revisión clínica asignada. | **Resuelta.** Las cuatro tarjetas de la fase lútea se fijan en `home-cards-luteal-v0.1.0.md` y se incluyen expresamente en el paquete y en el alcance de JUA-16. Desde el 10-11-2026, en [`home-cards-luteal-v0.4.0.md`](../../education/home-cards-luteal-v0.4.0.md). |
| D-06 | El estereotipo de la mujer «premenstrual» se explicaba en la pantalla de la fase lútea (LUT-06), pero no en esta. | **Resuelta (10-11-2026):** se nombra y se explica en varias piezas para reforzar su importancia: SPM-05 de esta pantalla, LUT-06 y LUT-07 de la fase lútea y «Qué no asumir» de las tarjetas de la fase lútea. Siempre para desmentirlo (SGL-01). El 11-11-2026 se quita de SPM-07 (D-08). |
| D-07 | Las afirmaciones generales hablaban de «personas» (T-04). | **Resuelta (11-11-2026):** pasan a «mujeres» en todos los artefactos, porque las poblaciones de los estudios son mujeres y el público de Consona es la pareja de una mujer. «Todas las personas», en el sentido de quien usa la app, se mantiene. |
| D-08 | Comentarios de producto del 11-11-2026 sobre el compendio de JUA-16. | **Resueltas:** título «Antes de la regla», con los términos completos debajo; siglas solo en SPM-03, donde se presentan; «evidencia científica» en lugar de «investigación»; SPM-05 añade que la pareja puede ayudar; SPM-07 sin la frase sobre bromas; SPM-08 empieza por el estudio de Barcelona. |
| D-09 | SPM-08 remite a «Fuentes», pero el mapa de pantallas no tenía esa pantalla. | **Resuelta (11-11-2026):** se añade la subpantalla «Fuentes» de «Comprender» al mapa de pantallas y a JUA-31. |
| D-10 | Una consulta de producto del 11-11-2026 a un servicio de asesoramiento médico propone preguntar si prefiere compañía, espacio o ayuda, y evitar «son las hormonas». Cita un ensayo sobre la pareja (Ussher y Perz 2017). | **Resuelta (11-11-2026):** SPM-05 añade «son las hormonas» como ejemplo de frase que resta valor; SPM-07 integra «compañía, espacio o ayuda, sin forzar la conversación»; el ensayo se audita en JUA-36 (LS-22) y solo respalda que el apoyo de la pareja importa. No se adoptan el registro de síntomas por la pareja, la planificación según la fase ni las recomendaciones de terapia de esa respuesta. |
| D-11 | SPM-07 daba por hecho que la pareja vive junta («el ambiente que compartís», «las tareas y el descanso»). | **Resuelta (11-11-2026):** «lo que compartís, sean tareas, planes o tiempo» y «el ambiente cuando estáis juntos». Mismo criterio en MEN-07, LUT-07 y la tarjeta «Cómo acompañar» de la menstruación. |

#### Referencias

1. Premenstrual syndrome — NICE Clinical Knowledge Summaries (revisado 09-2024). <https://cks.nice.org.uk/topics/premenstrual-syndrome/>

2. Premenstrual syndrome: How should I diagnose premenstrual syndrome? — NICE CKS (revisado 09-2024). <https://cks.nice.org.uk/topics/premenstrual-syndrome/diagnosis/diagnosis-of-premenstrual-syndrome/>

3. Management of Premenstrual Disorders, Clinical Practice Guideline No. 7 — ACOG (12-2023). <https://www.acog.org/clinical/clinical-guidance/clinical-practice-guideline/articles/2023/12/management-of-premenstrual-disorders>

4. What I Wish Everyone Knew About Premenstrual Dysphoric Disorder — ACOG. <https://www.acog.org/womens-health/experts-and-stories/the-latest/what-i-wish-everyone-knew-about-premenstrual-dysphoric-disorder>

5. Premenstrual Syndrome (PMS), FAQ057 — ACOG (revisado 11-2025). <https://www.acog.org/womens-health/faqs/premenstrual-syndrome>

6. Reilly TJ, et al. The prevalence of premenstrual dysphoric disorder: systematic review and meta-analysis. J Affect Disord 2024;349:534–40 (PMID 38199397). <https://doi.org/10.1016/j.jad.2024.01.066>

7. PMS (premenstrual syndrome) — NHS (revisado 18-06-2024). <https://www.nhs.uk/conditions/pre-menstrual-syndrome/>

8. Menstrual cycle effects on cognitive performance: A meta-analysis (2025). <https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0318576>

9. Mood and the Menstrual Cycle: A Review of Prospective Data Studies (2012). <https://www.sciencedirect.com/science/article/pii/S1550857912001349>

10. 024. Línea de atención a la conducta suicida — Ministerio de Sanidad (consultado 07-10-2026). <https://www.sanidad.gob.es/linea024/home.htm>

11. La Línea 024 para la atención a la conducta suicida ha recibido más de 260.000 llamadas en dos años — La Moncloa (10-05-2024). <https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/sanidad14/paginas/2024/100524-linea-024.aspx>

12. BOE-A-2026-13201, Resolución de 4 de junio de 2026 que modifica la atribución del número 024 (consultado 07-10-2026). <https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-13201>

13. 112 — the EU's emergency phone number — Comisión Europea (consultado 07-10-2026). <https://digital-strategy.ec.europa.eu/en/policies/112>

14. Teléfono 016, 016 online y WhatsApp — Ministerio de Igualdad (consultado 07-10-2026). <https://violenciagenero.igualdad.gob.es/informacion-3/recursos/telefono016/>

15. Teléfono 016: ¿qué es y cómo funciona? — La Moncloa (2026). <https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/igualdad/paginas/2026/telefono-016-que-es.aspx>

16. Romans SE, et al. Mood and the menstrual cycle. Psychother Psychosom 2013;82(1):53–60. <https://doi.org/10.1159/000339370>

17. Pierson E, et al. Daily, weekly, seasonal and menstrual cycles in women's mood, behaviour and vital signs. Nat Hum Behav 2021;5:716–25. <https://doi.org/10.1038/s41562-020-01046-9>

18. Kiesner J, et al. Cyclical symptom change across the menstrual cycle. Clin Psychol Sci 2016;4(5):882–94. <https://doi.org/10.1177/2167702616635031>

19. Johnston-Robledo I, Chrisler JC. The menstrual mark: menstruation as social stigma. Palgrave Handbook of Critical Menstruation Studies, 2020. <https://doi.org/10.1007/978-981-15-0614-7_17>

20. Peranovic T, Bentley B. Men and menstruation: a qualitative exploration of beliefs, attitudes and experiences. Sex Roles 2017;77:113–24. <https://doi.org/10.1007/s11199-016-0701-3>

21. Holst AS, et al. Experiences of menstrual inequity and menstrual health among women and people who menstruate in the Barcelona area (Spain): a qualitative study. Reprod Health 2022;19(1):45. <https://pmc.ncbi.nlm.nih.gov/articles/PMC8857732/>

22. Ussher JM, Perz J. Evaluation of the relative efficacy of a couple cognitive-behaviour therapy (CBT) for Premenstrual Disorders (PMDs), in comparison to one-to-one CBT and a wait list control: a randomized controlled trial. PLoS One 2017;12(4):e0175068. <https://pmc.ncbi.nlm.nih.gov/articles/PMC5395168/>

---

<a id="a13"></a>

## A13 · App de ella: sugerencias para registrar la regla y hasta cuándo lo ve su pareja

*Origen: `docs/education/app-ella-sugerencias-v0.1.1.md` · versión 0.1.1 · SHA-256 `9a5ae4a5846cf1744c5f457b69df91841d5ce88e7290a283f60390eb4774c4c3`*

<a id="a13-ficha"></a>

### Ficha

- **Título:** Consona — App de ella: sugerencias de actualización · versión 0.1.1
- **Estado:** Borrador para revisión de producto. **Artefacto A13 del paquete v2 de revisión clínica de JUA-16** ([`docs/review/jua-16-v2/`](./)), pendiente de envío; la revisión clínica cubre el texto en castellano. La v0.1.0 se conserva sin cambios.
- **Público y tono:** la persona afectada, en segunda persona. Frases breves, sin urgencia, sin culpa y sin mencionar a su pareja como quien espera.

<a id="a13-valorar"></a>

### Qué debe valorar la persona revisora

- Si SUG-03 y SUG-08 evitan que la falta de registro se lea como un retraso o una sospecha de embarazo.
- Si el tono de SUG-02 es lo bastante discreto.
- Si el catalán es natural (revisión por una persona nativa).
- Si SUG-06 se entiende como un máximo y no como la garantía de que su pareja deja de tener los datos. Lo revisa también la persona experta de JUA-44.

**Preguntas del formulario** (sección 4), para responder allí:

- **PR-27** (A13). Las preguntas de la sección 5 de `app-ella-sugerencias-v0.1.1.md`, salvo la del catalán: si SUG-03 y SUG-08 evitan leer la falta de registro como un retraso o una sospecha de embarazo, si SUG-02 es lo bastante discreta y si SUG-06 se entiende como un máximo.

<a id="a13-confirmar"></a>

### Decisiones que se te piden confirmar

Ninguna.

<a id="a13-texto"></a>

### Texto que se muestra

#### 2. Texto

###### SUG-01 · Sin ninguna regla registrada

**Cuándo:** el motor devuelve «datos insuficientes» y ella comparte el alcance «fechas».

> ES: Todavía no has registrado ninguna regla. Si quieres compartirla con tu pareja, añade el día en que empezó la última.
> CA: Encara no has registrat cap regla. Si vols compartir-la amb la teva parella, afegeix el dia en què va començar l'última.

###### SUG-02 · Dentro del intervalo previsto

**Cuándo:** estado normal y hoy está dentro del intervalo previsto para la próxima regla. Es discreta: no se destaca más que el resto.

> ES: Si te ha venido la regla, puedes registrarla.
> CA: Si t'ha vingut la regla, la pots registrar.

###### SUG-03 · Pasado el intervalo sin registro

**Cuándo:** menstruación estimada sin confirmar, estimación sin confirmar o datos antiguos.

> ES: Tu última regla registrada empezó el {fecha}. Si has tenido otra desde entonces, puedes añadirla.
> CA: La teva última regla registrada va començar el {fecha}. Si n'has tingut una altra des d'aleshores, la pots afegir.

###### SUG-04 · Sugerencia neutral

**Cuándo:** el motor no puede calcular un intervalo vigente («fuera de vigencia») y han pasado 21 días o más desde el último inicio registrado. No se aplica a los estados en los que el producto ha decidido no ofrecer previsiones (S-06).

> ES: ¿Quieres revisar tus fechas? Tu última regla registrada empezó el {fecha}.
> CA: Vols revisar les teves dates? La teva última regla registrada va començar el {fecha}.

###### SUG-05 · Acciones

**Cuándo:** con SUG-01 a SUG-04. «Corregir última fecha» solo aparece si hay alguna registrada.

> ES: Registrar fecha | Ahora no | Corregir última fecha
> CA: Registrar la data | Ara no | Corregir l'última data

###### SUG-06 · Hasta cuándo lo ve tu pareja

**Cuándo:** siempre que comparte algo, debajo del indicador de lo que comparte (panel §3.6, V-04). Sustituye a «Última información enviada» y «Pendiente de enviar» de la v0.1.0. `{fecha}` es la fecha de vigencia del último sobre que el relé ha aceptado: 30 días después de su emisión (CON-030, D-11). No cambia mientras la app está abierta.

Si el último envío ha llegado al servidor:

> ES: Tu pareja lo ve hasta el {fecha}. Se renueva cada vez que abres Consona con conexión.
> CA: La teva parella ho veu fins al {fecha}. Es renova cada vegada que obres Consona amb connexió.

Si el último envío ha fallado o ha abierto la app sin conexión:

> ES: No se ha podido actualizar. Tu pareja lo ve hasta el {fecha}.
> CA: No s'ha pogut actualitzar. La teva parella ho veu fins al {fecha}.

«Hasta» es un máximo: no afirma que su pareja lo esté viendo ni que lo haya recibido (S-05). El «Más información» dice que es la app de Consona de su pareja la que deja de mostrarlo en esa fecha, y que lo que haya copiado fuera de la app queda fuera. Él no ve ninguna fecha.

###### SUG-07 · Previsualización

**Cuándo:** título del bloque «Esto es lo que ve tu pareja», en segundo término.

> ES: Previsualización: esto es lo que verá tu pareja con lo que compartes.
> CA: Previsualització: això és el que veurà la teva parella amb el que comparteixes.

###### SUG-08 · Lo que no significa no registrar

**Cuándo:** bajo SUG-03 y SUG-04.

> ES: Si no registras una fecha, Consona no saca ninguna conclusión: solo le falta información.
> CA: Si no registres cap data, Consona no en treu cap conclusió: només li falta informació.

###### SUG-09 · Su estado

**Cuándo:** en la pantalla de inicio de ella, si el motor calcula un intervalo vigente.

> ES: Próxima regla estimada: entre el {fecha} y el {fecha2}.
> CA: Propera regla estimada: entre el {fecha} i el {fecha2}.

<a id="a13-detalle"></a>

### Más detalle: reglas, trazabilidad, exclusiones y referencias

#### 1. Reglas propias

| ID | Regla |
|---|---|
| S-01 | Una sugerencia es una invitación, nunca una obligación. Siempre se puede posponer con «Ahora no». |
| S-02 | La falta de registro solo significa que falta información. Nunca se interpreta como ausencia de regla, retraso ni embarazo, y nunca se dice «retraso». |
| S-03 | Ninguna sugerencia menciona a su pareja como alguien que espera, pide o necesita la fecha. |
| S-04 | Ninguna sugerencia pide ampliar lo que comparte ni renovar el consentimiento (DA-08). |
| S-05 | En la app de ella no se afirma que su pareja haya recibido o leído nada sin evidencia técnica (JUA-42): «lo ve hasta el», que es un máximo, y «previsualización». |
| S-06 | Sin sugerencias con anticoncepción que impida estimar la fase, ni cuando no comparte el alcance «fechas». |
| S-07 | Sin «Aún no ha empezado» en el piloto. |

#### 3. Parámetros

| Parámetro | Valor inicial | Naturaleza |
|---|---|---|
| Días para la sugerencia neutral (SUG-04) | 21 | De experiencia de uso, no clínico. Se ajusta sin tocar el motor. |
| Días que dura «Ahora no» | 7 | De experiencia de uso. El aplazamiento vale para esa sugerencia y ese último inicio: si cambia cualquiera de los dos, se anula. |

Los días se cuentan desde el inicio de la regla registrada, como fecha de calendario, no desde la última apertura ni desde el momento del registro.

#### 4. Exclusiones comprobadas

La v0.1.1 no contiene:

- [x] «Retraso», «tarde», «falta la regla» ni alusiones a un embarazo.
- [x] Menciones a la pareja como alguien que espera o pide la fecha.
- [x] Peticiones de compartir más datos o de renovar el consentimiento.
- [x] Afirmaciones de que la pareja ha recibido o leído la información.
- [x] Urgencia, culpa, rachas ni métricas de uso.
- [x] Edad ni otras variables.

---

<a id="anexo"></a>

## Anexo · Índice de tarjetas: qué conjunto se muestra cada día y reglas comunes

*Origen: `docs/education/home-cards-index.md` · reglas comunes de las tarjetas (A4 a A7); no es un artefacto revisado por separado*

### 1. Documentos por fase

| Fase | Documento | Estado |
|---|---|---|
| Menstruación | [`home-cards-menstruation-v0.6.0.md`](../../education/home-cards-menstruation-v0.6.0.md) | Borrador. A4 del paquete v2 de JUA-16 |
| Fase folicular | [`home-cards-follicular-v0.6.0.md`](../../education/home-cards-follicular-v0.6.0.md) | Borrador. A5 del paquete v2 de JUA-16 |
| Ventana ovulatoria estimada | [`home-cards-ovulatory-v0.6.0.md`](../../education/home-cards-ovulatory-v0.6.0.md) | Borrador. A6 del paquete v2 de JUA-16 |
| Fase lútea | [`home-cards-luteal-v0.5.0.md`](../../education/home-cards-luteal-v0.5.0.md) | Borrador. A7 del paquete v2 de JUA-16 |

El documento de la fase lútea **no se modificó** en JUA-23. Desde su v0.2.0 (JUA-19, 10-11-2026) aplica también las reglas comunes; desde su v0.5.0, H-01 a H-10.

Para revisar las cuatro fases a la vez: [`home-cards-review-pack-v0.5.0.md`](../../education/home-cards-review-pack-v0.5.0.md). Es una copia generada; los cambios se hacen en el documento de cada fase. Recoge las v0.4.0 del paquete v1. Las tarjetas del paquete v2 (menstruación, folicular y ventana ovulatoria v0.6.0, lútea v0.5.0) están reunidas en el compendio [`docs/review/jua-16-v2/ARTEFACTOS_EN_REVISION.md`](ARTEFACTOS_EN_REVISION.md).

### 2. Qué conjunto se muestra cada día

Un único conjunto de tarjetas por fase, sin subfases (especificación del panel, §3.2, decisión del 19-10-2026). Las duraciones vienen de JUA-27 (`docs/research/JUA-27-duraciones-referencia.md`, en `main` desde el PR #12).

| Fase en la rueda | Cuándo | Fuente |
|---|---|---|
| Menstruación | Desde un inicio de sangrado confirmado, durante la duración que declare la persona afectada o, si no la declara, los días 1 a 5. | ME-01, DA-06; JUA-27 §6 |
| Fase folicular | Después de la menstruación, hasta la ventana ovulatoria estimada. Sus tarjetas no dan por hecho que el sangrado haya terminado ni que continúe. | ME-05 |
| Ventana ovulatoria estimada | El segmento de la rueda, de L−14 a L−12 respecto del inicio previsto de la siguiente menstruación (L). | RU-05; JUA-27 §3.3 |
| Fase lútea | El resto, hasta el día antes de la siguiente menstruación. | RU-05b; JUA-27 §2 |
| Días previos a la menstruación | De −7 a −1. **No cambian las tarjetas**: siguen las de la fase lútea. | IT-01, IT-09; JUA-27 §5 |

Los límites exactos entre segmentos los fija la especificación del panel y el motor (CON-032), no este documento. Las tarjetas siguen la fase rotulada en la rueda ese día. Los estados excepcionales (anticoncepción hormonal, embarazo, lactancia y otros) se rigen por la sección 5 de la especificación y quedan fuera de JUA-23.

### 3. Reglas comunes

Generalizan las reglas H-01 a H-05 de la fase lútea a todas las fases. No cambian el texto del documento de la fase lútea.

| ID | Regla |
|---|---|
| H-01 | Las tres tarjetas son las mismas durante toda la fase. No cambian según el día del ciclo, la cercanía de la menstruación ni ningún dato local. Única excepción: la duración de la menstruación en su «Qué pasa en su cuerpo» (M-02). |
| H-02 | Las tarjetas no nombran diagnósticos (SPM, TDPM, dismenorrea, endometriosis, anemia u otros) y no presentan cambios físicos o emocionales como algo que tu pareja vaya a tener o esté teniendo (C-01). |
| H-03 | Cualquier mención de variabilidad usa «algunas mujeres», «puede» e información general (C-02). |
| H-04 | Las tarjetas no enlazan directamente a la pantalla SPM/TDPM ni cambian de color o de tono según la fase (C-03, U-03). |
| H-05 | Ninguna tarjeta menciona ni sugiere deseo sexual, actividad sexual, consentimiento, límites ni disponibilidad. |
| H-06 | Sin fertilidad, «días seguros», probabilidad de embarazo, ovulación confirmada ni cifras en días. Excepciones: la duración de la menstruación, declarada por la persona afectada o de 5 días por defecto (M-02); el intervalo de la fase folicular, «entre 15 y 20 días» contando los días de la regla (F-02); y la duración aproximada de la fase lútea, «unos 12 días» (L-02). Siempre con «suele» y con que la duración cambia. |
| H-07 | «Qué no asumir» y «Cómo acompañar» hablan de lo que haces tú, no de lo que debe hacer tu pareja. Sin consejos para gestionar, calmar o evitar a tu pareja, ni recomendaciones de salud (medicamentos, calor, ejercicio). |
| H-08 | Ninguna tarjeta atribuye a la fase energía, ánimo, rendimiento, capacidad ni conducta (`01-cycle-phases`, `08-health-energy`, `12-health-emotional-cognitive` EC-01, EC-02). |
| H-09 | **Soberanía de ella sobre su experiencia** (16-11-2026, JUA-49). Lo que ella cuenta de cómo vive su ciclo prevalece sobre cualquier dato general, en un sentido o en otro. Se puede proponer organizar actividades o planes teniendo en cuenta la fase o el ciclo cuando nace de una conversación entre los dos y de cómo lo expresa ella: «si ella te ha contado que…», «si lo habéis hablado y ella quiere…». Sigue prohibido recomendarlo a partir de la fase sola, sin que ella lo haya expresado («aprovecha», «como está en la fase…»), y presentar la fase como causa de su estado (H-08; SGL-02). La app no guarda lo que ella cuenta (ADR-002): el texto lo plantea en condicional y quien lo recuerda es él. |
| H-10 | **Pistas condicionales en «Cómo acompañar»** (07-12-2026, JUA-16, paquete v2). Además de la pregunta y del gesto propio, «Cómo acompañar» puede dar una pista sobre lo que varía de una mujer a otra en esa fase, con base en la investigación de JUA-36. Siempre parte de lo que ella haya contado («si te ha contado que…», H-09) y termina con una salida para cuando no ha contado nada. Nunca presenta un cambio como algo que ella tendrá (H-02), no es una lista de síntomas, no recomienda medidas de salud (H-07) y no nombra diagnósticos. Cada fase usa una pista distinta, para que «Cómo acompañar» no se repita entre fases. |

### 4. Criterios de aceptación de JUA-23

1. Un documento versionado por fase nueva, con el texto exacto y el antetítulo de cada tarjeta.
2. Este índice, con las reglas comunes y el criterio de qué conjunto se muestra.
3. Cada afirmación corporal en la tabla de trazabilidad, con fuente auditada en JUA-10 o JUA-27. Lo que no tenga auditoría propia se marca y pasa a decisión abierta.
4. Exclusiones comprobadas en cada documento.
5. Tono de Consona: segunda persona, la pareja que acompaña, sin paternalismo.
6. Cada fase nueva incluida **expresamente** en la revisión clínica de JUA-16, con lo que debe valorar la persona revisora.
7. `src/App.jsx` sin cambios.
8. El documento de la fase lútea sin cambios.
