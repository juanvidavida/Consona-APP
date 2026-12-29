# Consona — Cómo dibuja Consona el ciclo: la rueda y «Cómo funciona» v0.1.3

**Issue:** JUA-16 (paquete v2, decisión de producto del 07-12-2026). Resume, para la revisión clínica, la rueda de JUA-25 y las duraciones de referencia de JUA-27.
**Estado:** Borrador para revisión de producto. Aplica la revisión clínica del paquete v2 de JUA-16 ([`docs/review/jua-16-v2/`](../review/jua-16-v2/)): la de la rueda (sección 1 y RUE-01 a RUE-09, decisiones de producto del 28-12) y la de la previsión (PRV-04 y PRV-05 no aceptados; [`home-prevision-v0.1.6.md`](./home-prevision-v0.1.7.md)). La v0.1.0 es el artefacto A2 y se conserva sin cambios.
**Público y tono:** la persona que acompaña, en segunda persona. Explicación breve, sin tecnicismos.
**Reglas:** especificación del panel §3.1 (RU-01 a RU-11), §4.2 y §5 ([`panel-principal-v1.1.0.md`](../product/panel-principal-v1.1.0.md)); duraciones de referencia de [JUA-27](../research/JUA-27-duraciones-referencia.md).
**No habilita:** cambios del motor de estimación (CON-032) ni datos nuevos.

> La rueda es el dibujo del ciclo que aparece en la pantalla de inicio de él. Este documento explica qué dibuja y con qué cifras (sección 1), fija sus textos visibles (sección 2) y fija el texto de «Cómo funciona» que la explica. El código no forma parte de la revisión. Cualquier cambio exige una nueva versión.

## 1. Qué dibuja la rueda

| ID | Qué hace | Base |
|---|---|---|
| R-01 | Reparte el ciclo en cuatro rótulos, en orden: Menstruación → Fase folicular → Ventana ovulatoria estimada → Fase lútea, y una marca de siguiente ciclo. | RU-01 |
| R-02 | Los cuatro rótulos son una simplificación editorial, no cuatro fases clínicas consecutivas: la menstruación forma parte del inicio de la fase folicular y la ovulación es un momento, no una fase. | RU-02; `01-cycle-phases` |
| R-03 | El tamaño de cada segmento es proporcional a la duración estimada de cada fase. Parte de la duración del ciclo (la que declara ella o, con ciclos confirmados suficientes, el valor central de esos ciclos). | RU-05, RU-05c |
| R-04 | La fase lútea ocupa los 12 últimos días del ciclo y la ventana ovulatoria estimada, los 3 anteriores: de 14 a 12 días antes de la siguiente regla prevista, con bordes difusos. Se cuentan hacia atrás porque con fechas de regla no se puede saber cuándo hubo ovulación. | RU-05; JUA-27 §0, decisiones 1 y 2 (mediana lútea de 12 días con marcador de ovulación: Najmabadi 2020, Bull 2019) |
| R-05 | La menstruación ocupa la duración que declara ella o, si no la declara, 5 días de referencia. | ME-01; JUA-27 §0, decisión 3 (mediana de BioCycle) |
| R-06 | Sin duraciones declaradas ni ciclos suficientes, usa una rueda de referencia de 29 días: menstruación 5, folicular 9, ventana 3 y lútea 12. No se distingue a la vista de la rueda calculada con sus fechas (D-06). Las cifras son un ejemplo general, no los límites de las fases de ella (RUE-06). | RU-05b; JUA-27 §4; revisión clínica de JUA-16 (sección 1) |
| R-07 | Marca el día de hoy, con el día del ciclo en el centro. Pasada la ventana prevista sin una fecha nueva, no hay rueda (R-09). | RU-04; previsión PRV-07 (v0.1.4) |
| R-08 | El color solo marca qué segmento corresponde a hoy. Es el mismo en todas las fases y no representa bienestar, síntomas, ánimo, energía ni nada sobre ella. Sin iconos, animaciones ni avisos. | RU-08 a RU-10 |
| R-09 | Con datos insuficientes, sin una fecha reciente (pasada la ventana prevista) o con un método anticonceptivo que impide estimar fases, no se muestra la rueda. | §5 y CA-04 de la especificación del panel; revisión clínica de JUA-16 |

## 2. Texto

### RUE-01 · Rótulos

**Dónde:** encima de la rueda, el rótulo del conjunto; alrededor, los de cada parte.

> Fase estimada

> Menstruación
> Fase folicular
> Ventana ovulatoria estimada
> Fase lútea

### RUE-02 · Centro de la rueda

**Dónde:** en el centro, con el mismo texto que el estado del ciclo. `{Fase}` es uno de los rótulos de RUE-01 y `{N}`, el día del ciclo.

> {Fase} · día {N}

El rótulo «Fase estimada» del conjunto (RUE-01) queda encima. Pasada la ventana prevista sin una fecha nueva, no hay rueda (R-07).

### RUE-03 · Descripción accesible

**Dónde:** para lectores de pantalla.

> Rueda del ciclo. Fase estimada: {Fase}, día {N}. La fase y el tamaño de cada fase son estimaciones.

### RUE-04 · Cómo funciona: de dónde salen los datos

**Dónde:** pantalla «Cómo funciona», desde «Comprender» y desde la bienvenida.

> El cálculo se hace en el móvil de tu pareja, con las fechas de inicio de sus reglas y, si lo ha indicado, cuánto le suelen durar el ciclo y la regla. A tu móvil solo llega lo que ella decide compartir. Tú no puedes introducir ni confirmar fechas por ella.

### RUE-05 · Cómo funciona: qué es una estimación

> Con esas fechas, Consona estima un posible momento del ciclo y cuándo es probable la próxima regla. Lo muestra como un intervalo, porque la duración del ciclo cambia de una mujer a otra y de un ciclo a otro. Cuando ella registra una regla nueva, la estimación se recalcula y puede cambiar.

### RUE-06 · Cómo funciona: la rueda del ciclo

> La rueda reparte el ciclo en cuatro partes para que sea fácil de leer. Es una simplificación: la menstruación forma parte de la fase folicular y la ovulación es un momento, no una fase. El tamaño de cada parte es una estimación. Si ella no ha indicado cuánto le duran el ciclo y la regla, Consona usa duraciones de referencia, que no describen su caso. Las cifras con las que se dibuja (29 días de ciclo, 5 de regla, 12 de fase lútea) son un ejemplo general. Los límites entre las partes no son los de tu pareja.

### RUE-07 · Cómo funciona: la ventana ovulatoria estimada

> La ventana ovulatoria es un cálculo hacia atrás desde la próxima regla prevista. No detecta la ovulación, no sabe si la ha habido y no sirve para evitar ni para buscar un embarazo. Tampoco es una fase ni la ventana fértil.

### RUE-08 · Cómo funciona: lo que no te dice

> La fase no te dice cómo está tu pareja, qué siente ni qué necesita. Para eso, pregúntale.

### RUE-09 · Cómo funciona: sin una fecha reciente

> Si pasan la fecha prevista y su margen sin una fecha nueva, Consona deja de estimar: no muestra la rueda, la fase ni la cuenta atrás hasta que haya una fecha nueva. Con cada ciclo sin fecha, la variación se acumula y ya no permite saber en qué fase está.

## 3. Trazabilidad

| Bloque | Base |
|---|---|
| RUE-01, RUE-02 | RU-01, RU-03, RU-04; revisión clínica de JUA-16 (rótulo del conjunto). |
| RUE-03 | RU-05b; revisión clínica de JUA-16 (la fase también es estimada). |
| RUE-04 | DA-01, DA-11 de la especificación del panel; ADR-001; CON-030 §5.3 y D-12 (el cálculo, en el móvil de ella). |
| RUE-05 | Revisión clínica de JUA-16 («estima un posible momento»); CA-01; JUA-36: FO-A06 y FO-A07 (la fase folicular es la que más varía). |
| RUE-06 | RU-02, RU-05, RU-05b; JUA-27 §0; revisión clínica de JUA-16 (cifras como ejemplo, sin límites individuales). |
| RUE-07 | RU-03; JUA-36: OV-A04 a OV-A08; revisión clínica de JUA-16 (no es fase ni ventana fértil). |
| RUE-08 | H-08; SPM-04; `12-health-emotional-cognitive` EC-02. |
| RUE-09 | Revisión clínica de JUA-16 (PRV-04 y PRV-05); CA-04, CA-05b; previsión PRV-07 (v0.1.5, con el texto que propuso la revisión para RUE-09); P-07 (no atribuye a ella la falta de fecha). |

## 4. Exclusiones comprobadas

La v0.1.2 no contiene «ovulación», «día de ovulación», «días fértiles» ni «días seguros» como rótulo; colores, iconos ni textos que asocien una fase a ánimo, energía, síntomas o deseo; cifras de duración presentadas como norma; ni cuándo caduca lo que ve él (P-10 de la previsión).

## 5. Qué debe valorar la persona revisora

- Si la simplificación de cuatro partes es aceptable para quien no tiene formación sanitaria, con la explicación de RUE-06.
- Si las duraciones de referencia (lútea de 12 días, ventana de 14 a 12 días antes de la regla, menstruación de 5 días, rueda de 29 días) son adecuadas para un dibujo educativo.
- Si dibujar segmentos proporcionales puede dar una impresión de precisión que la estimación no tiene.
- Si RUE-07 deja claro que la ventana no detecta la ovulación ni sirve como método anticonceptivo.

## 6. Decisiones

| ID | Decisión | Estado |
|---|---|---|
| D-01 | La rueda y sus duraciones quedaban fuera de la revisión clínica, pero muestran afirmaciones con contenido clínico. | **Decidida (07-12-2026), a confirmar en la revisión:** entran en el paquete v2 como este artefacto. |
| D-02 | La ventana ovulatoria se pinta de 14 a 12 días antes de la siguiente regla, y el rango de 10 a 16 días queda como banda de incertidumbre (JUA-27 §0, decisión 2, del 28-10-2026). | **Decidida (28-10-2026), a confirmar en la revisión.** |
| D-03 | Los títulos de «Cómo funciona» evitan «Si ella no confirma», que atribuía a ella la falta de una fecha (P-07 de la previsión). | **Cerrada (07-12-2026).** |
| D-04 | Pasada la ventana sin una fecha nueva, ¿la rueda sigue con una estimación marcada? | **Cerrada (28-12-2026, revisión clínica de JUA-16):** no; no hay rueda (R-07, R-09, RUE-09). *Antes: centro «estimación» y marca discontinua.* |
| D-05 | La revisión clínica propone mostrar «fase estimada» también en el centro de la rueda (RUE-02), porque un día contado no es una fase confirmada. | **Desestimada (28-12-2026):** el rótulo «Fase estimada» encima de la rueda (RUE-01), la descripción accesible (RUE-03), «Cómo funciona» (RUE-05) y la bienvenida (BIE-01 y BIE-03) ya lo dicen; repetirlo en el centro, en la misma pantalla, sería insistir. El centro sigue siendo breve: «{Fase} · día {N}». |
| D-06 | La revisión clínica propone diferenciar a la vista la rueda de referencia de la estimada (sección 1). | **Desestimada (28-12-2026):** la app de él solo recibe el resultado y no sabe si la rueda sale de los ciclos de ella o de la referencia; diferenciarlas exigiría enviarle un dato más sobre ella (que tiene pocas reglas apuntadas o no ha indicado su ciclo), y el piloto se mantiene lo más sencillo posible. Lo cubren el rótulo «Fase estimada» (RUE-01) y RUE-06, que dice que las cifras del dibujo son un ejemplo general y que los límites no son los de ella. |

## 7. Historial

### [0.1.3] — 29-12-2026

- RUE-04 decía que ella comparte sus fechas y duraciones. Se quedan en su móvil, donde se hace el cálculo, y a él solo le llega lo que ella decide compartir (CON-030 §5.3 y D-12). Corrección de producto, sin cambios clínicos, igual que BIE-01 y BIE-03 de la bienvenida v0.1.3.

### [0.1.2] — 28-12-2026

Revisión clínica de JUA-16 de la rueda (sección 1 y RUE-01 a RUE-03, RUE-05 y RUE-09 aceptados con cambios; RUE-04 y RUE-06 a RUE-08, aceptados). Sus propuestas se valoran una a una.

- Sección 1: las cifras como ejemplo general (RUE-06). Lo de no mostrar fase tras perder vigencia ya estaba (R-07, R-09). Diferenciar a la vista la rueda de referencia, desestimado (D-06).
- RUE-01: rótulo «Fase estimada» para el conjunto; RUE-07 añade que la ventana no es una fase ni la ventana fértil.
- RUE-02: desestimada (D-05). Se quita la línea «{Fase} · estimación», que quedó por error en la v0.1.1.
- RUE-03 y RUE-05: textos de la revisión.
- RUE-09: el texto visible del estado sin estimación pasa a la previsión v0.1.5 (PRV-07): «No se puede estimar la fase actual ni la próxima regla».

### [0.1.1] — 28-12-2026

- Revisión clínica de JUA-16 sobre la previsión (PRV-04 y PRV-05 no aceptados): pasada la ventana prevista sin una fecha nueva, no hay rueda. R-07 y R-09 al día; fuera la segunda descripción accesible de RUE-03; RUE-09 reescrito; nueva decisión D-04.
- La v0.1.0 (A2 del paquete v2) se conserva sin cambios.

### [0.1.0] — 07-12-2026

- Primera versión. Resume la rueda de la especificación del panel (§3.1) y las duraciones de JUA-27, y fija el texto de «Cómo funciona», que en la maqueta era un borrador.
