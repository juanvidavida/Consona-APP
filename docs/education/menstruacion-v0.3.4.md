# Consona — Pantalla educativa «La menstruación» v0.3.4

**Estado:** Borrador para revisión de producto. Aplica la revisión clínica del paquete v2 de JUA-16 ([`docs/review/jua-16-v2/`](../review/jua-16-v2/)): la ayuda urgente y profesional (DER-01 y DER-02) y el resto de los bloques de la pantalla, decisiones de producto del 28-12-2026. La v0.3.1 es el artefacto A8 y se conserva sin cambios; la v0.3.0, en el paquete v1.
**Issue:** JUA-36. Sirve como artículo de «Comprender» (pantalla 2.3, JUA-31).
**Base de investigación:** [`docs/research/fases/menstruacion/`](../research/fases/menstruacion/). Toda afirmación sale de la redacción segura de su cierre (`04-cierre.md`).
**Idioma:** español (España).
**No habilita:** registros, persistencia, observaciones de pareja, inferencias, analítica, telemetría ni piloto.

> Este documento fija el texto exacto que se mostrará. Cualquier cambio de redacción, orden o mensaje de derivación exige una nueva versión y una nueva revisión clínica de lo modificado.

## 1. Público y tono

**Quién lee:** la persona que acompaña, es decir, la pareja de la persona que menstrúa. Los mensajes de seguridad también deben servir si quien lee es la persona que menstrúa.

**Para qué:** entender qué es la menstruación y qué no dice, para acompañar en consonancia sin interpretar, anticipar ni explicar a la otra persona.

Se aplican las reglas de tono T-01 a T-04 de la pantalla SPM/TDPM (`spm-tdpm-v0.8.1.md`):

- **T-01:** educativo, no paternalista.
- **T-02:** la pareja es la autoridad sobre su propia experiencia.
- **T-03:** preguntar en lugar de suponer.
- **T-04:** lo general habla de «personas»; lo individual, de «tu pareja».

Y las reglas de sesgo SG-01 a SG-07 de `03-sesgo-genero.md`.

## 2. Ubicación

| ID | Regla |
|---|---|
| U-01 | Es un artículo de «Comprender» (pantalla 2.3), en el índice de «El cuerpo en cada fase». |
| U-02 | El enlace es siempre visible y tiene el mismo texto para todas las personas. No aparece, cambia ni se destaca según la fase estimada, la fecha o cualquier dato local. |
| U-03 | La home no enlaza directamente a esta pantalla ni muestra avisos que remitan a ella. |
| U-04 | Se puede volver al índice de «Comprender» con un control visible y accesible para lector de pantalla. |

### Coherencia con las tarjetas de la home

Las tarjetas de la menstruación (`home-cards-menstruation-v0.4.0.md`, JUA-23) resumen esta pantalla. Cualquier cambio en una de las dos se revisa contra la otra antes de publicarse.

## 3. Reglas de la pantalla

| ID | Regla |
|---|---|
| R-01 | El contenido es estático e idéntico para todas las personas. No depende de fechas, fase estimada, registros, consentimiento ni ningún dato. |
| R-02 | La pantalla no pide, muestra ni conserva datos. |
| R-03 | Abrir la pantalla, desplazarse o pulsar un número de ayuda no genera eventos, analítica, telemetría ni comunicación con ningún servidor. |
| R-04 | El mensaje de ayuda urgente (DER-02) aparece en la primera vista, sin desplazarse ni desplegar nada. |
| R-05 | Los números de teléfono se muestran como texto legible; un enlace `tel:` es opcional. |
| R-06 | Sin iconos, colores ni ilustraciones que asocien la menstruación con suciedad, vergüenza, riesgo, gravedad, sexualidad o disponibilidad. |
| R-07 | Sin indicador de «leído», progreso ni rachas (JUA-31). |

## 4. Texto de la pantalla

Los identificadores no se muestran en la interfaz.

### MEN-00 · Título

**La menstruación**

### MEN-01 · Nota fija

> Consona ofrece educación general. No diagnostica ni sustituye la atención profesional.

### DER-02 · Ayuda urgente (ver sección 5)

### MEN-02 · Qué es

El útero tiene un revestimiento interno que, en cada ciclo, se prepara por si hubiera un embarazo. Si no lo hay, bajan las hormonas que lo mantenían y se desprende su capa más superficial: eso es la menstruación. La capa más profunda se queda y regenera el revestimiento en pocos días, sin dejar cicatriz. Esto describe un ciclo típico, con ovulación. También hay sangrado en ciclos sin ovulación.

Es un proceso que el cuerpo repite ciclo tras ciclo. Su primer día marca el inicio de un nuevo ciclo, y por eso Consona cuenta los días a partir de él.

### MEN-03 · Cuánto dura

Suele durar unos 5 días, aunque cambia de una mujer a otra y de un ciclo a otro. En los primeros días, el flujo suele ser mayor.

### MEN-03b · Lo que ves en Consona

En la rueda del ciclo, la menstruación empieza el día en que tu pareja registra que le ha venido la regla; una fecha prevista no basta. Dura lo que ella haya indicado o, si no lo ha indicado, 5 días como referencia general. Es la duración con la que se dibuja, no la de su sangrado en este ciclo. Ese día empieza también un ciclo nuevo y la rueda vuelve al principio.

Los días en que la rueda pasa de una fase a otra los calcula Consona a partir de las fechas. Son una estimación, no el momento en que cambia el cuerpo.

### MEN-04 · El dolor

El dolor menstrual es muy frecuente: en España, según la Encuesta de Anticoncepción de 2024 de la Sociedad Española de Contracepción, más de siete de cada diez mujeres de 15 a 49 años dicen tener dolor con la regla, y casi la mitad necesita medicación para aliviarlo. Se debe sobre todo a unas sustancias, las prostaglandinas, que hacen que el útero se contraiga con fuerza, y suele ser mayor los primeros días. Algunas mujeres notan además cansancio u otras molestias; otras no notan nada.

Que sea frecuente no significa que haya que aguantarlo. Un dolor que impide hacer vida normal, que cambia o que va a más merece consultarse, porque puede tener causas que se pueden tratar, como la endometriosis. Durante mucho tiempo este dolor se ha tratado como algo normal, también en las consultas, y eso ha retrasado diagnósticos durante años.

### MEN-05 · Lo que la menstruación no dice

No se han demostrado cambios consistentes en la concentración o el razonamiento durante la menstruación que permitan predecir cómo rendirá una mujer concreta.

El ánimo puede variar a lo largo del ciclo, pero en promedio varía poco. En los estudios, el ánimo se relacionaba más con la salud, el estrés y el apoyo que con la fase, aunque cada mujer es distinta. Una media no dice cómo está tu pareja hoy. Atribuir un enfado o un mal día a la regla es un estereotipo, y resta valor a lo que ella dice o siente. Lo explicamos en «Antes de la regla».

### MEN-06 · Lo que no se suele contar

Muchas mujeres siguen con su día a día con dolor sin decir por qué. Según la misma encuesta, en España una de cada cuatro mujeres de 15 a 49 años ha sentido alguna vez que necesitaba faltar al trabajo, a clase o a otra actividad por el dolor o el sangrado de la regla, pero solo una de cada siete lo ha hecho. La mitad cree que faltar por ese motivo puede traerle consecuencias en el trabajo.

En España, la ley reconoce desde 2023 la salud menstrual como parte de la salud sexual y reproductiva y prevé una baja cuando la menstruación es incapacitante por una enfermedad diagnosticada.

### MEN-07 · Acompañar en consonancia

Tu pareja es quien sabe cómo está. Tu papel no es interpretar su ciclo, sino preguntar, escuchar y hacer tu parte.

Algunas preguntas que dejan espacio:
- «¿Hay algo que te venga bien hoy?»
- «¿Prefieres que todo siga como siempre?»

Hay cosas que dependen de ti: hacer tu parte en lo que compartís sin esperar a que te lo pidan y ajustar los planes según lo que te diga. Hablar de la regla con la misma naturalidad que de cualquier otra cosa, sin bromas ni comentarios, también es hacer tu parte. Si a tu pareja le preocupa su dolor, tomárselo en serio también es acompañar.

### DER-01 · Cuándo puede ayudar un profesional (ver sección 5)

### MEN-08 · Fuentes

Esta información se basa en revisiones científicas sobre la fisiología del endometrio (2020 y 2022), metaanálisis sobre el dolor menstrual (2019) y sobre el ciclo y las capacidades cognitivas (2025), la Encuesta de Anticoncepción en España de la Sociedad Española de Contracepción (2024), estudios españoles con estudiantes universitarias (2018 y 2020), un estudio cualitativo realizado en Barcelona (2022), guías del Colegio Americano de Obstetras y Ginecólogos y de la Sociedad de Obstetras y Ginecólogos de Canadá, y la Ley Orgánica 1/2023. Las referencias completas están disponibles en «Fuentes».

## 5. Mensajes de derivación

Estáticos y siempre visibles en la posición indicada. No se activan por fechas, fase ni registros.

### DER-01 · Cuándo puede ayudar un profesional

**Posición:** después de MEN-07.

> **Cuándo puede ayudar un profesional**
> Si el dolor le impide hacer vida normal, si cambia o va a más, si el sangrado dura más de una semana, es tan abundante que dificulta el día a día o aparece entre reglas, un profesional sanitario puede valorarlo. El centro de salud es un buen punto de partida.
> La decisión de consultar es suya. Lo que puedes hacer es ofrecerle tu apoyo o tu compañía, si los quiere.
> Si aparece algo grave y repentino, como un dolor muy fuerte, un desmayo o falta de aire, no esperes a la consulta: urgencias o el **112**, sea cual sea el momento del ciclo.

Fuentes: ACOG CPG No. 11 y FAQ de dolor menstrual (cierre de JUA-10); FAQ de ACOG sobre sangrado uterino anormal (`jua-10/13`). El sangrado entre reglas es uno de los parámetros de sangrado anormal de FIGO (S-01, S-03).

### DER-02 · Ayuda urgente

**Posición:** después de MEN-01, en la primera vista.

> **Si hay un sangrado muy abundante o un malestar grave**
> Si hay un desmayo o sensación de desmayo, falta de aire, dolor en el pecho o un malestar muy intenso, llama al **112**, sin esperar.
> Si el sangrado empapa una o más compresas o tampones cada hora durante más de dos horas seguidas, aunque no haya otros síntomas, hace falta una valoración urgente: acude a urgencias.

Fuente: criterio público de ACOG (`jua-10/13`, consenso clínico), formulado para compresas y tampones; revisión clínica de JUA-16 (D-06): los síntomas graves no esperan a las dos horas, y el sangrado muy abundante y persistente necesita una valoración urgente aunque no haya otros síntomas. *(v0.3.2)* Sin la copa ni la ropa interior absorbente, que eran una adaptación editorial sin validar (D-05).

## 6. Trazabilidad

| Bloque | Afirmaciones | Base |
|---|---|---|
| MEN-02 | Fisiología, desencadenante, reparación y día 1 del ciclo | ME-A01 a ME-A04 |
| MEN-03 | Duración típica y flujo de los primeros días | ME-A05, ME-A06 |
| MEN-03b | Inicio confirmado, duración declarada o de 5 días, inicio de un ciclo nuevo; límites entre fases calculados por el motor | Especificación del panel v1.1.2: ME-01, ME-04, DA-06, RU-05; motor de estimación CON-032 (ADR-001 C9); M-02 de JUA-23 |
| MEN-04 | Prevalencia y necesidad de medicación en España, mecanismo, momento del dolor, otras molestias, cuándo consultar y normalización, también en las consultas españolas | ME-A09, ME-A10 (S-26), ME-A12, ME-A16, ME-A19 (S-27) |
| MEN-05 | Sin cambios consistentes que permitan predecir el rendimiento; variación pequeña del ánimo, asociada en los estudios más a la salud, el estrés y el apoyo; estereotipo sin su imagen, con remisión a «Antes de la regla» (D-07) | ME-A13, ME-A15, ME-A17 (S-13, S-21) |
| MEN-06 | Seguir con dolor sin decirlo; necesidad de faltar frente a faltar de hecho y temor a consecuencias laborales en España; marco legal español | ME-A11 (S-11, S-26); ME-A20 |
| MEN-07 | Papel de la pareja | ME-A18, ME-A19; SG-06 |
| DER-01 | Criterios de consulta; lo grave y repentino, a urgencias o al 112 | Cierre de JUA-10 (auditoría 06); `jua-10/13`; revisión clínica de JUA-16 |
| DER-02 | Criterio de urgencia: síntomas graves al 112; sangrado muy abundante y persistente, a urgencias | `jua-10/13` (ACOG); revisión clínica de JUA-16 (D-06) |

## 7. Decisiones

| ID | Decisión | Propuesta |
|---|---|---|
| D-01 | MEN-04 da una cifra de prevalencia («más de siete de cada diez»), ahora de población general española (S-26) y no solo de mujeres jóvenes. Puede leerse como «lo normal es que le duela». | **Confirmada en la revisión clínica (28-12-2026), con la fuente en el texto** (PR-16; D-07). **Resuelta (06-11-2026):** se mantiene la cifra. Se pide igualmente valoración en la revisión clínica. |
| D-02 | MEN-06 citaba un estudio de los Países Bajos porque no había un dato español equivalente. | **Resuelta (06-11-2026):** confirmada la sustitución por los datos españoles de la encuesta de la SEC de 2024 (S-26). |
| D-03 | MEN-04 alude a los diagnósticos retrasados sin nombrar la endometriosis. | **Cambiada (28-12-2026, revisión clínica, PR-16):** se nombra como ejemplo de causa tratable, sin diagnosticar (D-07). *Antes (06-11-2026):* no se nombra la endometriosis. La revisión clínica puede valorar si nombrarla ayuda a reconocer el problema. |
| D-04 | MEN-07 pide «no hacer bromas sobre la regla». Es una instrucción directa, y T-01 evita el tono de sermón. | **Resuelta (06-11-2026):** se plantea en positivo: «Hablar de la regla con la misma naturalidad que de cualquier otra cosa, sin bromas ni comentarios, también es hacer tu parte». Validar el tono con usuarios del piloto (P-05 del cierre). |
| D-05 | *Cambiada en la v0.3.2 (D-06).* DER-02 habla de «compresas o tampones». Hay otros productos (copa, ropa interior absorbente) con los que el criterio de ACOG no se puede aplicar igual. | **Resuelta (06-11-2026):** DER-02 incluye la copa y la ropa interior absorbente. La equivalencia es una adaptación editorial del criterio de ACOG, que solo habla de compresas y tampones; se apoya en que el NHS incluye la copa en su definición de sangrado abundante (revisado el 19-09-2024). La revisión clínica debe validarla. |

| D-06 | La revisión clínica pide no exigir las dos horas si hay desmayo, falta de aire, dolor en el pecho o un deterioro importante; que el sangrado muy abundante y persistente se valore con urgencia aunque no haya esos síntomas; y no equiparar la copa y las prendas sin validación. | **Decidida (28-12-2026):** DER-02 separa las dos situaciones (112 sin esperar ante los síntomas graves; urgencias ante el sangrado muy abundante y persistente) y queda solo con compresas y tampones, como el criterio de ACOG. DER-01 añade que lo grave y repentino no espera a la consulta, sea cual sea el momento del ciclo. |

| D-07 | Revisión clínica de JUA-16, resto de la pantalla (MEN-02, MEN-03b, MEN-04, MEN-05, MEN-06). | **Decidida (28-12-2026):** MEN-02 aclara que describe un ciclo típico con ovulación y que también hay sangrado sin ovulación; MEN-03b dice «registra» y que la duración dibujada no es la del sangrado real; MEN-04 nombra la fuente y la endometriosis como ejemplo; MEN-05 sin absolutos sobre la cognición ni comparaciones causales, y el estereotipo sin su imagen (la explicación completa queda en SPM-05 de «Antes de la regla»); MEN-06, con la fuente (denominadores comprobados con S-26: 25,4 %, 14,1 % y 51,2 %). Lo legal no es materia clínica y se mantiene. Las fuentes completas (MEN-08) se revisan en un bloque aparte. |

| D-08 | Verificación de cifras y fuentes (revisión clínica de JUA-16, MEN-08). | **Decidida (28-12-2026):** todas las cifras de MEN-04 y MEN-06 comprobadas contra el texto completo de la encuesta de la SEC 2024: 73,1 % (100 − 24,7 % sin dolor − 2,2 % sin respuesta), 46,3 % (26,8 % + 19,5 %), 25,4 %, 14,1 % y 51,2 %, todas sobre el total de mujeres de 15 a 49 años (la del 25,4 % incluye a un 36,6 % sin trabajo ni estudios a los que faltar). Sin cambios en el texto. Referencias completas, con enlace, en la sección final «Referencias (pantalla 2.4, «Fuentes»)», generadas desde la trazabilidad (revisión clínica de JUA-16, bloque de fuentes). |

## 8. Historial

### [0.3.4] — Cifras y fuentes (28-12-2026, revisión clínica de JUA-16)

- Cifras comprobadas (D-08) y nueva sección «Referencias (pantalla 2.4)». Sin cambios en el texto.

### [0.3.3] — Revisión clínica, resto de la pantalla (28-12-2026)

- MEN-02, MEN-03b, MEN-04, MEN-05 y MEN-06, según D-07. MEN-00, MEN-01 y MEN-07, aceptados sin cambios.

### [0.3.2] — Ayuda urgente (28-12-2026, revisión clínica de JUA-16)

- DER-02: dos situaciones separadas, sin la copa ni la ropa interior absorbente (D-06).
- DER-01: «Si aparece algo grave y repentino… no esperes a la consulta: urgencias o el 112, sea cual sea el momento del ciclo».
- El resto de la revisión de esta pantalla se aplicará en su propio bloque. La v0.3.1 (A8 del paquete v2) se conserva sin cambios.

### [0.3.1] — Erratas (25-11-2026)

- MEN-06: «Muchas mujeres siguen con su día a día con dolor sin decir por qué», en lugar de «Mucha gente» (D-07 de la pantalla «Antes de la regla»).
- MEN-08: sin las siglas ACOG y SOGC, como en SPM-08.
- DER-01 y DER-02 no cambian.
- La v0.3.0 se conserva sin cambios: es el artefacto del paquete de JUA-16 que está en revisión.

### [0.3.0] — 11-11-2026

- MEN-07: «hacer tu parte en lo que compartís» en lugar de «ocuparte de tu parte en casa», para que sirva también si no vivís juntos (D-11 de la pantalla «Antes de la regla»).
- DER-01 y DER-02 no cambian.

### [0.2.0] — 11-11-2026

- Nuevo bloque MEN-03b «Lo que ves en Consona»: cómo dibuja la rueda del ciclo la menstruación y quién calcula los cambios de fase (CON-032). El uso del dato declarado pasa de MEN-03 a este bloque.
- «Mujeres» en lugar de «personas» en las afirmaciones generales (D-07 de la pantalla SPM/TDPM).
- MEN-05: «La evidencia científica» en lugar de «La investigación».

### [0.1.0] — 05-11-2026

- Primera versión, a partir del cierre de la investigación de JUA-36.
- Bloques MEN-00 a MEN-08, DER-01 y DER-02.
- Cinco decisiones abiertas.
- 06-11-2026: decisiones D-01 a D-05 resueltas. DER-02 incluye la copa y la ropa interior absorbente. MEN-07 plantea en positivo lo de las bromas (D-04).
- 06-11-2026: MEN-04 y MEN-06 pasan a datos de población general española (encuesta de la SEC de 2024); el dato de los Países Bajos sale de la pantalla (D-02).
- 06-11-2026: MEN-05 incorpora los estudios de registro diario en población general (Romans 2013; Kiesner 2016 y 2022).
- 05-11-2026: fisiología y estigma reforzados con Critchley et al. 2020 y Johnston-Robledo y Chrisler, verificados en texto completo. Se añade «sin dejar cicatriz» en MEN-02.

## Referencias (pantalla 2.4, «Fuentes»)

Generadas el 28-12-2026 a partir de la trazabilidad de esta pantalla: cada bloque, sus afirmaciones auditadas en la investigación de la fase ([`docs/research/fases/`](../research/fases/)) y sus fuentes, con la referencia completa de la ficha. Se añaden a mano las guías de JUA-10 y los recursos de ayuda que citan el bloque «Fuentes» y los mensajes de derivación. La pantalla 2.4 las muestra como texto, con el enlace opcional y un aviso antes de salir de la app (mapa de pantallas). Revisión clínica de JUA-16: «referencias completas y enlaces; comprobar la correspondencia de cada cifra».

1. Jain V, Chodankar RR, Maybin JA, Critchley HOD. Uterine bleeding: how understanding endometrial physiology underpins menstrual health. *Nat Rev Endocrinol* 2022;18(5):290–308. DOI 10.1038/s41574-021-00629-4 · PMC9098793. <https://doi.org/10.1038/s41574-021-00629-4> *(S-01)*
2. Critchley HOD, Maybin JA, Armstrong GM, Williams ARW. Physiology of the endometrium and regulation of menstruation. *Physiol Rev* 2020;100(3):1149–79. DOI 10.1152/physrev.00031.2019 · PMID 32031903. <https://doi.org/10.1152/physrev.00031.2019> *(S-02)*
3. Munro MG, Critchley HOD, Fraser IS; FIGO Menstrual Disorders Committee. The two FIGO systems for normal and abnormal uterine bleeding symptoms… *Int J Gynaecol Obstet* 2018;143(3):393–408. DOI 10.1002/ijgo.12666. <https://doi.org/10.1002/ijgo.12666> *(S-03)*
4. Bull JR, Rowland SP, Scherwitzl EB, et al. Real-world menstrual cycle characteristics of more than 600,000 menstrual cycles. *npj Digit Med* 2019;2:83. DOI 10.1038/s41746-019-0152-7. <https://doi.org/10.1038/s41746-019-0152-7> *(S-04)*
5. Najmabadi S, Schliep KC, Simonsen SE, et al. Menstrual bleeding, cycle length, and follicular and luteal phase lengths in women without known subfertility: a pooled analysis of three cohorts. *Paediatr Perinat Epidemiol* 2020;34(3):318–27. DOI 10.1111/ppe.12644 · PMC8495765. <https://doi.org/10.1111/ppe.12644> *(S-05)*
6. Haynes PJ, Hodgson H, Anderson AB, Turnbull AC. Measurement of menstrual blood loss in patients complaining of menorrhagia. *Br J Obstet Gynaecol* 1977;84(10):763–8. DOI 10.1111/j.1471-0528.1977.tb12490.x. <https://doi.org/10.1111/j.1471-0528.1977.tb12490.x> *(S-06)*
7. Guimarães I, Póvoa AM. Primary dysmenorrhea: assessment and treatment. *Rev Bras Ginecol Obstet* 2020;42(8):501–7. DOI 10.1055/s-0040-1712131 · PMC10309238. <https://doi.org/10.1055/s-0040-1712131> *(S-07)*
8. Armour M, Parry K, Manohar N, Holmes K, Ferfolja T, Curry C, MacMillan F, Smith CA. The prevalence and academic impact of dysmenorrhea in 21,573 young women: a systematic review and meta-analysis. *J Womens Health* 2019;28(8):1161–71. DOI 10.1089/jwh.2018.7615 · PMID 31170024. <https://doi.org/10.1089/jwh.2018.7615> *(S-08)*
9. Fernández-Martínez E, Onieva-Zafra MD, Parra-Fernández ML. Lifestyle and prevalence of dysmenorrhea among Spanish female university students. *PLoS One* 2018;13(8):e0201894 · PMC6086430. <https://pmc.ncbi.nlm.nih.gov/articles/PMC6086430/> *(S-09)*
10. Abreu-Sánchez A, Ruiz-Castillo J, Onieva-Zafra MD, Parra-Fernández ML, Fernández-Martínez E. Interference and impact of dysmenorrhea on the life of Spanish nursing students. *Int J Environ Res Public Health* 2020;17(18):6473 · PMC7559731. <https://pmc.ncbi.nlm.nih.gov/articles/PMC7559731/> *(S-10)*
11. Schoep ME, Adang EMM, Maas JWM, De Bie B, Aarts JWM, Nieboer TE. Productivity loss due to menstruation-related symptoms: a nationwide cross-sectional survey among 32 748 women. *BMJ Open* 2019;9(6):e026186 · PMC6597634. <https://pmc.ncbi.nlm.nih.gov/articles/PMC6597634/> *(S-11)*
12. Holst AS, Jacques-Aviñó C, Berenguera A, et al., Medina-Perucha L. Experiences of menstrual inequity and menstrual health among women and people who menstruate in the Barcelona area (Spain): a qualitative study. *Reprod Health* 2022;19(1):45. DOI 10.1186/s12978-022-01354-5 · PMC8857732. <https://doi.org/10.1186/s12978-022-01354-5> *(S-13)*
13. Jang D, Zhang J, Elfenbein HA. Menstrual cycle effects on cognitive performance: a meta-analysis. *PLoS One* 2025;20(3):e0318576 · PMC11913300. <https://pmc.ncbi.nlm.nih.gov/articles/PMC11913300/> *(S-15)*
14. Pierson E, Althoff T, Thomas D, Hillard P, Leskovec J. Daily, weekly, seasonal and menstrual cycles in women's mood, behaviour and vital signs. *Nat Hum Behav* 2021;5:716–25. DOI 10.1038/s41562-020-01046-9. <https://doi.org/10.1038/s41562-020-01046-9> *(S-17)*
15. Samulowitz A, Gremyr I, Eriksson E, Hensing G. «Brave men» and «emotional women»: a theory-guided literature review on gender bias in health care and gendered norms towards patients with chronic pain. *Pain Res Manag* 2018;2018:6358624 · PMC5845507. <https://pmc.ncbi.nlm.nih.gov/articles/PMC5845507/> *(S-18)*
16. Schick M, Germeyer A, Böttcher B, et al. Partners matter: the psychosocial well-being of couples when dealing with endometriosis. *Health Qual Life Outcomes* 2022;20(1):86 · PMC9148469. <https://pmc.ncbi.nlm.nih.gov/articles/PMC9148469/> *(S-19)*
17. Peranovic T, Bentley B. Men and menstruation: a qualitative exploration of beliefs, attitudes and experiences. *Sex Roles* 2017;77:113–24. DOI 10.1007/s11199-016-0701-3. <https://doi.org/10.1007/s11199-016-0701-3> *(S-20)*
18. Johnston-Robledo I, Chrisler JC. The menstrual mark: menstruation as social stigma. En: Bobel C, et al., eds. *The Palgrave Handbook of Critical Menstruation Studies*. Palgrave Macmillan; 2020. cap. 17. DOI 10.1007/978-981-15-0614-7_17. <https://doi.org/10.1007/978-981-15-0614-7_17> *(S-21)*
19. Gresle AS, Martínez-Zamora MA, Flo E, Escarrabill J, Carmona F; grupo ENDOMWAY. Reconociendo la necesidad de abordar las causas subyacentes de la regla incapacitante: una crítica constructiva a la nueva ley de derechos sexuales y reproductivos en España. *Clín Invest Ginecol Obstet* 2023;50:100905. DOI 10.1016/j.gine.2023.100905. <https://doi.org/10.1016/j.gine.2023.100905> *(S-22)*
20. Ley Orgánica 1/2023, de 28 de febrero, por la que se modifica la Ley Orgánica 2/2010. BOE-A-2023-5364. <https://www.boe.es/buscar/act.php?id=BOE-A-2023-5364> *(S-23)*
21. Nnoaham KE, Hummelshoj L, Webster P, et al.; WERF Global Study of Women's Health consortium. Impact of endometriosis on quality of life and work productivity: a multicenter study across ten countries. *Fertil Steril* 2011;96(2):366–73. DOI 10.1016/j.fertnstert.2011.05.090. <https://doi.org/10.1016/j.fertnstert.2011.05.090> *(S-25)*
22. Sociedad Española de Contracepción (SEC) y Fundación Española de Contracepción. *Encuesta de Anticoncepción en España 2024. Hábitos de la población femenina en relación al uso de métodos anticonceptivos.* Observatorio de Salud Sexual y Reproductiva de la SEC; 2024. Trabajo de campo: Sigmados (= S-26 de la menstruación). <https://hosting.sec.es/encuesta/Encuesta_Anticoncepcion_2024.pdf> *(S-26)*
23. Sánchez-López S, Barrington DJ, Poveda-Bautista R, Moll-López S. A mixed method study of menstrual health in Spain: pain, disorders, and the journey for health. *Front Public Health* 2025;13:1517302. DOI 10.3389/fpubh.2025.1517302 · PMID 40071118 · PMC11893987. <https://doi.org/10.3389/fpubh.2025.1517302> *(S-27)*
24. Burnett M. Guideline No. 345: Primary Dysmenorrhea. *J Obstet Gynaecol Can* (SOGC), 2025. <https://www.jogc.com/article/S1701-2163(25)00080-5/fulltext> *(JUA-10)*
25. American College of Obstetricians and Gynecologists. *Diagnosis of Endometriosis*. Clinical Practice Guideline No. 11, 2026. <https://www.acog.org/clinical/clinical-guidance/clinical-practice-guideline/articles/2026/03/diagnosis-of-endometriosis> *(JUA-10)*
26. American College of Obstetricians and Gynecologists. *Painful Periods* (FAQ para pacientes). <https://www.acog.org/womens-health/faqs/painful-periods> *(JUA-10)*
27. American College of Obstetricians and Gynecologists. *Abnormal Uterine Bleeding* (FAQ para pacientes). <https://www.acog.org/womens-health/faqs/abnormal-uterine-bleeding> *(JUA-10)*
28. NHS. *Heavy periods*. <https://www.nhs.uk/conditions/heavy-periods/> *(JUA-10)*
29. National Institute for Health and Care Excellence. *Endometriosis: diagnosis and management* (NG73), actualizada en 11-2024. <https://www.nice.org.uk/guidance/ng73> *(Bibliografía)*
