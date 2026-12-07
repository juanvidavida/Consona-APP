# Formulario de revisión clínica — JUA-16 (ADR-002 P7), paquete v2

Artefactos revisados, en el orden en que se encuentran en la app (ver [README](./README.md), sección 3, que da el SHA-256 de cada uno):

| # | Artefacto | Versión |
|---|---|---|
| A1 | Bienvenida de las dos apps | 0.1.0 |
| A2 | Cómo dibuja Consona el ciclo: la rueda y «Cómo funciona» | 0.1.0 |
| A3 | Previsión de la regla: cuenta atrás, estimaciones sin fecha reciente y calendario | 0.1.3 |
| A4 | Tarjetas de la pantalla de inicio en la menstruación | 0.6.0 |
| A5 | Tarjetas de la pantalla de inicio en la fase folicular | 0.6.0 |
| A6 | Tarjetas de la pantalla de inicio en la ventana ovulatoria estimada | 0.6.0 |
| A7 | Tarjetas de la pantalla de inicio en fase lútea | 0.5.0 |
| A8 | Pantalla «La menstruación» | 0.3.1 |
| A9 | Pantalla «La fase folicular» | 0.3.0 |
| A10 | Pantalla «La ventana ovulatoria» | 0.2.1 |
| A11 | Pantalla «La fase lútea» | 0.4.0 |
| A12 | Pantalla «Antes de la regla» (síndrome premenstrual y trastorno disfórico premenstrual) | 0.8.1 |
| A13 | App de ella: sugerencias para registrar la regla y hasta cuándo lo ve su pareja (texto en castellano) | 0.1.1 |

Para ver dónde aparece cada bloque en la app, abre la [maqueta](./MAQUETA.html) y activa «Mostrar los códigos de bloque»: cada bloque lleva el mismo identificador que este formulario. Para leer los textos completos de principio a fin, el [compendio](./ARTEFACTOS_EN_REVISION.md).

Decisiones posibles por bloque: **A** = Aprobado · **AC** = Aprobado con cambios · **NA** = No aprobado.

> **Datos personales.** El repositorio de Consona es público. Este formulario, una vez relleno con los datos de la sección 1, **no se sube al repositorio**: el original se guarda fuera de él (README, sección 8).

## 1. Persona revisora

| Campo | Respuesta |
|---|---|
| Nombre y apellidos | |
| Profesión | |
| Especialidad | |
| Número de colegiación y colegio profesional | |
| Experiencia relevante (salud menstrual, salud mental perinatal o reproductiva, atención primaria…) | |
| Fecha de la revisión | |
| Relación con Consona o conflictos de interés | |
| Consentimiento para publicar estos datos en el repositorio público del proyecto (sí / no; por defecto, no) | |

## 2. Alcance aceptado

Marcar lo revisado. Lo no marcado queda fuera de la aprobación y se revisa con otra persona (README, sección 2).

- [ ] A1 · Bienvenida: los cuatro pasos de la app de él, la confirmación y el bloque de la app de ella (BIE-01 a BIE-06).
- [ ] A2 · La rueda (qué dibuja y con qué duraciones de referencia) y el texto de «Cómo funciona» (RUE-01 a RUE-09).
- [ ] A3 · Previsión de la regla: cuenta atrás, estimaciones sin fecha reciente, días previos, datos antiguos y calendario.
- [ ] A4 · Tarjetas de la menstruación: texto de las tres tarjetas.
- [ ] A5 · Tarjetas de la fase folicular: texto de las tres tarjetas.
- [ ] A6 · Tarjetas de la ventana ovulatoria estimada: texto de las tres tarjetas.
- [ ] A7 · Tarjetas de fase lútea: texto de las tres tarjetas.
- [ ] A8 · Pantalla «La menstruación»: texto y mensajes de derivación.
- [ ] A9 · Pantalla «La fase folicular»: texto y mensaje de derivación.
- [ ] A10 · Pantalla «La ventana ovulatoria»: texto y mensaje de derivación.
- [ ] A11 · Pantalla «La fase lútea»: texto y mensajes de derivación.
- [ ] A12 · Pantalla «Antes de la regla»: texto visible (SPM-00 a SPM-08).
- [ ] A12 · Pantalla «Antes de la regla»: mensajes de derivación (DER-01 y DER-02), incluidos los recursos 112, 024 y 016.
- [ ] A12 · Pantalla «Antes de la regla»: reglas de presentación (visibilidad del mensaje urgente, ausencia de captura de datos).
- [ ] A13 · App de ella: sugerencias para registrar la regla (SUG-01 a SUG-05, SUG-08), hasta cuándo lo ve su pareja (SUG-06), previsualización (SUG-07) y su estado (SUG-09), en castellano.

Observaciones sobre el alcance:

## 3. Revisión por bloque

### 3.1 A1 · Bienvenida v0.1.0

| Bloque | Contenido | Decisión (A / AC / NA) | Comentario o cambio propuesto |
|---|---|---|---|
| BIE-01 | Qué es Consona (paso 1) | | |
| BIE-02 | Lo que la fase no te dice (paso 2), con el enlace a «Antes de la regla» | | |
| BIE-03 | Cómo calcula Consona (paso 3) | | |
| BIE-04 | Una conversación para empezar (paso 4) | | |
| BIE-05 | Confirmación | | |
| BIE-06 | Lo que lee tu pareja (app de ella) | | |

### 3.2 A2 · La rueda y «Cómo funciona» v0.1.0

| Bloque | Contenido | Decisión (A / AC / NA) | Comentario o cambio propuesto |
|---|---|---|---|
| Sección 1 | Qué dibuja la rueda y con qué duraciones de referencia (R-01 a R-09) | | |
| RUE-01 | Rótulos | | |
| RUE-02 | Centro de la rueda | | |
| RUE-03 | Descripción accesible | | |
| RUE-04 | Cómo funciona: de dónde salen los datos | | |
| RUE-05 | Cómo funciona: qué es una estimación | | |
| RUE-06 | Cómo funciona: la rueda del ciclo | | |
| RUE-07 | Cómo funciona: la ventana ovulatoria estimada | | |
| RUE-08 | Cómo funciona: lo que no te dice | | |
| RUE-09 | Cómo funciona: sin una fecha reciente | | |

### 3.3 A3 · Previsión de la regla v0.1.3

| Bloque | Contenido | Decisión (A / AC / NA) | Comentario o cambio propuesto |
|---|---|---|---|
| PRV-01, PRV-02 | Cuenta atrás en intervalo | | |
| PRV-03 | Aviso de estimación y anticonceptivo | | |
| PRV-04 | Menstruación estimada sin fecha reciente | | |
| PRV-05 | Ciclos estimados sin fecha reciente | | |
| PRV-06 | Días previos a la menstruación | | |
| PRV-07 | Datos antiguos | | |
| PRV-08 | Calendario | | |

### 3.4 Tarjetas de la pantalla de inicio (A4 a A7)

| Fase | Qué pasa en su cuerpo | Qué no asumir | Cómo acompañar | Comentario o cambio propuesto |
|---|---|---|---|---|
| A4 · Menstruación v0.6.0 | | | | |
| A5 · Fase folicular v0.6.0 | | | | |
| A6 · Ventana ovulatoria estimada v0.6.0 | | | | |
| A7 · Fase lútea v0.5.0 | | | | |

### 3.5 A8 · Pantalla «La menstruación» v0.3.1

| Bloque | Contenido | Decisión (A / AC / NA) | Comentario o cambio propuesto |
|---|---|---|---|
| MEN-00, MEN-01 | Título y nota fija | | |
| DER-02 | Ayuda urgente | | |
| MEN-02 | Qué es | | |
| MEN-03 | Cuánto dura | | |
| MEN-04 | El dolor | | |
| MEN-05 | Lo que la menstruación no dice | | |
| MEN-06 | Lo que no se suele contar | | |
| MEN-07 | Acompañar en consonancia | | |
| DER-01 | Cuándo puede ayudar un profesional | | |
| MEN-08 | Fuentes | | |

### 3.6 A9 · Pantalla «La fase folicular» v0.3.0

| Bloque | Contenido | Decisión (A / AC / NA) | Comentario o cambio propuesto |
|---|---|---|---|
| FOL-00, FOL-01 | Título y nota fija | | |
| FOL-02 | Qué es | | |
| FOL-03 | Cuánto dura | | |
| FOL-04 | El mito de la «fase de energía» | | |
| FOL-05 | Lo que la fase no dice | | |
| FOL-06 | Acompañar en consonancia | | |
| DER-01 | Cuándo puede ayudar un profesional | | |
| FOL-07 | Fuentes | | |

### 3.7 A10 · Pantalla «La ventana ovulatoria» v0.2.1

| Bloque | Contenido | Decisión (A / AC / NA) | Comentario o cambio propuesto |
|---|---|---|---|
| OVU-00, OVU-01 | Título y nota fija | | |
| OVU-02 | Qué es la ovulación | | |
| OVU-03 | Qué es la ventana que ves en Consona | | |
| OVU-04 | No todos los ciclos tienen ovulación | | |
| OVU-05 | Ovulación y embarazo | | |
| OVU-05b | No sirve para buscar ni para evitar un embarazo | | |
| OVU-06 | Lo que la ventana no dice | | |
| OVU-07 | Acompañar en consonancia | | |
| DER-01 | Cuándo puede ayudar un profesional | | |
| OVU-08 | Fuentes | | |

### 3.8 A11 · Pantalla «La fase lútea» v0.4.0

| Bloque | Contenido | Decisión (A / AC / NA) | Comentario o cambio propuesto |
|---|---|---|---|
| LUT-00, LUT-01 | Título y nota fija | | |
| DER-02 | Ayuda urgente | | |
| LUT-02 | Qué es | | |
| LUT-03 | Cuánto dura | | |
| LUT-04 | Lo que ves en Consona | | |
| LUT-05 | Antes de la regla | | |
| LUT-06 | Lo que la fase lútea no dice (incluye el estereotipo «premenstrual») | | |
| LUT-07 | Acompañar en consonancia | | |
| DER-01 | Cuándo puede ayudar un profesional | | |
| LUT-08 | Fuentes | | |

### 3.9 A12 · Pantalla «Antes de la regla» v0.8.1

| Bloque | Contenido | Decisión (A / AC / NA) | Comentario o cambio propuesto |
|---|---|---|---|
| SPM-00 | Título | | |
| SPM-01 | Nota fija de límite educativo | | |
| SPM-02 | Introducción y variabilidad | | |
| DER-02 | Ayuda urgente (112, 024, 016) | | |
| SPM-03 | Variabilidad, SPM y TDPM | | |
| SPM-04 | Lo que el día del ciclo puede y no puede decirte | | |
| SPM-05 | Antes de atribuirlo al ciclo (incluye el estereotipo «premenstrual») | | |
| SPM-06 | Sobre las cifras | | |
| SPM-07 | Acompañar en consonancia | | |
| DER-01 | Cuándo puede ayudar un profesional | | |
| SPM-08 | Fuentes | | |

### 3.10 A13 · App de ella: sugerencias v0.1.1 (castellano)

| Bloque | Contenido | Decisión (A / AC / NA) | Comentario o cambio propuesto |
|---|---|---|---|
| SUG-01 | Sin ninguna regla registrada | | |
| SUG-02 | Dentro del intervalo previsto | | |
| SUG-03 | Pasado el intervalo sin registro | | |
| SUG-04 | Sugerencia neutral | | |
| SUG-05 | Acciones («Registrar fecha», «Ahora no», «Corregir última fecha») | | |
| SUG-06 | Hasta cuándo lo ve tu pareja | | |
| SUG-07 | Previsualización | | |
| SUG-08 | Lo que no significa no registrar | | |
| SUG-09 | Su estado (próxima regla estimada) | | |

## 4. Preguntas expresas

Cada pregunta indica a qué artefactos se refiere. En el compendio aparecen también al principio de cada artefacto.

### 4.1 Generales

| ID | Artefacto | Pregunta | Respuesta |
|---|---|---|---|
| PR-01 | Todos | **General.** ¿Hay alguna formulación que pueda llevar a la pareja a interpretar, anticipar o explicar el estado de la persona que menstrúa a partir de la fase? | |
| PR-02 | Todos | **Estereotipo.** SPM-05, LUT-06 y la tarjeta «Qué no asumir» de la fase lútea nombran el estereotipo de la mujer «premenstrual» irritable o fuera de control para desmentirlo. ¿Se lee como desmentido, también en la pantalla de inicio durante los días previos a la regla, o puede reforzarlo? | |
| PR-03 | Todos | **General.** Las afirmaciones generales hablan de «mujeres» (antes, «personas»). ¿Es adecuado para el contenido clínico? | |

### 4.2 A1 · Bienvenida

| ID | Artefacto | Pregunta | Respuesta |
|---|---|---|---|
| PR-04 | A1 | Las preguntas de la sección 5 («Qué debe valorar la persona revisora») de `bienvenida-v0.1.0.md`: fidelidad del resumen de «Antes de la regla», si la conversación para empezar puede presionarla, el aviso anticonceptivo y lo que ve ella. | |

### 4.3 A2 · La rueda y «Cómo funciona»

| ID | Artefacto | Pregunta | Respuesta |
|---|---|---|---|
| PR-05 | A2 | Las preguntas de la sección 5 de `rueda-ciclo-v0.1.0.md`: la simplificación en cuatro partes, las duraciones de referencia, la impresión de precisión de los segmentos y la ventana ovulatoria. | |

### 4.4 A3 · Previsión de la regla

| ID | Artefacto | Pregunta | Respuesta |
|---|---|---|---|
| PR-06 | A3 | Las preguntas de la sección 5 de `home-prevision-v0.1.3.md`: intervalos, «sin fecha reciente», fiabilidad sin la fecha de la última regla, aviso anticonceptivo y tarjetas durante la menstruación estimada. | |

### 4.5 Tarjetas de la pantalla de inicio (A4 a A7)

| ID | Artefacto | Pregunta | Respuesta |
|---|---|---|---|
| PR-07 | A4 | Las preguntas de la sección 7 («Qué debe valorar la persona revisora») de `home-cards-menstruation-v0.6.0.md`. | |
| PR-08 | A5 | Las preguntas de la sección 7 de `home-cards-follicular-v0.6.0.md`. | |
| PR-09 | A6 | Las preguntas de la sección 7 de `home-cards-ovulatory-v0.6.0.md`. | |
| PR-10 | A7 | Las preguntas de la sección 7 de `home-cards-luteal-v0.5.0.md`, entre ellas la frase sobre cambios al final de la fase, la progesterona y el estereotipo en la pantalla de inicio. | |
| PR-11 | A4 a A7 | **«Cómo acompañar».** Cada fase combina una pregunta abierta, una pista condicional («si te ha contado que…») sobre lo que varía de una mujer a otra en esa fase y un gesto propio. ¿Puede leerse la pista como algo que ella va a tener, o el gesto como algo que la fase exige? ¿Ayuda a acompañar a cada mujer según cómo vive su ciclo? | |
| PR-12 | A4 a A7 | **Longitud.** Con la pista, «Cómo acompañar» pasa de unas 55–70 palabras a unas 85–105. ¿Sigue siendo legible en la pantalla de inicio? | |
| PR-13 | A4 a A7 | La pantalla de inicio podrá mostrar las tarjetas en versión compacta, con solo su primera frase y el resto al ampliarlas. ¿Se sostiene sola la primera frase de cada tarjeta, sin perder las precauciones? | |
| PR-14 | A5 y A7 | **Tarjetas, duraciones.** Las tarjetas de la fase folicular dicen «contando los días de la regla, suele durar entre 15 y 20 días» y las de la fase lútea, «suele durar unos 12 días». ¿Son adecuadas estas cifras en la pantalla de inicio, o pueden leerse como una norma? | |

### 4.6 Pantallas de «Comprender» (A8 a A11)

| ID | Artefacto | Pregunta | Respuesta |
|---|---|---|---|
| PR-15 | A8 a A11 | **«Lo que ves en Consona».** Las cuatro pantallas de fase explican cómo dibuja la fase la rueda del ciclo y que los cambios de fase son una estimación. ¿Es clara la diferencia entre lo que pasa en el cuerpo y lo que calcula la app? | |
| PR-16 | A8 | ¿Es adecuada la cifra de dolor menstrual («más de siete de cada diez»), o puede leerse como «lo normal es que le duela»? ¿Ayudaría nombrar la endometriosis al hablar de diagnósticos retrasados? (MEN-04; D-01, D-03) | |
| PR-17 | A9 | ¿Es correcto que la pantalla de la fase folicular no lleve un mensaje de ayuda urgente? (D-01) | |
| PR-18 | A5 y A9 | La tarjeta folicular y FOL-06 proponen, si a ella le sirve, mirar juntos el intervalo previsto antes de cerrar un plan. ¿Puede leerse como que la fase obliga a organizar planes, o como un uso anticonceptivo de la previsión? | |
| PR-19 | A10 | ¿Es adecuado «al menos uno de cada cuatro ciclos» sin ovulación, y explicar la ventana fértil sin cifras de horas ni de probabilidad? (OVU-04 y OVU-05; D-02, D-06) | |
| PR-20 | A11 | ¿Los ejemplos de cambios premenstruales de LUT-05 pueden leerse como una lista para vigilar a la pareja? (D-02) | |

### 4.7 A12 · «Antes de la regla»

| ID | Artefacto | Pregunta | Respuesta |
|---|---|---|---|
| PR-21 | A12 | **SPM-06.** El texto cita la prevalencia de TDPM en población general con diagnóstico confirmado: 1,6 % (Reilly et al. 2024; con todas las muestras, 3,2 % confirmado y 7,7 % provisional, con heterogeneidad muy alta). ¿Es adecuado citar esta cifra para ilustrar el límite de las cifras poblacionales, o es preferible omitirla? | |
| PR-22 | A12 | **SPM-03.** ¿La diferencia entre variabilidad premenstrual, SPM y TDPM es correcta y suficientemente prudente para personas sin formación sanitaria? | |
| PR-23 | A12 | **DER-01 y DER-02.** ¿Cubren de forma suficiente síntomas intensos, deterioro de las actividades diarias, riesgo inmediato de autolesión y peligro? ¿Falta algún recurso u orientación? | |
| PR-24 | A12 | **DER-02.** El mensaje urgente se dirige sobre todo a la pareja, pero debe servir también a la persona que menstrúa y a quien lee si lo está pasando mal. ¿Funciona para las tres situaciones? | |
| PR-25 | A12 | **SPM-05 y LUT-07.** El texto dice que tu pareja «es quien mejor puede contar» lo que le pasa. Un estudio de Barcelona (Holst 2022) recoge que algunas mujeres consideran a su pareja más fiable que ellas mismas para saber si tienen cambios emocionales con el ciclo. ¿Es adecuado el planteamiento, o conviene matizarlo? | |
| PR-26 | A12 | **SPM-07, LUT-07 y LS-22.** SPM-07 y LUT-07 proponen preguntar si prefiere compañía, espacio o ayuda, y los textos se apoyan en un ensayo con mujeres con trastornos premenstruales confirmados (Ussher y Perz 2017) para decir que el apoyo de la pareja importa. ¿Es adecuado usar ese ensayo así, sin recomendar terapia? | |

### 4.8 A13 · App de ella

| ID | Artefacto | Pregunta | Respuesta |
|---|---|---|---|
| PR-27 | A13 | Las preguntas de la sección 5 de `app-ella-sugerencias-v0.1.1.md`, salvo la del catalán: si SUG-03 y SUG-08 evitan leer la falta de registro como un retraso o una sospecha de embarazo, si SUG-02 es lo bastante discreta y si SUG-06 se entiende como un máximo. | |

## 5. Criterios de JUA-16

| Criterio | Cumple (sí / no / con cambios) | Comentario |
|---|---|---|
| La revisión cubre síntomas intensos, deterioro de actividades, riesgo inmediato de autolesión o peligro, y la orientación hacia atención sanitaria o urgente local. | | |
| El lenguaje es visible, no invasivo y no diagnóstico. | | |
| Ninguna fase ni patrón local se convierte en condición clínica. | | |
| No se incluye deseo sexual, consentimiento sexual, límites, disponibilidad ni conducta de pareja como dato o conclusión. | | |

## 6. Aprobación

Marcar una opción:

- [ ] **Apruebo** los artefactos marcados en la sección 2, en las versiones y con los hashes indicados en el README, para su publicación como contenido educativo.
- [ ] **Apruebo con cambios:** la aprobación es efectiva cuando se apliquen los cambios marcados como AC y se confirme la versión resultante.
- [ ] **No apruebo.** Motivo:

| Campo | Respuesta |
|---|---|
| Firma o confirmación escrita | |
| Fecha | |

Esta aprobación se refiere solo a contenido educativo estático. No autoriza registros, inferencias, aprendizaje local ni el piloto personalizado.

---

## 7. Cambios aplicados o justificados

*A rellenar por el equipo de producto después de la revisión.*

| Artefacto | Bloque | Cambio solicitado | Aplicado / justificado sin aplicar | Versión resultante | Justificación |
|---|---|---|---|---|---|
| | | | | | |

| Artefacto | Versión final y SHA-256 |
|---|---|
| A1 | |
| A2 | |
| A3 | |
| A4 | |
| A5 | |
| A6 | |
| A7 | |
| A8 | |
| A9 | |
| A10 | |
| A11 | |
| A12 | |
| A13 | |
| Confirmación de la persona revisora sobre las versiones finales (fecha) | |
