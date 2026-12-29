# Consona · Mapa de pantallas y wireframes

| Campo | Valor |
|---|---|
| Issue | JUA-26 |
| Versión | v0.5.16 · 29 dic 2026 |
| Estado | P-1 (propuesta 1, navegación) y P-2 (propuesta 2, rueda, datos semilla y receptor) aprobadas. Quedan diferencias pendientes con la especificación del panel v1.1.0 y con JUA-28 (sección 6). |
| Diagrama | [`mapa-de-pantallas.mmd`](./mapa-de-pantallas.mmd) |
| Wireframes visuales | [`mapa-de-pantallas.html`](./mapa-de-pantallas.html) |
| Fuentes | `CONSONA_DEFINICION_DE_APP.md` §5 · `CONSONA_ESPECIFICACION_PANEL_PRINCIPAL.md` v1.0 (sustituida por [`panel-principal-v1.1.0.md`](./panel-principal-v1.1.0.md), PR #10) · `CON-007` · `src/App.jsx` · `content.v2.js` |

**Leyenda de estado:** **CONSTRUIDA** existe código (prototipo o provisional) · **ESPECIFICADA** documentada, sin construir · **BLOQUEADA** condicionada por ADR-001 / ADR-002. Aparecer en este documento no habilita ninguna función bloqueada.

---

## 1. Inventario

| ID | Capa | Pantalla | Origen | Estado | Nota |
|---|---|---|---|---|---|
| E | Entrada | Landing provisional | JUA-24 | CONSTRUIDA (provisional) | `landing/index.html` no está en `main` a 20 oct. |
| 0.1a–c | 0 · Antes del primer uso | Inicio educativo y acceso 18+ (3 pasos) | Definición §5 · Panel §4.1 · CON-005/033 | CONSTRUIDA (demostración) | Incluye selector ES/CA (sin inglés en el piloto; hipótesis JUA-67). Desde el 29-12, con los cuatro pasos de [bienvenida-v0.1.3](../education/bienvenida-v0.1.3.md), en la [demostración de la app de él](../../prototipo/demo-el/), solo en castellano. |
| 0.2 | 0 · Antes del primer uso | Consentimiento directo de la persona afectada | ADR-001 · JUA-6 · JUA-20 (CON-007) · JUA-41 | BLOQUEADA | En la app mínima de la persona afectada (JUA-41). Con el mensaje contra la coerción (V-11, 17-12). En la [demostración de la app de ella](../../prototipo/demo-ella/) (21-12), con datos ficticios: no habilita datos reales. Especificada en [consentimiento-ella-v0.1.8](./consentimiento-ella-v0.1.8.md) (JUA-28, 22-12). |
| A.0 | App de la persona afectada | Bienvenida de Consona Ella | CON-013 V-09 y V-11 | CONSTRUIDA (demostración) | Nueva el 17-12-2026. Mensaje contra la coerción y casilla «Tengo 18 años o más», sin marcar (29-12). En la [demostración de la app de ella](../../prototipo/demo-ella/) (21-12), con datos ficticios. |
| A.1 | App de la persona afectada | Datos: fechas pasadas y duraciones | Panel DA-01 · JUA-41 | BLOQUEADA | Nueva el 12-11-2026. Sin preselección (D-20). En la [demostración de la app de ella](../../prototipo/demo-ella/) (21-12), con datos ficticios: inicio y duración opcional, con «No lo sé» y «solo para mí» (V-10), aviso antes de borrar, y duraciones habituales con «No lo sé» y de dónde sale cada duración de su estimación (28-12; [consentimiento-ella-v0.1.5](./consentimiento-ella-v0.1.8.md), apartado 6). |
| A.2 | App de la persona afectada | Confirmar el inicio de la regla | Panel DA-11 · JUA-41 | BLOQUEADA | Nueva el 12-11-2026 (D-24). Aviso programado en su dispositivo. En la [demostración de la app de ella](../../prototipo/demo-ella/) (21-12), con datos ficticios: sugerencias dentro de la app (SUG-01 a SUG-05, app-ella-sugerencias v0.1.1), sin avisos con la app cerrada. |
| A.3 | App de la persona afectada | Ayuda: recursos, avisar de un problema y salida rápida | CON-030 §2.2 · CON-013 §6 y V-11 | CONSTRUIDA (demostración) | Nueva el 17-12-2026. En la [demostración de la app de ella](../../prototipo/demo-ella/) (21-12), con datos ficticios. |
| A.4 | App de la persona afectada | Todo lo que lee tu pareja, en solo lectura | BIE-06 y B-07 de la bienvenida · CON-033 §4.7 | CONSTRUIDA (demostración) | Nueva el 29-12-2026. En la [demostración de la app de ella](../../prototipo/demo-ella/). |
| 1.1 | 1 · Uso diario | Hoy: fase, día, ventana, actualización, rueda con cuenta atrás y 3 tarjetas | JUA-5 · JUA-25 · JUA-23 | CONSTRUIDA (datos ficticios) | Ver D-01, D-06, D-07. |
| 1.2a–f | 1 · Uso diario | Estados excepcionales de Hoy | Panel §5 | ESPECIFICADA | Sin fases por anticoncepción = contenido propio, no error; *no se usa en el piloto, que no pregunta por el método (panel v1.6.1).* Desde la v0.5.7, «Sin fecha reciente» (antes, «Datos antiguos») empieza el día siguiente al final de la ventana prevista sin una fecha nueva, con contenido general de las fases (panel CA-04 v1.6.0; revisión clínica de JUA-16). |
| 1.3 | 1 · Uso diario | Calendario: reglas pasadas (6 ciclos, con consentimiento) y previstas en intervalo | Panel v1.2.0 §3.4 | ESPECIFICADA | Nueva el 12-11-2026 (D-23). Resuelve D-19. |
| 2.1 | 2 · Comprender | Cómo funciona | JUA-7 · Panel §4.2 · [rueda-ciclo-v0.1.3](../education/rueda-ciclo-v0.1.3.md) | CONSTRUIDA (demostración) | En `src/` es una sección ancla dentro de Hoy (D-02). Pantalla propia en la [demostración de la app de él](../../prototipo/demo-el/) (29-12). |
| 2.2 | 2 · Comprender | Antes de la regla: síndrome premenstrual y trastorno disfórico premenstrual (subpantalla de 2.1) | JUA-19 · JUA-16 · [spm-tdpm-v0.8.4](../education/spm-tdpm-v0.8.4.md) | CONSTRUIDA (demostración) | Texto con la revisión clínica de JUA-16 aplicada (28-12). En la [demostración de la app de él](../../prototipo/demo-el/) (29-12). |
| 2.3 | 2 · Comprender | Contenido educativo | Definición §5 · JUA-31 | CONSTRUIDA (demostración, parcial) | Las cuatro pantallas de fase de `docs/education/` (JUA-36), en la [demostración de la app de él](../../prototipo/demo-el/) (29-12). Faltan los demás temas. |
| 2.4 | 2 · Comprender | Fuentes | JUA-31 | CONSTRUIDA (demostración) | Nueva el 11-11-2026 (D-21). En la [demostración de la app de él](../../prototipo/demo-el/) (29-12). |
| C.1 | Control | Control de datos: revisar, retirar, borrar | JUA-20 · JUA-18 · `src/App.jsx` | CONSTRUIDA (parcial) | Solo vista informativa sin autorización. Abre con el mensaje contra la coerción (V-11, 17-12). |
| C.2 | Control | Estados de retirada | CON-007 §3.8, §6 | BLOQUEADA | **Nueva** respecto al inventario de JUA-26. |
| C.3 | Control | Ayuda de la app de él: ayuda urgente | CON-013 V-13 · DER-02 de «Antes de la regla» v0.8.4 | CONSTRUIDA (demostración) | Nueva el 10-12-2026. *(28-12)* Siempre en la cabecera, con la ayuda urgente primero (revisión clínica de JUA-16, PR-17 y PR-24); en la demostración de él. *(29-12)* «Si pierdes el móvil» pasa a C.1 (texto ES/CA en CON-030 §5.2). El catalán, en JUA-66. Sin wireframe visual. |
| X.1 | Condicionada | Datos semilla: fechas pasadas confirmadas | Definición §5–6 · ADR-001 | BLOQUEADA | Pregunta de anticoncepción primero. |
| X.2 | Condicionada | Dispositivo receptor y coordinación | JUA-21 (CON-008) · JUA-5 | BLOQUEADA | Solo estructura; no fija la vinculación. |
| X.3 | Condicionada | Aprendizaje local y patrones (fuera de Hoy) | ADR-002 · JUA-14 | BLOQUEADA | Sin wireframe: requiere decisión propia. |

## 2. Navegación

Diagrama completo: [`mapa-de-pantallas.mmd`](./mapa-de-pantallas.mmd).

**Primer uso:** Landing → 0.1a → 0.1b → 0.1c → Hoy. Sin datos de ciclo, Hoy abre en 1.2a «Datos insuficientes». 0.2 ocurre en otro dispositivo.

**Rutas permanentes**
- Hoy → «Cómo se calcula» → 2.1 Cómo funciona.
- Navegación principal → Comprender → 2.1 → 2.2 Antes de la regla.
- Navegación principal → Comprender → 2.3 Contenido educativo.
- 2.2 y cada artículo de 2.3 → 2.4 Fuentes (las de esa pantalla).
- Navegación principal → Datos → C.1 Control de datos.
- «Atrás» vuelve al origen; nunca a la capa 0.

### P-1 (propuesta 1) · Navegación principal — VALIDADA (v1)
Barra inferior en móvil con tres pestañas: **Hoy** (1.1/1.2) · **Comprender** (2.1, 2.2, 2.3, 2.4) · **Datos** (C.1). Sin contadores, insignias ni notificaciones. Cumple Panel §4.2. Se revisará cuando se desbloqueen X.1–X.3.

### P-2 (propuesta 2) · Rueda, datos semilla y receptor — VALIDADA (v1)
Cubre D-11 a D-16. Afecta a 1.1 (rueda y pregunta de ejemplo), X.1 (duraciones) y X.2 (llegada de datos y frecuencia del consentimiento). Validada el 20 oct 2026. Las tareas D-11 a D-16 pasan a sus issues de destino. Cuatro puntos de P-2 quedan pendientes de decisión (sección 6, D-17 a D-20).

## 3. Wireframes (móvil primero)

Representación visual en [`mapa-de-pantallas.html`](./mapa-de-pantallas.html). Tipografía de la app: sistema (`-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto…`) para interfaz y datos; serif (`"New York", "Noto Serif", Georgia`) para títulos.

### E · Landing provisional — CONSTRUIDA
Logo + selector ES/CA · imagen · titular · párrafo · bloque «no es anticonceptivo / no lee cómo se siente nadie / datos solo en tu dispositivo» · botón «Empezar». Sin formularios, cookies ni recursos de terceros.

### 0.1a · Qué es y qué no es — ESPECIFICADA
Progreso 1/3 · titular · bloque «Hace» · bloque «No hace» (diagnóstico, anticoncepción, leer el estado de la pareja) · **mensaje contra la coerción** (V-11, 17-12) · selector de idioma · «Siguiente».

> ES: Consona no es una app de control. Ves lo que ella decide compartir, y puede dejar de hacerlo cuando quiera. Presionarla para que comparta, apunte o te explique algo no tiene cabida aquí.
> CA: Consona no és una app de control. Veus el que ella decideix compartir, i pot deixar de fer-ho quan vulgui. Pressionar-la perquè comparteixi, apunti o t'expliqui res no hi té cabuda.

Va en un bloque propio, visible sin desplegar, antes de «Siguiente». El catalán, en JUA-66.

### 0.1b · Cómo calcula — ESPECIFICADA
Progreso 2/3 · cuatro puntos: fechas pasadas confirmadas; ventana, no día exacto; cambia al confirmar un nuevo inicio; algunos métodos no tienen fases · esquema de ventana (no datos reales) · «Atrás» / «Siguiente».

### 0.1c · 18+ y lectura confirmada — ESPECIFICADA
Progreso 3/3 · casillas sin marcar: «Tengo 18 años o más», «He leído cómo calcula Consona» · aviso: esto no sustituye el consentimiento de la pareja, que decide desde su propio dispositivo (CON-007 §1) · «Ir a Hoy».

### 0.2 · Consentimiento directo — BLOQUEADA (ADR-001 · CON-007 · CON-008)
**Especificación:** [consentimiento-ella-v0.1.8](./consentimiento-ella-v0.1.8.md) (CON-033, JUA-28, 22-12): texto exacto en castellano y catalán, qué pasa con cada decisión y decisiones D-01 a D-05. Donde este resumen diga otra cosa, manda la especificación.

Dispositivo de control de la persona afectada · **mensaje contra la coerción, antes de elegir** (V-11) · qué se guardaría, dónde, para qué, qué no puede concluir, cómo retirarlo, límite sin conexión · alcances uno a uno (Sí/No, sin preselección), cada uno con lo que él puede deducir (CON-030 §2.1) · «Rechazar» y «Aceptar» con igual peso · nunca en el dispositivo de quien consulta.

> ES: Consona no es una app de control. Tú decides qué compartes y puedes dejar de hacerlo cuando quieras. No tienes que aceptar presiones ni nada que te haga sentir incómoda.
> CA: Consona no és una app de control. Tu decideixes què comparteixes i pots deixar de fer-ho quan vulguis. No has d'acceptar pressions ni res que et faci sentir incòmoda.

### A.0 · Bienvenida de Consona Ella — CONSTRUIDA en la demostración (CON-013 V-09 y V-11)
Nombre «Consona Ella» · qué es la app y quién la hace · **mensaje contra la coerción** (el mismo de 0.2) · casilla sin marcar: «Tengo 18 años o más» (no se guarda la edad) · «Empezar», que se activa al marcarla. Sin datos ni vínculo todavía. Nueva el 17-12-2026.

### 1.1 · Hoy — CONSTRUIDA (prototipo)
Fecha · bloque principal: día de ciclo, «Actualizado», fase, rueda, próxima menstruación y «Cómo se calcula →» · tres tarjetas: Qué pasa en su cuerpo · Qué no asumir · Cómo acompañar · barra P-1. Sin nombre ni foto de la persona afectada.

**Rueda (JUA-25) · P-2 validada**
- Segmentos proporcionales a la duración de cada fase; marcador del día actual (D-11).
- La ventana de la próxima menstruación se dibuja como arco exterior (D-11).
- Descripción accesible: «Día 18 de 28. Fase lútea. Próxima menstruación estimada entre el 30 oct y el 5 nov.» (D-11).
- Menstruación según la duración declarada; sin dato, días 1 a 5 (D-12).
- ~~Tramo final etiquetado «Días previos a la menstruación · estimación»~~: retirado el 28-12 tras la revisión clínica de JUA-16 (panel v1.6.3; D-13).
- Grises: la intensidad distingue fases, nunca estados emocionales.

**Pregunta de ejemplo (JUA-23) · P-2 validada:** «¿Cómo estás hoy? ¿Hay algo que prefieras que tenga en cuenta?» (D-14).

### 1.3 · Calendario — ESPECIFICADA (Panel v1.2.0 §3.4)
«← Hoy» · reglas registradas (6 ciclos como máximo, solo con el alcance «historial de reglas»), con «(duración estimada)» si no apuntó la duración · la próxima regla estimada, como intervalo (solo una desde el 28-12, revisión clínica de JUA-16) · una regla prevista cuya ventana pasa sin confirmación deja de mostrarse (Panel v1.4.0, CL-04) · aviso «No sirve para evitar ni para buscar un embarazo» · sin días fértiles, síntomas ni exportación.

### 1.2 · Estados excepcionales — ESPECIFICADA (Panel §5)
Sustituyen el bloque de fase; nunca muestran una fase no vigente.

| ID | Estado | Mensaje | Acción | Tarjetas |
|---|---|---|---|---|
| 1.2a | Datos insuficientes | Falta información confirmada para mostrar el ciclo. | Ver qué falta | Generales, sin fase |
| 1.2b | Datos antiguos | Actualiza el último inicio de sangrado confirmado para continuar. | Añadir fecha pasada (X.1) | Generales, sin fase |
| 1.2c | Anticoncepción sin fases | Con este método no mostramos fases. | Leer sobre el método | Set `sinFases` (content.v2) |
| 1.2d | Consentimiento retirado | No hay datos para mostrar. *(17-12; antes, «El seguimiento no está disponible.»)* | Revisar consentimiento | Ocultas o generales |
| 1.2e | Patrón sin evidencia | — (sin cambio visible) | — | Estado normal |
| 1.2f | Fuera de vigencia | No podemos mostrar el ciclo con la información disponible. | Ver por qué | Rueda oculta |

### 2.1 · Cómo funciona — CONSTRUIDA en la demostración
«← Hoy» · acordeón: Qué datos usa · Por qué es una ventana · Actualización y caducidad · Anticoncepción · Lo que nunca deduce · Personalización local · enlace a SPM y TDPM. Funciona sin conexión; accesible con teclado y lector de pantalla.

### 2.2 · Antes de la regla — CONSTRUIDA en la demostración
«← Cómo funciona» · introducción · No es universal · Qué distingue SPM y TDPM · Consona no diagnostica (sin patrón por defecto) · Cuándo buscar atención sanitaria · cierre con una pregunta abierta.

### 2.3 · Contenido educativo — CONSTRUIDA en la demostración (parcial)
Pestaña Comprender · acceso a Cómo funciona · temas: el cuerpo en cada fase, variabilidad, consentimiento, sesgo de atribución, anticoncepción · cada artículo termina en pregunta o acción propia · sin «leído», progreso ni rachas.

### 2.4 · Fuentes — CONSTRUIDA en la demostración
«← volver» · lista fija de las referencias de la pantalla de la que se viene, en el orden de su bloque «Fuentes» · autoría, título, año y revista o institución, como texto · enlace opcional con aviso antes de salir de la app · sin contadores ni registro de qué se abre. El aviso, igual en las dos apps *(29-12, revisión de violencia: el historial puede verse desde otro dispositivo)*:

> ES: Los enlaces abren páginas de fuera de Consona. Al abrirlas, esos sitios pueden saber que las has visitado, y quedan en el historial del navegador, que puede sincronizarse con otros dispositivos.

### C.1 · Control de datos — CONSTRUIDA (parcial)
Estado («Sin autorización activa») · **mensaje contra la coerción** (V-11; construido en `src/App.jsx` el 17-12, solo en castellano, como el resto del prototipo) · alcances en este dispositivo, uno a uno · Qué no registra nunca · Qué hace una retirada · «Retirar una autorización» deshabilitado sin autorización · sin historial ni fechas visibles.

*(29-12)* Con un vínculo, **«Si pierdes el móvil»**, que antes estaba en C.3. Solo texto: el cierre lo envía la app de ella y no necesita el móvil perdido. Sin avisos a ella desde la app: es algo que hablan entre los dos.

> ES: Si pierdes el móvil, pídele que deje de compartir o que os emparejéis de nuevo.
> CA: Si perds el mòbil, demana-li que deixi de compartir o que us torneu a emparellar.

### C.2 · Estados de retirada — BLOQUEADA (CON-007 §6)
Tres mensajes distintos: A · solicitud emitida · B · entrega no confirmable · C · borrado local ejecutado. Prohibido: «Los datos se han eliminado de todos los dispositivos».

### C.3 · Ayuda de la app de él — CONSTRUIDA en la demostración (CON-013 V-13 · DER-02 de «Antes de la regla»)
*(28-12-2026, revisión clínica de JUA-16, PR-17 y PR-24)* Siempre accesible desde la cabecera, también antes de emparejar. Escrita en la propia app, sin red. Contiene solo **«Si hace falta ayuda ahora»**: el texto de DER-02 de [`spm-tdpm-v0.8.4.md`](../education/spm-tdpm-v0.8.4.md), con el 112, el 024 y el 016.

*(29-12, CON-013 V-13)* Se llama «Ayuda», es igual para todos, con vínculo o sin él, no habla de lo que ella comparte y abrirla no se comunica a nadie. «Si pierdes el móvil» pasa a C.1.

### A.3 · Ayuda de la app de ella — CONSTRUIDA en la demostración (CON-030 §2.2 · CON-013 §6 y V-11)
Escrita en la propia app: abrirla no llama al servidor intermediario ni deja rastro (US-07). Por este orden:

1. **Mensaje contra la coerción** (el mismo de 0.2).
2. **Recursos:** 112; 024 *(desde el 28-12, revisión clínica de JUA-16, PR-24)*; 016 (teléfono, WhatsApp 600 000 016 y correo 016-online@igualdad.gob.es); en Cataluña, 900 900 120. Con el aviso de que la llamada queda en el registro del móvil (CON-030 §2.2).
3. **Avisar de un problema o comentar:** hola@consonaapp.com para copiar, sin botón que abra el correo, con el aviso del rastro (CON-013 §6).
4. **Salida rápida** y **borrar todo**, siempre a mano (CON-030 §2.2).

Nueva el 17-12-2026.

### A.4 · Todo lo que lee tu pareja — CONSTRUIDA en la demostración (BIE-06 y B-07 de la bienvenida · CON-033 §4.7)
Desde 0.2 y, siempre, desde «Qué compartes» de su pantalla principal · dos frases que explican que está escrito para él · índice con la bienvenida, las tarjetas de las cuatro fases y «Comprender» entero · las mismas pantallas y el mismo texto que en la app de él, en solo lectura · sin datos, sin desbloquear y sin decirle a nadie qué se abre.

Nueva el 29-12-2026.

### X.1 · Datos semilla — BLOQUEADA (ADR-001 C9)
Pregunta de método hormonal primero (No / Sí, cuál / Prefiero no decir) · último inicio de sangrado (solo fechas pasadas, sin texto libre) · *(P-2 validada)* duraciones habituales de ciclo y sangrado, opcionales, con «No lo sé» → sangrado días 1–5 (D-15 · JUA-28) · fechas anteriores (3–6 máx.) · no se muestran como historial navegable.

### X.2 · Dispositivo receptor — BLOQUEADA (CON-008)
*(P-2 validada)* Flujo orientativo: dispositivo de control (calcula localmente) → canal y vinculación (pendiente JUA-28 · CON-008) → dispositivo de quien consulta (qué recibe: pendiente; candidatos fase, día, ventana, actualizado). Frecuencia del consentimiento como opciones abiertas: una vez por alcance · renovación periódica · en cada envío (D-16 · JUA-28). Nunca fechas, nombres ni contenido libre.

### X.3 · Aprendizaje local — BLOQUEADA (ADR-002)
Sin wireframe. Requiere decisión y especificación propias. Nunca en Hoy.

## 4. Reglas transversales

Todas las pantallas cumplen: sin nombres · sin historial (salvo el calendario 1.3, con consentimiento y 6 ciclos como máximo) · sin rachas · sin notificaciones en el dispositivo de quien consulta (el aviso de confirmación es solo para ella, en A.2) · sin semáforos emocionales · sin recursos externos en tiempo de ejecución.

| Pantalla | Riesgo a vigilar |
|---|---|
| E | Analítica o píxeles en la landing. |
| 0.1a–c | Pedir el nombre de la pareja. |
| 0.2 | Coerción: debe poder rechazarse sin que la otra persona lo vea. |
| 1.1 | Color de fase leído como estado de ánimo. |
| 1.2 | Mostrar la última fase conocida como vigente. |
| 2.1 | Enlaces a fuentes externas. |
| 2.2 | Lectura como autodiagnóstico. |
| 2.3 | Progreso de lectura o insignias. |
| 2.4 | Salir de la app sin aviso o registrar qué fuente se abre. |
| C.1 | Fechas guardadas como historial fuera del alcance «historial de reglas». |
| 1.3 | Leer «La estimación no está disponible en este momento» como «retraso»; usar el calendario para evitar o buscar un embarazo. |
| A.2 | Que el aviso revele a terceros que se espera la regla; que lo reciba otra persona. |
| C.2 | Prometer un borrado remoto inmediato. |
| C.1 | «Si pierdes el móvil»: que suene a culpa o alarma; que la app ofrezca avisarla a ella en lugar de dejar que lo hablen. |
| C.3 | Que parezca que la app sospecha de él o que ella necesita protección; que cambie según el vínculo o lo que ella haga (CON-013, V-13). |
| X.1 | Lista de fechas visible como historial. |
| X.2 | Que la vinculación revele identidad o ubicación. |

## 5. Diferencias prototipo ↔ especificación (tareas)

| ID | Pantalla | Referencia | Diferencia | Tarea | Destino |
|---|---|---|---|---|---|
| D-01 | 1.1 | Panel §1, §3 | Descargos repetidos en estado normal | Dejar solo ventana + «Actualizado» + «Cómo se calcula» | JUA-30 |
| D-02 | 2.1 | Panel §4.2 · JUA-7 | «Cómo funciona» es una sección ancla | Pantalla propia accesible desde Hoy y navegación | JUA-7 |
| D-03 | Global | Panel §4.2 · P-1 | No hay navegación principal | Implementar barra Hoy · Comprender · Datos | JUA-30 |
| D-04 | 0.1 | Panel §4.1 | La app abre directamente en Hoy | Onboarding 0.1a–c con 18+ y lectura | JUA-28 |
| D-05 | 1.2 | Panel §5 | Ningún estado excepcional | Implementar 1.2a–f con datos ficticios | JUA-30 |
| D-06 | 1.1 | Panel §3 · content.v2 | Tarjetas fijas en fase lútea | Tarjetas por fase y set `sinFases` | JUA-23 |
| D-07 | 1.1 | Panel §3 | «Margen 10 días» no especificado; fecha dinámica vs. ventana fija | Decidir en JUA-25 | JUA-30 |
| D-08 | C.1 | CON-007 §2.1, §6 | Sin alcances ni estados de retirada | Lista por alcance y mensajes C.2 (deshabilitados) | JUA-30 |
| D-09 | 2.3 | Definición §5 | Contenido educativo sin issue | Crear issue con temas y estructura | JUA-31 |
| D-10 | Global | Definición §8 | Sin selector ES/CA | Selector en landing y onboarding | JUA-8 |
| D-11 | 1.1 | JUA-25 | Rueda sin segmentos proporcionales, ventana como arco ni descripción accesible | P-2 validada; implementar | JUA-30 |
| D-12 | 1.1 | JUA-25 | Menstruación sin duración declarada | Duración declarada o días 1–5 (antes 1–3; cambio de JUA-27, 28-10-2026); P-2 validada | JUA-30 |
| D-13 | 1.1 | JUA-25 | Falta «Días previos a la menstruación · estimación» | P-2 validada; implementar | JUA-30 **Retirada (28-12-2026):** la revisión clínica de JUA-16 la desaconseja como etiqueta premenstrual, y repetía la cuenta atrás (panel v1.6.3). |
| D-14 | 1.1 | JUA-23 | Pregunta de ejemplo no versionada | Usar «¿Cómo estás hoy? ¿Hay algo que prefieras que tenga en cuenta?» | JUA-23 |
| D-15 | X.1 | JUA-28 | Datos semilla sin duraciones | Campos opcionales de ciclo y sangrado; P-2 validada | JUA-28 |
| D-16 | X.2 | JUA-28 | Sin flujo de llegada de datos ni frecuencia de consentimiento | P-2 validada; implementar; decide JUA-28 | JUA-28 |
| D-21 | 2.4 | SPM-08 y bloques «Fuentes» | Las pantallas remiten a «Fuentes», pero no había pantalla | Subpantalla 2.4 con las referencias de cada pantalla | JUA-31 |
| D-22 | 1.1 | Panel v1.1.3 §3 · JUA-23 | El prototipo muestra cuatro tarjetas | Tres tarjetas, en este orden: «Qué pasa en su cuerpo», «Qué no asumir» y «Cómo acompañar», con los textos aprobados | JUA-30 |
| D-23 | 1.1 · 1.3 | Panel v1.2.0 §3.3 y §3.4 | Sin cuenta atrás ni calendario | Cuenta atrás en intervalo junto a la rueda; `Menstruación estimada · sin confirmar`; ciclos estimados sin confirmar con intervalos más anchos; enlace a 1.3 | JUA-30 |
| D-24 | A.1 · A.2 | Panel DA-11 · JUA-41 | La persona afectada no tiene app | App mínima con consentimiento, datos y confirmación del inicio de la regla | JUA-41 |

## 6. Diferencias pendientes de decisión (P-2)

Estos puntos de P-2 chocan con decisiones ya tomadas o con la especificación vigente. Hasta que se resuelvan, prevalecen la especificación del panel v1.1.0 ([`panel-principal-v1.1.0.md`](./panel-principal-v1.1.0.md)), ADR-001 y CON-008.

| ID | Pantalla | Qué muestra P-2 | Con qué choca | Qué hay que decidir o corregir | Destino |
|---|---|---|---|---|---|
| D-17 | X.2 | La frecuencia del consentimiento como opciones abiertas: una vez por alcance, renovación periódica o en cada envío. | DA-08 (decidido el 19 oct 2026): consentimiento inicial sin renovación periódica; revisión, cambio o retirada cuando ella quiera. | Corregir el wireframe: una sola opción, la decidida. | JUA-28 **Resuelta (22-12-2026):** un consentimiento inicial, sin renovación ni recordatorios (DA-08; [consentimiento-ella-v0.1.5](./consentimiento-ella-v0.1.8.md), CS-12). |
| D-18 | X.2 | El dispositivo de control calcula localmente y el de quien consulta recibe fase, día, ventana y actualización. | CON-008, requisito 9: el dispositivo de control no pide, no muestra ni guarda datos de ciclo ni derivados. ADR-001 §2: los derivados tampoco pueden pasar por un servidor. | Tratarlo como una opción más de la revisión arquitectónica de JUA-28, no como diseño validado. Si solo viajan derivados, el traspaso tendría que ser directo entre dispositivos o depender de la excepción de JUA-29. | JUA-28 **Resuelta:** con el modelo E, los datos se quedan en el móvil de ella y a él solo le llega el resultado, cifrado (JUA-42, CON-030 D-12; [consentimiento-ella-v0.1.5](./consentimiento-ella-v0.1.8.md), apartado 1). |
| D-19 | 1.1 | «Próxima menstruación 30 oct – 5 nov» en el bloque principal, en lugar de la ventana de la fase actual; arco exterior con esa ventana. | Panel v1.1.0 §3 (bloque «Ventana y actualización») y RU-06: la ventana que se dibuja es la de la fase actual. IT-06 prohíbe cuentas atrás. Una fecha prevista de la próxima regla en la home de quien consulta es una predicción que la especificación no contempla. | Decidir si la home muestra la próxima menstruación prevista. Si se aprueba, añadirlo a la especificación con sus reglas; si no, volver a la ventana de la fase. | JUA-30 **Resuelta (12-11-2026):** la home muestra la cuenta atrás de la siguiente menstruación en intervalo (Panel v1.2.0 §3.3) y el calendario muestra las previstas (§3.4). |
| D-20 | X.1 | Duraciones habituales con valores ya seleccionados: «Ciclo 28 días» y «Sangrado 5 días». | CON-007: ninguna opción preseleccionada. `13-cycle-variability.md`: no hay un ciclo «normal» de 28 días. | Campos vacíos por defecto; «No lo sé» como opción explícita. | JUA-28 **Resuelta (22-12-2026):** sin nada marcado y con «No lo sé»; las duraciones son datos de ella, sin alcance propio ([consentimiento-ella-v0.1.5](./consentimiento-ella-v0.1.8.md), apartado 6 y D-02). |

## Historial

| Versión | Fecha | Cambio |
|---|---|---|
| v0.1 | 20 oct 2026 | Borrador: inventario, navegación, wireframes, reglas, diferencias. |
| v0.2 | 20 oct 2026 | P-1 validada como primera versión. Paso a `docs/product/`. |
| v0.3 | 20 oct 2026 | Consolidación en el repositorio (JUA-26, PR #11): diferencias con la especificación del panel v1.1.0, destinos de las tareas en JUA-30, JUA-28, JUA-23, JUA-31 y JUA-8, y retirada del `preconnect` a Google Fonts. |
| v0.4 | 20 oct 2026 | P-2 validada: rueda proporcional, menstruación, tramo «Días previos», pregunta versionada, duraciones en datos semilla, flujo de X.2. Consolidación: destinos actualizados y sección 6 con D-17 a D-20 pendientes de decisión. |
| v0.4.1 | 28 oct 2026 | Menstruación sin duración declarada: días 1–5 en lugar de 1–3, según la especificación del panel v1.1.1 y JUA-27 (D-12). |
| v0.4.2 | 11 nov 2026 | 2.2 pasa a «Antes de la regla» (JUA-19, pantalla v0.7.0). Nueva subpantalla 2.4 «Fuentes» (D-21, JUA-31). La home pasa a tres tarjetas: «Cómo acompañar» fusiona «Qué puedes preguntarle» y «Qué te toca a ti» (D-22, especificación del panel v1.1.2). |
| v0.4.3 | 11 nov 2026 | Orden de las tarjetas de la home: «Qué pasa en su cuerpo», «Qué no asumir» y «Cómo acompañar» (especificación del panel v1.1.3, D-22). |
| v0.5.0 | 12 nov 2026 | Cuenta atrás de la regla y calendario 1.3 (Panel v1.2.0; D-19 resuelta; D-23). App mínima de la persona afectada: pantallas 0.2, A.1 y A.2 (JUA-41; D-24). Estimaciones sin confirmar a partir del último inicio confirmado (CA-05). Textos en `home-prevision-v0.1.0.md` (A10 de JUA-16). |
| v0.5.1 | 1 dic 2026 | Calendario 1.3 sin marcas de reglas «sin confirmar» y estado «sin fecha reciente» (Panel v1.4.0; CON-013, decisiones V-01 y V-03 de JUA-44). |
| v0.5.2 | 10 dic 2026 | Nueva pantalla C.3 en la app de él: ayuda si pierde el móvil (CON-030 §5.2, un vínculo a la vez). |
| v0.5.3 | 17 dic 2026 | Mensajes contra la coerción (CON-013 V-11): en 0.1a y C.1 para él (C.1, construido en `src/App.jsx`), y en 0.2 para ella. Pantallas nuevas de la app de ella: A.0, bienvenida de Consona Ella, y A.3, ayuda. |
| v0.5.4 | 21 dic 2026 | Demostración funcional de la app de ella sobre el protocolo del prototipo, con datos ficticios (`prototipo/demo-ella/`, JUA-41): A.0, 0.2, A.1, A.2 y A.3, más la invitación, el código, la vista «así lo verá tu pareja» y el aviso al retirar (V-12). A.0 y A.3 pasan a construidas en la demostración; 0.2, A.1 y A.2 siguen bloqueadas para datos reales. Textos sin documento aprobado, marcados en el código. |
| v0.5.5 | 22 dic 2026 | 0.2 enlaza su especificación, [consentimiento-ella-v0.1.0](./consentimiento-ella-v0.1.8.md) (JUA-28). D-17, D-18 y D-20 resueltas. |
| v0.5.6 | 28 dic 2026 | A.1: la demostración de la app de ella ya tiene el aviso antes de borrar y las duraciones habituales. Enlaces a [consentimiento-ella-v0.1.3](./consentimiento-ella-v0.1.8.md). |
| v0.5.7 | 28 dic 2026 | Revisión clínica de JUA-16: sin «menstruación estimada» ni ciclos estimados sin fecha reciente. Pasada la ventana prevista, estado «Sin fecha reciente» (1.2) con contenido general de las fases; el calendario (1.3), sin reglas previstas (panel v1.6.0, [home-prevision-v0.1.4](../education/home-prevision-v0.1.7.md)). |
| v0.5.8 | 28 dic 2026 | Revisión clínica de JUA-16, bienvenida: el piloto no pregunta por el método anticonceptivo, así que el estado 1.2 de anticoncepción no se usa (panel v1.6.1). Enlaces a [consentimiento-ella-v0.1.3](./consentimiento-ella-v0.1.8.md). |
| v0.5.9 | 28 dic 2026 | Revisión clínica de JUA-16, rueda: rótulo «Fase estimada» sobre la rueda de 1.1 y estado sin estimación con «No se puede estimar la fase actual ni la próxima regla» (panel v1.6.2; [rueda-ciclo-v0.1.2](../education/rueda-ciclo-v0.1.3.md), [home-prevision-v0.1.5](../education/home-prevision-v0.1.7.md)). |
| v0.5.10 | 28 dic 2026 | Revisión clínica de JUA-16, previsión: fuera los «Días previos a la menstruación» de 1.1 (D-13); el calendario 1.3 muestra «Reglas registradas» y una sola «Próxima regla estimada» (panel v1.6.3, [home-prevision-v0.1.6](../education/home-prevision-v0.1.7.md)). Enlaces a [consentimiento-ella-v0.1.4](./consentimiento-ella-v0.1.8.md). |
| v0.5.11 | 28 dic 2026 | Revisión clínica de JUA-16, tarjetas: en 1.1 van bajo «Sobre la fase estimada», con su nota, y en versión compacta (panel v1.6.4; índice de tarjetas H-11 y H-12). |
| v0.5.12 | 28 dic 2026 | Revisión clínica de JUA-16, ayuda urgente: C.3 pasa a ser la ayuda de la app de él, siempre en la cabecera, con el 112, el 024 y el 016 primero; A.3 añade el 024. |
| v0.5.13 | 28 dic 2026 | Revisión clínica de JUA-16, sugerencias de la app de ella ([app-ella-sugerencias-v0.1.2](../education/app-ella-sugerencias-v0.1.2.md)): el indicador de A.1 dice «como máximo» y lleva «Más información»; la vista previa, «puede ver». Enlaces a [consentimiento-ella-v0.1.5](./consentimiento-ella-v0.1.8.md). |
| v0.5.14 | 29 dic 2026 | Contenido educativo en las demostraciones, desde un módulo común generado de los documentos: 0.1, 2.1, 2.2, 2.3 y 2.4 en la app de él, con la navegación P-1, y la pantalla nueva A.4, «Todo lo que lee tu pareja», en la de ella (BIE-06). Enlaces a [consentimiento-ella-v0.1.6](./consentimiento-ella-v0.1.8.md) y [spm-tdpm-v0.8.4](../education/spm-tdpm-v0.8.4.md). Textos de él corregidos: las fechas de ella no salen de su móvil ([bienvenida-v0.1.3](../education/bienvenida-v0.1.3.md) y [rueda-ciclo-v0.1.3](../education/rueda-ciclo-v0.1.3.md)). |
| v0.5.15 | 29 dic 2026 | Actualización de la revisión de violencia: el estado sin estimación dice «La estimación no está disponible en este momento. Puedes consultar la información general sobre el ciclo.» ([home-prevision-v0.1.7](../education/home-prevision-v0.1.7.md)); C.3 queda solo con la ayuda urgente y «Si pierdes el móvil» pasa a C.1; el aviso de 2.4 dice que el historial puede sincronizarse. |
| v0.5.16 | 29 dic 2026 | A.0: casilla «Tengo 18 años o más», sin marcar y sin guardar la edad ([consentimiento-ella-v0.1.8](./consentimiento-ella-v0.1.8.md), D-03). |
