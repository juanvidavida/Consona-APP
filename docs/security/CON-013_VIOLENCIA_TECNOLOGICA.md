# CON-013 — Evaluación de violencia tecnológica del modelo E

**Estado:** primer borrador, 01-12-2026, hecho sin la persona experta. **Revisado el 17-12-2026 por la persona experta** (identidad confidencial; respuesta al [encargo](./JUA-44_ENCARGO_REVISION_EXPERTA.md)): valida D-15, el envío diario, emparejar en persona o a distancia, los textos, los criterios de veto, el seguimiento y los riesgos que quedan; decide V-08 y V-10, cambia V-09 y pide V-11, V-12, un canal de contacto y unas condiciones de uso taxativas. **Actualizada el 29-12-2026** con la respuesta a tres cambios del 28 y el 29-12: favorable a los tres, con otra redacción en V-01 y las condiciones de V-13. Producto la registra como revisión independiente; los niveles de riesgo no cambian con ella. Las decisiones del apartado 3 las tomó producto el mismo día, salvo V-08, que queda para la revisión. V-10 (registrar sin compartir) se añadió el 17-12 como propuesta para valorar, también sin decidir. Todas las revisa una persona con experiencia en violencia de género o violencia tecnológica (JUA-44). **Actualizado el 03-12-2026** con las decisiones que siguieron a la [revisión externa de seguridad](./CON-015_REVISION_EXTERNA_2026-12-01.md): a él solo le llega el resultado de lo que ella comparte (D-12), vigencia de 30 días con la fecha visible para ella (D-11), dejar de compartir sin passkey (D-15) y sin recuperación del vínculo (D-10). V-01 se ajusta y V-07 desaparece; el resto de decisiones V se mantiene. **Actualizado del 10 al 17-12-2026** con la revisión de seguridad y privacidad del 08-12 ([recuento](./CON-015_REVISION_SEGURIDAD_2026-12-08.md)): sin copia (E-08 desaparece), sin franja de edad (V-06, E-10), E-03 corregido (con la fase él puede deducir las fechas; se le dice a ella), US-04 aceptado (V-08) y V-10 nueva.
**Incidencia:** JUA-44. Núcleo de P6 de ADR-002 y parte de C8 de ADR-001.
**Parte de:** el [modelo de amenazas](./CON-015_MODELO_DE_AMENAZAS.md) (CON-015), sobre todo su bloque D, y la [arquitectura](./CON-030_ARQUITECTURA_PRIMERA_VERSION.md) (CON-030).
**Alimenta:** la EIPD y el expediente de revisión jurídica (JUA-22), que desde el 17-12 se guardan fuera del repositorio.
**No habilita** implementación, datos reales ni piloto.

> Consona pone datos de salud de ella en el móvil de su pareja. Esta evaluación parte de que **la relación puede ser de control**, aunque la mayoría no lo sea (CON-015, frontera FC-7). La pregunta no es si él es buena persona, sino qué puede hacer la app para no convertirse en una herramienta de vigilancia cuando no lo es.

## 1. Principios

1. **Ella decide sola, desde su móvil.** Nada de lo que hace él puede ampliar lo que ella comparte.
2. **La app no amplifica.** Todo lo que él ve puede usarse para controlar. La app no subraya ausencias, no cuenta días de más y no atribuye nada a ella.
3. **Salir es fácil y no tiene coste técnico para ella.** Retirar el consentimiento es inmediato en su móvil y no le hace perder sus datos.
4. **Honestidad sobre los límites.** Lo que la app no puede impedir (capturas, presión fuera de la app) se le dice a ella con claridad.
5. **La información útil se mantiene con rótulo** (criterio de producto), **salvo que su función principal en una relación de control sea vigilar.** En ese caso, prevalece la seguridad de ella.

## 2. Escenarios

| # | Escenario | Qué hace hoy el diseño | Lo que queda | Amenaza |
|---|---|---|---|---|
| E-01 | **Presión para consentir** o para ampliar los alcances. | Alcances opcionales y por separado. El consentimiento solo se da en la app de ella, con desbloqueo. Vista previa de lo que verá él. La app de él no muestra qué no comparte ella (D-B). | La presión ocurre fuera de la app. | AM-14 |
| E-02 | **Presión para confirmar la regla**, o «sin confirmar» usado para pedirle explicaciones. | Las sugerencias solo aparecen en la app de ella, sin avisos a él. Pasada la ventana, la app de él deja de estimar y dice «La estimación no está disponible en este momento. Puedes consultar la información general sobre el ciclo.», sin atribuir nada a ella ni decir por qué (V-01, opción C desde el 28-12). | Que él pregunte igualmente. *(Antes: «tu pareja no ha confirmado el inicio de la regla», PRV-04 de la v0.1.0; del 01-12 al 28-12, «estimación sin fecha reciente» sobre una fase estimada.)* | AM-15 |
| E-03 | **Vigilancia de un posible embarazo.** | Cuenta atrás en intervalo; nunca «retraso»; aviso de que no sirve para evitar ni buscar un embarazo (CA-06). Sin contar ciclos ni mostrar la fecha de la última regla (V-01). Pasada la ventana, ninguna estimación: el mismo texto el primer día que meses después, sin fases de ciclos supuestos (V-01, opción C, 28-12). Sin calendario ni historial, las fechas de sus reglas no llegan al móvil de él (D-12). | Que la estimación se detenga sigue diciendo que pasó la fecha prevista sin una fecha nueva. *(Antes, la app de él contaba los ciclos, «hace {N} ciclos», y tenía las fechas aunque no las mostrara; hasta el 28-12 seguía mostrando fases estimadas.)* | AM-17, AM-48 |
| E-04 | **El historial como reproche** («siempre te pasa lo mismo», «este mes no me lo has dicho»). | Alcance propio y opcional (DA-10); 6 ciclos como máximo; sin valoraciones de regularidad ni comparaciones (CL-06). | El calendario marca las reglas previstas que pasaron «sin confirmar» (CL-04). | AM-18 |
| E-05 | **Presión para no retirar el consentimiento**, o **represalia** después. | Retirar es inmediato en su móvil y no pide passkey (D-15). La señal de cierre es igual venga de quien venga. | Si él no ha cerrado, sabe que ha sido ella. | AM-16, AM-51 |
| E-06 | **Él actúa desde el móvil de ella:** empareja, confirma o amplía alcances. | Desbloqueo con passkey antes de cada acción sensible. | Si conoce su código de desbloqueo o la obliga a desbloquear, no hay protección técnica. Ella podría no darse cuenta de lo que se ha activado. | AM-02, AM-23 |
| E-07 | **Retirada que no se cumple:** él deja su móvil sin conexión para conservar los datos, o el servidor intermediario oculta el cierre. | Vigencia de 30 días firmada por ella en cada sobre: pasada esa fecha, su app deja de mostrarlos aunque el servidor intermediario responda (D-11). Ella ve en su app hasta qué fecha (V-04). | Hasta esa fecha. Una app modificada. | AM-35, AM-45 |
| E-08 | ~~**Él consigue la copia de seguridad de ella** y su código.~~ | **Desaparece el 10-12 (D3b):** no hay copia de seguridad. | — | AM-31 |
| E-09 | **Otra persona ve los datos** en un móvil desbloqueado o compartido. | Desbloqueo para ver tras unos minutos sin usar la app (D-C). En la de ella, salida rápida y «borrar todo» con passkey (US-07). | Mientras la app está abierta. | AM-21, AM-22 |
| E-10 | **La franja de edad revela la etapa vital** por el contenido que se destaca. *Desaparece el 17-12: ya no se pide (V-06).* | Opcional; solo destaca contenido educativo. | Lo que el contenido deja entrever. | AM-19 |
| E-11 | ~~**El aviso de cambio de móvil** genera desconfianza o se usa para presionar.~~ | **Desaparece (D-10):** ya no hay aviso. Un móvil nuevo exige emparejar de nuevo, y ella lo confirma. | — | AM-20 |
| E-12 | **Capturas o apuntes fuera de la app.** | Ninguno técnico. | Todo lo que él copie queda fuera del borrado. | AM-24 |
| E-13 | **Ruptura de la pareja.** Él conserva el acceso mientras ella no cierre. | Cualquiera de los dos puede cerrar. Indicador permanente con la fecha hasta la que lo ve él (V-04). Si ella deja de abrir su app, él deja de ver a los 30 días (D-11). | Si ella no se acuerda de cerrar y sigue abriendo su app, él sigue recibiendo datos. | — |
| E-14 | **Terceros ven que ella usa la app** (icono o nombre en su móvil). | La app de ella no tiene por qué llamarse «Consona» (D-01). | Por decidir el nombre y el icono. | — |

## 3. Decisiones por función

Cada función con datos tiene una decisión explícita, como exige JUA-44. Las opciones van de mantener a quitar. **Decididas por producto el 01-12-2026**, salvo V-08 y V-10 (añadida el 17-12), que decide la revisión.

### V-01. Estado «sin confirmar» y su texto (E-02, E-03)

| Opción | Qué ve él cuando pasa la ventana sin confirmación |
|---|---|
| A. Mantener (hoy) | «Menstruación estimada · sin confirmar. Es una estimación: tu pareja no ha confirmado el inicio de la regla». Después, «hace {N} ciclos». |
| **B. Neutralizar (decidida; ajustada el 01-12)** | Sigue viendo la estimación con su rótulo, pero el texto no atribuye nada a ella, no cuenta ciclos y **no muestra la fecha de la última regla confirmada**: «Estimación sin una fecha reciente». Sin «tu pareja no ha confirmado» y sin «hace {N} ciclos». |
| **C. Retirar la estimación (decidida el 28-12)** | Pasada la ventana, la app de él deja de mostrar fase y cuenta atrás y dice solo «La estimación no está disponible en este momento. Puedes consultar la información general sobre el ciclo.» *(texto del 29-12; el 28-12, a partir de la revisión clínica de RUE-09, «No se puede estimar la fase actual ni la próxima regla»; el de la opción C era «Sin una fecha reciente, Consona no puede estimar el ciclo»)*. |

**Decidido el 28-12-2026: C.** La revisión clínica de JUA-16 no aceptó PRV-04 ni PRV-05 de la previsión: no se puede mostrar la menstruación como estado actual sin registro, y la incertidumbre acumulada no permite inferir la fase de ciclos no confirmados. La revisión externa de seguridad ya prefería C el 01-12. Además de corregir un dato que no tenía fundamento, C reduce E-03: él ya no ve durante meses fases de ciclos supuestos, y el texto no cambia con el tiempo. Se aplica en [`home-prevision-v0.1.4.md`](../education/home-prevision-v0.1.7.md) (PRV-07), en la especificación del panel v1.6.0 (CA-04) y en el prototipo. Pasada la ventana, él ve contenido general de las cuatro fases, sin asignar ninguna a hoy.

**Redacción del 29-12-2026 (actualización de la revisión de violencia).** «No se puede estimar la fase actual ni la próxima regla» ponía el foco justo en la regla y podía dar pie a preguntas. Pasa a «La estimación no está disponible en este momento. Puedes consultar la información general sobre el ciclo.», sin nombrar la regla ni decir por qué falta la estimación ([`home-prevision-v0.1.7.md`](../education/home-prevision-v0.1.7.md)). **Riesgo que queda:** él puede deducir que algo ha cambiado cuando la estimación desaparece, y «Cómo funciona» explica, en general, que eso pasa si no hay una fecha nueva (RUE-09). La redacción no lo elimina.

*Lo que sigue es la decisión anterior, del 01-12, que C sustituye.*

**Decidido (01-12): B.** Mantiene la información con su rótulo (principio 5), pero quita lo que la convierte en reproche (la atribución a ella) y en contador de vigilancia (los ciclos). La señal de fondo no desaparece, pero la app deja de subrayarla.

**Ajuste del 01-12, tras la revisión externa.** La revisión prefería C, porque B seguía mostrando la fecha de la última regla. Producto mantiene B y quita esa fecha: con D-12, la fecha de la última regla ya no llega al móvil de él si ella no comparte el calendario o el historial, así que el texto queda en «Estimación sin una fecha reciente». Se aplica en [`home-prevision-v0.1.3.md`](../education/home-prevision-v0.1.3.md) y en la especificación del panel v1.5.0.

**Criterio de veto hacia C:** si la persona experta lo considera insuficiente, o si en el piloto aparece algún caso de uso para vigilar (apartado 6). *Ya no aplica: C se decidió el 28-12 por la revisión clínica.*

**Importante:** los textos de PRV-04 y PRV-05 están en los paquetes de la revisión clínica (JUA-16), que están congelados: A10 v0.1.0 en el v1 y A3 v0.1.3 en el v2. Los cambios van en versiones nuevas de `home-prevision` (v0.1.2, v0.1.3 y, con C, v0.1.4), no en los archivos en revisión.

### V-02. Cuenta atrás (E-03)

**Decidido: mantener**, con V-01 aplicada. Dentro de la ventana es información útil y ya va en intervalo y con el aviso de CA-06. El riesgo está en lo que pasa al superarla, que lo trata V-01. *La revisión externa proponía posponerla en el piloto; producto la mantiene (01-12).*

### V-03. Calendario e historial de 6 ciclos (E-03, E-04)

| Opción | Qué cambia |
|---|---|
| A. Mantener (hoy) | Reglas pasadas confirmadas, previstas y las previstas que pasaron marcadas «sin confirmar» (CL-04). |
| **B. Sin marcas de ausencia (decidida)** | El calendario muestra solo reglas confirmadas (pasadas) y estimadas (futuras). Una regla prevista que pasó sin confirmación desaparece, en lugar de quedar marcada. |
| C. Quitar el historial | Solo previsión futura. |

**Decidido: B**, y el alcance «historial de reglas» viene **desactivado por defecto**. Un calendario de huecos sin confirmar es un registro de lo que ella no ha hecho. *La revisión externa proponía no compartirlos al principio; producto mantiene B (01-12). Con D-12, si ella no los comparte, las fechas de sus reglas no llegan al móvil de él, tampoco ocultas.*

### V-04. Indicador permanente en la app de ella (E-06, E-13)

**Decidido: añadir.** La pantalla principal de la app de ella dice siempre, en una línea, qué comparte y desde cuándo: «Compartes con tu pareja: fase y cuenta atrás, desde el 3 de marzo». Con un acceso directo a «Dejar de compartir».

* Si alguien activó algo desde su móvil sin que lo supiera, lo ve la siguiente vez que abre la app.
* Tras una ruptura, le recuerda que sigue compartiendo.
* **Hasta cuándo lo ve él (D-11, 01-12).** Debajo, la fecha de vigencia del último sobre que ha salido de su app, la más lejana que él puede ver (peor caso desde el 09-12): «Tu pareja lo ve hasta el 31 de diciembre. Se renueva una vez al día, cuando abres Consona con conexión» (desde el 17-12, un sobre al día: CON-030 §6.1). Si el envío falla: «No se ha podido actualizar. Tu pareja puede verlo como máximo hasta el 28 de diciembre». Él no ve ningún contador (CON-030 §2.2). La revisión externa pedía, además, mostrar si hay un cierre pendiente de enviar: lo hace el texto de CON-030 §6.4.

### V-05. Alta a distancia (E-06)

**Decidido: mantener.** El riesgo de E-06 no depende de que estén juntos o no, sino de quién tiene el móvil de ella desbloqueado. Lo mitigan la passkey y V-04. El emparejamiento a distancia queda especificado entero en CON-030 §5.2 (X-04).

### V-06. Franja de edad (E-10)

**Decidido: mantener**, opcional y desactivada por defecto. *La revisión externa proponía prescindir de ella al principio; producto la mantiene (01-12).*

**Cambiado el 09-12 y aplicado el 17-12 (revisión del 08-12, D4): fuera.** Él no la necesita para acompañar. La app de ella ya no la pide, y la de él descarta un sobre que la traiga. E-10 desaparece.

### V-07. Aviso de cambio de móvil (E-11)

~~**Decidido: mantener** como hecho neutro (D-08). La experta revisa el texto.~~ **Desaparece (01-12, D-10):** el vínculo no se recupera, y un móvil nuevo exige un emparejamiento que ella confirma.

### V-08. Salida discreta (E-05)

**Pregunta para la persona experta:** ¿debería ella poder dejar de compartir **sin que él lo note de inmediato**? Por ejemplo, pausando el envío de datos nuevos mientras la app de él sigue mostrando lo último que recibió hasta que caduque.

* **A favor:** reduce el riesgo de represalia en el momento de salir.
* **En contra:** la app de él mostraría datos cada vez más antiguos, y eso también se nota. Además, prolonga el tiempo en que él tiene sus datos.

**Decidido el 17-12 (revisión de la persona experta del 17-12, identidad confidencial): ella elige entre dos formas de dejar de compartir.**

* **«Dejar de compartir ya»:** el cierre de siempre. La app de él lo borra todo en cuanto abre con conexión.
* **«Dejar que caduque»:** una pausa. No sale ningún envío más; él sigue viendo lo último hasta la fecha que ella ve en su indicador (30 días como mucho) y después, «No hay datos para mostrar». Ella puede volver a compartir o cerrar en cualquier momento. Es también la forma B de V-10.

La app de él **no distingue una retirada de una caducidad** ni da más información: dice «No hay datos para mostrar» (antes, «El seguimiento no está disponible»). **Aplicado en el prototipo el 17-12:** `dejarQueCaduque()` y `reanudar()` en la app de ella (CON-030 §2.2, G-30, PA-53).

*Antes de la revisión:* lo decidía la persona experta. Desde el 01-12 había dos datos nuevos para ella:

* **La vigencia ya da una salida lenta.** Si ella deja de abrir su app, la de él pasa al estado neutro a los 30 días, sin explicar por qué. Ese estado es el mismo que tras una retirada (D-11). La experta decide si el texto de él debe distinguir una retirada de una caducidad, y si eso protege o expone a ella.
* **Retirar un alcance se nota (aceptado el 17-12, revisión del 08-12, US-04).** Con categorías separadas, si ella deja de compartir una, él ve que ha desaparecido, y desde el 17-12 lo ve al momento. Es inherente: ocultarlo exigiría enseñarle datos que ella ya no comparte. La experta valora si V-08 o V-10 lo suavizan.
* **Dejar de compartir no pide passkey** (D-15). La experta valida que eso ayuda a salir más de lo que facilita que otra persona corte la compartición desde su móvil.

### V-09. Nombre e icono de la app de ella (E-14)

**Cambiado el 17-12 (revisión de la persona experta del 17-12, identidad confidencial): nombre identificable, «Consona Ella».** Ella tiene soberanía sobre su teléfono: el nombre tiene que decir qué app es. Se descartan «Consona Control» y «Consona Monitor», que contradicen V-11. El icono, en JUA-41. La dirección y la passkey ya no necesitan ocultar «Consona»; los subdominios siguen sin decir de quién es cada app (CON-030 §10.1), que es otra cosa: que quien mira la red no sepa qué móvil es de ella.

*Antes (01-12):* un nombre y un icono que no dijeran «ciclo», «regla» ni «Consona» de forma visible en la pantalla de inicio.

**Hallazgo del banco de dispositivos (03-12-2026).** La passkey de la app de ella aparece en el gestor de contraseñas del sistema, con la dirección de la web y el nombre de usuario, y se sincroniza con los demás dispositivos de la cuenta: en la prueba, el Mac la mostraba como «Consona», con la dirección `pruebas-ella.consonaapp.com`. Para que V-09 sirva de algo, la app de ella necesita también una dirección (dominio o subdominio) y un nombre de usuario de passkey que no digan «Consona», «ciclo» ni «regla». Lo decide JUA-41, con la persona experta.


### V-10. Registrar sin compartir (E-03, E-05; propuesta del 17-12, para valorar)

**Contexto.** La revisión de seguridad del 08-12 (D2) mostró que, si ella comparte la fase o la cuenta atrás, él puede deducir cuándo empieza cada regla que apunta, cuánto suelen durar sus ciclos y si pasa la fecha prevista sin que apunte una regla. Reducir lo que recibe él no lo evita, solo le quita precisión: se decidió mantenerlo y decírselo a ella junto a cada alcance (CON-030 §2.1). Hoy, si comparte la fase, ella no puede apuntar una regla sin que a él le llegue lo que se deduce de ella: solo puede no apuntarla, dejar de compartir o borrarla, y borrarla empeora su propia estimación.

**Propuesta para valorar:** que ella pueda **registrar sin compartir**, quedándose algo para sí mientras sigue compartiendo. Dos formas posibles:

* **A. Regla solo para ella.** Al apuntar una regla, puede marcarla como «solo para mí». Su estimación la usa; lo que le llega a él se calcula sin ella. Para él es igual que si no la hubiera apuntado: ve la estimación anterior y, pasada la fecha prevista, «sin fecha reciente» (S-02: no apuntar solo significa que falta información).
* **B. Pausa.** Mientras está en pausa, sigue apuntando, pero lo que le llega a él no cambia. Se parece a la salida discreta de V-08, sin cerrar el vínculo, y la vigencia de 30 días limita cuánto dura.

**Preguntas para la persona experta:**

* ¿Protege a ella o la expone? Puede servirle para no dar explicaciones; también puede volverse otra cosa que él exija ver («enséñame lo que no me compartes»).
* Para él, A es igual que no apuntar. ¿Basta con eso, o la estimación que se queda atrás le da otra señal que presione a ella?
* ¿Hace falta que la app le diga a ella qué ve él mientras tanto (la vista previa ya lo haría)?

**A favor:** respeta que ella decida sobre cada dato y le permite usar la app para sí sin dejar de compartir. **En contra:** más opciones y más texto en el momento de apuntar, y una diferencia entre lo que ella ve y lo que ve él que hay que explicar bien.

**Decidido el 17-12 (revisión de la persona experta del 17-12, identidad confidencial): sí.** Ella puede apuntarlo todo y compartir menos. Se hacen las dos formas: **A, la regla «solo para mí»**, y **B, la pausa**, que es la opción «Dejar que caduque» de V-08. **Aplicadas en el prototipo el 17-12:** la pausa con V-08, y la regla «solo para mí» con `registrarRegla({ soloParaMi })` y `marcarSoloParaMi()`; el cálculo del sobre ignora esas reglas (CON-030 §2.2, G-31, PA-54).

### V-11. Mensajes contra la coerción (E-01, E-02, E-05; decidido el 17-12)

**Decidido (revisión de la persona experta del 17-12, identidad confidencial):** lo que él puede deducir es inevitable; la clave es que ella no tolere ninguna coerción. Las dos apps lo dicen con claridad, en la bienvenida y en el consentimiento; la de ella, también en la ayuda. **En las pantallas (17-12):** mapa de pantallas v0.5.3, en 0.1a y C.1 para él, y en 0.2, A.0 (bienvenida de Consona Ella) y A.3 (ayuda) para ella; construido en el prototipo de la app de él (`src/App.jsx`, Control de datos). La app de ella todavía no tiene pantallas construidas. Textos aprobados por producto el 17-12; el catalán lo revisa JUA-66:

* **A él:**
  > ES: Consona no es una app de control. Ves lo que ella decide compartir, y puede dejar de hacerlo cuando quiera. Presionarla para que comparta, apunte o te explique algo no tiene cabida aquí.
  > CA: Consona no és una app de control. Veus el que ella decideix compartir, i pot deixar de fer-ho quan vulgui. Pressionar-la perquè comparteixi, apunti o t'expliqui res no hi té cabuda.
* **A ella:**
  > ES: Consona no es una app de control. Tú decides qué compartes y puedes dejar de hacerlo cuando quieras. No tienes que aceptar presiones ni nada que te haga sentir incómoda.
  > CA: Consona no és una app de control. Tu decideixes què comparteixes i pots deixar de fer-ho quan vulguis. No has d'acceptar pressions ni res que et faci sentir incòmoda.

### V-12. Avisar al retirar algo que ya compartía (E-05, US-04; decidido el 17-12)

**Decidido (revisión de la persona experta del 17-12, identidad confidencial):** cuando ella deja de compartir una parte, la app le enseña antes cómo lo verá él a partir de entonces (la vista previa de CON-030 §2.1, con lo que queda) y le ofrece dejar de compartirlo todo:
  > ES: Así lo verá tu pareja a partir de ahora. Notará que ya no está {lo que retiras}. · Dejar de compartir del todo
  > CA: Així ho veurà la teva parella a partir d'ara. Notarà que ja no hi és {el que retires}. · Deixar de compartir del tot

Retirar algo sigue notándose (US-04, inherente); el aviso hace que ella lo sepa antes. **Aplicado en el prototipo el 17-12:** `antesDeRetirar()` en la app de ella (CON-030 §2.2).

### V-13. «Ayuda» y el 016 en la app de él (E-01, E-05; decidido el 28-12, condiciones del 29-12)

**Contexto.** Desde el 28-12 (revisión clínica de JUA-16, PR-17 y PR-24), la app de él tiene una «Ayuda» siempre visible con el 112, el 024 y el 016. Antes, este documento decía que los recursos de ayuda no aparecieran en su app.

**Decidido: se mantiene.** La actualización de la revisión de violencia no lo ve un error: puede tener un efecto educativo, porque dice que Consona contempla la violencia y que hay recursos especializados.

**Riesgo contextual.** Él puede leer el 016 como una insinuación de que la app sospecha de él o de que ella necesita protección, y en algunas relaciones eso puede provocar preguntas o una reacción a la defensiva. No se elimina; se reduce con estas condiciones:

| Condición | Cómo se cumple |
|---|---|
| El mismo contenido para todos, sin activación personalizada | La pantalla no depende del vínculo ni de lo que ella haga. El 29-12 sale de ella «Si pierdes el móvil», que solo aparecía con un vínculo, y pasa a «Datos» |
| Se llama «Ayuda» | Sin otro nombre ni icono de alarma |
| Sin referencias a ella, a su consentimiento ni a violencia dentro de su pareja | Solo el texto de DER-02. Su primera frase, sobre el riesgo de suicidio, dice «sea tu pareja, tú u otra persona»: es general y viene de la revisión clínica. El 016 se presenta como «violencia contra las mujeres» |
| No se comunica a ella ni al servidor intermediario que él la ha abierto | Va escrita en la app: abrirla no usa la red ni se registra |
| El 016 no se presenta como una forma de obtener información sobre ella | El texto solo dice para qué es y cómo llamar |

Lo comprueba una prueba automática de la demostración. Si en el piloto aparece un caso en que la ayuda provoque un conflicto, se aplican los criterios de veto (apartado 5).

### V-14. Ella puede leer todo lo que lee él (E-01; decidido el 28-12, valorado el 29-12)

**Se mantiene.** La actualización de la revisión lo valora de forma favorable por tres motivos: transparencia, consentimiento informado (puede leerlo antes de decidir) y supervisión (puede comprobar después si lo que recibe él es lo que esperaba). No hay ningún aviso: ni a él de que ella lo ha abierto, ni a ella de qué ha leído él. Antes de abrir una fuente externa, la app avisa de que queda en el historial del navegador y, desde el 29-12, de que ese historial puede sincronizarse con otros dispositivos.

## 4. Qué ve ella cuando él consulta, y qué no

| | Ella lo ve | Por qué |
|---|---|---|
| Qué comparte y desde cuándo | **Sí, siempre** (V-04). | Saber qué sale de su móvil. |
| Qué ve él con lo que comparte | **Sí, cuando quiera** (CON-030 §2.1). | Consentimiento informado. |
| Hasta cuándo lo ve él | **Sí, siempre** (V-04, D-11). | Saber cuánto dura lo que ya ha compartido si deja de abrir la app o cierra sin conexión. |
| Que él quiere compartir desde otro móvil | **Sí: tiene que confirmarlo ella** (D-10). | Sustituye al aviso de cambio de móvil (D-08), que desaparece. |
| Cuándo abre él la app o mira sus datos | **No.** | El servidor no lo guarda por buzón (D-09), y mostrarlo crearía un control en sentido contrario. |
| Si él ha hecho capturas | **No.** | La app no puede saberlo. Se le dice en el consentimiento (E-12). |

## 5. Criterios de veto

Una función se quita o se reduce si se cumple cualquiera de estas condiciones:

1. La persona experta considera que su residual no es aceptable, aun con las mitigaciones.
2. En el piloto aparece **un solo caso** en que se use para vigilar o presionar (apartado 6).
3. Su utilidad para acompañar no compensa el riesgo para ella: por ejemplo, si nadie la usa para planificar y sí para preguntar.

## 6. Seguimiento en el piloto

* **Preguntas a ella, por separado** (lista de evaluación, JUA-58): si se ha sentido presionada para compartir, confirmar o no retirar; si alguna función le ha incomodado. Él no ve sus respuestas.
* **Un contacto para avisar** de un uso indebido, fuera de la app de él. *Decidido el 17-12 (revisión de la persona experta del 17-12, identidad confidencial):* en la ayuda de la app de ella, «Avisar de un problema o comentar», con la dirección hola@consonaapp.com para copiarla, sin botón que abra el correo, y un aviso de que el mensaje queda en su correo enviado si lo manda desde ese móvil. Para urgencias, el 112; para orientación, el 016. No se llama «denunciar»: en España, una denuncia es un trámite ante la policía o el juzgado. El buzón está en un proveedor que puede tratar los datos en Estados Unidos: lo dice la política de privacidad.
  > ES: Avisar de un problema o comentar: escríbenos a hola@consonaapp.com. Si lo envías desde este móvil, el mensaje quedará en tu correo enviado. En una urgencia, llama al 112; para orientación, al 016.
  > CA: Avisar d'un problema o comentar: escriu-nos a hola@consonaapp.com. Si l'envies des d'aquest mòbil, el missatge quedarà al teu correu enviat. En una urgència, truca al 112; per a orientació, al 016.
* **Evaluación durante el piloto y al final** (17-12, a petición de la persona experta): una lista de preguntas preparada para los dos momentos, no solo al final.
* **Procedimiento de contingencia** (JUA-46): desactivar una función para todo el piloto con una actualización.
* Recursos de ayuda (016 y equivalentes) accesibles desde la app de ella, sin que aparezcan en la de él. *Precisión del 28-12: se refiere a la pantalla de ayuda de ella, con su salida rápida y sin rastro. La app de él tiene su propia ayuda con los números generales de urgencia (112, 024 y 016), que ya veía en DER-02 de «Comprender»: es contenido fijo que no dice nada de ella (revisión clínica de JUA-16, PR-17 y PR-24); condiciones y riesgo, en V-13. A ella se le añade el 024.* *Diseñados el 11-12 (revisión del 08-12, US-07; CON-030 §2.2), con la salida rápida y «borrar todo»: abrir la ayuda no llama al servidor intermediario ni deja rastro en la app. Modo señuelo: fuera. Los textos y el buscador de la salida rápida los revisa la persona experta.*
* **Los casos pueden no comunicarse**, y una actualización no borra lo que él ya haya copiado. El veto ante un caso es necesario, pero no sustituye a compartir poco desde el principio (revisión externa, apartado 6). Las variables no se activan en el piloto inicial.
* El contacto para avisar tiene que ser seguro para ella: que no deje rastro visible en su móvil ni en la app de él. Lo revisa la persona experta.

## 7. Riesgos residuales y decisión

| Escenario | Residual tras las decisiones | Decisión |
|---|---|---|
| E-01 Presión para consentir | Fuera de la app | Se mitiga (D-B, vista previa, V-04) y se acepta |
| E-02 Presión para confirmar | Fuera de la app | Se mitiga (V-01, opción C desde el 28-12) |
| E-03 Vigilancia de un embarazo | La previsión lo sugiere. Sin calendario ni historial, las fechas no viajan tal cual, pero con la fase o la cuenta atrás él puede reconstruirlas y saber si pasa la fecha prevista sin que ella apunte una regla (corregido el 17-12) | Se mitiga (V-01, V-03, D-12) y se le dice a ella junto a cada alcance (D2 parte 2, 17-12); V-10 para la experta; **V-01 pasa a C el 28-12** (revisión clínica de JUA-16) |
| E-04 Historial como reproche | Reglas confirmadas visibles | Se mitiga (V-03) |
| E-05 Represalia tras retirar | Él sabe que fue ella | Se mitiga (D-15: salir sin passkey) y se acepta; V-08 para la experta |
| E-06 Acciones desde el móvil de ella | Con su código de desbloqueo | Se mitiga (passkey, V-04) y se acepta |
| E-07 Retirada sin conexión | Hasta la vigencia, que ella ve | Se mitiga (D-11, V-04) |
| E-08 Copia de ella | — | Desaparece (D3b, 10-12) |
| E-09 Móvil compartido | Con la app abierta | Se mitiga (D-C) |
| E-10 Franja de edad | — | Desaparece (V-06, 17-12) |
| E-11 Aviso de cambio de móvil | — | Desaparece (D-10) |
| E-12 Capturas | No evitable | Se acepta, con información a ella |
| E-13 Ruptura | Si ella no cierra y sigue abriendo la app | Se mitiga (V-04, D-11) |
| E-14 Terceros ven la app | Quien vea su móvil sabe que usa Consona | Se acepta (V-09, 17-12): nombre identificable, «Consona Ella», por soberanía sobre su teléfono |

## 8. Qué falta

* ~~Decidir V-08 con la persona experta, y validar con ella D-15, el texto del estado neutro de él y los textos del indicador.~~ Hecho el 17-12 (revisión de la persona experta, identidad confidencial).
* ~~Aplicar en el prototipo V-08, V-10 y V-12.~~ Hechos el 17-12.
* Condiciones de uso claras y taxativas, conforme al ordenamiento jurídico español, con la revisión jurídica (JUA-22).
* ~~Validar lo decidido en D2 parte 2 y valorar V-10.~~ Hecho el 17-12: valida D2 parte 2 («es inevitable que él pueda deducir») y decide V-10.
* Revisión por la persona experta en violencia de género o tecnológica: buscar perfil y presupuesto, igual que en JUA-22. El [encargo](./JUA-44_ENCARGO_REVISION_EXPERTA.md) está preparado desde el 17-12.
* ~~Llevar las decisiones al producto~~ Hecho el 01-12: especificación del panel v1.4.0, [`home-prevision-v0.1.2.md`](../education/home-prevision-v0.1.2.md) (el paquete A10 no cambia) y CON-030 §2.2. Ajustes del 03-12: panel v1.5.0 y [`home-prevision-v0.1.3.md`](../education/home-prevision-v0.1.3.md).
* La EIPD, que usa este documento para la proporcionalidad de cada alcance. Desde el 17-12 se guarda fuera del repositorio.
