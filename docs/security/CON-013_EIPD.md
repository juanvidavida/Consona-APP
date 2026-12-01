# CON-013 — Evaluación de impacto en la protección de datos (EIPD) del modelo E

**Estado:** primer borrador, 01-12-2026. Los plazos del apartado 5 los decidió producto el mismo día. Pendiente del dictamen jurídico (JUA-22) y de la revisión por la persona experta en violencia de género o tecnológica (JUA-44).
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
| T-1 | Registro en la app de ella | Fechas de inicio y duraciones; franja de edad (opcional); más adelante, variables | Su móvil | Que ella guarde sus fechas y decida qué comparte | Consentimiento explícito (art. 9.2.a), pendiente de dictamen (pregunta 3) |
| T-2 | Transmisión cifrada por el relé | Sobre cifrado de tamaño fijo; marcador de cierre; marca de cambio de móvil | Servidor de Consona y proveedor | Hacer llegar a él lo que ella comparte | La misma que T-1 (pregunta 6) |
| T-3 | Recepción y cálculo en la app de él | Lo que ella comparte, descifrado; estimación calculada sin guardar | Móvil de él | Educación y estimación prudente de la fase | La misma que T-1; papel de él y de Consona por determinar (pregunta 2) |
| T-4 | Datos propios de él | Claves del vínculo, referencia del buzón y ajustes | Móvil de él | Funcionamiento de la app | Por determinar (pregunta 5) |
| T-5 | Metadatos y métricas | Día del último uso de cada buzón; totales semanales sin referencias | Servidor de Consona | Borrar buzones inactivos; conocer el uso en conjunto | Por determinar (preguntas 7 y 8) |
| T-6 | Copias de seguridad | Copia cifrada de cada uno; la de él no lleva datos de ella | Donde cada uno la guarde | Recuperar la app en otro móvil | Por determinar (pregunta 11) |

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
| Estimación de fase | Núcleo educativo: qué pasa en su cuerpo y qué no suponer. | Solo educación general, sin datos (modelo A). | Se mantiene, con incertidumbre explícita y sin aprendizaje local. |
| Cuenta atrás | Planificar con un intervalo. | Ninguna. | Se mantiene, en intervalo y con el texto neutro de V-01 (CON-013). |
| Calendario e historial de 6 ciclos | Ver la variación entre ciclos. | Menos ciclos, o solo la previsión futura. | Opcional, **desactivado por defecto** y sin marcas de ausencia (V-03). |
| Franja de edad | Destacar contenido educativo por etapa vital. | No pedirla. | Opcional, desactivada por defecto (V-06). |
| Variables (dolor, hinchazón, cansancio) | Educación sobre la propia experiencia de ella. | No incluirlas. | **Fuera de la primera versión** hasta aprobar la taxonomía y su consentimiento (JUA-10, JUA-6). |
| Metadatos del relé | Borrar buzones inactivos. | Ninguno, con un relé. | Solo el día, sobrescrito (D-06). |
| Métricas agregadas | Conocer el uso del piloto. | Ninguna métrica. | Totales semanales sin referencias, con umbral (D-09). |

### 3.2. Principios del art. 5

| Principio | Cómo se cumple | Pendiente |
|---|---|---|
| Licitud, lealtad y transparencia | Consentimiento en la app de ella; vista previa de lo que ve él; promesa con «Más información». | Dictamen (preguntas 3 y 4); formulario (JUA-28). |
| Limitación de la finalidad | Cada dato tiene una finalidad; las métricas no se cruzan con nada. | — |
| Minimización | Alcances opcionales; sin cuentas, correo, nombres ni IP registrada; sin aprendizaje local. | Pregunta 18. |
| Exactitud | Solo ella registra y corrige; las estimaciones se recalculan y llevan su rótulo. | — |
| Limitación del plazo | Plazos del apartado 5. | Decisión de los plazos. |
| Integridad y confidencialidad | Cifrado de extremo a extremo, cifrado en reposo, passkey, integridad del código (CON-030 §9). | Pruebas de CON-015 §8. |
| Responsabilidad proactiva | Esta EIPD, el modelo de amenazas, las pruebas y el dictamen. | Registro de actividades de tratamiento. |

## 4. Riesgos para los derechos y libertades

**Escala.** Probabilidad e impacto se valoran en bajo, medio y alto. El nivel de riesgo combina los dos: es **alto** si uno es alto y el otro al menos medio; **bajo** si los dos son bajos, o uno es bajo y el otro medio; **medio** en el resto. «Inherente» es sin medidas; «residual», con las medidas descritas.

| # | Riesgo para ella (o para él, si se indica) | Origen | Inherente | Medidas | Residual |
|---|---|---|---|---|---|
| RD-01 | **Control o vigilancia por su pareja** con sus propios datos: presión, reproches, vigilancia de un embarazo. | CON-013 E-01 a E-05; CON-015 bloque D | Alto | Alcances opcionales; V-01, V-03 y V-04; D-B; sin avisos a él; criterios de veto; seguimiento en el piloto. | **Medio.** La presión ocurre fuera de la app. |
| RD-02 | **Consentimiento que no es libre**, o decisiones tomadas por otra persona desde su móvil. | E-01, E-06; AM-02, AM-14, AM-23 | Alto | Consentimiento solo en su app y con desbloqueo; vista previa; indicador permanente (V-04). | **Medio.** No hay defensa técnica si él conoce su código de desbloqueo. |
| RD-03 | **Acceso de terceros a datos de salud:** el operador, el proveedor o un atacante. | AM-01, AM-06, AM-25 a AM-27 | Alto | Cifrado de extremo a extremo con clave encadenada por periodo; código de 6 cifras con compromiso previo; un origen por app; integridad del código servido y vigilancia externa. | **Medio.** Una versión distinta servida a una sola persona solo se evita con una app nativa (AM-27). |
| RD-04 | **Supresión o retirada que no se cumplen** del todo: móvil de él sin conexión, copias, capturas. | AM-08, AM-24, AM-35, AM-36 | Alto | Borrado al abrir o volver a la app; caducidad sin conexión (D-D) que no se evita atrasando el reloj; contador (época, número) para que los borrados de ella lleguen también tras recuperar; copia de él sin datos de ella; información honesta a ella. | **Medio.** Capturas y apuntes quedan fuera. |
| RD-05 | **Inferencia de datos de salud por metadatos:** cuándo se abre la app sigue el ciclo. | AM-09, AM-10, AM-12 | Medio | Sobre en cada apertura, de tamaño fijo; nada por buzón salvo el día; métricas semanales con umbral. | **Bajo.** |
| RD-06 | **Identificación de la pareja** por la IP o los logs del proveedor. | AM-11, AM-13 | Medio | Sin IP en la app; logs del alojamiento a 48 horas; rotación del buzón. | **Medio**, hasta tener las respuestas del proveedor. El relé ve en directo qué dos IP forman una pareja (CON-030 R-12); un intermediario que oculte la IP queda para una versión posterior. |
| RD-07 | **Transferencias fuera del EEE** por subencargados (por ejemplo, Imunify). | AM-11; D-05 | Medio | Criterio eliminatorio de CON-030 §10.3. | **Por valorar** con las respuestas del proveedor. |
| RD-08 | **Uso de la estimación como método anticonceptivo** o como información médica. | Pregunta 17 | Medio | Intervalos; aviso «No sirve para evitar ni para buscar un embarazo»; sin días fértiles. | **Bajo.** |
| RD-09 | **Estigma o estereotipos**: que la fase se use para explicar el estado de ella. | ADR-002; contenido | Medio | Sin aprendizaje local; contenido revisado clínicamente (JUA-16); la fase nunca explica conductas. | **Bajo.** |
| RD-10 | **Personas menores de edad** en el piloto. | Pregunta 15 | Medio | Piloto solo para mayores de 18 años, con declaración. | **Medio**, pendiente del dictamen. |
| RD-11 | **Pérdida de sus datos** por el navegador o un error del relé. | AM-07, AM-34 | Medio | Persistencia, instalación exigida en iPhone, copia de seguridad. | **Bajo.** Es disponibilidad, no confidencialidad. |
| RD-12 | **Él pierde el acceso** por un error del relé (riesgo para él). | AM-07 | Bajo | Se acepta: ante la duda, se protegen los datos de ella. | **Bajo.** |
| RD-13 | **Información insuficiente** para un consentimiento informado. | Pregunta 4 | Medio | Promesa con sus límites; vista previa; indicador permanente. | **Bajo**, pendiente del formulario (JUA-28). |

**Ningún riesgo queda en nivel alto** con las medidas descritas, siempre que se implementen y se superen sus pruebas (CON-015 §8). Los cinco que quedan en medio (RD-01 a RD-04 y RD-06) se aceptan solo con las condiciones del apartado 8.

## 5. Plazos que fija esta EIPD

Son los plazos que JUA-42, CON-030 y ADR-003 (condición A2) dejaron a la EIPD. **Decididos el 01-12-2026**; se recogen en CON-030, ADR-003 y el expediente.

| Plazo | Decisión | Por qué |
|---|---|---|
| Papelera de la app de ella ({N}) | **30 días** | Basta para deshacer un borrado por error. Solo existe en su móvil. |
| Inactividad del buzón | **90 días** | Cubre unas vacaciones largas o un cambio de móvil; después, el buzón se borra sin marcador. |
| Marcador de cierre | **30 días** | Igual que la caducidad sin conexión. Si la app de él se abre más tarde, el relé responde `not_available` y también borra (CON-030 §6.2). |
| Caducidad sin conexión en el móvil de él (D-D) | **30 días** | Limita a un mes el tiempo en que él puede conservar los datos aislando su móvil. |
| Umbral para consultar las métricas | **10 buzones** | Con menos, un pico semanal podría señalar a una pareja. |
| Conservación de las métricas | **Hasta el informe final del piloto, con un máximo de 24 meses** | Solo sirven para evaluar el piloto; el máximo cubre un piloto largo y su análisis. |
| Historial de variables (cuando se activen) | **6 ciclos**, como las fechas | Mismo historial en los dos móviles. Lo confirma CON-009 (JUA-63). |
| Logs de acceso del alojamiento | **48 horas como máximo** | Aplicado desde el 01-12 en el alojamiento actual. |

## 6. Plan de acción antes del piloto

| Medida | Incidencia | Estado |
|---|---|---|
| Dictamen jurídico sobre las 18 preguntas | JUA-22 | Expediente preparado. |
| Revisión por la persona experta en violencia de género o tecnológica | JUA-44 | Por buscar. |
| Respuestas del proveedor y elección (D-05) | JUA-47 | Preguntas preparadas. |
| Formulario de consentimiento y textos de la promesa | JUA-28 | Pendiente del dictamen. |
| Política de privacidad de la app | — | Pendiente del dictamen. |
| Pruebas de borrado y retirada | JUA-18 | Matriz de CON-007 y CON-015. |
| Pruebas de no salida de datos | JUA-17 | Pendiente. |
| Pruebas del modelo de amenazas (PA-01 a PA-39) | JUA-43 | Escritas; se ejecutan con el prototipo. |
| Plan de contingencia: desactivar funciones y avisar | JUA-46 | Pendiente. |
| Registro de actividades de tratamiento | — | Pendiente. |

## 7. Consultas

* **A las interesadas (art. 35.9).** Antes del piloto, conversaciones con algunas parejas y, por separado, con algunas mujeres, sobre el consentimiento, la vista previa y lo que ve él. Durante el piloto, preguntas a ella por separado (CON-013 §6).
* **Persona experta en violencia de género o tecnológica:** revisa CON-013 y los riesgos RD-01 y RD-02.
* **Revisión jurídica:** dictamen de JUA-22, que incluye esta EIPD si se acuerda (pregunta 14).
* **Delegado o delegada de protección de datos:** no hay. Si el dictamen lo considera necesario, se designa.
* **Consulta previa a la autoridad (art. 36):** no se prevé, porque ningún riesgo residual queda alto. Se revisa con el dictamen.

## 8. Conclusión provisional

El tratamiento puede ser **aceptable para un piloto pequeño, con condiciones**:

1. Que se implementen las medidas de los apartados 4 a 6 y se superen sus pruebas.
2. Que el dictamen jurídico no encuentre un impedimento y se incorporen sus condiciones.
3. Que la persona experta valide las decisiones de CON-013, en especial V-01, V-03 y V-08.
4. Que el riesgo de control (RD-01) tenga seguimiento real durante el piloto y que se apliquen los criterios de veto de CON-013 §5.

Si alguna condición no se cumple, Consona vuelve al modelo A (educación sin datos de otra persona), como prevé ADR-001.

## 9. Revisión de esta EIPD

Se revisa:

* tras el dictamen jurídico y la revisión experta;
* antes de empezar el piloto;
* al activar las variables, el aprendizaje local o cualquier alcance nuevo;
* al cambiar de proveedor o de arquitectura (por ejemplo, una app nativa);
* tras cualquier incidente de seguridad o caso de uso indebido.
