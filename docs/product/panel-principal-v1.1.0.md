# Consona — Especificación UX del panel principal «Hoy» v1.6.2

**Versión:** 1.6.2
**Fecha:** 28 de diciembre de 2026 (v1.6.1 y v1.6.0, el mismo día; v1.5.6, v1.5.5, v1.5.4 y v1.5.3: el mismo día; v1.5.2: 10 de diciembre; v1.5.1: 9 de diciembre; v1.5.0: 3 de diciembre; v1.4.0: 1 de diciembre; v1.3.1: 25 de noviembre; v1.3.0: 13 de noviembre; v1.2.0: 12 de noviembre; v1.1.3 y v1.1.2: 11 de noviembre; v1.1.1: 28 de octubre; v1.1.0: 19 de octubre de 2026)
**Estado:** Propuesta de producto (JUA-25). Pasa a ser la decisión de experiencia vigente al integrarse en `main`. No habilita el seguimiento ni relaja las condiciones de ADR-001 y ADR-002.
**Sustituye a:** la v1.0 del 17 de septiembre de 2026, entregada en [`info/Consona_entrega_completa/archivos_compartidos/CONSONA_ESPECIFICACION_PANEL_PRINCIPAL.md`](../../info/Consona_entrega_completa/archivos_compartidos/CONSONA_ESPECIFICACION_PANEL_PRINCIPAL.md). Esa versión se conserva sin cambios como parte del paquete de entrega.

> La numeración de las secciones 1 a 8 se mantiene igual que en la v1.0, porque otros documentos citan esas secciones. Lo nuevo de la v1.1 está en las secciones 3.1, 3.2 y 4.3; lo de la v1.2.0, en 3.3 y 3.4; lo de la v1.3.0, en 3.5; lo de la v1.5.0, en 3.6. El resto son filas añadidas o modificadas en las tablas. Los cambios se resumen en la sección 9.

## 1. Decisión

El panel principal, o home, se denominará **«Hoy»** y tendrá una interfaz limpia. En condiciones normales mostrará el nombre directo de la fase, el día de ciclo calculado, la ventana de fechas correspondiente y una **rueda del ciclo** que sitúa esa fase en la secuencia de fases. No repetirá en cada tarjeta las palabras «posible», «estimación» ni textos de descargo largos.

La claridad no equivale a ocultar la incertidumbre. La explicación de que Consona calcula una estimación local, no diagnostica, no es anticonceptiva y no conoce el estado actual de una persona debe darse **antes** de que alguien vea el panel: durante el onboarding y en la sección permanente **«Cómo funciona»**. El panel mantiene una ruta compacta y accesible hacia esa explicación, además de mostrar los datos necesarios para interpretar el resultado: ventana, fecha de la última regla confirmada y estado de vigencia *(v1.3.0: antes, «fecha de actualización»)*.

> **Regla de diseño.** La fase puede llamarse directamente «Fase lútea» en el panel. El producto no debe presentarla como un hecho clínico ni convertirla en una afirmación sobre sentimientos, necesidades, consentimiento sexual, deseo, límites o disponibilidad.

> **Excepción a la regla anterior.** La indicación de los días previos a la menstruación (3.2) lleva siempre su calificador de estimación. Es la única indicación del panel que depende de una fecha que todavía no ha ocurrido, y la transparencia progresiva exige que los límites reaparezcan en contexto cuando el cálculo es menos firme (sección 2).

## 2. Objetivos de la pantalla

El panel debe responder con rapidez a tres preguntas legítimas: dónde se sitúa el ciclo según los datos confirmados, qué información corporal general puede leerse sobre la fase y qué conversación respetuosa puede iniciar la persona usuaria. La home está orientada a lo que **puede hacer quien la consulta**, no a describir cómo está su pareja. No debe convertirse en una pantalla de vigilancia, diagnóstico ni pronóstico interpersonal.

El diseño usa **transparencia progresiva**. La información imprescindible para usar el producto se aprende al inicio y permanece disponible después; el panel diario conserva solo las señales que cambian o permiten detectar un resultado desactualizado. Los límites importantes reaparecen en contexto cuando el sistema no puede calcular con seguridad, cuando los datos han caducado, cuando una indicación depende de una fecha futura o cuando se intenta interpretar un patrón personal.

## 3. Estructura del panel «Hoy»

| Bloque | Contenido visible en estado normal | Reglas de texto y diseño |
|---|---|---|
| Encabezado | `Hoy` y fecha local. | No mostrar nombre, fotografía, cuenta ni identificador de la persona afectada. |
| Estado del ciclo | `Fase lútea` y `Ciclo · día 18`. | El nombre de fase es directo y breve. «Día 18» es el resultado del cálculo local desde un inicio de sangrado confirmado, no una afirmación sobre síntomas. *(v1.6.0)* Pasada la ventana prevista sin una fecha nueva no hay estado del ciclo, solo el estado «Sin fecha reciente» de la sección 5 (CA-04). |
| Indicación temporal *(nuevo)* | Solo cuando corresponde: `Días previos a la menstruación · estimación`. | Línea secundaria bajo el estado del ciclo. Reglas completas en 3.2. |
| Rueda del ciclo *(nuevo)* | Rueda con la secuencia de fases, la fase estimada destacada y, en el centro, la fase y el día de ciclo. | Visualización estática de la secuencia, no un historial. Reglas completas en 3.1. |
| Ventana y última regla confirmada *(v1.3.0)* | Una ventana compacta con su rótulo, por ejemplo `Fechas estimadas de esta fase: 15–24 sept.`, y `Última regla confirmada: hace 18 días (1 sept.)`. | La ventana comunica variación sin repetir una advertencia extensa. Un control etiquetado `Cómo se calcula` abre la explicación completa. Se distinguen cuatro momentos (FE-01) y nunca se muestra «Actualizado hoy» por un recálculo. En el estado «Sin fecha reciente» (sección 5) no hay ventana ni se muestra la última regla confirmada ni su fecha *(v1.6.0; v1.5.0, CON-013 V-01, ajuste del 01-12; en la v1.4.0 se mostraba la fecha)*. |
| Qué pasa en su cuerpo | Tarjeta con una explicación corporal general, breve y revisada, relacionada con la fase. | Describe conocimiento general, no afirma que esté ocurriendo en la persona concreta. |
| Qué no asumir | Un antiestereotipo explícito sobre atribuir emociones o conducta al ciclo. | Previene que la fase active una interpretación automática antes de conversar. |
| Cómo acompañar *(v1.1.2; orden y antetítulo en v1.1.3)* | Tarjeta con una pregunta literal, abierta y adecuada para hoy, y una acción concreta propia relacionada con tareas, logística, planes o escucha. Antetítulo «Comunicación y tu parte». Es la última tarjeta. | Invita a preguntar en vez de suponer; no aconseja confirmar una hipótesis sobre un estado emocional. La acción no se presenta como una corrección o una gestión de la otra persona, y no depende del estado de ella. Fusiona las antiguas «Qué puedes preguntarle» y «Qué te toca a ti». |
| Acceso a detalle | Enlace o botón visible `Cómo funciona` y etiqueta accesible para lector de pantalla. | Debe abrir sin recopilar datos nuevos ni dirigir a recursos externos. |

Las tres tarjetas anteriores son **contenido de orientación**, no variables que la aplicación mida ni conclusiones sobre la persona afectada. Su texto exacto por fase se fija en documentos versionados (JUA-23). El panel no muestra registros de síntomas, autoinformes, observaciones de la pareja ni inferencias personales, aunque el motor local siga aprendiendo de fechas confirmadas para mejorar el rango individual de fase. La información de aprendizaje de ADR-002, si llega a habilitarse después de sus condiciones, no cambia estas tres tarjetas, la rueda ni la indicación temporal, y no puede transformarlas en predicciones sobre el presente.

### 3.1. Rueda del ciclo

La rueda se incorporó en el prototipo de JUA-5 (`src/App.jsx`). Esta sección la convierte en parte de la especificación.

#### Qué muestra

| ID | Regla |
|---|---|
| RU-01 | La rueda presenta, en orden temporal y en el sentido de lectura, los cuatro rótulos educativos: **Menstruación → Fase folicular → Ventana ovulatoria estimada → Fase lútea**, y una marca de **siguiente ciclo** que cierra el círculo. |
| RU-02 | Los cuatro rótulos son una simplificación editorial, no cuatro fases clínicas consecutivas. La menstruación se solapa con el inicio de la fase folicular y la ovulación es un evento, no una fase ([01-cycle-phases.md](../research/jua-10/01-cycle-phases.md)). «Cómo funciona» explica esta simplificación. |
| RU-03 | El rótulo de la ovulación es siempre «Ventana ovulatoria estimada». Nunca «ovulación», «día de ovulación», «días fértiles» ni equivalentes. |
| RU-04 | En el centro de la rueda aparecen la fase estimada para hoy y el día de ciclo, con el mismo texto que el bloque «Estado del ciclo». *(v1.6.2, revisión clínica de JUA-16)* Encima de la rueda, el rótulo «Fase estimada» para el conjunto; el centro sigue siendo breve, sin repetirlo (RUE-01 y D-05 de [`rueda-ciclo-v0.1.2.md`](../education/rueda-ciclo-v0.1.2.md)). *(v1.6.0)* Pasada la ventana prevista sin una fecha nueva, no hay rueda (CA-04). *Antes: el centro decía «estimación» y la marca de hoy era discontinua.* |
| RU-05 | El tamaño de cada segmento es **proporcional a la duración estimada de cada fase**, tal como la calcula el motor auditado (CON-032) para el ciclo en curso. El motor parte de la duración del ciclo: la que declare la persona afectada (4.3) o, cuando haya ciclos confirmados suficientes, el valor central de esos ciclos (la media móvil de 3 a 6 ciclos de la [definición de app](../../info/Consona_entrega_completa/archivos_compartidos/CONSONA_DEFINICION_DE_APP.md) §6, o la mediana si CON-032 la adopta, porque es más robusta ante un ciclo atípico). A partir de ese valor deriva los límites de fase: menstruación según ME-01, ventana ovulatoria y fase lútea contadas hacia atrás desde el siguiente inicio previsto, y fase folicular entre ambas. La fase lútea ocupa los 12 últimos días del ciclo y la ventana ovulatoria, los 3 anteriores (de 14 a 12 días antes del siguiente inicio), con bordes difusos. El rango de 10 a 16 días antes del siguiente inicio es una banda de incertidumbre que «Cómo funciona» explica; no se pinta como fase ([JUA-27](../research/JUA-27-duraciones-referencia.md) §3). |
| RU-05b | Si la persona afectada no ha declarado duraciones y todavía no hay ciclos confirmados suficientes, pero el estado no es excepcional (sección 5), los segmentos de la fase folicular, la ventana ovulatoria y la fase lútea usan la duración mediana de referencia de cada fase, con fuente auditada, y la menstruación ocupa los días 1 a 5. Para un ciclo de 29 días: menstruación 5, fase folicular 9, ventana ovulatoria estimada 3 y fase lútea 12 ([JUA-27](../research/JUA-27-duraciones-referencia.md) §4). La descripción accesible y «Cómo funciona» indican que se trata de una referencia general, no de la duración en esta persona. *(v1.6.2)* No se distingue a la vista de la calculada con sus fechas: la app de él no sabe de dónde sale la duración (D-06 de la rueda). |
| RU-05c | Las proporciones se recalculan solo cuando cambia la estimación del motor, por ejemplo al confirmarse un nuevo inicio de sangrado. No cambian de un día a otro dentro del mismo ciclo. |
| RU-06 | La ventana estimada de la fase actual se dibuja como un arco sobre la rueda, no como un punto. Si la ventana cruza el límite entre dos segmentos, el arco abarca ambos. La rueda nunca sugiere más precisión que la ventana textual. |
| RU-07 | Si se aprueba la indicación de los días previos a la menstruación (3.2), la rueda puede marcarla como un tramo dentro de la fase lútea con el mismo estilo de estimación que RU-06. No es un quinto segmento. |

#### Qué no puede significar

| ID | Regla |
|---|---|
| RU-08 | El contraste o la intensidad solo marcan qué segmento corresponde a la fase estimada. Nunca representan bienestar, peligro, sensibilidad, síntomas, conducta, energía, deseo, consentimiento, límites ni disponibilidad. |
| RU-09 | La paleta es la misma en todas las fases y en todos los días. Ningún segmento usa colores de alarma, y la rueda no cambia de color, intensidad ni tono al acercarse la menstruación ([definición de app](../../info/Consona_entrega_completa/archivos_compartidos/CONSONA_DEFINICION_DE_APP.md) §5; H-04 y C-03 de la pantalla SPM/TDPM). |
| RU-10 | La rueda no lleva iconos de síntomas, estados de ánimo, sexualidad ni riesgo, ni animaciones, sonidos o notificaciones. La única cuenta atrás permitida es la de la siguiente menstruación, siempre como intervalo y con las reglas de 3.3 *(v1.2.0)*. |
| RU-11 | La rueda no es interactiva en esta versión: no enlaza a la pantalla SPM/TDPM (U-03) ni permite «explorar» otras fases. Añadir interacción exige una decisión propia. |

#### Estados excepcionales

La rueda sigue la sección 5. Ningún estado puede mostrar una rueda que parezca vigente.

| Estado (sección 5) | Comportamiento de la rueda |
|---|---|
| Datos insuficientes | No se muestra la rueda. Se muestra el mensaje del estado. |
| Sin fecha reciente *(v1.6.0; antes, «Datos antiguos»)* | No se muestra la rueda ni la última fase calculada. |
| Anticoncepción que impide estimar fase | No se muestra la rueda: no hay fases que situar. |
| Consentimiento retirado o no vigente | No se muestra la rueda ni ningún dato anterior. |
| Patrón local sin evidencia suficiente | Sin efecto: la rueda no muestra patrones (sección 6). |
| Resultado o algoritmo fuera de vigencia | No se muestra la rueda. |

#### Accesibilidad

| ID | Regla |
|---|---|
| RU-12 | La rueda es una figura con título y una descripción textual equivalente para lector de pantalla, por ejemplo: «Rueda del ciclo. Fase lútea estimada, día 18. Ventana estimada del 15 al 24 de septiembre». La información no se transmite solo con la forma ni el color. |
| RU-13 | La fase actual se distingue también con texto («Actual») y no solo por contraste. El contraste cumple los mínimos que fije JUA-8. |
| RU-14 | La rueda se lee bien en móvil y con el texto ampliado al 200 %. Los rótulos no se solapan ni se cortan. |
| RU-15 | Los rótulos y la descripción existen en español y catalán con los mismos límites *(v1.5.2: sin inglés en el piloto)*. |

#### Diferencia con CON-036

La rueda **no** es la «gráfica local limitada» de CON-036, que sigue bloqueada por CON-013, CON-015 y CON-035. La rueda muestra solo la secuencia de fases, la estimación de hoy y la cuenta atrás de 3.3. No muestra historial, ciclos anteriores, registros, variables, comparaciones ni patrones. Las reglas pasadas y previstas se ven en el calendario (3.4), con su propio consentimiento.

### 3.2. Menstruación e indicación de los días previos

**Decisión del 19 de octubre de 2026.** Consona no traza subfases. La menstruación se muestra durante la duración del sangrado que declare la persona afectada (4.3) y, si no la declara, en los días 1 a 5 del ciclo (corrección del 28 de octubre de 2026, JUA-27). Los días previos a la menstruación se indican como estimación, sin cambiar las tarjetas.

**Por qué.** Una app que solo conoce fechas de inicio de sangrado identifica con fiabilidad la menstruación y el inicio de la fase folicular; las fases intermedias y la lútea se clasifican mal a menudo ([01-cycle-phases.md](../research/jua-10/01-cycle-phases.md), referencia [6]). Dividir las fases en tramos de pocos días daría una precisión que el cálculo no tiene. La menstruación se cuenta hacia delante desde un dato confirmado. Los días previos se cuentan hacia atrás desde una fecha prevista, y por eso llevan siempre su calificador.

#### Menstruación

| ID | Regla |
|---|---|
| ME-01 | El panel y la rueda muestran `Menstruación` desde un **inicio de sangrado confirmado** (el día del inicio es el día 1) durante la **duración habitual del sangrado que declare la persona afectada** (4.3). Si no la ha declarado, se usan los días 1 a 5. Después se muestra `Fase folicular`. |
| ME-02 | Los días 1 a 5 son la referencia cuando no hay declaración: 5 días es la mediana de duración del sangrado (BioCycle, Dasharathy et al. 2012), entre la media de 4 días sin manchado (Bull et al. 2019) y la mediana de 6 con días leves (Najmabadi et al. 2020). Los días 1 a 3, donde se concentra cerca del 90 % de la pérdida, quedan como referencia editorial de los «primeros días, de más flujo», no como duración. Ninguna duración de 8 días o menos se presenta como anómala (FIGO 2018). Ver [JUA-27](../research/JUA-27-duraciones-referencia.md) §6. |
| ME-03 | Mostrar `Fase folicular` cuando termina la menstruación no contradice que el sangrado continúe: la fase folicular empieza con la menstruación ([01-cycle-phases.md](../research/jua-10/01-cycle-phases.md)). |
| ME-04 | `Menstruación` solo se muestra como fase actual si el inicio del ciclo en curso está **confirmado**. Una fecha prevista no basta. *(v1.6.0, revisión clínica de JUA-16)* Si se supera el intervalo previsto sin una fecha nueva, no se muestra la menstruación ni ninguna otra fase: el panel pasa al estado «Sin fecha reciente» (CA-04, sección 5). *Antes (v1.2.0 a v1.5.6): `Menstruación estimada · sin fecha reciente`.* |
| ME-05 | Las tarjetas de la menstruación (JUA-23) se muestran mientras se muestra `Menstruación` y pueden referirse al sangrado. Después se muestran las de la fase folicular, que no dan por hecho que el sangrado haya terminado ni que continúe. |
| ME-06 | «Cómo funciona» explica de dónde sale la duración mostrada: la declarada por la persona afectada o, en su defecto, la referencia de 5 días, y que el sangrado puede durar más o menos. |

#### Días previos a la menstruación

| ID | Regla |
|---|---|
| IT-01 | Se muestra `Días previos a la menstruación · estimación` cuando hoy está dentro del tramo estimado que precede a la siguiente menstruación prevista: los **7 días** anteriores al inicio previsto (días −7 a −1; el día del inicio queda fuera). |
| IT-02 | La indicación lleva siempre el calificador de estimación y una explicación breve accesible desde ella: «Calculado a partir de la duración de ciclos anteriores confirmados. La siguiente menstruación puede llegar antes o después» *(v1.2.0: sin «retrasarse»; texto exacto en `home-prevision-v0.1.0.md`)*. Es una estimación probabilística, no un dato. |
| IT-03 | Solo se muestra si el motor auditado (CON-032) calcula una ventana para el siguiente inicio de sangrado con datos suficientes y vigentes. No se muestra en ningún estado excepcional de la sección 5 ni con anticoncepción que impida estimar fase. |
| IT-04 | Es una etiqueta temporal, no clínica: no usa «premenstrual» como término clínico, no nombra SPM ni TDPM y no presenta cambios físicos o emocionales como algo que la pareja vaya a tener o esté teniendo ([audit-07](../research/jua-10/audit-07-rcog-pms.md) §4; C-01; SPM-04). |
| IT-05 | **No cambia las tarjetas.** Las tres tarjetas siguen siendo las de la fase lútea durante toda la fase (H-01 del índice de tarjetas, que aplica `home-cards-luteal-v0.4.0.md`). |
| IT-06 | No cambia el color, el tono ni la intensidad del panel o de la rueda; no usa iconos de aviso, notificaciones ni recordatorios (RU-09, RU-10, sección 7). Convive con la cuenta atrás de 3.3, que es independiente: la indicación de los días previos no se convierte en una cuenta atrás ni en un número único («faltan 3 días»). |
| IT-07 | No enlaza directamente a la pantalla SPM/TDPM ni remite a ella. El camino sigue siendo «Cómo funciona» (U-03, C-03). |
| IT-08 | «Cómo funciona» explica cómo se calcula este tramo y por qué es menos preciso que la fase. |
| IT-09 | La duración del tramo es una referencia editorial con fuente auditada: la «semana premenstrual» como convención de calendario (Schmalenberger et al. 2021 §5.2.2; Eisenlohr-Moul et al. 2017), fijada en [JUA-27](../research/JUA-27-duraciones-referencia.md) §5. No se presenta como un criterio diagnóstico del tipo «X días antes de la regla = SPM», que audit-07 prohíbe. |
| IT-10 | Antes de publicarse, la indicación se incluye expresamente en una revisión clínica (JUA-16 o una posterior), igual que las tarjetas de la fase lútea (C-04). |

#### Coherencia con las salvaguardas existentes

| Salvaguarda | Cómo se cumple |
|---|---|
| H-01: las tarjetas de la fase lútea no cambian con el día ni con la cercanía de la menstruación. | La indicación no cambia las tarjetas (IT-05). H-01 sigue vigente. |
| H-02 y C-01: en los días premenstruales estimados no se nombran SPM ni TDPM ni se anuncian cambios. | IT-04. |
| H-03 y C-02: la variabilidad premenstrual se expresa con «algunas personas» y «puede». | La indicación no habla de variabilidad. Su explicación (IT-02) solo trata de fechas. |
| H-04, C-03, U-02 y U-03: la home no cambia de color ni de tono por la fase y no enlaza a SPM/TDPM. | IT-06 e IT-07. |
| C-04: los cambios de la home en los días premenstruales se revisan contra la pantalla SPM/TDPM. | IT-10. |
| SPM-04: la cercanía de la menstruación no equivale a SPM. | IT-04 e IT-09. |
| Sección 1: el panel no repite descargos. | La excepción está justificada en la sección 1 y se limita a esta indicación. |
| Sección 7: no hay notificaciones, semáforos ni llamadas a la acción. | IT-06. |
| [01-cycle-phases.md](../research/jua-10/01-cycle-phases.md): no se presentan las fases como verificadas por el calendario. | ME-02 a ME-04, IT-02 e IT-03. |

### 3.3. Cuenta atrás de la siguiente menstruación *(v1.2.0)*

**Decisión de producto del 12 de noviembre de 2026.** Saber cuándo es probable la próxima regla es una de las pocas informaciones del ciclo que se pueden estimar con base y que tienen utilidad práctica: planes, viajes, logística. La rueda la muestra como una cuenta atrás **en intervalo**, nunca como una fecha o un número únicos. Las fases no permiten predecir el estado de ella (SPM-04; LU-A10), así que la cuenta atrás habla solo de fechas.

| ID | Regla |
|---|---|
| CA-01 | Junto a la marca del día actual de la rueda (RU-04), el panel muestra: «La regla podría empezar **dentro de X a Y días**». X e Y son los extremos de la ventana del siguiente inicio de sangrado que calcula el motor (CON-032). Nunca un número único. |
| CA-02 | Cuando hoy está dentro de esa ventana: «La regla podría empezar **estos días**». |
| CA-03 | La anchura de la ventana expresa la confianza: es más ancha con pocos ciclos confirmados o con ciclos más variables. La variación de referencia dentro de una misma persona está en JUA-27 §2 (desviación típica de unos 2,6 días). No se muestran porcentajes de probabilidad. |
| CA-04 | **Ventana superada sin una fecha nueva.** *(v1.6.0, revisión clínica de JUA-16; CON-013 V-01, opción C)* Desde el día siguiente al final de la ventana, si la persona afectada no ha registrado un inicio, Consona deja de estimar: no muestra fase, menstruación, rueda, cuenta atrás ni reglas previstas, y pasa al estado «Sin fecha reciente» (sección 5), con contenido general de las cuatro fases sin asignar ninguna a hoy. La incertidumbre acumulada no permite inferir la fase. Ningún texto atribuye a ella no haber registrado la fecha, cuenta el tiempo que ha pasado ni muestra la fecha de la última regla. Nunca se usan «retraso», «tarde», «falta la regla» ni ninguna expresión que sugiera un embarazo. *Antes (v1.2.0 a v1.5.6): `Menstruación estimada · sin fecha reciente` durante la duración del sangrado.* |
| ~~CA-05~~ | **Retirada en la v1.6.0** (revisión clínica de JUA-16: no aceptada). *Antes: Consona seguía estimando a partir del último inicio confirmado, encadenando ciclos con la etiqueta «estimación sin fecha reciente».* |
| CA-05b | **Incertidumbre creciente.** La variación entre ciclos se acumula (aproximadamente con la raíz cuadrada del número de ciclos; con la variación de referencia de JUA-27, unos ±5, ±7 y ±9 días). Por eso las reglas previstas del calendario más lejanas llevan intervalos más anchos (CL-03) y, pasada la ventana sin una fecha nueva, no se estima nada (CA-04). El cálculo exacto lo fija y audita el motor (CON-032). |
| CA-05c | **Ajuste al confirmar.** Cuando ella confirma un inicio, el motor recalcula todo desde esa fecha. Los inicios que solo se estimaron no se guardan como datos ni pasan al calendario como reglas pasadas (CL-02). |
| ~~CA-05d~~ | **Retirada en la v1.6.0:** sin ciclos encadenados, no hace falta un límite. *Antes: un umbral de CON-032 llevaba al estado «Datos antiguos».* |
| CA-06 | Junto a la cuenta atrás, siempre: «Es una estimación a partir de sus fechas. No sirve para evitar ni para buscar un embarazo». «Cómo funciona» lo desarrolla. |
| CA-07 | Sin días fértiles, días seguros, probabilidad de embarazo ni ovulación confirmada (RU-03; H-06). |
| CA-08 | Sin iconos de aviso, colores de alarma, sonidos, notificaciones ni recordatorios en el dispositivo de quien consulta. La cuenta atrás no cambia el color ni el tono del panel (RU-09). |
| CA-09 | No se muestra en ningún estado excepcional de la sección 5 ni con anticoncepción que impida estimar fase (igual que IT-03). |
| CA-10 | La descripción accesible de la rueda (RU-12) incluye la cuenta atrás, por ejemplo: «La regla podría empezar dentro de 3 a 7 días». |
| CA-11 | El texto exacto de la cuenta atrás, del estado sin fecha reciente, del calendario y de sus avisos está en [`home-prevision-v0.1.5.md`](../education/home-prevision-v0.1.5.md) *(v1.6.2; v1.6.0, tras la revisión clínica del paquete v2 de JUA-16, que revisó la [v0.1.3](../education/home-prevision-v0.1.3.md); el paquete v1 tenía la [v0.1.0](../education/home-prevision-v0.1.0.md), que no llegó a revisarse)*. |

### 3.4. Calendario de reglas pasadas y previstas *(v1.2.0)*

Pantalla 1.3, con acceso desde «Hoy». Muestra las reglas pasadas que ella ha confirmado y las previstas, con más o menos confianza. Las reglas pasadas son conocimiento que ella decide compartir, no vigilancia: solo se ven si ella da su visto bueno, y desaparecen si lo retira.

| ID | Regla |
|---|---|
| CL-01 | Acceso desde «Hoy» con el enlace `Calendario`. No sustituye a la rueda ni a la cuenta atrás. |
| CL-02 | **Reglas pasadas:** los inicios de sangrado confirmados por la persona afectada y su duración (la declarada o, si no la hay, 5 días, marcada como referencia). Como máximo los **6 últimos ciclos**, para cumplir el «sin historial retrospectivo amplio» de ADR-001. |
| CL-03 | **Reglas previstas:** la siguiente como intervalo (CA-01) y, como mucho, las dos siguientes, cada una con un intervalo más ancho. La confianza se expresa solo con la anchura (CA-03). |
| CL-04 | *(v1.4.0, CON-013 V-03)* Una regla prevista cuya ventana ya ha pasado sin confirmación **deja de mostrarse**; *(v1.6.0, revisión clínica de JUA-16)* las siguientes tampoco, porque saldrían de ciclos no confirmados (CA-04). Quedan las reglas anteriores, si ella comparte el calendario. El calendario no marca ausencias: un calendario de huecos sería un registro de lo que ella no ha hecho. Nunca «retraso». |
| CL-05 | **Consentimiento propio.** Las reglas pasadas requieren el alcance «historial de reglas», separado del de las fechas actuales y del de la estimación (DA-10). Si ella lo retira, el historial se borra del dispositivo de quien consulta (CON-007, invariantes 3 a 5). Las reglas previstas dependen del alcance de estimación. *(v1.4.0, CON-015 D-B)* Si ella no comparte el historial, el calendario de quien consulta se ve igual que si no hubiera reglas anteriores: no dice que ella no lo comparte. |
| CL-06 | El calendario no muestra días fértiles o seguros, ovulación, síntomas, notas, comparaciones con rangos clínicos ni valoraciones de «regularidad» (DA-07). No permite exportar ni compartir. |
| CL-07 | Lleva el mismo aviso que la cuenta atrás (CA-06). |
| CL-08 | En los estados de la sección 5 no se muestra, salvo el aviso del estado. Con el consentimiento retirado no se muestra ningún dato anterior. |
| CL-09 | Tiene una lista textual equivalente para lector de pantalla y se lee bien con el texto ampliado al 200 % (RU-12 a RU-14). |

### 3.5. Sugerencias de actualización en la app de ella *(v1.3.0)*

**Decisión del 13 de noviembre de 2026.** Para el piloto, la app de la persona afectada no envía notificaciones push ni programa avisos. Un motor local evalúa, cuando ella abre la app o vuelve a ella, si conviene sugerirle registrar o corregir una fecha. No depende de que la app trabaje en segundo plano ni promete avisos con la app cerrada. Los textos exactos van en `docs/education/app-ella-sugerencias-v0.1.0.md` (bloques SUG-01 a SUG-09).

| ID | Regla |
|---|---|
| SU-01 | **Un solo motor.** Las sugerencias usan los estados del motor de estimación (CON-032) que ya usa el panel. No hay un segundo cálculo del ciclo: la función de sugerencias solo traduce estados. |
| SU-02 | **Estado del motor → sugerencia.** Datos insuficientes → invitar a añadir una fecha, dentro del flujo de consentimiento (SUG-01). Estado normal antes de la ventana prevista → ninguna sugerencia; «Registrar fecha» sigue accesible. Estado normal dentro de la ventana → sugerencia discreta (SUG-02). Pasada la ventana sin una fecha nueva (estado «Sin fecha reciente», CA-04) → recordar la última fecha registrada e invitar a añadir otra (SUG-03). *(v1.6.0; antes, también `Menstruación estimada` y la estimación sin fecha reciente, que desaparecen.)* Resultado fuera de vigencia y al menos 21 días desde el último inicio registrado → sugerencia neutral (SUG-04). |
| SU-03 | **Cuándo no hay sugerencias.** Con anticoncepción que impide estimar fase (sección 5), sin el alcance «fechas» compartido o con el consentimiento retirado. Las sugerencias no se imponen sobre los estados en los que el producto ha decidido no ofrecer previsiones. |
| SU-04 | **Acciones.** «Registrar fecha», que permite elegir una fecha anterior; «Ahora no»; y acceso a «Corregir última fecha» (SUG-05). En el piloto no hay respuesta «Aún no ha empezado». |
| SU-05 | **Aplazamiento.** «Ahora no» oculta esa sugerencia durante 7 días para ese último inicio. Se anula si cambia el tipo de sugerencia o si ella registra o corrige una fecha. Aplazar no cambia fechas ni estimaciones. |
| SU-06 | **Parámetros.** Los 21 días de SU-02 y los 7 de SU-05 son parámetros provisionales de experiencia de uso, no umbrales clínicos. Se ajustan sin cambiar el motor. Los días se cuentan desde el inicio de la regla registrada, no desde la última apertura de la app ni desde el momento en que se introdujo el dato. |
| SU-07 | **Momentos de evaluación.** Al cargar la app, al volver al primer plano (`visibilitychange` y `pageshow`) y justo después de registrar o corregir una fecha, cambiar un permiso o retirar datos. La sugerencia correcta aparece aunque la app haya estado cerrada varios días, y el estado se calcula sin conexión. |
| SU-08 | **Lo que no significa.** La falta de registro significa que falta información. No confirma la ausencia de regla, un retraso ni ninguna otra circunstancia (SUG-08). Las sugerencias nunca mencionan a la pareja como motivo, nunca hablan de embarazo y nunca piden ampliar el consentimiento ni compartir más (DA-08). |
| SU-09 | **Datos locales.** La evaluación y el aplazamiento se hacen y se guardan en el dispositivo de ella. El aplazamiento deja ver cuándo esperaba la regla, así que se borra con sus datos y al retirar el alcance «fechas» (CON-007, invariantes 3 a 5). |
| SU-10 | **Sin rastro de uso.** No hay telemetría, registro de aperturas ni indicadores de «leído». Las sugerencias no usan la edad ni otras variables. |
| SU-11 | **Lo que ve ella.** Primero su información y sus acciones, incluida la próxima regla estimada (SUG-09). En segundo término, «Esto es lo que ve tu pareja», como **previsualización** de los datos autorizados (SUG-07). Sin evidencia técnica de recepción, la app dice hasta qué fecha lo ve él, como máximo (SUG-06 de [`app-ella-sugerencias-v0.1.1.md`](../education/app-ella-sugerencias-v0.1.1.md); 3.6), nunca que él la ha recibido o leído. *(v1.5.0; antes, «Última información enviada» o «Pendiente de enviar».)* |
| SU-12 | **Idiomas.** Todos los textos existen en castellano y catalán. |
| SU-13 | **Pruebas.** Se prueban con fechas ficticias y un reloj controlable, sin datos reales. |

### 3.6. Indicador permanente y vigencia en la app de ella *(v1.5.0)*

**Decisiones del 1 de diciembre de 2026** (CON-013 V-04; CON-030 D-11 y D-15, tras la revisión externa de seguridad). La pantalla principal de la app de ella dice siempre qué comparte, desde cuándo y hasta cuándo lo ve su pareja. Arquitectura en [CON-030 §2.2](../security/CON-030_ARQUITECTURA_PRIMERA_VERSION.md).

| ID | Regla |
|---|---|
| IV-01 | **Qué comparte.** Una línea fija en la pantalla principal: «Compartes con tu pareja: fase y cuenta atrás, desde el 3 de marzo», con un acceso directo a «Dejar de compartir» (V-04). Se calcula en local, sin red. |
| IV-02 | **Hasta cuándo.** Debajo, la fecha de vigencia del último sobre que el servidor intermediario ha aceptado: «Tu pareja lo ve hasta el {fecha}. Se renueva una vez al día, cuando abres Consona con conexión» (SUG-06; *v1.5.3: antes, «cada vez que abres»*). La fecha cuenta desde el último sobre aceptado, no desde la última apertura. |
| IV-03 | **Si no se ha podido actualizar.** Si no ha llegado la confirmación del último envío, o ella abrió la app sin conexión, el texto lo dice y la fecha pasa a ser un máximo, porque el sobre pudo llegar aunque se perdiera la respuesta (v1.5.1, CON-030 §2.2): «No se ha podido actualizar. Tu pareja puede verlo como máximo hasta el {fecha}». |
| IV-04 | **Una fecha, no una cuenta atrás.** Se entiende de un vistazo y no cambia mientras la app está abierta. Sin colores de alarma ni iconos de aviso. |
| IV-05 | **Es un máximo.** «Hasta» no afirma que él lo esté viendo ni que lo haya recibido (S-05). Si ella deja de compartir antes, la app de él lo borra en cuanto se abre con conexión. El «Más información» explica que es la app de Consona de él la que deja de mostrarlo en esa fecha, y que lo que él haya copiado fuera de la app, o una app modificada, queda fuera. |
| IV-06 | **Dejar de compartir, sin passkey.** El acceso de IV-01 solo pide confirmar; no pide passkey (D-15). Si no hay conexión, la app lo dice: «Se enviará cuando tengas conexión. Hasta entonces, tu pareja lo ve como máximo hasta el {fecha}» (texto aprobado por producto el 03-12, CON-030 §6.4). *(v1.5.5)* Dos formas, las dos sin passkey: «Dejar de compartir ya» y «Dejar que caduque», una pausa en la que no sale nada más y él ve lo último hasta la fecha de IV-02. En pausa, IV-02 dice «En pausa: tu pareja ve lo último que compartiste hasta el {fecha}; después, nada». Reanudar pide passkey (CON-030 §2.2, CON-013 V-08). *(v1.5.6)* Al retirar solo una parte, antes de pedir la passkey enseña cómo lo verá él a partir de entonces y ofrece dejar de compartir del todo (CON-030 §2.2, CON-013 V-12). |
| IV-07 | **Solo en la app de ella.** La app de él no muestra ninguna fecha de vigencia ni cuándo llegó el último dato; al caducar, pasa al estado neutro de la sección 5. |
| IV-08 | **También al consentir.** El formulario de consentimiento (JUA-28) explica la vigencia de 30 días antes de que ella acepte. |
| IV-09 | **Sin avisos fuera de la app.** Ni notificaciones ni recordatorios de que la fecha se acerca. |

Los textos de IV-01 a IV-03 y IV-06, en castellano y catalán, los revisan JUA-28 y la persona experta de JUA-44.

#### Fechas e instantes

| ID | Regla |
|---|---|
| FE-01 | Se distinguen cuatro momentos: (1) el **inicio de la regla confirmado**, una fecha de calendario; (2) el **registro** o la corrección de esa fecha por ella; (3) la **recepción** en el dispositivo de quien consulta, solo si hay evidencia técnica (depende de JUA-42); y (4) el **recálculo** de la estimación, que no equivale a recibir datos nuevos. Nunca se muestra «Actualizado hoy» si solo ha habido un recálculo. |
| FE-02 | Los inicios se guardan como fecha de calendario `AAAA-MM-DD`, sin hora, y las diferencias se cuentan en días UTC, para que un cambio de hora o de zona no desplace el día. Los instantes de registro, envío y recepción se guardan en UTC y se muestran en hora local. |

## 4. Información obligatoria antes y fuera del panel

### 4.1. Onboarding

Antes de mostrar el primer panel con datos, el onboarding debe explicar con lenguaje breve y comprensible que Consona calcula fases a partir de fechas pasadas confirmadas. Debe indicar que los ciclos varían, que la ventana puede cambiar cuando se confirme un nuevo inicio de sangrado, que el resultado no es anticonceptivo y que no revela cómo se siente ni qué desea otra persona.

La persona usuaria debe confirmar que ha leído esa explicación sin presentarla como una renuncia a derechos. El flujo de consentimiento de la persona afectada sigue siendo independiente y debe cumplir ADR-001 y ADR-002; no se sustituye por esta explicación de usabilidad.

### 4.2. «Cómo funciona»

Esta sección, disponible desde el panel y desde la navegación principal, explica el cálculo con más detalle. Debe cubrir la diferencia entre la última regla confirmada y un recálculo de la estimación *(v1.3.0)*, el uso de rangos, la caducidad de los datos, la anticoncepción, las razones por las que el resultado puede cambiar y los límites de la personalización local. También debe explicar que la rueda es una simplificación editorial (RU-02), que los 5 días de la menstruación son una referencia (ME-06) y cómo se estima el tramo de los días previos a la menstruación (IT-08). Debe incluir el recordatorio de que los patrones no diagnostican SPM o TDPM y que no se infieren consentimiento sexual, deseo sexual, límites ni disponibilidad.

La sección no puede quedar escondida en la política de privacidad ni requerir conexión. Debe ser accesible con teclado, lector de pantalla y lenguaje equivalente en español y catalán. Su recorrido se completa en JUA-7.

La navegación principal (P-1: Hoy · Comprender · Datos) y los wireframes de «Hoy», de sus estados excepcionales y de «Cómo funciona» están en el [mapa de pantallas](./mapa-de-pantallas.md) (JUA-26).

### 4.3. Datos que aporta la persona afectada *(nuevo)*

La duración del ciclo y la del sangrado se ajustan a lo que indique la persona afectada, es decir, la pareja que cede sus datos. Estos datos forman parte del alcance que esa persona acepta en el consentimiento inicial (CON-033, JUA-28).

| ID | Regla |
|---|---|
| DA-01 | La persona afectada puede declarar la **duración habitual de su ciclo** y la **duración habitual de su sangrado**, junto con las fechas pasadas de inicio de sangrado confirmadas. Las tres son opcionales y se pueden modificar o retirar. |
| DA-02 | El formulario de consentimiento explica estos datos antes de que se acepten: para qué sirven (ajustar la rueda, la menstruación y la estimación de fase), dónde se guardan, qué no permiten concluir y cómo se retiran (ADR-001 §3; CON-007, invariante 2). |
| DA-03 | Cada dato tiene su propio alcance local (CON-007 §2.1): aceptar las fechas no activa las duraciones, y retirarlas no obliga a retirar las fechas. Al retirar un alcance se bloquean y borran ese dato y sus derivados (CON-007, invariantes 3 a 5). |
| DA-04 | Los datos se conservan solo en el dispositivo receptor y **nunca se almacenan ni se transmiten a través de servidores de Consona** (ADR-001 §3.4; CON-008). |
| DA-05 | **Paso de los datos (pendiente de decisión en JUA-28).** El objetivo es que la persona afectada dé el consentimiento y aporte los datos desde su propio dispositivo, y que estos pasen directamente a la webapp de quien consulta sin pasar por servidores de Consona. Hoy CON-008 no lo permite: el dispositivo de control no pide ni guarda datos de ciclo (requisito 9), y la entrada se hace en el receptor (decisión «Entrada de fecha»). Su decisión «Cambio de requisito» exige una revisión arquitectónica formal antes de modificarlo. Si las dos personas no están en el mismo espacio físico durante el alta, la única vía sería una excepción a ADR-001, que se estudiará más adelante (JUA-29); hasta que se acepte, ningún dato de ciclo pasa por servidores de Consona. Mientras no se haga, la app no puede afirmar que un dato lo introdujo o verificó una persona concreta (requisito 10). |
| DA-06 | **Precedencia.** La duración del sangrado declarada fija la menstruación (ME-01). La duración del ciclo declarada se usa mientras no haya ciclos confirmados suficientes; después prevalece el valor calculado con fechas confirmadas (definición de app §6). Si ambos difieren de forma notable, la app no sustituye uno por otro en silencio: «Cómo funciona» indica qué valor se está usando y la persona afectada puede actualizar su declaración. |
| DA-07 | Una duración declarada es un dato de la persona afectada, no una medición ni un diagnóstico. La app no la compara con rangos clínicos ni la califica como normal o anormal. |
| DA-08 | **Frecuencia del consentimiento.** Hay un consentimiento inicial que no se renueva de forma periódica ni se recuerda (ADR-001 §4; CON-007, invariante 7). La persona afectada lo revisa, modifica o retira cuando quiere. Un alcance nuevo, por ejemplo una variable de ADR-002, exige su propio consentimiento; no es una renovación del inicial. |
| DA-09 | **Registro del consentimiento.** Consona guarda un registro del consentimiento sin la identidad de la persona afectada: solo referencias opacas y rotables, sin nombre, correo, teléfono, cuenta ni datos de ciclo (ADR-001 §2 y C2; CON-008). La revisión jurídica (CON-010, JUA-22) debe confirmar que ese registro basta para acreditar el consentimiento. |
| DA-10 | **Historial de reglas** *(v1.2.0)*. Es un alcance propio y opcional: permite que el calendario (3.4) muestre los inicios confirmados de los 6 últimos ciclos en el dispositivo de quien consulta. Se acepta o rechaza por separado y su retirada borra el historial de ese dispositivo. *(v1.4.0, CON-013 V-03)* Viene **desactivado por defecto**. |
| DA-11 | **Confirmación del inicio de la regla** *(v1.2.0; reescrita en v1.3.0)*. Solo la persona afectada confirma un inicio de sangrado, desde su propia app mínima (JUA-41), que guarda sus fechas en su dispositivo (decisión de producto del 13-11-2026, CON-008 §0.1). La app no envía notificaciones ni programa avisos: muestra **sugerencias de actualización** cuando ella la abre o vuelve a ella, evaluadas en local por el mismo motor (3.5). Ningún servidor conoce cuándo espera ella la regla. Nunca por correo, SMS, WhatsApp ni enlaces (CON-008), y nunca lo confirma quien consulta (observación de la pareja, excluida de la v1). Cómo llega la confirmación al dispositivo de quien consulta sigue abierto en la revisión arquitectónica (JUA-42; DA-05). |

## 5. Estados que requieren una explicación explícita

La limpieza del panel aplica al estado normal. Cuando el resultado no es apto para una presentación breve, la interfaz debe ser directa y explícita; no puede ocultar un problema bajo una etiqueta simple de fase. En ninguno de estos estados se muestran la rueda ni la indicación temporal (3.1 y 3.2).

| Estado | Presentación requerida | Acción disponible |
|---|---|---|
| Datos insuficientes | «Falta información confirmada para mostrar el ciclo.» | Explicar qué fecha pasada puede añadirse, según el consentimiento vigente. |
| Sin fecha reciente *(v1.6.0; antes, «Datos antiguos»)* | «No se puede estimar la fase actual ni la próxima regla.» *(v1.6.2, revisión clínica de JUA-16, RUE-09; en la v1.6.0, «Sin una fecha reciente, Consona no puede estimar el ciclo ahora»)* Debajo, contenido general de las cuatro fases, plegado por fase y sin asignar ninguna a hoy, con la nota «Información general. No indica en qué fase está tu pareja.» *(PRV-07 de [`home-prevision-v0.1.4.md`](../education/home-prevision-v0.1.5.md); antes: «No hay una regla confirmada reciente, así que Consona no puede estimar el ciclo ahora», y en A10 v0.1.0, «Hace demasiado tiempo que tu pareja no confirma el inicio de una regla»)* | Solo ella añade una fecha, desde su app (DA-11, JUA-41). Se llega aquí desde el día siguiente al final de la ventana prevista sin una fecha nueva (CA-04). |
| Anticoncepción que impide estimar fase | «Con este método no mostramos fases.» | Abrir contenido educativo específico, sin forzar una fase. *(v1.6.1)* **No se usa en el piloto:** Consona no pregunta por el método anticonceptivo ni por ninguna medicación, así que no puede llegar a este estado. La bienvenida (BIE-03, D-05 de [`bienvenida-v0.1.2.md`](../education/bienvenida-v0.1.2.md)) y el consentimiento de ella (CON-033 §4.5) explican que con anticonceptivos hormonales que impiden la ovulación las fases no corresponden a lo que pasa en su cuerpo. |
| Consentimiento retirado o no vigente | «No hay datos para mostrar.» *(v1.5.4; antes, «El seguimiento no está disponible.»)* | No mostrar datos anteriores; ofrecer solo los pasos autorizados para revisar o reactivar el consentimiento. *(v1.5.0, CON-030 D-11)* En la app de él es también el estado cuando caduca la vigencia del último sobre: el mismo texto, sin motivo ni fecha del último dato. Si debe distinguirse de una retirada lo decide la persona experta (CON-013, V-08). |
| Patrón local sin evidencia suficiente | No mostrar una conclusión ni una tarjeta de patrón. | Permitir revisar consentimiento y registros solo a quien corresponda, sin sugerir que hay o no síntomas. |
| Resultado o algoritmo fuera de vigencia | «No podemos mostrar el ciclo con la información disponible.» | Explicar el motivo y no conservar una visualización engañosa como si fuera actual. |

## 6. Separación entre aprendizaje y presentación

El motor de ciclo sigue aprendiendo exclusivamente con fechas pasadas confirmadas para ajustar la duración individual, el rango y la incertidumbre de la fase. Este aprendizaje tiene un efecto útil en el panel: una estimación de ciclo más individualizada, que también puede ajustar las proporciones de la rueda (RU-05) y la ventana de la siguiente menstruación (IT-03). No se presenta como una medición de estados interiores.

ADR-002 mantiene una línea separada y condicionada de aprendizaje local sobre variables consentidas. Sus posibles resultados no aparecen en la home de quien consulta la aplicación. Si en una fase futura se crea una vista específica para esos datos, deberá respetar el consentimiento granular, la separación entre autoinforme y observación, la fuente, la muestra, la incertidumbre, el borrado y la evaluación de violencia tecnológica definidos en el ADR. Esa vista requerirá una decisión y especificación propias.

La home no usa resultados de patrones para modificar el color de la fase o de la rueda, seleccionar alertas conductuales, recomendar decisiones de pareja ni activar contenido sexual. La presentación diaria permanece estable: fase, día, indicación temporal cuando corresponda, rueda, ventana, actualización y tres tarjetas de orientación.

## 7. Criterios de aceptación de UX

| Criterio | Evidencia de aceptación |
|---|---|
| Comprensión antes de uso | Prueba de usabilidad en la que las personas entienden, antes de abrir «Hoy», que la fase se calcula desde datos pasados, usa un rango y no es anticonceptiva. |
| Panel legible | El estado normal ofrece fase, día de ciclo, rueda, ventana, última regla confirmada y una vía a `Cómo funciona` sin un bloque de descargo repetitivo. |
| Rueda sin significado añadido *(nuevo)* | La prueba confirma que las personas leen la rueda como una secuencia de fases estimada, no como un indicador de estado, riesgo o disponibilidad, y que su descripción accesible equivale a la información visual (RU-08 a RU-15). |
| Indicación de días previos comprendida como estimación *(nuevo)* | La prueba confirma que las personas entienden la indicación como una estimación por fechas, no como un aviso sobre su pareja ni como SPM, y que las tarjetas no cambian (IT-01 a IT-10). |
| Transparencia accesible | La explicación completa está disponible desde el panel, es compatible con teclado y lector de pantalla y existe en ES/CA. |
| Estados excepcionales seguros | Sin fecha reciente, datos insuficientes, anticoncepción incompatible, retirada de consentimiento y resultado inválido no muestran una fase, una rueda ni una indicación temporal como si fueran vigentes. |
| Separación entre motor y home | La prueba confirma que el motor puede ajustar el rango individual con fechas confirmadas, pero que la home no muestra síntomas, observaciones ni inferencias personales. |
| Tarjetas de orientación | Las tres tarjetas aparecen en cada fase y se prueban para comprobar que orientan a preguntar, escuchar y actuar en primera persona sin atribuir estados a la pareja. |
| Prevención de vigilancia | No aparecen nombres, historiales más allá de los 6 ciclos del calendario consentido (3.4), notificaciones, semáforos emocionales, rachas, cuentas atrás distintas de la de 3.3 ni llamadas a la acción que incentiven vigilar a la pareja. |
| Previsión comprendida como estimación *(v1.2.0)* | La prueba confirma que las personas leen la cuenta atrás y el calendario como intervalos estimados a partir de fechas, que entienden «No se puede estimar la fase actual ni la próxima regla» *(v1.6.2; antes, «sin confirmar»)* y que no los usan para evitar o buscar un embarazo (CA-01 a CA-11, CL-01 a CL-09). |

## 8. Implicación para desarrollo

El nombre directo de la fase en el panel no cambia el motor de estimación. El motor sigue obligado a usar UTC, datos pasados confirmados, rango individual, incertidumbre, caducidad y tratamiento específico de anticoncepción. Además, debe exponer lo que necesitan la rueda y la indicación temporal: los límites estimados de cada fase con su incertidumbre y si proceden de una duración declarada, de un valor calculado o de la referencia (RU-05, RU-05b y DA-06), si el inicio del ciclo en curso está confirmado (ME-04) y la ventana del siguiente inicio de sangrado (IT-03). La interfaz debe distinguir entre el resultado computado que puede resumirse visualmente y las condiciones que deben explicarse antes de usarlo o cuando dejan de cumplirse. La especificación de las tres tarjetas de contenido debe mantenerse separada de los datos de aprendizaje.

No se implementará esta pantalla con datos reales hasta completar las condiciones de ADR-001 y ADR-002. Mientras tanto, puede diseñarse y probarse con datos ficticios locales que no representen a una persona real.

### Diferencias del prototipo actual con esta versión

El prototipo de JUA-5 (`src/App.jsx`, `src/App.css`) usa datos ficticios. Frente a esta versión:

| Diferencia | Regla |
|---|---|
| Los segmentos de la rueda tienen proporciones fijas (de 62°, 116°, 42° y 140°), que no salen de ninguna estimación y sugieren duraciones universales. | RU-05 a RU-05c |
| La ventana estimada no se dibuja como arco sobre la rueda. | RU-06 |
| No hay indicación de los días previos a la menstruación. | 3.2 |
| La menstruación no usa la duración declarada ni, en su defecto, los días 1 a 5. | ME-01, DA-06 |
| No hay vista de estados excepcionales: la rueda se muestra siempre. | 3.1, sección 5 |
| La descripción accesible no incluye el día ni la ventana. | RU-12 |

Estas diferencias se registran como tareas de implementación y se recogen en el mapa de pantallas (JUA-26).

## 9. Historial

### [1.6.2] — 28 de diciembre de 2026

Revisión clínica de JUA-16, bloque de la rueda ([`rueda-ciclo-v0.1.2.md`](../education/rueda-ciclo-v0.1.2.md)).

- RU-04: rótulo «Fase estimada» encima de la rueda; el centro no lo repite (la propuesta de RUE-02 se desestima).
- RU-05b: la propuesta de distinguir a la vista la rueda de referencia se desestima, porque la app de él no sabe de dónde sale la duración.
- Sección 5 y CA-11: el estado sin estimación dice «No se puede estimar la fase actual ni la próxima regla» ([`home-prevision-v0.1.5.md`](../education/home-prevision-v0.1.5.md), PRV-07).

### [1.6.1] — 28 de diciembre de 2026

- Sección 5: el estado «Anticoncepción que impide estimar fase» no se usa en el piloto, porque Consona no pregunta por el método (decisión de producto del 28-12, tras la revisión clínica de JUA-16, BIE-03). Se explica en la bienvenida y en el consentimiento de ella.

### [1.6.0] — 28 de diciembre de 2026

Revisión clínica del paquete v2 de JUA-16: no acepta PRV-04 («no mostrar menstruación como estado actual sin registro; ofrecer contenido general sin asignación temporal») ni PRV-05 («suspender fases extrapoladas a ciclos no confirmados; la incertidumbre acumulada no permite inferir la fase»). Producto lo aplica con la opción C de CON-013 V-01.

- CA-04: pasada la ventana prevista sin una fecha nueva, Consona deja de estimar y pasa al estado «Sin fecha reciente», con contenido general. CA-05 y CA-05d, retiradas; CA-05b explica los intervalos del calendario.
- ME-04, RU-04, CL-04, «Estado del ciclo» y «Ventana y última regla confirmada», al día.
- Sección 5: «Datos antiguos» pasa a «Sin fecha reciente», con el texto nuevo.
- CA-11 apunta a [`home-prevision-v0.1.4.md`](../education/home-prevision-v0.1.5.md).

### [1.5.6] — 17 de diciembre de 2026

- **IV-06:** al retirar una parte, la app enseña antes cómo lo verá él y ofrece dejar de compartir del todo (revisión de la persona experta de JUA-44, CON-013 V-12).

### [1.5.5] — 17 de diciembre de 2026

- **IV-06:** dos formas de dejar de compartir, «ya» y «dejar que caduque», y el texto del indicador en pausa (revisión de la persona experta de JUA-44, CON-013 V-08).

### [1.5.4] — 17 de diciembre de 2026

- **Estado de retirada o fuera de vigencia (sección 5):** «No hay datos para mostrar.», sin más información (revisión de la persona experta de JUA-44, CON-013 V-08). CA: «No hi ha dades per mostrar.»

### [1.5.3] — 17 de diciembre de 2026

- **IV-02:** «Se renueva una vez al día, cuando abres Consona con conexión». Desde el 17 de diciembre la app de ella envía como mucho un sobre al día y el servidor intermediario lo publica a las 01:01, para que él no sepa a qué hora ni cuántas veces la abre ella (CON-030 §6.1; revisión de seguridad del 08-12, D2 parte 1). El texto equivalente de SUG-06 en `app-ella-sugerencias-v0.1.1.md` se cambiará en la v0.1.2, como el de la v1.5.1.

### [1.5.2] — 10 de diciembre de 2026

- **RU-15, §4.2 y transparencia accesible:** solo castellano y catalán. El piloto no tiene versión en inglés (decisión del 9 de diciembre; la versión en inglés queda como hipótesis en JUA-67).

### [1.5.1] — 9 de diciembre de 2026

- **IV-03:** si no ha llegado la confirmación del último envío, la fecha del indicador de la app de ella pasa a ser un máximo: «Tu pareja puede verlo como máximo hasta el {fecha}». La app guarda la fecha antes de enviar, porque el sobre pudo llegar aunque se perdiera la respuesta (CON-030 §2.2). El texto equivalente de SUG-06 en `app-ella-sugerencias-v0.1.1.md` se cambiará en la v0.1.2, después de la revisión clínica de JUA-16, porque ese documento está congelado en el paquete v2.

### [1.5.0] — 3 de diciembre de 2026

Decisiones del 1 de diciembre tras la [revisión externa de seguridad](../security/CON-015_REVISION_EXTERNA_2026-12-01.md) (JUA-43):

- **V-01, ajuste:** los estados sin fecha reciente ya no muestran la fecha de la última regla confirmada (bloque «Ventana y última regla confirmada», CA-04, CA-05). Con D-12, esa fecha no llega a la app de él si ella no comparte el calendario o el historial.
- **Nueva sección 3.6:** indicador permanente de la app de ella con la fecha hasta la que lo ve él (D-11) y salida sin passkey (D-15). SU-11 remite a SUG-06 de `app-ella-sugerencias-v0.1.1.md`.
- **Sección 5:** la caducidad de la vigencia lleva a la app de él al estado «Consentimiento retirado o no vigente».
- Los textos exactos pasan a `home-prevision-v0.1.3.md` (CA-11).

### [1.4.0] — 1 de diciembre de 2026

Decisiones de la evaluación de violencia tecnológica ([CON-013](../security/CON-013_VIOLENCIA_TECNOLOGICA.md), JUA-44) y del modelo de amenazas ([CON-015](../security/CON-015_MODELO_DE_AMENAZAS.md), JUA-43):

- **V-01:** «sin fecha reciente» en lugar de «sin confirmar» (ME-04, CA-04, CA-05). Se quitan «tu pareja no ha confirmado el inicio de la regla», «hace N ciclos» y «sin confirmaciones nuevas desde entonces». La última regla confirmada se muestra solo con su fecha.
- **V-03:** el calendario ya no marca las reglas previstas que pasaron sin confirmación (CL-04), y el alcance «historial de reglas» viene desactivado por defecto (DA-10).
- **D-B:** el calendario no indica que ella no comparte el historial (CL-05).
- Los textos exactos pasan a `home-prevision-v0.1.2.md` (CA-11). A10 v0.1.0 sigue sin cambios mientras está en revisión clínica.

### [1.3.1] — 25 de noviembre de 2026

- Texto de «Datos antiguos» (CA-05d) alineado con la versión de trabajo `home-prevision-v0.1.1.md`. A10 v0.1.0 no cambia mientras está en revisión clínica. El título del documento indica la versión vigente; el nombre del archivo se mantiene porque otros documentos lo enlazan.

### [1.3.0] — 13 de noviembre de 2026

- Nueva sección 3.5: sugerencias de actualización en la app de ella, evaluadas por un motor local al abrir la app o volver a ella, sin notificaciones push ni avisos programados. «Ahora no» aplaza 7 días; sugerencia neutral a los 21 días si el resultado está fuera de vigencia (parámetros de experiencia de uso, no clínicos). Sin telemetría ni «Aún no ha empezado».
- DA-11 reescrita: sus fechas se guardan en su dispositivo (decisión de producto del 13-11-2026, CON-008 §0.1) y ya no hay aviso programado ni aviso genérico de respaldo.
- Nuevas FE-01 y FE-02: se distinguen el inicio confirmado, el registro, la recepción y el recálculo; fechas de calendario frente a instantes UTC. «Actualizado hoy» desaparece del bloque de ventana (secciones 1, 3, 4.2 y 7).
- RU-04, ME-04 y CA-05: en los estados sin confirmar no se muestra el día del ciclo, el centro de la rueda dice «estimación» y en primer plano va la última regla confirmada.
- No cambia la jerarquía de «Hoy», que se decide en JUA-49. Los textos de A10 no cambian; los nuevos irán en su v0.2.0 y en `app-ella-sugerencias-v0.1.0.md`.
- Sigue sin habilitar datos reales: depende de JUA-13, JUA-22 y JUA-42.

### [1.2.0] — 12 de noviembre de 2026

- Nueva sección 3.3: cuenta atrás de la siguiente menstruación, siempre en intervalo («dentro de X a Y días», «estos días»); `Menstruación estimada · sin confirmar` al superarse la ventana; después, ciclos estimados sin confirmar a partir del último inicio confirmado, con intervalos que se ensanchan, y `Datos antiguos` al llegar al límite de CON-032. Sin «retraso», sin días fértiles o seguros y con el aviso de que no sirve para evitar ni buscar un embarazo.
- Nueva sección 3.4: calendario de reglas pasadas (6 últimos ciclos, con consentimiento propio) y previstas (con intervalos que se ensanchan). Resuelve D-19 del mapa de pantallas.
- RU-10, ME-04, IT-06 y la sección 7 se ajustan a lo anterior. DA-10 (historial de reglas) y DA-11 (confirmación del inicio desde la app de la persona afectada). Texto nuevo del estado `Datos antiguos` y de IT-02, sin «retraso» ni «retrasarse».
- Los textos exactos van en `docs/education/home-prevision-v0.1.0.md` (artefacto A10 de JUA-16).
- Requiere el modelo E: no se habilita antes de las puertas de JUA-13 y JUA-22.

### [1.1.3] — 11 de noviembre de 2026

- Orden de las tarjetas: «Qué pasa en su cuerpo», «Qué no asumir» y «Cómo acompañar», para que el conocimiento vaya antes que la acción propia. Antetítulo de «Cómo acompañar»: «Comunicación y tu parte».

### [1.1.2] — 11 de noviembre de 2026

- Tres tarjetas de orientación: «Cómo acompañar» fusiona «Qué puedes preguntarle» y «Qué te toca a ti» (JUA-23, decisión de producto del 11-11-2026). El resto del panel no cambia.

### [1.1.1] — 28 de octubre de 2026

- Duraciones de referencia de JUA-27, con decisiones de producto del 28 de octubre de 2026:
  - Sin duración declarada, la menstruación pasa de los días 1 a 3 a los días **1 a 5** (ME-01, ME-02, ME-06, RU-05b, sección 3.2 y sección 4.2). Los días 1 a 3 quedan como «primeros días, de más flujo».
  - La rueda pinta la fase lútea con 12 días y la ventana ovulatoria estimada como un segmento de 3 días con bordes difusos. El rango de 10 a 16 días se explica como banda de incertidumbre (RU-05).
  - El tramo de los días previos a la menstruación dura 7 días (IT-01, IT-09).

### [1.1.0] — 19 de octubre de 2026

- Se traslada la especificación a `docs/product/` con versión en el nombre del archivo. La v1.0 se conserva sin cambios en `info/`.
- Se añade la rueda del ciclo (3.1): qué muestra, qué no puede significar, estados excepcionales, accesibilidad y diferencia con CON-036. Origen: criterio de aceptación de JUA-5.
- Se añade la sección 4.3: las duraciones del ciclo y del sangrado se ajustan a lo que declare la persona afectada en el consentimiento inicial, con su propio alcance local.
- Se añade la sección 3.2: sin subfases; menstruación durante la duración declarada o, en su defecto, en los días 1 a 3 desde un inicio confirmado; indicación de los días previos a la menstruación como estimación, con su tabla de coherencia con las salvaguardas.
- Filas nuevas en las secciones 3 y 7. Ajustes en las secciones 1, 2, 4.2, 5, 6 y 8 para incluir la rueda y la indicación temporal. Se añade la tabla de diferencias del prototipo.

### [1.0] — 17 de septiembre de 2026

- Versión entregada en `info/Consona_entrega_completa/archivos_compartidos/`.

## Referencias

- [Definición de aplicación](../../info/Consona_entrega_completa/archivos_compartidos/CONSONA_DEFINICION_DE_APP.md), §5.
- [ADR-001: control local y consentimiento](../../info/Consona_entrega_completa/archivos_compartidos/CONSONA_ADR-001_CONTROL_LOCAL_Y_CONSENTIMIENTO.md).
- [ADR-002: aprendizaje local y variabilidad premenstrual](../../info/Consona_entrega_completa/archivos_compartidos/CONSONA_ADR-002_APRENDIZAJE_LOCAL_Y_VARIABILIDAD_PREMENSTRUAL.md).
- [Línea base y backlog](../../info/Consona_entrega_completa/archivos_compartidos/CONSONA_LINEA_BASE_Y_BACKLOG.md): CON-032, CON-034 y CON-036.
- [Fases del ciclo (JUA-10)](../research/jua-10/01-cycle-phases.md).
- [Duraciones de referencia por fase (JUA-27)](../research/JUA-27-duraciones-referencia.md). Se integra con la PR de JUA-27.
- [Auditoría 07: SPM, RCOG](../research/jua-10/audit-07-rcog-pms.md), §4.
- Pantalla «Antes de la regla» v0.7.0 y tarjetas de la fase lútea v0.3.0: `docs/education/spm-tdpm-v0.8.0.md` y `docs/education/home-cards-luteal-v0.4.0.md`, en el paquete de JUA-16. Reglas citadas: U-02, U-03, C-01 a C-04, SPM-04 y H-01 a H-04 (desde la v0.2.0 de las tarjetas, H-01 a H-04 del índice de tarjetas).
