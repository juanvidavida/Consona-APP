# Consona — Paquete v2 de revisión clínica JUA-16 (ADR-002 P7)

**Estado del paquete:** **listo para enviar; se busca persona revisora.** Las decisiones de producto previas están cerradas (sección 7).
**Fecha de preparación:** 7 de diciembre de 2026.
**Responsable del producto:** Juan Vidaechea.

## Por qué hay un paquete v2

El paquete v1 ([`docs/review/jua-16/`](../jua-16/)) se envió el 13 de noviembre de 2026 a una primera persona revisora, que finalmente no ha podido hacer la revisión y no ha dejado comentarios. Como ningún texto llegó a revisarse, este paquete v2 recoge **las versiones actuales** de los artefactos, con los cambios de producto hechos desde entonces (sección 4), en lugar de las versiones congeladas del v1.

El paquete v1 se conserva sin cambios como constancia de lo que se envió. No se usa para la revisión.

## 1. Qué es Consona

Consona es una aplicación educativa dirigida a la persona que acompaña: la pareja de una persona que menstrúa. Su objetivo es que la pareja entienda mejor el ciclo menstrual para actuar en consonancia, preguntando en lugar de suponer.

La aplicación muestra una fase del ciclo **estimada a partir de fechas** y contenido educativo general. No diagnostica, no clasifica, no recomienda tratamientos y no infiere cómo se siente ni qué desea otra persona. Las fechas las registra ella en su propia app mínima, que decide qué comparte. Los textos de este paquete no recogen datos: son contenido estático, igual para todas las personas.

## 2. Qué se pide y a quién

Una revisión profesional del contenido y de los mensajes de derivación de los artefactos de la sección 3, y una decisión explícita sobre si pueden publicarse tal como están, con cambios o no.

La revisión debe cubrir, como mínimo:

1. La exactitud y prudencia de la información sobre el ciclo, la variabilidad premenstrual, el síndrome premenstrual (SPM) y el trastorno disfórico premenstrual (TDPM).
2. Que el lenguaje no sea diagnóstico, determinista ni estigmatizante, y que ninguna fase o patrón se presente como conclusión clínica.
3. Los mensajes de derivación ante síntomas intensos, deterioro de las actividades diarias, riesgo inmediato de autolesión o peligro, y su orientación hacia atención sanitaria o urgente local.
4. Que los mensajes sean visibles y no invasivos.
5. Que no aparezcan deseo sexual, consentimiento sexual, límites, disponibilidad ni conducta de pareja como dato o conclusión.

### Perfil

Una persona profesional sanitaria colegiada en España, sin relación con el proyecto, de cualquiera de estos perfiles:

| Perfil | Encaje |
|---|---|
| Matrona | Fisiología del ciclo, menstruación, dolor menstrual y ovulación. |
| Ginecología | Todo el paquete, incluido el SPM y el TDPM. |
| Medicina de familia | Todo el paquete; especialmente los mensajes de derivación, porque atención primaria es la primera puerta en España. |
| Psicología clínica o psiquiatría | El TDPM, la derivación por riesgo de autolesión, el lenguaje no estigmatizante y la pantalla «Antes de la regla» (A1). |

Si la persona revisora no cubre todo el paquete, marca en el formulario (sección 2) lo que revisa. Lo no marcado queda fuera de su aprobación y se revisa con otra persona. Alcance, plazo y condiciones se acuerdan por escrito antes de empezar. Idioma de trabajo: castellano.

## 3. Artefactos sometidos a revisión

Se revisa **exactamente** la versión identificada aquí. Cualquier cambio posterior genera una versión nueva que requiere revisión de lo modificado. La numeración A1 a A10 es la misma del paquete v1; A11 es nuevo.

| # | Artefacto | Versión | Archivo | SHA-256 |
|---|---|---|---|---|
| A1 | Pantalla «Antes de la regla» (síndrome premenstrual y trastorno disfórico premenstrual) y mensajes de derivación DER-01 y DER-02 | 0.8.1 | [`spm-tdpm-v0.8.1.md`](../../education/spm-tdpm-v0.8.1.md) | `e4a82fdafcd0bfe1a6ede3701675073158b19e414df342e5c666c7e6b0ce99ff` |
| A2 | Tarjetas de la pantalla de inicio en fase lútea | 0.4.0 | [`home-cards-luteal-v0.4.0.md`](../../education/home-cards-luteal-v0.4.0.md) | `b11f6c81cdde120e388c62284c0891744f4890bb023ceafffdd43b78c219f7cc` |
| A3 | Tarjetas de la pantalla de inicio en la menstruación | 0.5.0 | [`home-cards-menstruation-v0.5.0.md`](../../education/home-cards-menstruation-v0.5.0.md) | `d0a0f435128ce7674c91a58ecd24486a0c40cff2612b5ba809fd646c18eb5b15` |
| A4 | Tarjetas de la pantalla de inicio en la fase folicular | 0.5.0 | [`home-cards-follicular-v0.5.0.md`](../../education/home-cards-follicular-v0.5.0.md) | `4e573d662c41c0b800517cd0ba8ffd41a6e664c0fc31ac8f933fe2cb3e36c84b` |
| A5 | Tarjetas de la pantalla de inicio en la ventana ovulatoria estimada | 0.5.0 | [`home-cards-ovulatory-v0.5.0.md`](../../education/home-cards-ovulatory-v0.5.0.md) | `4f566eba59722f49979107eb395a623e8c5e1874c93fc5af6d13707c6657b437` |
| A6 | Pantalla «La menstruación» de «Comprender» | 0.3.1 | [`menstruacion-v0.3.1.md`](../../education/menstruacion-v0.3.1.md) | `d801e528ce0281e159955bc9e167bbd6e2d1632c2d87182665a4d87183190fc2` |
| A7 | Pantalla «La fase folicular» de «Comprender» | 0.3.0 | [`folicular-v0.3.0.md`](../../education/folicular-v0.3.0.md) | `7125005195f63b8edd0d52bf38aeb56b02e3afcd0d8e8f4e4bb9a4d8aa862b83` |
| A8 | Pantalla «La ventana ovulatoria» de «Comprender» | 0.2.1 | [`ovulatoria-v0.2.1.md`](../../education/ovulatoria-v0.2.1.md) | `7006be3b4689b18538a711d675dcb87efeb1efc6df58959ab71f594ffc101101` |
| A9 | Pantalla «La fase lútea» de «Comprender» | 0.4.0 | [`lutea-v0.4.0.md`](../../education/lutea-v0.4.0.md) | `0f76a1c7d1fca55690ce02c3a11b183df3df4eef1768ad9a615cc989fe0ea274` |
| A10 | Previsión de la regla: cuenta atrás, estimaciones sin fecha reciente y calendario | 0.1.3 | [`home-prevision-v0.1.3.md`](../../education/home-prevision-v0.1.3.md) | `85f120d1b0a1d2c9dc6f0151ac458e5e94e78876e6367d9a80a43d4763c4add2` |
| A11 | App de ella: sugerencias para registrar la regla y hasta cuándo lo ve su pareja | 0.1.1 | [`app-ella-sugerencias-v0.1.1.md`](../../education/app-ella-sugerencias-v0.1.1.md) | `7a347cd8791df7b42f731fe2331b4e9633b8a2537dde7b2dc691cefa66001c5f` |

Comprobación de integridad, desde la raíz del repositorio:

```sh
shasum -a 256 docs/education/spm-tdpm-v0.8.1.md docs/education/home-cards-luteal-v0.4.0.md docs/education/home-cards-{menstruation,follicular,ovulatory}-v0.5.0.md docs/education/menstruacion-v0.3.1.md docs/education/folicular-v0.3.0.md docs/education/ovulatoria-v0.2.1.md docs/education/lutea-v0.4.0.md docs/education/home-prevision-v0.1.3.md docs/education/app-ella-sugerencias-v0.1.1.md
```

Cualquier cambio en estos archivos, incluidos sus metadatos, altera el hash: se crea una versión nueva si cambia el texto mostrado, y se actualizan esta tabla, el formulario, el compendio y la maqueta antes del envío.

**Empieza por aquí:** [`MAQUETA.html`](./MAQUETA.html) es una maqueta funcional con las dos apps conectadas: la de quien acompaña y la app mínima de ella. Un simulador de días muestra cómo cambia la pantalla de él, la cuenta atrás, las estimaciones sin fecha reciente y el calendario, y desde la app de ella se puede registrar la regla. Los textos en revisión van marcados con su artefacto («En revisión · A1»…) y su identificador de bloque; los provisionales, como «Borrador · no se revisa». Las fechas son ficticias y el diseño es provisional. Se abre en cualquier navegador y los comentarios se guardan solo en el navegador de quien revisa, que los copia y los envía por correo. Se genera con [`scripts/maqueta/genmaqueta.py`](../../../scripts/maqueta/genmaqueta.py) y la plantilla [`plantilla-maqueta-v3.html`](../../../scripts/maqueta/plantilla-maqueta-v3.html); el generador comprueba antes el SHA-256 de los once artefactos contra la tabla de arriba.

**Para leer de principio a fin:** [`ARTEFACTOS_EN_REVISION.md`](./ARTEFACTOS_EN_REVISION.md) reúne los once artefactos y el índice de reglas de las tarjetas en un solo documento; hay una copia en Word para quien revisa. Es una edición para revisar, generada con [`scripts/revision/gencompendio.py`](../../../scripts/revision/gencompendio.py), que comprueba también las huellas: omite las secciones de cambios e historial de cada documento, que cuentan cómo se llegó a cada texto, y conserva reglas, texto, trazabilidad, exclusiones, decisiones, lo que debe valorar la persona revisora y las referencias. Los documentos completos, con su historial, son los enlazados en la tabla, y si hay diferencias mandan ellos.

El boceto navegable del paquete v1 (`BOCETO.html`) no se rehace: la maqueta muestra los mismos textos en su contexto y con los estados de la previsión.

### Qué leer en cada artefacto

- **Pantalla «Antes de la regla» (A1):** el texto que se muestra está en la sección 4 (bloques SPM-00 a SPM-08) y en la sección 5 (DER-01 y DER-02, con los recursos 112, 024 y 016). Las secciones 1 a 3 explican público, ubicación y reglas; la 6, las fuentes de cada bloque.
- **Tarjetas (A2 a A5):** el texto está en la sección 2 de cada documento. Las reglas comunes H-01 a H-09 están en [`home-cards-index.md`](../../education/home-cards-index.md). Las tarjetas de la fase lútea son lo que la pareja lee en la pantalla de inicio durante los días previos a la menstruación y deben ser coherentes con la pantalla «Antes de la regla». **Ninguna tarjeta queda cubierta implícitamente** por revisar una pantalla: el formulario las evalúa por separado.
- **Previsión de la regla (A10):** el texto está en la sección 2: la cuenta atrás de la siguiente regla, las estimaciones sin fecha reciente, los días previos, el estado «Datos antiguos» y el calendario. Las reglas de cuándo se muestra cada texto están en la especificación del panel, §3.3 y §3.4 ([`panel-principal-v1.1.0.md`](../../product/panel-principal-v1.1.0.md)).
- **App de ella (A11):** el texto está en la sección 2 (SUG-01 a SUG-09). Se revisa el castellano; el catalán lo revisa aparte una persona nativa. Lo lee ella, no su pareja: son las sugerencias para registrar la regla dentro de su app, sin notificaciones, y la línea que le dice hasta cuándo puede ver su pareja lo que comparte.
- **Pantallas de «Comprender» (A6 a A9):** el texto está en la sección «Texto de la pantalla» y en los mensajes de derivación de cada documento. Cada una se basa en la investigación de su fase en [`docs/research/fases/`](../../research/fases/).

## 4. Qué cambia respecto al paquete v1

| # | v1 → v2 | Cambios en el texto que se muestra |
|---|---|---|
| A1 | 0.8.0 → 0.8.1 | Erratas: una coma en SPM-08. DER-01 y DER-02 no cambian. |
| A2 | 0.4.0 → 0.4.0 | Ninguno. Ya tenía un gesto práctico de flexibilidad en «Cómo acompañar». |
| A3 | 0.4.0 → 0.5.0 | «Cómo acompañar» añade «Los planes siguen en pie, y se mueven si ella lo prefiere». |
| A4 | 0.4.0 → 0.5.0 | «Cómo acompañar»: «No hace falta organizar nada en función de su ciclo» pasa a «Si a ella le sirve, podéis mirar juntos el intervalo previsto de la próxima regla antes de cerrar un plan». |
| A5 | 0.4.0 → 0.5.0 | «Cómo acompañar»: «Si tenéis un plan o una decisión pendiente, sácalo tú». |
| A6 | 0.3.0 → 0.3.1 | Erratas: «muchas mujeres» en MEN-06 y sin siglas en las fuentes (MEN-08). DER-01 y DER-02 no cambian. |
| A7 | 0.2.0 → 0.3.0 | FOL-06 deja de decir «No hace falta organizar nada en función de su ciclo» y añade la consulta conjunta y opcional del intervalo previsto. FOL-04 separa el mito de la «fase de energía» de organizar planes juntos y termina con «si tu pareja nota cambios en su caso, lo que ella cuente es lo que vale». |
| A8 | 0.2.0 → 0.2.1 | Erratas: una coma en OVU-08. |
| A9 | 0.4.0 → 0.4.0 | Ninguno. |
| A10 | 0.1.0 → 0.1.3 | «Sin fecha reciente» en lugar de «sin confirmar»; sin la fecha de la última regla confirmada ni el número de ciclos pasados (PRV-04 y PRV-05). «Datos antiguos» ya no atribuye a ella no haber confirmado (PRV-07). El calendario no marca las reglas previstas que pasaron sin fecha nueva, y no distingue si ella no comparte su historial o no hay reglas anteriores (PRV-08). |
| A11 | — → 0.1.1 | Artefacto nuevo. |

El detalle de cada cambio está en el historial de cada documento.

## 5. Qué queda fuera de esta revisión

- Registros de síntomas, inferencias personalizadas, aprendizaje local y el piloto (siguen bloqueados por ADR-001 y ADR-002).
- La rueda del ciclo y el motor de estimación (JUA-25, JUA-27).
- Las traducciones (CON-025), incluido el catalán de A11.
- Los textos marcados «Borrador · no se revisa» en la maqueta.
- La revisión jurídica (JUA-22), la de seguridad frente al control coercitivo (JUA-13 y JUA-44) y la de seguridad técnica (JUA-64).

## 6. Cómo responder

Rellenar el [formulario de revisión](./FORMULARIO_REVISION.md). Cada bloque se marca como **Aprobado**, **Aprobado con cambios** o **No aprobado**, con comentario cuando no se aprueba sin más. La sección final recoge la aprobación explícita.

Después de la revisión, el equipo de producto registra en el mismo formulario qué cambios aplicó y cuáles justificó no aplicar. Si hay cambios en el texto, se genera una versión nueva y se pide confirmación de lo modificado.

## 7. Decisiones de producto cerradas antes del envío

Las decisiones del paquete v1 siguen vigentes ([README del v1](../jua-16/README.md), sección 6): prevalencia del TDPM, recursos 112, 024 y 016, el estereotipo de la mujer «premenstrual» nombrado y desmentido en varias piezas, «mujeres» en las afirmaciones generales, orden y nombre de las tarjetas, parejas que no viven juntas y cuenta atrás con calendario. Desde entonces:

| Origen | Decisión | Efecto en el paquete |
|---|---|---|
| Revisión de producto externa del 13-11-2026, tratada el 16-11-2026 (JUA-49) | Más utilidad sin perder las precauciones. FOL-06 y la tarjeta folicular dejan de desautorizar que la pareja organice planes juntos teniendo en cuenta la regla, si ella quiere. Un gesto práctico (planificar o flexibilidad) en «Cómo acompañar» de las fases que no lo tenían. No se tocan «Qué no asumir» ni A1. | A3 a A5 v0.5.0 y A7 v0.3.0. |
| Criterio de soberanía (JUA-50) | Organizar algo según la fase solo si nace de lo que ella expresa y lo hablan los dos (H-09 de las tarjetas). | FOL-04 y regla H-09 del índice de tarjetas. |
| Sugerencias en la app de ella (13-11-2026) | Sin notificaciones ni avisos programados: la app de ella sugiere registrar la regla al abrirla o al volver a ella, con «Ahora no». | A11. |
| Violencia tecnológica (01-12-2026, JUA-44) | Ningún texto atribuye a ella no haber confirmado una fecha ni cuenta el tiempo que lleva sin hacerlo. El calendario no marca ausencias. | A10 v0.1.2 y v0.1.3. |
| Revisión externa de seguridad (03-12-2026, JUA-43) | Las estimaciones sin fecha reciente no muestran la última regla confirmada. La app de él no dice cuándo llegó el último dato ni cuándo caduca. Ella ve hasta cuándo lo ve su pareja: 30 días desde el último envío. | A10 v0.1.3 y A11 v0.1.1. |

Las siguientes cuestiones **no** son pendientes de producto, sino preguntas expresas a la persona revisora (formulario, sección 4):

- La cifra de prevalencia del TDPM.
- En las tarjetas de la fase lútea: la frase sobre cambios al final de la fase, la mención de la progesterona y el estereotipo en la pantalla de inicio.
- Las decisiones que los documentos A3 a A11 trasladan a la revisión clínica.
- Si las primeras frases de cada tarjeta se sostienen solas, porque la pantalla de inicio podrá mostrarlas en versión compacta (JUA-49).

## 8. Tratamiento de los datos de la persona revisora

El formulario pide nombre, profesión, número de colegiación y especialidad para acreditar la revisión, como exige JUA-16.

**El repositorio de Consona es público.** Por eso, el formulario firmado con datos personales **no se sube al repositorio**: el original se guarda fuera de él, y aquí solo se deja una referencia (fecha, profesión, especialidad y decisión), salvo que la persona revisora consienta por escrito que sus datos se publiquen.
