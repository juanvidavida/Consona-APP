# Consona — Pantalla educativa «La fase lútea» v0.4.4

**Estado:** Borrador para revisión de producto. Aplica la revisión clínica del paquete v2 de JUA-16 ([`docs/review/jua-16-v2/`](../review/jua-16-v2/)): la ayuda urgente y profesional (DER-01 y DER-02) y el resto de los bloques de la pantalla, decisiones de producto del 28-12-2026. La v0.4.0 es el artefacto A11 y se conserva sin cambios.
**Issue:** JUA-36. Sirve como artículo de «Comprender» (pantalla 2.3, JUA-31).
**Base de investigación:** [`docs/research/fases/lutea/`](../research/fases/lutea/). Toda afirmación sale de la redacción segura de su cierre (`04-cierre.md`).
**Idioma:** español (España).
**No habilita:** registros, persistencia, observaciones de pareja, inferencias, analítica, telemetría ni piloto.

> Este documento fija el texto exacto que se mostrará. Cualquier cambio exige una nueva versión y una nueva revisión clínica de lo modificado.

## 1. Público, tono y reglas

Iguales que en la pantalla de la menstruación (`menstruacion-v0.3.0.md`, secciones 1 a 3): reglas de tono T-01 a T-04, de ubicación U-01 a U-04 y de pantalla R-01 a R-07. Añade:

- **Reglas de sesgo:** SGL-01 a SGL-05 de `../research/fases/lutea/03-sesgo-genero.md`.
- **R-08:** ningún icono, color ni ilustración que presente la fase como «mala», que asocie la fase con enfado, tristeza o peligro, o que la relacione con la sexualidad o la disponibilidad.

### Coherencia con otras piezas

Esta pantalla se revisa siempre contra estas tres piezas:

- **La pantalla SPM/TDPM** (`spm-tdpm-v0.8.0.md`, JUA-19). Esta pantalla explica la fase entera. La pantalla SPM/TDPM desarrolla los cambios premenstruales y los términos clínicos. LUT-05 resume y enlaza a ella sin repetir sus cifras. El enlace es estático y no cambia según la fase ni ningún dato (U-02). DER-01 y DER-02 reproducen sin cambios sus mensajes de derivación.
- **Las tarjetas de la fase lútea** (`home-cards-luteal-v0.4.0.md`, JUA-19), que resumen esta pantalla.
- **La rueda** (JUA-27), que dibuja la fase lútea con 12 días.

## 2. Texto de la pantalla

Los identificadores no se muestran en la interfaz.

### LUT-00 · Título

**La fase lútea**

### LUT-01 · Nota fija

> Consona ofrece educación general. No diagnostica ni sustituye la atención profesional.

### DER-02 · Ayuda urgente (ver sección 3)

### LUT-02 · Qué es

La fase lútea va desde la ovulación hasta la siguiente menstruación. Después de liberar el óvulo, el folículo que lo contenía se transforma en el cuerpo lúteo, una estructura temporal que produce hormonas, sobre todo progesterona. La progesterona prepara el revestimiento del útero por si hubiera un embarazo.

Si no lo hay, el cuerpo lúteo deja de funcionar al cabo de unos días, bajan las hormonas y el revestimiento se desprende: empieza la menstruación y, con ella, un nuevo ciclo.

### LUT-03 · Cuánto dura

En los estudios suele durar unos 12 días, pero no es una norma: cambia de una mujer a otra y de un ciclo a otro. Varía menos que la fase folicular: cuando un ciclo es más largo o más corto, suele ser porque la fase folicular ha durado más o menos.

La idea de que dura siempre 14 días es una simplificación que los estudios actuales no confirman.

### LUT-04 · Lo que ves en Consona

En la rueda del ciclo, Consona dibuja la fase lútea con 12 días, contados hacia atrás desde la fecha prevista de la siguiente regla. Es una estimación: con las fechas de la regla no se puede saber cuándo hubo ovulación, así que tampoco cuándo empezó de verdad esta fase.

Además, en algunos ciclos no hay ovulación, y entonces tampoco hay fase lútea, aunque la rueda la siga dibujando como estimación. Un ciclo sin ovulación de vez en cuando es frecuente.

Los días en que la rueda pasa de una fase a otra los calcula Consona a partir de las fechas. Son una estimación, no el momento en que cambia el cuerpo.

### LUT-05 · Antes de la regla

Hacia el final de esta fase, algunas mujeres notan cambios en el cuerpo o en el ánimo: por ejemplo, dolor, hinchazón o cansancio; irritabilidad, tristeza o tensión; o cambios en el sueño o el apetito. Otras no notan ninguno, y en una misma mujer puede cambiar de un ciclo a otro. No son una lista para observar a tu pareja: si no te cuenta nada, no busques señales.

Cuando los cambios se repiten ciclo tras ciclo y afectan de forma importante al día a día, se habla de síndrome premenstrual o, cuando predominan los cambios emocionales y se cumplen criterios propios, de trastorno disfórico premenstrual. Son términos clínicos que solo puede valorar un profesional. Los explicamos en [«Antes de la regla»](./spm-tdpm-v0.8.3.md).

### LUT-06 · Lo que la fase lútea no dice

No se han demostrado cambios consistentes en la concentración o el razonamiento en esta fase que permitan predecir cómo rendirá una mujer concreta.

En promedio, el ánimo varía poco a lo largo del ciclo y muchas mujeres no notan ningún cambio ligado a él. En los estudios, el ánimo se relacionaba más con la salud, el estrés y el apoyo que con la fase, aunque cada mujer es distinta.

Atribuir un enfado o una tensión a que se acerca la regla es un estereotipo, y hace daño: lleva a quitar valor a lo que una mujer dice o siente, y también a no tomarse en serio un malestar real. Explicamos de dónde viene en «Antes de la regla».

### LUT-07 · Acompañar en consonancia

Que en la rueda aparezca la fase lútea no te dice cómo está tu pareja. Como cualquier otro día, si quieres saber cómo está, pregúntale en lugar de suponer, sin atribuirlo al ciclo: lo que siente tiene sus razones, y tu pareja es quien mejor puede contarlas. Tú puedes ayudar escuchando, preguntando y, si ella quiere, pensando juntos qué le vendría bien. Puedes preguntarle si en ese momento prefiere compañía, espacio o ayuda con algo concreto, sin forzar la conversación: también puede preferir no hablar.

Algunas preguntas que dejan espacio:
- «¿Cómo estás hoy?»
- «¿Te apetece compañía, prefieres estar a tu aire o te echo una mano con algo?»

Y hay una parte que es tuya: cómo respondes, cómo os repartís lo que compartís, sean tareas, planes o tiempo, y no hacer comentarios ni bromas sobre el ciclo.

### DER-01 · Cuándo puede ayudar un profesional (ver sección 3)

### LUT-08 · Fuentes

Esta información se basa en revisiones sobre la fisiología del ciclo y del endometrio (2018 a 2022), estudios sobre la duración de las fases con miles de ciclos (2018 a 2024), una opinión de comité de la Sociedad Americana de Medicina Reproductiva (2026), guías del NICE (2024) y del Colegio Americano de Obstetras y Ginecólogos (2023 y 2025), estudios de registro diario del ánimo (2013 a 2025), metaanálisis sobre el ciclo y las capacidades cognitivas (2025), un estudio español con deportistas (2021), un estudio cualitativo realizado en Barcelona (2022) y un ensayo clínico que incluyó a la pareja en la atención a los síntomas premenstruales intensos (2017). Las referencias completas están disponibles en «Fuentes».

## 3. Mensajes de derivación

Estáticos y siempre visibles en la posición indicada. No se activan por fechas, fase ni registros. Reproducen sin cambios los de `spm-tdpm-v0.8.0.md`; si cambian allí, cambian aquí.

### DER-01 · Cuándo puede ayudar un profesional

**Posición:** después de LUT-07.

> **Cuándo puede ayudar un profesional**
> Si los cambios preocupan a tu pareja, se repiten, son intensos o le dificultan el día a día —trabajo, estudios, relaciones o descanso—, un profesional sanitario puede valorarlos en contexto. El centro de salud es un buen punto de partida.
> La decisión de consultar es suya. Lo que puedes hacer es ofrecerle tu apoyo o tu compañía, si los quiere.
> Si aparece algo grave y repentino, como un dolor muy fuerte, un desmayo o falta de aire, no esperes a la consulta: urgencias o el **112**, sea cual sea el momento del ciclo.

Fuente: DER-01 de `spm-tdpm-v0.8.0.md` (`jua-10/12` EC-07, EC-08; `audit-07` §4.4).

### DER-02 · Ayuda urgente

**Posición:** después de LUT-01, en la primera vista (R-04).

> **Si hace falta ayuda ahora**
> Si alguien, sea tu pareja, tú u otra persona, tiene pensamientos de hacerse daño o de suicidio, o no está a salvo, busca ayuda ya. No esperes a otro momento del ciclo.
> **En España:**
> - **112** · si hay un peligro inmediato para la vida o la salud.
> - **024** · atención a la conducta suicida: apoyo y orientación, también para familiares y personas allegadas; gratuito, 24 horas. En una emergencia, el 112.
> - **016** · violencia contra las mujeres; gratuito, confidencial, 24 horas; también por WhatsApp en el 600 000 016. Ante un peligro inmediato, el 112.

Fuente: DER-02 de `spm-tdpm-v0.8.0.md`, verificado en fuentes oficiales el 07-10-2026 (D-03 y D-04 de JUA-19).

## 4. Trazabilidad

| Bloque | Afirmaciones | Base |
|---|---|---|
| LUT-01 | Límites de la app | `audit-07` §4 |
| LUT-02 | Definición, cuerpo lúteo, progesterona y final de la fase | LU-A01 a LU-A03 (LS-01, LS-02, LS-03) |
| LUT-03 | Duración típica, menor variación que la folicular, variación entre ciclos, mito de los 14 días | LU-A04, LU-A05 (LS-04 a LS-09) |
| LUT-04 | Fase estimada por calendario; ciclos sin ovulación; límites entre fases calculados por el motor | LU-A06, LU-A07 (JUA-27; LS-10); motor de estimación CON-032 (ADR-001 C9) |
| LUT-05 | Cambios premenstruales variables; SPM y TDPM como términos clínicos | LU-A09 (LS-11); SPM-03 |
| LUT-06 | Sin cambios consistentes que permitan predecir el rendimiento; ánimo con poca variación media, asociado en los estudios más a la salud, el estrés y el apoyo; estereotipo sin su imagen y su daño, con remisión a «Antes de la regla» (D-06) | LU-A10 a LU-A12 (LS-12 a LS-18); SGL-01, SGL-04 |
| LUT-07 | Papel de la pareja; no atribuir al ciclo; preguntar si prefiere compañía, espacio o ayuda | LU-A13 (LS-19); LU-A16 (LS-22): el apoyo de la pareja importa, sin recomendar terapia; SGL-02; T-02; igual que SPM-07 |
| DER-01, DER-02 | Derivación y ayuda urgente | LU-A14; `spm-tdpm-v0.8.0.md` |

## 5. Exclusiones comprobadas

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

## 6. Decisiones

| ID | Decisión | Propuesta |
|---|---|---|
| D-01 | DER-02 (ayuda urgente) se repite aquí, además de en la pantalla SPM/TDPM. | **Resuelta (06-11-2026):** se mantiene DER-02. |
| D-02 | LUT-05 da ejemplos de cambios premenstruales. Pueden leerse como una lista para vigilar a la pareja. | **Confirmada en la revisión clínica (28-12-2026), con un cambio (PR-20):** los ejemplos se mantienen y LUT-05 dice que no son una lista para observar a su pareja (D-06). |
| D-03 | LUT-04 dice que en algunos ciclos no hay fase lútea aunque la rueda la dibuje. Puede restar confianza en la rueda. | **Resuelta (06-11-2026):** se mantiene, como dato probable y no exacto. |
| D-04 | LUT-05 nombra la pantalla SPM/TDPM sin enlace. La regla U-01 de esa pantalla limita su acceso a «Cómo funciona». | **Resuelta (06-11-2026):** LUT-05 enlaza la pantalla SPM/TDPM con un enlace estático, igual para todas las personas (U-02). La regla U-01 de la pantalla SPM/TDPM se amplía en JUA-19 (PR #9). |
| D-05 | LUT-06 nombra el estereotipo de la mujer «premenstrual». | **Cambiada (28-12-2026, D-06):** sin la imagen; la explicación completa queda en SPM-05 de «Antes de la regla». *Antes* (06-11-2026): se mantiene y se explica por qué parece cierto: se repite en bromas, anuncios y conversaciones, y en el estudio diario con el objetivo oculto el patrón apenas aparece (LU-A10, LU-A12; LS-13). |

| D-06 | Revisión clínica de JUA-16, resto de la pantalla (LUT-03 a LUT-07; PR-02, PR-20). | **Decidida (28-12-2026):** LUT-03, 12 días como referencia de los estudios, no norma; LUT-04, «como estimación»; LUT-05, los ejemplos no son una lista para observar a su pareja; LUT-06 sin absolutos sobre la cognición ni comparaciones causales, y el estereotipo sin su imagen (la explicación completa, con por qué parece cierto y el estudio con objetivo oculto, queda solo en SPM-05 de «Antes de la regla»); LUT-07 sin «si la notas distinta» como disparador y sin la etiqueta «estar premenstrual». Las fuentes completas (LUT-08) se revisan en un bloque aparte. |

| D-07 | Verificación de cifras y fuentes (revisión clínica de JUA-16, LUT-08). | **Decidida (28-12-2026):** los 12 días de LUT-03 y LUT-04 cuadran con sus fichas verificadas (LS-04 a LS-08). LUT-08 no nombraba el ensayo de Ussher y Perz (LS-22), que sostiene LUT-07: se añade. Referencias completas, con enlace, en la sección final «Referencias (pantalla 2.4, «Fuentes»)», generadas desde la trazabilidad (revisión clínica de JUA-16, bloque de fuentes). |

## 7. Historial

### [0.4.4] — Fuentes (28-12-2026, revisión clínica de JUA-16)

- LUT-08 nombra el ensayo con parejas de 2017 (D-07) y nueva sección «Referencias (pantalla 2.4)».

### [0.4.3] — Coherencia con «Antes de la regla» (28-12-2026)

- LUT-05: el trastorno disfórico premenstrual ya no se presenta como la forma más intensa del síndrome premenstrual, igual que SPM-03 de «Antes de la regla» v0.8.3 (revisión clínica de JUA-16, PR-22).

### [0.4.2] — Revisión clínica, resto de la pantalla (28-12-2026)

- LUT-03 a LUT-07, según D-06. LUT-00 a LUT-02, aceptados sin cambios.

### [0.4.1] — Ayuda urgente (28-12-2026, revisión clínica de JUA-16)

- DER-02: se dirige desde el principio a quien lo sufre (tu pareja, tú u otra persona), dice cuándo es el 112 y que el 024 y el 016 no lo sustituyen; igual que DER-02 de «Antes de la regla» v0.8.2.
- DER-01: «Si aparece algo grave y repentino… no esperes a la consulta: urgencias o el 112, sea cual sea el momento del ciclo».
- El resto de la revisión de esta pantalla se aplicará en su propio bloque. La v0.4.0 (A11 del paquete v2) se conserva sin cambios.

### [0.4.0] — 11-11-2026

- LUT-07: «cómo os repartís lo que compartís, sean tareas, planes o tiempo», para que sirva también si no vivís juntos (D-11 de la pantalla «Antes de la regla»).
- DER-01 y DER-02 no cambian.

### [0.3.0] — 11-11-2026

- LUT-07: preguntar si prefiere compañía, espacio o ayuda con algo concreto, sin forzar la conversación; la pregunta «¿Hay algo que te venga bien?» pasa a «¿Te apetece compañía, prefieres estar a tu aire o te echo una mano con algo?». Misma redacción que SPM-07 de la pantalla «Antes de la regla» v0.7.0 (D-10).
- DER-01 y DER-02 no cambian.

### [0.2.0] — 11-11-2026

- LUT-04 añade quién calcula los cambios de fase (CON-032) y nombra «la rueda del ciclo».
- «Mujeres» en lugar de «personas» en las afirmaciones generales (D-07 de la pantalla SPM/TDPM).
- LUT-05 sin las siglas SPM y TDPM, y enlace a la pantalla con su nuevo título, «Antes de la regla».
- LUT-06: «La evidencia científica» en lugar de «La investigación».
- LUT-07: la pareja puede ayudar escuchando, preguntando y pensando juntos qué le vendría bien (igual que SPM-05).
- DER-01 y DER-02 no cambian.

### [0.1.0] — Enmienda del 10-11-2026

- Las referencias pasan a la pantalla SPM/TDPM v0.5.0 y a las tarjetas de la fase lútea v0.2.0. DER-01 y DER-02 no cambiaron en la v0.5.0. **El texto que se muestra no cambia**, por eso la pantalla conserva la versión.
- El estereotipo de LUT-06 se explica ahora también en SPM-05 y en la tarjeta «Qué no asumir» (D-05; D-06 de la pantalla SPM/TDPM).

### [0.1.0] — 06-11-2026

- Primera versión, a partir del cierre de la investigación de la fase lútea de JUA-36.
- Bloques LUT-00 a LUT-08, DER-01 y DER-02.
- Cinco decisiones abiertas.
- 06-11-2026: D-01 a D-05 resueltas; LUT-05 enlaza la pantalla SPM/TDPM y LUT-06 explica por qué el estereotipo parece cierto.

## Referencias (pantalla 2.4, «Fuentes»)

Generadas el 28-12-2026 a partir de la trazabilidad de esta pantalla: cada bloque, sus afirmaciones auditadas en la investigación de la fase ([`docs/research/fases/`](../research/fases/)) y sus fuentes, con la referencia completa de la ficha. Se añaden a mano las guías de JUA-10 y los recursos de ayuda que citan el bloque «Fuentes» y los mensajes de derivación. La pantalla 2.4 las muestra como texto, con el enlace opcional y un aviso antes de salir de la app (mapa de pantallas). Revisión clínica de JUA-16: «referencias completas y enlaces; comprobar la correspondencia de cada cifra».

1. Rael B, Alfaro-Magallanes VM, Romero-Parra N, Castro EA, Cupeiro R, Janse de Jonge XAK, Wehrwein EA, Peinado AB. Menstrual cycle phases influence on cardiorespiratory response to exercise in endurance-trained females. *Int J Environ Res Public Health* 2021;18(3):860 · PMC7908534. <https://pmc.ncbi.nlm.nih.gov/articles/PMC7908534/> *(FS-12)*
2. Taylor MY, Osborne JO, Topranin VM, et al. Menstrual cycle phase has no influence on performance-determining variables in endurance-trained athletes: the FENDURA project. *Med Sci Sports Exerc* 2024;56(9):1595–605. DOI 10.1249/MSS.0000000000003447. <https://doi.org/10.1249/MSS.0000000000003447> *(FS-14)*
3. Reed BG, Carr BR. The normal menstrual cycle and the control of ovulation. En: Feingold KR, et al., eds. *Endotext*. MDText.com; actualizado el 05-08-2018. *(LS-01)*
4. Jain V, Chodankar RR, Maybin JA, Critchley HOD. Uterine bleeding: how understanding endometrial physiology underpins menstrual health. *Nat Rev Endocrinol* 2022;18(5):290–308. DOI 10.1038/s41574-021-00629-4 · PMC9098793. <https://doi.org/10.1038/s41574-021-00629-4> *(LS-02)*
5. Critchley HOD, Maybin JA, Armstrong GM, Williams ARW. Physiology of the endometrium and regulation of menstruation. *Physiol Rev* 2020;100(3):1149–79. DOI 10.1152/physrev.00031.2019 · PMID 32031903. <https://doi.org/10.1152/physrev.00031.2019> *(LS-03)*
6. Najmabadi S, Schliep KC, Simonsen SE, et al. Menstrual bleeding, cycle length, and follicular and luteal phase lengths in women without known subfertility: a pooled analysis of three cohorts. *Paediatr Perinat Epidemiol* 2020;34(3):318–27. DOI 10.1111/ppe.12644 · PMC8495765. <https://doi.org/10.1111/ppe.12644> *(LS-04)*
7. Bull JR, Rowland SP, Scherwitzl EB, et al. Real-world menstrual cycle characteristics of more than 600,000 menstrual cycles. *npj Digit Med* 2019;2:83. DOI 10.1038/s41746-019-0152-7. <https://doi.org/10.1038/s41746-019-0152-7> *(LS-05)*
8. Soumpasis I, Grace B, Johnson S. Real-life insights on menstrual cycles and ovulation using big data. *Hum Reprod Open* 2020;2020(2):hoaa011 · PMC7164578. <https://pmc.ncbi.nlm.nih.gov/articles/PMC7164578/> *(LS-06)*
9. Henry S, et al. *Hum Reprod* 2024;39(11):2565–74. DOI 10.1093/humrep/deae215 · PMC11532606. <https://doi.org/10.1093/humrep/deae215> *(LS-07)*
10. Practice Committees of ASRM and SREI. Diagnosis and treatment of luteal phase deficiency: a Committee Opinion. *Fertil Steril* 2026. DOI 10.1016/j.fertnstert.2026.06.014. <https://doi.org/10.1016/j.fertnstert.2026.06.014> *(LS-08)*
11. Johnson S, Marriott L, Zinaman M. Can apps and calendar methods predict ovulation with accuracy? *Curr Med Res Opin* 2018;34(9):1587–94. DOI 10.1080/03007995.2018.1475348 · PMID 29749274. <https://doi.org/10.1080/03007995.2018.1475348> *(LS-09)*
12. Prior JC, Naess M, Langhammer A, Forsmo S. Ovulation prevalence in women with spontaneous normal-length menstrual cycles: a population-based cohort from HUNT3, Norway. *PLoS One* 2015;10(8):e0134473 · PMC4546331. <https://pmc.ncbi.nlm.nih.gov/articles/PMC4546331/> *(LS-10)*
13. Pierson E, Althoff T, Thomas D, Hillard P, Leskovec J. Daily, weekly, seasonal and menstrual cycles in women's mood, behaviour and vital signs. *Nat Hum Behav* 2021;5:716–25. DOI 10.1038/s41562-020-01046-9. <https://doi.org/10.1038/s41562-020-01046-9> *(LS-12)*
14. Romans SE, Kreindler D, Asllani E, Einstein G, et al. Mood and the menstrual cycle. *Psychother Psychosom* 2013;82(1):53–60. DOI 10.1159/000339370. <https://doi.org/10.1159/000339370> *(LS-13)*
15. Kiesner J, Mendle J, Eisenlohr-Moul TA, Pastore M. Cyclical symptom change across the menstrual cycle. *Clin Psychol Sci* 2016;4(5):882–94. DOI 10.1177/2167702616635031. <https://doi.org/10.1177/2167702616635031> *(LS-14)*
16. Kiesner J, Eisenlohr-Moul T, Vidotto G. Affective risk associated with menstrual cycle symptom change. *Front Glob Womens Health* 2022;3:896924 · PMC9353132. <https://pmc.ncbi.nlm.nih.gov/articles/PMC9353132/> *(LS-14)*
17. Doornweerd AM, Gerritsen L. 28 days later: a prospective daily study on psychological well-being across the menstrual cycle and the effects of hormones and oral contraceptives. *Psychol Med* 2025;55:e107 · PMC12017372. <https://pmc.ncbi.nlm.nih.gov/articles/PMC12017372/> *(LS-15)*
18. Jang D, Zhang J, Elfenbein HA. Menstrual cycle effects on cognitive performance: a meta-analysis. *PLoS One* 2025;20(3):e0318576 · PMC11913300. <https://pmc.ncbi.nlm.nih.gov/articles/PMC11913300/> *(LS-16)*
19. Johnston-Robledo I, Chrisler JC. The menstrual mark: menstruation as social stigma. En: Bobel C, et al., eds. *The Palgrave Handbook of Critical Menstruation Studies*. Palgrave Macmillan; 2020. cap. 17. DOI 10.1007/978-981-15-0614-7_17. <https://doi.org/10.1007/978-981-15-0614-7_17> *(LS-18)*
20. Holst AS, Jacques-Aviñó C, Berenguera A, et al., Medina-Perucha L. Experiences of menstrual inequity and menstrual health among women and people who menstruate in the Barcelona area (Spain): a qualitative study. *Reprod Health* 2022;19(1):45. DOI 10.1186/s12978-022-01354-5 · PMC8857732. <https://doi.org/10.1186/s12978-022-01354-5> *(LS-19)*
21. Ussher JM, Perz J. Evaluation of the relative efficacy of a couple cognitive-behaviour therapy (CBT) for Premenstrual Disorders (PMDs), in comparison to one-to-one CBT and a wait list control: a randomized controlled trial. *PLoS One* 2017;12(4):e0175068. DOI 10.1371/journal.pone.0175068 · PMC5395168. <https://doi.org/10.1371/journal.pone.0175068> *(LS-22)*
22. McNulty KL, Elliott-Sale KJ, Dolan E, et al. The effects of menstrual cycle phase on exercise performance in eumenorrheic women: a systematic review and meta-analysis. *Sports Med* 2020;50(10):1813–27 · PMC7497427. <https://pmc.ncbi.nlm.nih.gov/articles/PMC7497427/> *(S-16)*
23. NICE Clinical Knowledge Summaries. *Premenstrual syndrome*, revisado en 09-2024. <https://cks.nice.org.uk/topics/premenstrual-syndrome/> *(JUA-10)*
24. American College of Obstetricians and Gynecologists. *Management of Premenstrual Disorders*. Clinical Practice Guideline No. 7, 12-2023. <https://www.acog.org/clinical/clinical-guidance/clinical-practice-guideline/articles/2023/12/management-of-premenstrual-disorders> *(JUA-10)*
25. American College of Obstetricians and Gynecologists. *Premenstrual Syndrome (PMS)*, FAQ057, revisado en 11-2025. <https://www.acog.org/womens-health/faqs/premenstrual-syndrome> *(JUA-10)*
26. Ministerio de Sanidad. *024. Línea de atención a la conducta suicida*. <https://www.sanidad.gob.es/linea024/home.htm> *(DER-02)*
27. Resolución de 4 de junio de 2026 que modifica la atribución del número 024. BOE-A-2026-13201. <https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-13201> *(DER-02)*
28. Comisión Europea. *112 — the EU's emergency phone number*. <https://digital-strategy.ec.europa.eu/en/policies/112> *(DER-02)*
29. Ministerio de Igualdad. *Teléfono 016, 016 online y WhatsApp*. <https://violenciagenero.igualdad.gob.es/informacion-3/recursos/telefono016/> *(DER-02)*
30. La Moncloa. *Teléfono 016: ¿qué es y cómo funciona?*, 2026. <https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/igualdad/paginas/2026/telefono-016-que-es.aspx> *(DER-02)*
