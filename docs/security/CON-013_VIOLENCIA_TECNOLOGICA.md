# CON-013 — Evaluación de violencia tecnológica del modelo E

**Estado:** primer borrador, 01-12-2026, hecho sin la persona experta. Las decisiones del apartado 3 las tomó producto el mismo día, salvo V-08, que queda para la revisión. Todas las revisa una persona con experiencia en violencia de género o violencia tecnológica (JUA-44).
**Incidencia:** JUA-44. Núcleo de P6 de ADR-002 y parte de C8 de ADR-001.
**Parte de:** el [modelo de amenazas](./CON-015_MODELO_DE_AMENAZAS.md) (CON-015), sobre todo su bloque D, y la [arquitectura](./CON-030_ARQUITECTURA_PRIMERA_VERSION.md) (CON-030).
**Alimenta:** la EIPD (`CON-013_EIPD.md`, pendiente) y el expediente de revisión jurídica (JUA-22).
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
| E-02 | **Presión para confirmar la regla**, o «sin confirmar» usado para pedirle explicaciones. | Las sugerencias solo aparecen en la app de ella, sin avisos a él. | La app de él dice «tu pareja no ha confirmado el inicio de la regla» (PRV-04): atribuye una omisión a ella. | AM-15 |
| E-03 | **Vigilancia de un posible embarazo.** | Cuenta atrás en intervalo; nunca «retraso»; aviso de que no sirve para evitar ni buscar un embarazo (CA-06). | Cuando pasa la ventana sin confirmación, la app de él lo marca («sin confirmar») y cuenta los ciclos («hace {N} ciclos», PRV-05). Es exactamente la señal que busca quien vigila. | AM-17 |
| E-04 | **El historial como reproche** («siempre te pasa lo mismo», «este mes no me lo has dicho»). | Alcance propio y opcional (DA-10); 6 ciclos como máximo; sin valoraciones de regularidad ni comparaciones (CL-06). | El calendario marca las reglas previstas que pasaron «sin confirmar» (CL-04). | AM-18 |
| E-05 | **Presión para no retirar el consentimiento**, o **represalia** después. | Retirar es inmediato en su móvil. La señal de cierre es igual venga de quien venga. | Si él no ha cerrado, sabe que ha sido ella. | AM-16 |
| E-06 | **Él actúa desde el móvil de ella:** empareja, confirma o amplía alcances. | Desbloqueo con passkey antes de cada acción sensible. | Si conoce su código de desbloqueo o la obliga a desbloquear, no hay protección técnica. Ella podría no darse cuenta de lo que se ha activado. | AM-02, AM-23 |
| E-07 | **Retirada que no se cumple:** él deja su móvil sin conexión para conservar los datos. | Los datos caducan tras un plazo sin conexión (D-D). | Hasta que se cumple el plazo. | AM-35 |
| E-08 | **Él consigue la copia de seguridad de ella** y su código. | Código aleatorio de 128 bits generado por la app. | En una relación de control puede encontrarlo apuntado u obligarla a dárselo. | AM-31 |
| E-09 | **Otra persona ve los datos** en un móvil desbloqueado o compartido. | Desbloqueo para ver tras unos minutos sin usar la app (D-C). | Mientras la app está abierta. | AM-21, AM-22 |
| E-10 | **La franja de edad revela la etapa vital** por el contenido que se destaca. | Opcional; solo destaca contenido educativo. | Lo que el contenido deja entrever. | AM-19 |
| E-11 | **El aviso de cambio de móvil** genera desconfianza o se usa para presionar. | Hecho neutro, sin alarma (D-08). | Ninguno técnico. | AM-20 |
| E-12 | **Capturas o apuntes fuera de la app.** | Ninguno técnico. | Todo lo que él copie queda fuera del borrado. | AM-24 |
| E-13 | **Ruptura de la pareja.** Él conserva el acceso mientras ella no cierre. | Cualquiera de los dos puede cerrar. Caducidad sin conexión (D-D). | Si ella no se acuerda de cerrar, él sigue recibiendo datos. | — |
| E-14 | **Terceros ven que ella usa la app** (icono o nombre en su móvil). | La app de ella no tiene por qué llamarse «Consona» (D-01). | Por decidir el nombre y el icono. | — |

## 3. Decisiones por función

Cada función con datos tiene una decisión explícita, como exige JUA-44. Las opciones van de mantener a quitar. **Decididas por producto el 01-12-2026**, salvo V-08.

### V-01. Estado «sin confirmar» y su texto (E-02, E-03)

| Opción | Qué ve él cuando pasa la ventana sin confirmación |
|---|---|
| A. Mantener (hoy) | «Menstruación estimada · sin confirmar. Es una estimación: tu pareja no ha confirmado el inicio de la regla». Después, «hace {N} ciclos». |
| **B. Neutralizar (decidida)** | Sigue viendo la estimación con su rótulo, pero el texto no atribuye nada a ella ni cuenta ciclos: «Estimación sin una fecha reciente. Consona estima a partir de la última regla confirmada ({fecha})». Sin «tu pareja no ha confirmado» y sin «hace {N} ciclos». |
| C. Retirar la estimación | Pasada la ventana, la app de él deja de mostrar fase y cuenta atrás y dice solo «Sin una fecha reciente, Consona no puede estimar el ciclo». |

**Decidido: B.** Mantiene la información con su rótulo (principio 5), pero quita lo que la convierte en reproche (la atribución a ella) y en contador de vigilancia (los ciclos). La señal de fondo no desaparece: si él conoce las fechas, puede calcularlo. Pero la app deja de subrayarla.

**Criterio de veto hacia C:** si la persona experta lo considera insuficiente, o si en el piloto aparece algún caso de uso para vigilar (apartado 6).

**Importante:** los textos de PRV-04 y PRV-05 están en el paquete A10 de la revisión clínica (JUA-16), que está congelado. El cambio iría en una versión nueva de `home-prevision`, no en los archivos en revisión.

### V-02. Cuenta atrás (E-03)

**Decidido: mantener**, con V-01 aplicada. Dentro de la ventana es información útil y ya va en intervalo y con el aviso de CA-06. El riesgo está en lo que pasa al superarla, que lo trata V-01.

### V-03. Calendario e historial de 6 ciclos (E-03, E-04)

| Opción | Qué cambia |
|---|---|
| A. Mantener (hoy) | Reglas pasadas confirmadas, previstas y las previstas que pasaron marcadas «sin confirmar» (CL-04). |
| **B. Sin marcas de ausencia (decidida)** | El calendario muestra solo reglas confirmadas (pasadas) y estimadas (futuras). Una regla prevista que pasó sin confirmación desaparece, en lugar de quedar marcada. |
| C. Quitar el historial | Solo previsión futura. |

**Decidido: B**, y el alcance «historial de reglas» viene **desactivado por defecto**. Un calendario de huecos sin confirmar es un registro de lo que ella no ha hecho.

### V-04. Indicador permanente en la app de ella (E-06, E-13)

**Decidido: añadir.** La pantalla principal de la app de ella dice siempre, en una línea, qué comparte y desde cuándo: «Compartes con tu pareja: fase y cuenta atrás, desde el 3 de marzo». Con un acceso directo a «Dejar de compartir».

* Si alguien activó algo desde su móvil sin que lo supiera, lo ve la siguiente vez que abre la app.
* Tras una ruptura, le recuerda que sigue compartiendo.

### V-05. Alta a distancia (E-06)

**Decidido: mantener.** El riesgo de E-06 no depende de que estén juntos o no, sino de quién tiene el móvil de ella desbloqueado. Lo mitigan la passkey y V-04.

### V-06. Franja de edad (E-10)

**Decidido: mantener**, opcional y desactivada por defecto.

### V-07. Aviso de cambio de móvil (E-11)

**Decidido: mantener** como hecho neutro (D-08). La experta revisa el texto.

### V-08. Salida discreta (E-05)

**Pregunta para la persona experta:** ¿debería ella poder dejar de compartir **sin que él lo note de inmediato**? Por ejemplo, pausando el envío de datos nuevos mientras la app de él sigue mostrando lo último que recibió hasta que caduque.

* **A favor:** reduce el riesgo de represalia en el momento de salir.
* **En contra:** la app de él mostraría datos cada vez más antiguos, y eso también se nota. Además, prolonga el tiempo en que él tiene sus datos.

**Sin decidir:** lo decide la revisión.

### V-09. Nombre e icono de la app de ella (E-14)

**Decidido:** un nombre y un icono que no digan «ciclo», «regla» ni «Consona» de forma visible en la pantalla de inicio. El nombre concreto queda para JUA-41.

## 4. Qué ve ella cuando él consulta, y qué no

| | Ella lo ve | Por qué |
|---|---|---|
| Qué comparte y desde cuándo | **Sí, siempre** (V-04). | Saber qué sale de su móvil. |
| Qué ve él con lo que comparte | **Sí, cuando quiera** (CON-030 §2.1). | Consentimiento informado. |
| Que él ha recuperado su app en otro móvil | **Sí, una vez** (D-08). | Detectar que otra persona use su copia. |
| Cuándo abre él la app o mira sus datos | **No.** | El servidor no lo guarda por buzón (D-09), y mostrarlo crearía un control en sentido contrario. |
| Si él ha hecho capturas | **No.** | La app no puede saberlo. Se le dice en el consentimiento (E-12). |

## 5. Criterios de veto

Una función se quita o se reduce si se cumple cualquiera de estas condiciones:

1. La persona experta considera que su residual no es aceptable, aun con las mitigaciones.
2. En el piloto aparece **un solo caso** en que se use para vigilar o presionar (apartado 6).
3. Su utilidad para acompañar no compensa el riesgo para ella: por ejemplo, si nadie la usa para planificar y sí para preguntar.

## 6. Seguimiento en el piloto

* **Preguntas a ella, por separado** (lista de evaluación, JUA-58): si se ha sentido presionada para compartir, confirmar o no retirar; si alguna función le ha incomodado. Él no ve sus respuestas.
* **Un contacto para avisar** de un uso indebido, fuera de la app.
* **Procedimiento de contingencia** (JUA-46): desactivar una función para todo el piloto con una actualización.
* Recursos de ayuda (016 y equivalentes) accesibles desde la app de ella, sin que aparezcan en la de él.

## 7. Riesgos residuales y decisión

| Escenario | Residual tras las decisiones | Decisión |
|---|---|---|
| E-01 Presión para consentir | Fuera de la app | Se mitiga (D-B, vista previa, V-04) y se acepta |
| E-02 Presión para confirmar | Fuera de la app | Se mitiga (V-01) |
| E-03 Vigilancia de un embarazo | Él puede calcularlo con las fechas | Se mitiga (V-01, V-03); **veto a C si la experta o el piloto lo piden** |
| E-04 Historial como reproche | Reglas confirmadas visibles | Se mitiga (V-03) |
| E-05 Represalia tras retirar | Él sabe que fue ella | Se acepta; V-08 para la experta |
| E-06 Acciones desde el móvil de ella | Con su código de desbloqueo | Se mitiga (passkey, V-04) y se acepta |
| E-07 Retirada sin conexión | Hasta el plazo de D-D | Se mitiga (D-D) |
| E-08 Copia de ella | Si él obtiene el código | Se acepta, con información a ella |
| E-09 Móvil compartido | Con la app abierta | Se mitiga (D-C) |
| E-10 Franja de edad | Bajo | Se acepta (V-06) |
| E-11 Aviso de cambio de móvil | Bajo | Se acepta (V-07) |
| E-12 Capturas | No evitable | Se acepta, con información a ella |
| E-13 Ruptura | Si ella no cierra | Se mitiga (V-04, D-D) |
| E-14 Terceros ven la app | Por decidir | Se mitiga (V-09) |

## 8. Qué falta

* Decidir V-08 con la persona experta.
* Revisión por la persona experta en violencia de género o tecnológica: buscar perfil y presupuesto, igual que en JUA-22.
* ~~Llevar las decisiones al producto~~ Hecho el 01-12: especificación del panel v1.4.0, [`home-prevision-v0.1.2.md`](../education/home-prevision-v0.1.2.md) (el paquete A10 no cambia) y CON-030 §2.2.
* La EIPD (`CON-013_EIPD.md`), que usa este documento para la proporcionalidad de cada alcance.
