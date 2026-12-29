# Consona — Paquete v2 de revisión clínica JUA-16 (ADR-002 P7)

**Estado del paquete:** **congelado el 7 de diciembre de 2026, enviado el 8 y revisado por una doctora en medicina, que marca «Apruebo con cambios» y da el visto bueno a los cambios aplicados** (sección 9). Antes del envío, revisado por el responsable del producto ese mismo día. Desde ahora, los trece artefactos no se editan: cualquier cambio va en una versión nueva, con su huella y su revisión. Las decisiones que se piden confirmar están marcadas en cada artefacto (sección 7).
**Fecha de preparación:** 7 de diciembre de 2026.
**Responsable del producto:** Juan Vidaechea.

## Por qué hay un paquete v2

El paquete v1 ([`docs/review/jua-16/`](../jua-16/)) se envió el 13 de noviembre de 2026 a una primera persona revisora, que finalmente no ha podido hacer la revisión y no ha dejado comentarios. Como ningún texto llegó a revisarse, este paquete v2 recoge **las versiones actuales** de los artefactos, con los cambios de producto hechos desde entonces (sección 4), y los numera de nuevo en el orden en que se encuentran en la app.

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
| Matrona | Fisiología del ciclo, menstruación, dolor menstrual, ovulación y la rueda del ciclo. |
| Ginecología | Todo el paquete, incluido el SPM y el TDPM. |
| Medicina de familia | Todo el paquete; especialmente los mensajes de derivación, porque atención primaria es la primera puerta en España. |
| Psicología clínica o psiquiatría | El TDPM, la derivación por riesgo de autolesión, el lenguaje no estigmatizante, la bienvenida (A1) y «Antes de la regla» (A12). |

Si la persona revisora no cubre todo el paquete, marca en el formulario (sección 2) lo que revisa. Lo no marcado queda fuera de su aprobación y se revisa con otra persona. Alcance, plazo y condiciones se acuerdan por escrito antes de empezar. Idioma de trabajo: castellano.

## 3. Artefactos sometidos a revisión

Se revisa **exactamente** la versión identificada aquí. Cualquier cambio posterior genera una versión nueva que requiere revisión de lo modificado. El orden es el de la app: la bienvenida, la pantalla de inicio («Hoy»), «Comprender», «Antes de la regla» y la app de ella.

| # | Artefacto | Versión | Archivo | SHA-256 |
|---|---|---|---|---|
| A1 | Bienvenida de las dos apps | 0.1.0 | [`bienvenida-v0.1.0.md`](../../education/bienvenida-v0.1.0.md) | `9ec925690401c6c0821d5a09b24b1d75c3c80d74a6fc723b08965d6bd2246319` |
| A2 | Cómo dibuja Consona el ciclo: la rueda y «Cómo funciona» | 0.1.0 | [`rueda-ciclo-v0.1.0.md`](../../education/rueda-ciclo-v0.1.0.md) | `0a7d98c21ebe27fe62ed0bb36c5964aad29949f73b342cbb73d55b5bca22d991` |
| A3 | Previsión de la regla: cuenta atrás, estimaciones sin fecha reciente y calendario | 0.1.3 | [`home-prevision-v0.1.3.md`](../../education/home-prevision-v0.1.3.md) | `726a92d712e0ff4a2f10b18312418f321d1496632116081ff978436d0d750498` |
| A4 | Tarjetas de la pantalla de inicio en la menstruación | 0.6.0 | [`home-cards-menstruation-v0.6.0.md`](../../education/home-cards-menstruation-v0.6.0.md) | `dbabe39191f2da17bbf7d8291f9a072153a4d9a99f741e023ff912145b9a55be` |
| A5 | Tarjetas de la pantalla de inicio en la fase folicular | 0.6.0 | [`home-cards-follicular-v0.6.0.md`](../../education/home-cards-follicular-v0.6.0.md) | `a677899d791579c133532b660016c74065cf9d29d24d35976967441f5299ee73` |
| A6 | Tarjetas de la pantalla de inicio en la ventana ovulatoria estimada | 0.6.0 | [`home-cards-ovulatory-v0.6.0.md`](../../education/home-cards-ovulatory-v0.6.0.md) | `9f32504a308d93091b4364907383e302d7274cad746a9b36634b11c46ec78cce` |
| A7 | Tarjetas de la pantalla de inicio en fase lútea | 0.5.0 | [`home-cards-luteal-v0.5.0.md`](../../education/home-cards-luteal-v0.5.0.md) | `4741aa9c60d2f803208fd35bfa776fcbb0caad6eea08734507584aca138495f6` |
| A8 | Pantalla «La menstruación» de «Comprender» | 0.3.1 | [`menstruacion-v0.3.1.md`](../../education/menstruacion-v0.3.1.md) | `4b4f047d8f868ea748a538c3c1bebd7bd4635f90c03d0fb9692007a47b908967` |
| A9 | Pantalla «La fase folicular» de «Comprender» | 0.3.0 | [`folicular-v0.3.0.md`](../../education/folicular-v0.3.0.md) | `587382294edb94aa422d3e83d356c1fac5784603e25b25949cc64756e89213a2` |
| A10 | Pantalla «La ventana ovulatoria» de «Comprender» | 0.2.1 | [`ovulatoria-v0.2.1.md`](../../education/ovulatoria-v0.2.1.md) | `957f0ffdf1806988f539b989f4966dc7075a29aedcde8a62a58e08f1d22c9e19` |
| A11 | Pantalla «La fase lútea» de «Comprender» | 0.4.0 | [`lutea-v0.4.0.md`](../../education/lutea-v0.4.0.md) | `0f76a1c7d1fca55690ce02c3a11b183df3df4eef1768ad9a615cc989fe0ea274` |
| A12 | Pantalla «Antes de la regla» (síndrome premenstrual y trastorno disfórico premenstrual) y mensajes de derivación DER-01 y DER-02 | 0.8.1 | [`spm-tdpm-v0.8.1.md`](../../education/spm-tdpm-v0.8.1.md) | `04804a3c471200edd6ea88a1e155d55756fefce49595c386bc04807fa5ae5b6d` |
| A13 | App de ella: sugerencias para registrar la regla y hasta cuándo lo ve su pareja | 0.1.1 | [`app-ella-sugerencias-v0.1.1.md`](../../education/app-ella-sugerencias-v0.1.1.md) | `9a5ae4a5846cf1744c5f457b69df91841d5ce88e7290a283f60390eb4774c4c3` |

Comprobación de integridad, desde la raíz del repositorio:

```sh
shasum -a 256 docs/education/bienvenida-v0.1.0.md docs/education/rueda-ciclo-v0.1.0.md docs/education/home-prevision-v0.1.3.md docs/education/home-cards-{menstruation,follicular,ovulatory}-v0.6.0.md docs/education/home-cards-luteal-v0.5.0.md docs/education/menstruacion-v0.3.1.md docs/education/folicular-v0.3.0.md docs/education/ovulatoria-v0.2.1.md docs/education/lutea-v0.4.0.md docs/education/spm-tdpm-v0.8.1.md docs/education/app-ella-sugerencias-v0.1.1.md
```

Cualquier cambio en estos archivos, incluidos sus metadatos, altera el hash: se crea una versión nueva si cambia el texto mostrado, y se actualizan esta tabla, el formulario, el compendio y la maqueta antes del envío.

**Empieza por aquí:** [`MAQUETA.html`](./MAQUETA.html) es una maqueta funcional con las dos apps conectadas: la de quien acompaña y la app mínima de ella. Empieza por la bienvenida de él. Un simulador de días muestra cómo cambia la pantalla de inicio, la cuenta atrás, las estimaciones sin fecha reciente y el calendario, y desde la app de ella se puede registrar la regla. Los textos en revisión van marcados con su artefacto («En revisión · A1»…) y su identificador de bloque; los provisionales, como «Borrador · no se revisa». Las fechas son ficticias y el diseño es provisional. Se abre en cualquier navegador y los comentarios se guardan solo en el navegador de quien revisa, que los copia y los envía por correo. Se genera con [`scripts/maqueta/genmaqueta.py`](../../../scripts/maqueta/genmaqueta.py) y la plantilla [`plantilla-maqueta-v3.html`](../../../scripts/maqueta/plantilla-maqueta-v3.html); el generador comprueba antes el SHA-256 de los trece artefactos contra la tabla de arriba.

**Para leer de principio a fin:** [`ARTEFACTOS_EN_REVISION.md`](./ARTEFACTOS_EN_REVISION.md) reúne los trece artefactos y el índice de reglas de las tarjetas en un solo documento; hay una copia en Word para quien revisa. Es una edición para revisar, generada con [`scripts/revision/gencompendio.py`](../../../scripts/revision/gencompendio.py), que comprueba también las huellas. Cada artefacto empieza por una ficha (título, estado, público y tono), lo que debe valorar la persona revisora, las decisiones que se le piden confirmar y el texto que se muestra; después vienen las reglas, la trazabilidad, las exclusiones, las decisiones cerradas y las referencias. Omite las secciones de cambios e historial, que cuentan cómo se llegó a cada texto. Los documentos completos, con su historial, son los enlazados en la tabla, y si hay diferencias mandan ellos.

### Qué leer en cada artefacto

- **Bienvenida (A1):** el texto está en la sección 2: los cuatro pasos de la app de él (BIE-01 a BIE-04), la confirmación (BIE-05) y el bloque con el que la app de ella muestra lo que lee él (BIE-06). BIE-02 resume los principios de «Antes de la regla» y BIE-04 propone una conversación para empezar.
- **Rueda y «Cómo funciona» (A2):** la sección 1 explica qué dibuja la rueda y con qué duraciones de referencia; la sección 2 fija sus rótulos y el texto de «Cómo funciona».
- **Previsión de la regla (A3):** el texto está en la sección 2: la cuenta atrás de la siguiente regla, las estimaciones sin fecha reciente, los días previos, el estado «Datos antiguos» y el calendario. Las reglas de cuándo se muestra cada texto están en la especificación del panel, §3.3 y §3.4 ([`panel-principal-v1.1.0.md`](../../product/panel-principal-v1.1.0.md)).
- **Tarjetas (A4 a A7), en el orden del ciclo:** el texto está en la sección 2 de cada documento. Las reglas comunes H-01 a H-10 están en [`home-cards-index.md`](../../education/home-cards-index.md). «Cómo acompañar» incluye en cada fase una pista condicional («si te ha contado que…»). Las tarjetas de la fase lútea son lo que la pareja lee en la pantalla de inicio durante los días previos a la menstruación y deben ser coherentes con «Antes de la regla». **Ninguna tarjeta queda cubierta implícitamente** por revisar una pantalla: el formulario las evalúa por separado.
- **Pantallas de «Comprender» (A8 a A11):** el texto está en la sección «Texto de la pantalla» y en los mensajes de derivación de cada documento. Cada una se basa en la investigación de su fase en [`docs/research/fases/`](../../research/fases/).
- **Pantalla «Antes de la regla» (A12):** el texto que se muestra está en la sección 4 (bloques SPM-00 a SPM-08) y en la sección 5 (DER-01 y DER-02, con los recursos 112, 024 y 016). Se llega a ella desde la bienvenida, desde «Cómo funciona» y desde la pantalla «La fase lútea».
- **App de ella (A13):** el texto está en la sección 2 (SUG-01 a SUG-09). Se revisa el castellano; el catalán lo revisa aparte una persona nativa. Lo lee ella, no su pareja: son las sugerencias para registrar la regla dentro de su app, sin notificaciones, y la línea que le dice hasta cuándo puede ver su pareja lo que comparte.

## 4. Qué cambia respecto al paquete v1

| v2 | v1 | Versión | Cambios en el texto que se muestra |
|---|---|---|---|
| A1 | — | 0.1.0 | Nuevo. Sustituye al borrador de bienvenida de la maqueta. |
| A2 | — | 0.1.0 | Nuevo. La rueda quedaba fuera de la revisión; el texto de «Cómo funciona» era un borrador. |
| A3 | A10 | 0.1.0 → 0.1.3 | «Sin fecha reciente» en lugar de «sin confirmar»; sin la fecha de la última regla confirmada ni el número de ciclos pasados (PRV-04 y PRV-05). «Datos antiguos» ya no atribuye a ella no haber confirmado (PRV-07). El calendario no marca las reglas previstas que pasaron sin fecha nueva, y no distingue si ella no comparte su historial o no hay reglas anteriores (PRV-08). |
| A4 | A3 | 0.4.0 → 0.6.0 | «Cómo acompañar»: pista condicional sobre el dolor o el cansancio («si te ha contado que…»), y los planes siguen en pie, aunque se mueven si ella lo prefiere. |
| A5 | A4 | 0.4.0 → 0.6.0 | «Cómo acompañar»: deja de decir «No hace falta organizar nada en función de su ciclo»; pista condicional sobre los planes, y mirar juntos el intervalo previsto si a ella le sirve. |
| A6 | A5 | 0.4.0 → 0.6.0 | «Cómo acompañar»: pista condicional para cuando ella se encuentra peor a mitad de ciclo; «si tenéis un plan o una decisión pendiente, sácalo tú». |
| A7 | A2 | 0.4.0 → 0.5.0 | «Cómo acompañar»: pista condicional sobre los cambios que algunas mujeres notan antes de la regla. |
| A8 | A6 | 0.3.0 → 0.3.1 | Erratas: «muchas mujeres» en MEN-06 y sin siglas en las fuentes (MEN-08). DER-01 y DER-02 no cambian. |
| A9 | A7 | 0.2.0 → 0.3.0 | FOL-06 deja de decir «No hace falta organizar nada en función de su ciclo» y añade la consulta conjunta y opcional del intervalo previsto. FOL-04 separa el mito de la «fase de energía» de organizar planes juntos y termina con «si tu pareja nota cambios en su caso, lo que ella cuente es lo que vale». |
| A10 | A8 | 0.2.0 → 0.2.1 | Erratas: una coma en OVU-08. |
| A11 | A9 | 0.4.0 | Ninguno. |
| A12 | A1 | 0.8.0 → 0.8.1 | Erratas: una coma en SPM-08. DER-01 y DER-02 no cambian. |
| A13 | — | 0.1.1 | Nuevo. |

El detalle de cada cambio está en el historial de cada documento.

## 5. Qué queda fuera de esta revisión

- Registros de síntomas, inferencias personalizadas, aprendizaje local y el piloto (siguen bloqueados por ADR-001 y ADR-002).
- El código del motor de estimación (CON-032). Lo que la rueda dibuja y con qué cifras sí se revisa, en A2.
- Las traducciones (CON-025), incluido el catalán de A13.
- Los textos marcados «Borrador · no se revisa» en la maqueta.
- La revisión jurídica (JUA-22), la de seguridad frente al control coercitivo (JUA-13 y JUA-44) y la de seguridad técnica (JUA-64).

## 6. Cómo responder

Rellenar el [formulario de revisión](./FORMULARIO_REVISION.md). Cada bloque se marca como **Aprobado**, **Aprobado con cambios** o **No aprobado**, con comentario cuando no se aprueba sin más. La sección final recoge la aprobación explícita.

Después de la revisión, el equipo de producto registra en el mismo formulario qué cambios aplicó y cuáles justificó no aplicar. Si hay cambios en el texto, se genera una versión nueva y se pide confirmación de lo modificado.

## 7. Decisiones de producto

**Cómo leer el estado de cada decisión.** Una decisión **a confirmar en la revisión** está tomada por el equipo de producto y el texto ya la aplica, pero depende de un criterio sanitario: la persona revisora puede confirmarla o pedir que cambie. Una decisión **cerrada** no depende de la revisión clínica (es de producto, de datos o técnica), aunque la persona revisora puede comentarla. En los documentos anteriores al 07-12-2026 aparecen como «Resuelta» o «Aceptada»; el compendio las agrupa en esas dos categorías según pidan o no la valoración de la persona revisora.

Las decisiones del paquete v1 siguen vigentes ([README del v1](../jua-16/README.md), sección 6): prevalencia del TDPM, recursos 112, 024 y 016, el estereotipo de la mujer «premenstrual» nombrado y desmentido en varias piezas, «mujeres» en las afirmaciones generales, orden y nombre de las tarjetas, parejas que no viven juntas y cuenta atrás con calendario. Desde entonces:

| Origen | Decisión | Efecto en el paquete |
|---|---|---|
| Revisión de producto externa del 13-11-2026, tratada el 16-11-2026 (JUA-49) | Más utilidad sin perder las precauciones. FOL-06 y la tarjeta folicular dejan de desautorizar que la pareja organice planes juntos teniendo en cuenta la regla, si ella quiere. | A5 y A9. |
| Criterio de soberanía (JUA-50) | Organizar algo según la fase solo si nace de lo que ella expresa y lo hablan los dos (H-09 de las tarjetas). | FOL-04 y regla H-09. |
| Sugerencias en la app de ella (13-11-2026) | Sin notificaciones ni avisos programados: la app de ella sugiere registrar la regla al abrirla o al volver a ella, con «Ahora no». | A13. |
| Violencia tecnológica (01-12-2026, JUA-44) | Ningún texto atribuye a ella no haber confirmado una fecha ni cuenta el tiempo que lleva sin hacerlo. El calendario no marca ausencias. | A3. |
| Revisión externa de seguridad (03-12-2026, JUA-43) | Las estimaciones sin fecha reciente no muestran la última regla confirmada. La app de él no dice cuándo llegó el último dato ni cuándo caduca. Ella ve hasta cuándo lo ve su pareja: 30 días desde el último envío. | A3 y A13. |
| Revisión de producto del 07-12-2026 | Los principios de «Antes de la regla» pasan a la bienvenida de los dos, con la pantalla como lectura opcional, y la app de ella muestra lo que lee él. | A1 (a confirmar en la revisión). |
| Revisión de producto del 07-12-2026 | La rueda y sus duraciones de referencia entran en la revisión clínica. | A2 (a confirmar en la revisión). |
| Revisión de producto del 07-12-2026 | «Cómo acompañar» se repetía entre fases. Cada fase añade una pista condicional sobre lo que varía de una mujer a otra (regla H-10), y la bienvenida propone una conversación para empezar que Consona no registra. | A1, A4 a A7 (a confirmar en la revisión). |
| Revisión de producto del 07-12-2026 | Los artefactos se numeran en el orden en que se encuentran en la app, y las tarjetas, en el orden del ciclo. | Numeración A1 a A13. |
| **Revisión clínica de este paquete** (resultado recibido el 28-12-2026) | **No acepta PRV-04 ni PRV-05 de A3.** «No mostrar menstruación como estado actual sin registro; ofrecer contenido general sin asignación temporal» y «suspender fases extrapoladas a ciclos no confirmados; la incertidumbre acumulada no permite inferir la fase». Producto lo aplica el 28-12 con la opción C de CON-013 V-01: pasada la ventana prevista sin una fecha nueva, Consona deja de estimar y muestra contenido general de las fases. | Fuera del paquete, que no cambia: [`home-prevision-v0.1.4.md`](../../education/home-prevision-v0.1.7.md) (A3), [`rueda-ciclo-v0.1.1.md`](../../education/rueda-ciclo-v0.1.3.md) (A2) y [`bienvenida-v0.1.3.md`](../../education/bienvenida-v0.1.3.md) (A1); panel v1.6.0. |
| **Revisión clínica de este paquete**, bienvenida (A1) | BIE-05 aceptado; BIE-01 a BIE-04 y BIE-06 aceptados con cambios, que son propuestas y no exigencias. Producto las valora el 28-12 y las incorpora: la fase estimada puede no ser la real; el ánimo y los síntomas no se deducen de una fecha, con el estereotipo nombrado sin recrear su imagen; día contado frente a fase estimada y anticonceptivos hormonales, sin preguntar por el método; la conversación, opcional para los dos; ella ve todo lo que lee él. | [`bienvenida-v0.1.3.md`](../../education/bienvenida-v0.1.3.md); nota para ella en [`consentimiento-ella-v0.1.8.md`](../../product/consentimiento-ella-v0.1.8.md) (4.5). |
| **Revisión clínica de este paquete**, rueda (A2) | RUE-04 y RUE-06 a RUE-08 aceptados; sección 1, RUE-01 a RUE-03, RUE-05 y RUE-09 aceptados con cambios. Producto los valora el 28-12: se incorporan las cifras como ejemplo general, el rótulo «Fase estimada» sobre la rueda, que la ventana no es fase ni ventana fértil, la descripción accesible, «estima un posible momento» y, para el estado sin estimación, «No se puede estimar la fase actual ni la próxima regla». **Se desestiman RUE-02** (repetir «fase estimada» en el centro: ya lo dicen el rótulo de la rueda y otros textos) **y diferenciar a la vista la rueda de referencia** (la app de él no sabe de dónde sale la duración, y saberlo exigiría enviarle un dato más sobre ella). | [`rueda-ciclo-v0.1.3.md`](../../education/rueda-ciclo-v0.1.3.md); [`home-prevision-v0.1.5.md`](../../education/home-prevision-v0.1.7.md) (PRV-07); panel v1.6.2. |
| **Revisión clínica de este paquete**, previsión (A3) | PRV-03 y PRV-07 aceptados; PRV-01, PRV-02, PRV-06 y PRV-08 aceptados con cambios (PRV-04 y PRV-05, más arriba). Producto los valora el 28-12: el intervalo de la cuenta atrás ya se presenta como orientativo, así que solo se corrige la especificación del panel; **PRV-06 se retira entero** (en lugar de renombrarlo: repetía la cuenta atrás, era una etiqueta premenstrual y recreaba una cuenta atrás con el alcance «fase»); el calendario separa «Reglas registradas» y «Próxima regla estimada», muestra solo la próxima regla y dice «(duración estimada)». | [`home-prevision-v0.1.6.md`](../../education/home-prevision-v0.1.7.md); panel v1.6.3; CON-030 §2.1 y [`consentimiento-ella-v0.1.8.md`](../../product/consentimiento-ella-v0.1.8.md) (lo que él puede deducir del calendario). |
| **Revisión clínica de este paquete**, tarjetas (A4 a A7) | Cinco tarjetas aceptadas y siete con cambios. Producto las valora el 28-12: sin la variante de la duración declarada en la menstruación (además, no podía darse: ese dato no llega al móvil de él); sin las cifras de 15–20 y 12 días; mirar el intervalo previsto solo si ella lo propone; sin la «decisión pendiente» en la ventana ovulatoria; el estereotipo de la tarjeta lútea, sin su imagen. Para PR-01, PR-12 y PR-13: las tarjetas van bajo «Sobre la fase estimada», con la nota «Información general. No te dice cómo está tu pareja.», en versión compacta. Lo demás ya se cumplía en el texto. | Menstruación, folicular y ovulatoria v0.7.0; lútea v0.6.0; índice de tarjetas (H-01, H-06, H-11, H-12); panel v1.6.4. |
| **Revisión clínica de este paquete**, ayuda urgente y profesional (DER-01 y DER-02 de A8 a A12; PR-17, PR-23 y PR-24) | Producto lo valora el 28-12 y lo incorpora: el DER-02 de la menstruación separa los síntomas graves (112 sin esperar) del sangrado muy abundante y persistente (urgencias, aunque no haya otros síntomas), sin la copa ni la ropa interior absorbente; los cinco DER-01 añaden que lo grave y repentino no espera a la consulta; el DER-02 de la fase lútea y de «Antes de la regla» se dirige a quien lo sufre y dice cuándo es el 112. Para PR-17: la app de él no tenía un acceso permanente a la ayuda urgente; ahora tiene una «Ayuda» siempre en la cabecera, y la de ella añade el 024. | Menstruación v0.3.2, folicular v0.3.1, ovulatoria v0.2.2, lútea v0.4.1 (después, v0.3.3, v0.3.2, v0.2.3 y v0.4.2), «Antes de la regla» v0.8.2; mapa C.3 y A.3; CON-030 §2.2; CON-013 §6. |
| **Revisión clínica de este paquete**, «Comprender» (A8 a A11; PR-15, PR-16, PR-19, PR-20) | Producto lo valora el 28-12. Se incorpora: que MEN-02 describe un ciclo típico; MEN-03b con «registra» y la duración dibujada; la fuente de la cifra de dolor y la endometriosis como ejemplo (MEN-04); la LH en FOL-02; «si ella te lo propone» (FOL-06); la ventana no es fase ni ventana fértil (OVU-03); **OVU-04 sin la cifra** de ciclos sin ovulación (un solo estudio, una medición, edad media de 41,7 años); el embarazo aunque la ovulación llegue días después (OVU-05); 12 días como referencia (LUT-03); los ejemplos de LUT-05 no son una lista de vigilancia; LUT-07 sin «si la notas distinta». En MEN-05, FOL-04, FOL-05 y LUT-06, sin absolutos sobre la cognición ni comparaciones causales. **El estereotipo completo queda solo en SPM-05**; MEN-05 y LUT-06 llevan la versión corta. Sin cambios donde ya se cumplía (FOL-03b, y LUT-04 con «como estimación»). Fuentes completas: bloque aparte. | Menstruación v0.3.3, folicular v0.3.2, ovulatoria v0.2.3 y lútea v0.4.2. |
| **Revisión clínica de este paquete**, «Antes de la regla» (A12; PR-21, PR-22, PR-25, PR-26) | Producto lo valora el 28-12. Se incorpora: en SPM-03, el intervalo casi sin síntomas tras la regla, que el profesional descarta otros problemas y que el TDPM no es solo un SPM más intenso, sin convertirlo en criterios para evaluar a la pareja; en SPM-04, el día contado frente a la fase estimada y que la media no quita importancia a lo que una mujer nota; en SPM-05, la explicación completa del estereotipo, ahora la única, con menos repetición y sin «pesan mucho más»; en SPM-06, el 1,6 % con su intervalo en llano (verificado con el texto completo de Reilly 2024: 1,0–2,5 %) y que no se extrapola. PR-25 y PR-26 confirman el planteamiento: sin cambios. LUT-05 se ajusta para no contradecir SPM-03. | «Antes de la regla» v0.8.3; lútea v0.4.3. |
| **Revisión clínica de este paquete**, sugerencias de la app de ella (A13; PR-27) | Producto lo valora el 28-12. Se incorpora: SUG-01 separa registrar de compartir; SUG-06 dice «como máximo» y lleva un «Más información» sobre la renovación, la retirada y las copias externas; SUG-07 y la vista previa dicen «podrá ver» / «puede ver»; SUG-09 lleva el aviso de estimación y de que no sirve como anticonceptivo; SUG-02 se muestra sin realce. **Se desestiman:** que SUG-04 deje de reaparecer (es una invitación que «Ahora no» ya aplaza, y volver a salir ayuda a mantener las fechas al día) y reforzar en SUG-03 y SUG-08 que no registrar no es un retraso (obligaría a escribir «retraso», que S-02 prohíbe). | [`app-ella-sugerencias-v0.1.2.md`](../../education/app-ella-sugerencias-v0.1.2.md); CON-030 §2.1 y §2.2; panel v1.6.5; consentimiento de ella v0.1.5. |
| **Revisión clínica de este paquete**, cifras y fuentes (MEN-08, FOL-07, OVU-08, LUT-08, SPM-08) | Producto lo hace el 28-12. Cada cifra de las pantallas se comprueba contra su fuente: las de la encuesta de la SEC 2024, Reilly 2024, ASRM 2022 y Johnson 2018, contra el texto completo; el resto, contra sus fichas verificadas. Todas cuadran salvo una exageración en OVU-03 («muy pocas» pasa a «solo una minoría, en torno a una de cada siete»). Las cuatro pantallas de fase reciben su lista de referencias completas con enlace (pantalla 2.4), generada desde la trazabilidad; «Antes de la regla» ya la tenía. LUT-08 nombra el ensayo con parejas de 2017. Los números de ayuda (112, 024, 016) se vuelven a comprobar en las webs oficiales el 28-12. | Menstruación v0.3.4, folicular v0.3.3, ovulatoria v0.2.4 y lútea v0.4.4. |
| Corrección de producto tras la revisión (29-12-2026), sin contenido clínico | BIE-01, BIE-03 y RUE-04 decían que ella comparte sus fechas; se quedan en su móvil y a él le llega solo lo que decide compartir ([`bienvenida-v0.1.3.md`](../../education/bienvenida-v0.1.3.md), [`rueda-ciclo-v0.1.3.md`](../../education/rueda-ciclo-v0.1.3.md)). |
| Cambio de redacción posterior al visto bueno (29-12-2026), por la revisión de violencia (CON-013, V-01) | PRV-07, aceptado en este paquete, pasa de «No se puede estimar la fase actual ni la próxima regla» a «La estimación no está disponible en este momento. Puedes consultar la información general sobre el ciclo.» No cambia cuándo aparece ni el contenido. **Criterio médico: conforme** (producto lo comunica el 29-12-2026). | [`home-prevision-v0.1.7.md`](../../education/home-prevision-v0.1.7.md). |
| Segundo cambio posterior al visto bueno (29-12-2026), por la lectura completa de un estudio (FENDURA, FS-14) | FOL-04 pasa de «Incluso en deportistas, con la fase comprobada en análisis de sangre, no se han encontrado cambios en el esfuerzo que perciben ni en lo preparadas que se sienten. Uno de esos estudios se hizo en Madrid con deportistas de resistencia entrenadas.» a «En deportistas, con la fase comprobada en análisis de sangre, los estudios encuentran pocos cambios o ninguno en el esfuerzo que perciben. Uno de ellos, hecho en Madrid, tampoco los encontró en lo preparadas que se sentían.» **Criterio médico: pendiente de confirmar.** | [`folicular-v0.3.4.md`](../../education/folicular-v0.3.4.md) (D-08). |

## 8. Tratamiento de los datos de la persona revisora

El formulario pide nombre, profesión, número de colegiación y especialidad para acreditar la revisión, como exige JUA-16.

**El repositorio de Consona es público.** Por eso, el formulario firmado con datos personales **no se sube al repositorio**: el original se guarda fuera de él, y aquí solo se deja una referencia (fecha, profesión, especialidad y decisión), salvo que la persona revisora consienta por escrito que sus datos se publiquen.

## 9. Resultado de la revisión

| Campo | Valor |
|---|---|
| Quién revisa | Doctora en medicina. Su identidad no se publica (sección 8). |
| Alcance | Los trece artefactos, en castellano. |
| Decisión (formulario, sección 6) | **Apruebo con cambios.** Según el formulario, es efectiva cuando se aplican los cambios marcados como AC y se confirma la versión resultante. |
| Constancia | Formulario guardado fuera del repositorio. Fecha del formulario: 29-12-2026. |
| Cambios | Aplicados el 28-12-2026, uno a uno (sección 7). Con ajustes: BIE-02 mantiene el estereotipo nombrado, sin recrear su imagen, y PRV-06 se retira en lugar de renombrarse. |
| Propuestas que producto no aplica, con su motivo en la sección 7 | RUE-02 (repetir «fase estimada» en el centro de la rueda); diferenciar a la vista la rueda de referencia; que SUG-04 deje de reaparecer; reforzar en SUG-03 y SUG-08 que no registrar no es un retraso. |
| Visto bueno a los cambios | **Dado; producto lo comunica el 29-12-2026.** La constancia se guarda fuera del repositorio. Abarca las versiones finales, las propuestas no aplicadas y los cambios del 29-12: el orden de la ayuda urgente en [«Antes de la regla» v0.8.4](../../education/spm-tdpm-v0.8.4.md), que va antes de la introducción, y la corrección de BIE-01, BIE-03 y RUE-04. |

Se refiere solo a contenido educativo estático: no autoriza registros, inferencias ni el piloto.
