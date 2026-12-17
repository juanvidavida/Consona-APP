# CON-013 — Evaluación de impacto en la protección de datos (EIPD) del modelo E

**Estado:** primer borrador, 01-12-2026. Los plazos del apartado 5 los decidió producto el mismo día. **Revisado el 03-12-2026** tras la [revisión externa de seguridad](./CON-015_REVISION_EXTERNA_2026-12-01.md): RD-01, RD-02 y RD-04 pasan a residual alto, RD-05 y RD-08 a medio, y la consulta previa a la autoridad deja de estar descartada (decisiones de producto del 01-12). Pendiente del dictamen jurídico (JUA-22) y de la revisión por la persona experta en violencia de género o tecnológica (JUA-44).
**Incidencia:** JUA-44. Condición C8 de ADR-001, P6 de ADR-002 y condición A2 de ADR-003.
**Responsable del tratamiento previsto:** la persona física que dirige el piloto (pregunta 1 del expediente).
**Se apoya en:** el [expediente de revisión jurídica](../legal/JUA-22_EXPEDIENTE_REVISION_JURIDICA.md) (descripción), la [arquitectura](./CON-030_ARQUITECTURA_PRIMERA_VERSION.md) (CON-030), el [modelo de amenazas](./CON-015_MODELO_DE_AMENAZAS.md) (CON-015) y la [evaluación de violencia tecnológica](./CON-013_VIOLENCIA_TECNOLOGICA.md) (CON-013).
**No habilita** implementación, datos reales ni piloto.

> Sigue el contenido mínimo del art. 35.7 del RGPD: descripción del tratamiento (apartado 2), necesidad y proporcionalidad (apartado 3), riesgos para los derechos y libertades (apartado 4) y medidas (apartados 4 a 6). Es un borrador técnico para que la persona revisora jurídica y la persona experta trabajen sobre algo concreto. No sustituye a su criterio.

## 1. Por qué hace falta

Las directrices del Grupo del Artículo 29 sobre la EIPD (WP248, asumidas por el CEPD) consideran que, en la mayoría de los casos, hace falta una EIPD cuando un tratamiento reúne dos o más de sus criterios. Consona reúne al menos tres:

* **Datos de categorías especiales:** fechas de la regla y, más adelante, síntomas (art. 9 RGPD).
* **Interesadas en posible situación de vulnerabilidad:** sus datos llegan a su pareja, y la relación puede ser de control (CON-013).
* **Uso innovador de la tecnología:** datos de salud que pasan, cifrados, del móvil de una persona al de otra.

La pregunta 14 del expediente pide a la persona revisora que confirme si es obligatoria y qué alcance mínimo debe tener.

## 2. Descripción del tratamiento

La descripción completa está en el expediente (apartados 3.1 a 3.5) y en CON-030. Aquí se resume por operaciones.

| # | Operación | Datos | Dónde | Finalidad | Base jurídica prevista |
|---|---|---|---|---|---|
| T-1 | Registro en la app de ella | Fechas de inicio y duraciones; más adelante, variables. La franja de edad ya no se pide (17-12, D4) | Su móvil | Que ella guarde sus fechas y decida qué comparte | Consentimiento explícito (art. 9.2.a), pendiente de dictamen (pregunta 3) |
| T-2 | Transmisión cifrada por el servidor intermediario | Sobre cifrado de tamaño fijo con el resultado de lo que ella comparte; marcador de cierre | Servidor de Consona y proveedor | Hacer llegar a él lo que ella comparte | La misma que T-1 (pregunta 6) |
| T-3 | Recepción en la app de él | El resultado de cada alcance, calculado en el móvil de ella: fase y previsión de 35 días con sus rótulos y, solo si ella los comparte, calendario e historial (CON-030, D-12). Deja de mostrarse a los 30 días si no llega otro (D-11) | Móvil de él | Educación y estimación prudente de la fase | La misma que T-1; papel de él y de Consona por determinar (pregunta 2) |
| T-4 | Datos propios de él | Claves del vínculo, referencia del buzón y ajustes | Móvil de él | Funcionamiento de la app | Por determinar (pregunta 5) |
| T-5 | Metadatos y métricas | Día del último uso y día de creación de cada buzón (este, hasta el cierre); totales de todo el piloto sin referencias | Servidor de Consona | Borrar buzones inactivos; conocer el uso en conjunto | Por determinar (preguntas 7 y 8) |
| T-6 | Copias de seguridad | **Ninguna desde el 10-12 (D3b):** Consona no hace copias y no ofrece exportarlas. Si ella pierde el móvil, vuelve a apuntar su última regla | — | — | — |

**Fuera de esta EIPD:** la lista de evaluación del piloto (JUA-58), que es un tratamiento aparte, fuera de la app (pregunta 16), y la lista de aviso de la web, que ya tiene su propia política.

**Interesadas:** ella (titular de los datos de salud) y él (usuario, con sus propios datos).
**Destinatarios:** el proveedor de alojamiento, como encargado (por decidir, D-05).
**Transferencias fuera del EEE:** ninguna prevista. Pendiente de confirmar con el proveedor, incluido Imunify (CON-015, AM-11).

## 3. Necesidad y proporcionalidad

### 3.1. Cada alcance

| Alcance | Para qué sirve | Alternativa menos intrusiva | Decisión |
|---|---|---|---|
| Fechas de inicio confirmadas | Sin ellas no hay estimación. | Ninguna que mantenga la función. | Necesario. |
| Duración de cada regla | Mostrar la fase de menstruación con su duración real. | Usar 5 días de referencia (ya es la opción por defecto si no la declara). | Opcional; se mantiene. |
| Estimación de fase | Núcleo educativo: qué pasa en su cuerpo y qué no suponer. | Solo educación general, sin datos (modelo A). | Se mantiene, con incertidumbre explícita y sin aprendizaje local. **Se calcula en el móvil de ella y a él le llega solo el resultado**, sin las fechas de sus reglas anteriores (D-12). |
| Cuenta atrás | Planificar con un intervalo. | Ninguna. | Se mantiene, en intervalo y con el texto neutro de V-01 (CON-013). |
| Calendario e historial de 6 ciclos | Ver la variación entre ciclos. | Menos ciclos, o solo la previsión futura. No compartirlos al principio (revisión externa). | Opcional, **desactivado por defecto** y sin marcas de ausencia (V-03). Es el único alcance con el que las fechas de sus reglas llegan al móvil de él (D-12). |
| Franja de edad | Destacar contenido educativo por etapa vital. | No pedirla. | **No pedirla** (decidido el 09-12 y aplicado el 17-12; revisión del 08-12, D4): él no la necesita para acompañar. Antes, opcional y desactivada por defecto (V-06). |
| Variables (dolor, hinchazón, cansancio) | Educación sobre la propia experiencia de ella. | No incluirlas. | **Fuera de la primera versión** hasta aprobar la taxonomía y su consentimiento (JUA-10, JUA-6). |
| Metadatos del servidor intermediario | Borrar buzones inactivos. | Ninguno, con un servidor intermediario. | Solo el día, sobrescrito (D-06). |
| Métricas agregadas | Conocer el uso del piloto. | Ninguna métrica. | Totales de todo el piloto, sin referencias ni fechas, y nada sobre aperturas; la duración de los vínculos, por tramos (D-09 y D3a, 10-12). Sin umbral: lo sustituye el consentimiento del estudio. |

### 3.2. Principios del art. 5

| Principio | Cómo se cumple | Pendiente |
|---|---|---|
| Licitud, lealtad y transparencia | Consentimiento en la app de ella; vista previa de lo que ve él; promesa con «Más información». | Dictamen (preguntas 3 y 4); formulario (JUA-28). |
| Limitación de la finalidad | Cada dato tiene una finalidad; las métricas no se cruzan con nada. | — |
| Minimización | Alcances opcionales; a él solo le llega el resultado de cada alcance (D-12); sin cuentas, correo, nombres ni IP registrada; sin aprendizaje local. | Pregunta 18. |
| Exactitud | Solo ella registra y corrige; las estimaciones se recalculan y llevan su rótulo. | — |
| Limitación del plazo | Plazos del apartado 5. | Decisión de los plazos. |
| Integridad y confidencialidad | Cifrado de extremo a extremo, cifrado en reposo ligado al desbloqueo (PRF, D-14), passkey, integridad del código (CON-030 §9). | Pruebas de CON-015 §8; revisión de seguridad independiente. |
| Responsabilidad proactiva | Esta EIPD, el modelo de amenazas, las pruebas y el dictamen. | Registro de actividades de tratamiento. |

## 4. Riesgos para los derechos y libertades

**Escala.** Probabilidad e impacto se valoran en bajo, medio y alto. El nivel de riesgo combina los dos: es **alto** si uno es alto y el otro al menos medio; **bajo** si los dos son bajos, o uno es bajo y el otro medio; **medio** en el resto. «Inherente» es sin medidas; «residual», con las medidas descritas.

| # | Riesgo para ella (o para él, si se indica) | Origen | Inherente | Medidas | Residual |
|---|---|---|---|---|---|
| RD-01 | **Control o vigilancia por su pareja** con sus propios datos: presión, reproches, vigilancia de un embarazo. | CON-013 E-01 a E-05; CON-015 bloque D | Alto | Alcances opcionales; a él solo le llega el resultado (D-12); V-01, V-03 y V-04; D-B; sin avisos a él; criterios de veto; seguimiento en el piloto. Desde el 17-12, ella ve junto a cada alcance lo que él puede deducir: con la fase o la cuenta atrás, las fechas de sus reglas y si pasa la fecha prevista sin que apunte una regla (CON-030 §2.1; D2 parte 2); registrar sin compartir, para valorar (CON-013 V-10). | **Alto** *(antes, medio; 01-12)*. Que la coerción ocurra fuera de la app no demuestra que el daño se reduzca: Consona puede darle a él una capacidad más de vigilancia. Puede bajar si la persona experta valida las medidas. |
| RD-02 | **Consentimiento que no es libre**, o decisiones tomadas por otra persona desde su móvil. | E-01, E-06; AM-02, AM-14, AM-23 | Alto | Consentimiento solo en su app y con desbloqueo; vista previa; indicador permanente (V-04); salir sin passkey (D-15). | **Alto** *(antes, medio; 01-12)*. No hay defensa técnica si él conoce su código de desbloqueo o la presiona. Depende de la persona experta. |
| RD-03 | **Acceso de terceros a datos de salud:** el operador, el proveedor o un atacante. | AM-01, AM-06, AM-25 a AM-27, AM-46 | Alto | Cifrado de extremo a extremo con clave encadenada en cada sobre; emparejamiento especificado entero, con compromiso previo, código de 6 cifras, prueba de posesión y límite de intentos; sin recuperación del vínculo (D-10); un origen por app; clave en reposo ligada al desbloqueo (D-14); integridad del código servido y vigilancia externa. | **Medio.** Una versión distinta servida a una sola persona no la detecta la vigilancia externa (AM-27). Como la actualización es automática y sin aviso (D-04), esa versión puede sustituirse por la honrada en la visita siguiente sin dejar rastro en su móvil: después no se puede saber qué código se ejecutó (revisión del 08-12, CE-05). Se dice en el consentimiento (CON-030 §9.2). El consentimiento dice también frente a quién protege el cifrado: frente al operador, el proveedor y quien vea la red, no frente a él, que ve lo que ella comparte (RD-01; JUA-42 §4.2; revisión del 08-12, G-01). La revisión externa lo dejaba en alto hasta resolver el protocolo: las decisiones D-10 a D-15 lo resuelven en diseño, pero falta la revisión de seguridad independiente y las pruebas. |
| RD-04 | **Supresión o retirada que no se cumplen** del todo: móvil de él sin conexión, servidor intermediario que oculta el cierre, copias, capturas. | AM-08, AM-24, AM-35, AM-36, AM-43, AM-45, AM-51 | Alto | Borrado al abrir o volver a la app; vigencia de 30 días firmada por ella, que no renueva el servidor intermediario ni él (D-11) y no se evita atrasando el reloj; cierre pendiente que se reintenta (CON-030 §6.4); salir sin passkey (D-15); copias sin el vínculo (D-10); información honesta a ella, con la fecha hasta la que lo ve él. | **Alto** *(antes, medio; 01-12)*. Las garantías dependen de medidas que aún no se han probado. Capturas y apuntes quedan fuera. Puede bajar cuando D-10 a D-15 estén implementadas y superen sus pruebas (CON-015 §8). |
| RD-05 | **Inferencia de datos de salud por metadatos:** cuándo se abre la app sigue el ciclo; los totales pueden señalar a una pareja. | AM-09, AM-10, AM-12, AM-53 | Medio | Sobre de tamaño fijo con el estado completo, como mucho uno al día, en la primera apertura (desde el 17-12; lo que cambie después va en el del día siguiente), con la fecha de emisión sin hora, publicado a las 01:01 (CON-030 §6.1); respuestas de tamaño fijo; nada por buzón salvo el día de actividad, el de creación y el de publicación del sobre pendiente; métricas solo como totales del piloto, sin nada sobre aperturas (D3a). | **Medio** *(antes, bajo; 01-12)*. El tamaño fijo y la ausencia de logs propios no impiden inferencias a quien vea el tráfico en directo. |
| RD-06 | **Identificación de la pareja** por la IP, los logs del proveedor o la referencia del buzón. | AM-11, AM-13 | Medio | Sin IP en la app; logs del alojamiento a 48 horas. | **Medio**, hasta tener las respuestas del proveedor. El servidor intermediario ve en directo qué dos IP forman una pareja (CON-030 R-12) **y cuál de las dos es la de ella, la persona cuyos datos de salud se tratan** (revisión del 08-12, US-11): solo la app de ella envía sobres (`put_envelope`), y en el emparejamiento sus claves públicas miden distinto que las de él (130 bytes frente a 66). Es inherente al diseño: ella escribe y él lee, y el servidor intermediario tiene que saber qué operación atiende. No queda guardado: el servidor intermediario no registra IP ni cuerpos de peticiones (CON-030 §10.1), y los logs del alojamiento llevan la IP y la ruta, que es la misma para todo, pero no la operación (si el proveedor confirma que nada guarda el cuerpo de las peticiones: CON-030 §10.3, pregunta 8). Quien observe la red no lo distingue (peticiones de tamaño fijo, US-06). Con la referencia fija (D-13), quien guarde el tráfico puede seguir a la pareja durante todo el vínculo; la rotación anterior no lo evitaba. Un intermediario que oculte la IP queda para una versión posterior. |
| RD-07 | **Transferencias fuera del EEE** por subencargados (por ejemplo, Imunify). | AM-11; D-05 | Medio | Criterio eliminatorio de CON-030 §10.3. | **Por valorar** con las respuestas del proveedor. |
| RD-08 | **Uso de la estimación como método anticonceptivo** o como información médica. | Pregunta 17 | Medio | Intervalos; aviso «No sirve para evitar ni para buscar un embarazo»; sin días fértiles. | **Medio, provisional** *(antes, bajo; 01-12)*. Una previsión en intervalos puede usarse igualmente así. Lo valoran la revisión clínica y el dictamen. |
| RD-09 | **Estigma o estereotipos**: que la fase se use para explicar el estado de ella. | ADR-002; contenido | Medio | Sin aprendizaje local; contenido revisado clínicamente (JUA-16); la fase nunca explica conductas. | **Bajo.** |
| RD-10 | **Personas menores de edad** en el piloto. | Pregunta 15 | Medio | Piloto solo para mayores de 18 años, con declaración. | **Medio**, pendiente del dictamen. |
| RD-11 | **Pérdida de sus datos** por el navegador o un error del servidor intermediario. | AM-07, AM-34 | Medio | Persistencia e instalación exigida en iPhone y Android. Sin copia (D3b): ella vuelve a apuntar su última regla. | **Bajo.** Es disponibilidad, no confidencialidad. |
| RD-12 | **Él pierde el acceso** por un error del servidor intermediario, o al cambiar de móvil (riesgo para él). | AM-07; D-10 | Bajo | Se acepta: ante la duda, se protegen los datos de ella. Con D-10, un móvil nuevo exige emparejar de nuevo. | **Bajo.** |
| RD-13 | **Información insuficiente** para un consentimiento informado. | Pregunta 4 | Medio | Promesa con sus límites; vista previa; indicador permanente con la fecha hasta la que lo ve él. | **Bajo**, pendiente del formulario (JUA-28). |

**Tres riesgos quedan en nivel alto:** RD-01, RD-02 y RD-04 *(corregido el 01-12; antes decía que ninguno)*. Cinco quedan en medio: RD-03, RD-05, RD-06, RD-08 y RD-10 *(el borrador anterior decía cinco medios y omitía RD-10, X-25)*. RD-07 está por valorar. La reducción de cada riesgo se justifica con medidas que todavía no se han implementado ni probado: no basta la intención de producto.

## 5. Plazos que fija esta EIPD

Son los plazos que JUA-42, CON-030 y ADR-003 (condición A2) dejaron a la EIPD. **Decididos el 01-12-2026**; se recogen en CON-030, ADR-003 y el expediente.

| Plazo | Decisión | Por qué |
|---|---|---|
| ~~Papelera de la app de ella ({N})~~ | ~~30 días~~ **Desaparece (11-12, revisión del 08-12, PD-01)** | Borrar es borrar: menos datos en su móvil y menos código. |
| Fechas de la regla en el móvil de ella | **6 ciclos** (7 inicios), desde el 11-12 (PD-01) | Son las que usan la estimación y el calendario. Antes se guardaban todas, sin límite. |
| Inactividad del buzón | **90 días** | Cubre unas vacaciones largas; después, el buzón se borra sin marcador. Un cambio de móvil ya no lo necesita: exige emparejar de nuevo (D-10). |
| Marcador de cierre | **30 días** | Igual que la vigencia del sobre. Si la app de él se abre más tarde, el servidor intermediario responde `not_available` y también borra (CON-030 §6.2). |
| Vigencia de cada sobre (D-11; sustituye a la caducidad sin conexión, D-D) | **30 días** desde su emisión | Limita a un mes el tiempo en que él puede seguir viendo un estado que ella no renueva, aunque aísle su móvil o el servidor intermediario oculte un cierre. Ella ve la fecha en su app. |
| Umbral para consultar las métricas | **Ninguno** desde el 10-12 *(antes, 10 buzones)* | Ya no hay cifras semanales: solo totales de todo el piloto (D3a). Lo sustituye el consentimiento explícito del estudio, que dice que con pocas parejas cabe alguna deducción. |
| Conservación de las métricas | **Hasta el informe final del piloto, con un máximo de 24 meses** | Solo sirven para evaluar el piloto; el máximo cubre un piloto largo y su análisis. Todo, solo como total del piloto (D3a). |
| Historial de variables (cuando se activen) | **6 ciclos**, como las fechas | Mismo historial en los dos móviles. Lo confirma CON-009 (JUA-63). |
| Logs de acceso del alojamiento | **48 horas como máximo** | Aplicado desde el 01-12 en el alojamiento actual. |

## 6. Plan de acción antes del piloto

| Medida | Incidencia | Estado |
|---|---|---|
| Dictamen jurídico sobre las 18 preguntas | JUA-22 | Expediente preparado. |
| Revisión por la persona experta en violencia de género o tecnológica | JUA-44 | Por buscar. |
| Respuestas del proveedor y elección (D-05) | JUA-47 | Preguntas preparadas. |
| Formulario de consentimiento y textos de la promesa | JUA-28 | Pendiente del dictamen. Debe incluir la actualización automática sin aviso y lo que permite (CON-030 §9.2, CE-05). |
| Política de privacidad de la app | — | Pendiente del dictamen. |
| Pruebas de borrado y retirada | JUA-18 | Matriz de CON-007 y CON-015. |
| Pruebas de no salida de datos | JUA-17 | Pendiente. |
| Pruebas del modelo de amenazas (PA-01 a PA-52) | JUA-43 | Escritas; se ejecutan con el prototipo. |
| Revisión de seguridad humana independiente | JUA-43 | Por buscar. La revisión externa del 01-12 la hizo otra IA y no la sustituye. |
| Prototipo de PRF en iOS y Android (D-14) | JUA-47 | Pendiente. Decide qué móviles pueden participar. |
| Plan de contingencia: desactivar funciones y avisar | JUA-46 | Pendiente. |
| Registro de actividades de tratamiento | — | Hecho el de la landing (11-12): lista de aviso, correo de contacto y seguridad de la web. Se guarda fuera del repositorio, en la carpeta privada del responsable. Las actividades de la app, antes del piloto. |

## 7. Consultas

* **A las interesadas (art. 35.9).** Antes del piloto, conversaciones con algunas parejas y, por separado, con algunas mujeres, sobre el consentimiento, la vista previa y lo que ve él. Durante el piloto, preguntas a ella por separado (CON-013 §6). **Decidido el 14-12 (revisión del 08-12, PD-07):** conversaciones previas y cuestionarios, sin entrevistas grabadas, con consentimiento explícito de cada persona por separado. La hoja informativa, el consentimiento y los plazos están preparados fuera del repositorio, en castellano y catalán, y se revisan con JUA-22 y JUA-44 antes del primer contacto.
* **Persona experta en violencia de género o tecnológica:** revisa CON-013 y los riesgos RD-01 y RD-02.
* **Revisión jurídica:** dictamen de JUA-22, que incluye esta EIPD si se acuerda (pregunta 14).
* **Delegado o delegada de protección de datos:** no hay. Si el dictamen lo considera necesario, se designa.
* **Consulta previa a la autoridad (art. 36):** **no se descarta** *(corregido el 01-12)*. Con tres riesgos residuales altos, si siguen siéndolo tras las medidas y las revisiones, corresponde valorarla con la persona revisora jurídica. Va como pregunta 19 del expediente. Si se hace, la autoridad tiene ocho semanas para responder, ampliables en seis (art. 36.2): el piloto se retrasaría en consecuencia.

## 8. Conclusión provisional

*Revisada el 01-12-2026.* Con tres riesgos residuales altos (RD-01, RD-02 y RD-04), el tratamiento **no puede considerarse aceptable todavía**. Puede llegar a serlo para un piloto pequeño si se cumplen estas condiciones:

1. Que se implementen las medidas de los apartados 4 a 6, en especial las decisiones D-10 a D-15 de CON-030, y se superen sus pruebas (CON-015 §8). RD-04 puede bajar entonces.
2. Que la persona experta valide las decisiones de CON-013, en especial V-01, V-03, V-08 y D-15. RD-01 y RD-02 dependen de su criterio.
3. Que la revisión de seguridad humana independiente no encuentre fallos altos sin resolver.
4. Que el dictamen jurídico no encuentre un impedimento, se incorporen sus condiciones y se decida sobre la consulta previa a la autoridad (pregunta 19).
5. Que el riesgo de control (RD-01) tenga seguimiento real durante el piloto y que se apliquen los criterios de veto de CON-013 §5.

Si alguna condición no se cumple, Consona vuelve al modelo A (educación sin datos de otra persona), como prevé ADR-001.

## 9. Revisión de esta EIPD

Se revisa:

* tras el dictamen jurídico y la revisión experta;
* antes de empezar el piloto;
* al activar las variables, el aprendizaje local o cualquier alcance nuevo;
* al cambiar de proveedor o de arquitectura (por ejemplo, una app nativa);
* tras cualquier incidente de seguridad o caso de uso indebido.
