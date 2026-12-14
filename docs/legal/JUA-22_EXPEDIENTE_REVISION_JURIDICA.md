# Consona — Expediente para la revisión jurídica del modelo E

**Para:** la persona o entidad que haga la revisión jurídica independiente.
**Fecha:** 26 de noviembre de 2026; actualizado el 1, el 3 y el 14 de diciembre de 2026. **Estado:** expediente preparado. Faltan nueve documentos, que se enumeran en el apartado 7; uno de ellos ya está en borrador.
**Incidencia interna:** JUA-22 (CON-010).

> Este expediente presenta el proyecto y ordena la documentación. No contiene asesoramiento jurídico: es lo que se somete a revisión. Ningún tratamiento descrito aquí está en marcha. No hay datos reales, servidor desplegado ni piloto.

## 1. Qué es Consona

Consona es una aplicación web (PWA) en castellano y catalán para **personas adultas en pareja**. Ofrece educación sobre el ciclo menstrual a la persona que acompaña y, si la otra persona da su consentimiento, una **estimación prudente** de la fase del ciclo, calculada en el propio móvil. Su objetivo es mejorar la conversación y el acompañamiento. No es un método anticonceptivo, no diagnostica y no predice con certeza.

**La primera versión no tiene aprendizaje local.** No relaciona síntomas con la fase ni genera inferencias personalizadas sobre ella (ADR-002). La fase se estima solo a partir de las fechas de la regla que ella registra.

En la documentación se usan dos términos:

* **Ella:** la persona afectada, titular de los datos de su ciclo. Tiene su propia app, mínima, donde decide qué comparte y lo registra.
* **Él:** la persona que acompaña y usa la app principal. Recibe solo lo que ella comparte.

**Situación del proyecto.** Es un piloto personal, todavía sin entidad jurídica, a cargo de una persona física. El piloto será solo para mayores de 18 años. No hay monetización basada en datos: sin venta, analítica, telemetría ni publicidad.

## 2. Qué se solicita

Un **dictamen escrito** sobre la primera versión del modelo E, que incluya:

1. Respuesta a las **18 preguntas** del [apartado 4.6](../security/JUA-42_REVISION_ARQUITECTONICA_MODELO_E.md#46-preguntas-para-la-revisi%C3%B3n-jur%C3%ADdica-jua-22) de la [revisión arquitectónica del modelo E](../security/JUA-42_REVISION_ARQUITECTONICA_MODELO_E.md) (documento 2 de la lista del apartado 6), en ocho bloques: papeles y proveedor; consentimiento e información; datos cifrados y metadatos; conservación y supresión; derechos sin identificación; seguridad, EIPD y edad; evaluación del piloto; calificación del producto y minimización. Y a la **pregunta 19**, sobre la consulta previa a la autoridad, del apartado 9 de este expediente.
2. Una **conclusión explícita**: si el diseño es viable, si lo es con condiciones o si no lo es.
3. Las **condiciones y cambios** necesarios antes de tratar datos reales o empezar el piloto.
4. Los **riesgos que queden** después de aplicarlos.
5. La identidad, las credenciales y la fecha de quien firma.

**No se solicita:** auditar código ni infraestructura (no existen todavía), ni redactar la política de privacidad o la EIPD, salvo que se acuerde aparte. De la EIPD se entrega un borrador (documento 9): se agradecen observaciones dentro de la respuesta a la pregunta 14.

## 3. El tratamiento, en una página

### 3.1. Quién interviene

| Interviniente | Papel previsto, por confirmar (pregunta 1, sobre los papeles y el proveedor) |
|---|---|
| Ella | Titular de los datos. Los registra en su móvil y decide qué comparte. |
| Él | Recibe en su móvil lo que ella comparte. También es usuario, con sus propios datos (pregunta 5, sobre los datos de él). |
| Consona | Publica las apps y opera el servidor intermediario. |
| Proveedor de alojamiento | Aloja el servidor intermediario. Por decidir; requisitos en el apartado 10 de CON-030. |

### 3.2. Qué datos, dónde y durante cuánto tiempo

| Datos | Móvil de ella | Servidor de Consona | Móvil de él | Conservación |
|---|---|---|---|---|
| Fechas de inicio de la regla y duraciones (datos de salud, art. 9 RGPD) | Sí | Solo cifrados de extremo a extremo; no puede leerlos | Solo si ella comparte el calendario o el historial | Historial de 6 ciclos, también en su móvil (11-12) |
| Resultado de lo que ella comparte: fase de cada día y previsión de 35 días, con sus rótulos, calculados en su móvil | Se calcula al enviar, no se guarda | Solo cifrado de extremo a extremo; no puede leerlo | Sí, si ella lo consiente | Cada mensaje vale 30 días; lo sustituye el siguiente |
| Variables consentidas (previstas, sin aprobar): tres categorías físicas candidatas (dolor o calambres, hinchazón y cansancio), con intensidad simple y registradas solo por ella. La app actual no las registra | Sí | Solo cifrados de extremo a extremo; no puede leerlos | Sí, si ella lo consiente | Historial de 6 ciclos, como las fechas (EIPD; CON-009 puede reducirlo) |
| Franja de edad (opcional; solo para destacar contenido educativo) | Sí | Solo cifrados de extremo a extremo; no puede leerlos | Sí, si ella lo consiente | Mientras esté vigente el consentimiento |
| Consentimiento por alcance: qué acepta compartir ella, cada cosa por separado (fase, cuenta atrás, calendario, franja de edad y cada variable) | Sí | No | No: solo recibe el resultado de lo que ella comparte | Mientras esté vigente |
| Datos de él: el vínculo (claves y referencia del buzón) y ajustes de la app (por definir) | — | Solo la referencia del buzón, que no cambia mientras dure el vínculo; nada que lo identifique | Sí | El vínculo, mientras exista; los ajustes, por definir |
| Fase y estimaciones | Calculadas, no guardadas | Solo cifradas, dentro del mensaje | Las recibe calculadas | Como el resultado |
| Datos borrados por ella | Se borran al momento: no hay papelera (11-12) | No | No | — |
| Último mensaje cifrado de cada pareja («sobre») | — | Sí, solo el último | — | Hasta que llega otro o se cierra el vínculo; se borra tras 90 días sin uso (EIPD) |
| Marcador de cierre del vínculo | — | Sí, sin indicar quién lo cerró | — | 30 días (EIPD) |
| Material de emparejamiento | — | Sí | — | 10 minutos |
| Día del último uso del buzón | — | Sí, solo el día | — | Se sobrescribe |
| Día de creación del buzón | — | Sí, solo el día, para la duración agrupada | — | Hasta el cierre o la inactividad |
| Totales de uso de todo el piloto: parejas emparejadas y activas, vínculos cerrados, buzones borrados por inactividad y duración de los vínculos por tramos. Nada sobre aperturas | — | Sí, sin relación con ninguna pareja | — | Hasta el informe final del piloto, con un máximo de 24 meses (EIPD) |
| Copia de seguridad | **No hay (10-12).** Si pierde el móvil, vuelve a apuntar su última regla | Nunca | Tampoco | — |

**Nota sobre las variables.** El diseño las incluye, pero la [taxonomía que las define](../taxonomy/consona-local-taxonomy-v1.0.0.md) es un candidato sin aprobar. Dependen del consentimiento por categoría (JUA-6) y del borrado verificable (JUA-18). La pregunta 18, sobre minimización, enumera lo que ve él y no las menciona: se pide que la respuesta las incluya.

### 3.3. Qué ve el servidor aunque no pueda leer

* Que llega un mensaje cifrado de tamaño fijo, y cuándo. La app de ella envía uno cada vez que se abre, para que el servidor vea aperturas y no confirmaciones de la regla.
* Que la app de él lo recoge, y cuándo.
* La dirección IP en tránsito. No se registra (pregunta 7, sobre las aperturas de la app).

De todo eso, el servidor solo guarda el día del último uso de cada buzón, el de su creación (hasta que se cierra) y unos totales de uso de todo el piloto, sin relación con ninguna pareja y sin nada sobre aperturas. No guarda cuándo se usa cada buzón, porque ese historial seguiría el ciclo de ella ([CON-030, apartado 10.4](../security/CON-030_ARQUITECTURA_PRIMERA_VERSION.md)). No hay umbral para consultarlos: lo sustituye el consentimiento explícito del estudio, que dice que con pocas parejas cabe alguna deducción (EIPD). Se pide que la respuesta a la pregunta 7, sobre las aperturas de la app, incluya estos totales y valore si ese consentimiento basta.

### 3.4. Qué no hace Consona

No tiene cuentas, ni correo, teléfono o nombres. No usa cookies, analítica, telemetría, píxeles ni informes remotos de errores. Para conocer el uso, solo cuenta totales de todo el piloto (apartado 3.3). No envía notificaciones ni correos. No usa recursos de terceros en la app. No tiene aprendizaje local: no relaciona síntomas con la fase ni infiere nada sobre ella. Consona no puede identificar a nadie, y eso condiciona cómo se acredita el consentimiento y cómo se atienden los derechos (preguntas 3, sobre el consentimiento, y 12, sobre los derechos).

### 3.5. Flujo, en cuatro pasos

1. **Emparejamiento.** Los dos móviles intercambian claves a través del servidor y comparan un código de 6 cifras, en persona o por teléfono, para descartar que alguien se interponga. Un móvil nuevo, de ella o de él, exige emparejar de nuevo: el vínculo no se recupera desde una copia.
2. **Consentimiento.** Ella elige en su app qué comparte, tras desbloquear el móvil. Puede ver antes, en su móvil, lo que vería él. La app de él muestra solo lo que ella comparte, sin indicar qué ha decidido no compartir.
3. **Envío.** Cada vez que ella abre su app, su móvil calcula el resultado de lo que comparte (la fase y una previsión de algo más de un mes) y lo envía en un mensaje cifrado. Las fechas de sus reglas solo viajan si comparte el calendario o el historial. Lo que corrige o borra se corrige o se borra en el móvil de él la próxima vez que abre la app o vuelve a ella.
4. **Retirada.** Cualquiera de los dos puede deshacer el vínculo; ella, sin más requisito que tener el móvil desbloqueado. Se borran los datos de ella en el móvil de él, el mensaje y el vínculo en el servidor, y las claves. Además, **cada mensaje vale 30 días**: si no llega uno nuevo, porque ella no abre su app o porque el servidor no lo entrega, la app de él deja de mostrar los datos. Ella ve en su app hasta qué fecha los ve él.

**Protección dentro del móvil.** Las dos apps piden desbloquear el móvil antes de las acciones sensibles y para volver a mostrar los datos de ella tras unos minutos sin usarlas. Así se protege un móvil compartido o que se queda desbloqueado. Si las pruebas confirman que funciona, en el piloto los datos guardados se cifran con una clave que depende de ese desbloqueo, y solo participan móviles compatibles.

## 4. Estado de las decisiones

| Decisión | Estado |
|---|---|
| ADR-001: control local, consentimiento y revocación | Aceptada con condiciones (14-09-2026) |
| ADR-002: aprendizaje local de variables | Aceptada con condiciones (16-09-2026). **Fuera de la primera versión:** el aprendizaje local no se activará hasta cumplir sus condiciones (P1 a P8). |
| ADR-003: servidor intermediario con cifrado de extremo a extremo | Aceptada con condiciones (26-11-2026). Su condición A1 es este dictamen. |

Las tres decisiones dicen expresamente que no autorizan datos reales ni piloto mientras no se cumplan sus condiciones, entre ellas esta revisión. Si el dictamen pide cambios, se revisan.

## 5. Lo que más nos preocupa

Para orientar la lectura, estos son los puntos en los que el diseño tiene menos certeza:

1. **El servidor transmite y guarda datos de salud cifrados.** Partimos de que es tratamiento de datos de salud, aunque no pueda leerlos (preguntas 6, sobre los datos cifrados, y 8, sobre la conservación del buzón).
2. **Los momentos de apertura pueden revelar la regla** (pregunta 7, sobre las aperturas de la app).
3. **Consentimiento y derechos sin identificar a nadie** (preguntas 3, sobre el consentimiento; 10, sobre la desvinculación, y 12, sobre los derechos).
4. **Riesgo de control coercitivo** dentro de la pareja (pregunta 14, sobre la EIPD). Lo analizan el modelo de amenazas (documento 8, bloque D) y la evaluación de violencia tecnológica (documento 10), que ya ha cambiado el producto: la app de él no atribuye a ella no haber confirmado ni cuenta ciclos, el calendario no marca ausencias, el historial viene desactivado y, sin calendario ni historial, las fechas de sus reglas no llegan al móvil de él. **La EIPD (documento 9) deja tres riesgos residuales en nivel alto:** el control por la pareja (RD-01), el consentimiento que no es libre (RD-02) y la retirada que no se cumple del todo (RD-04). Por eso la consulta previa a la autoridad no está descartada (pregunta 19). La evaluación está pendiente de una persona experta en violencia de género o tecnológica.
5. **Si estimar la fase convierte la app en producto sanitario** (pregunta 17, sobre producto sanitario).

## 6. Documentos que se entregan

Orden de lectura recomendado. Todos están en el repositorio público del proyecto.

| # | Documento | Qué leer |
|---|---|---|
| 1 | Este expediente | Todo. |
| 2 | [Revisión arquitectónica del modelo E](../security/JUA-42_REVISION_ARQUITECTONICA_MODELO_E.md) | **Apartado 4.6, las preguntas.** Después: apartados 0 (resumen), 2 (flujos), 4.2 (la promesa a ella), 4.3 (conservación) y 8 (copias). |
| 3 | [ADR-003: servidor intermediario con cifrado de extremo a extremo](../governance/ADR-003_RELE_CIFRADO_MODELO_E.md) | La excepción, su justificación, las salvaguardas y las condiciones. |
| 4 | [ADR-001: control local y consentimiento](../../info/Consona_entrega_completa/archivos_compartidos/CONSONA_ADR-001_CONTROL_LOCAL_Y_CONSENTIMIENTO.md) | La decisión de base, con las notas de ADR-003. |
| 5 | [ADR-002: aprendizaje local](../../info/Consona_entrega_completa/archivos_compartidos/CONSONA_ADR-002_APRENDIZAJE_LOCAL_Y_VARIABILIDAD_PREMENSTRUAL.md) | Apartados 3 (datos) y 7 (condiciones). |
| 6 | [CON-007: retirada, borrado y sin conexión](../security/CON-007_AUTORIZACION_REVOCACION_Y_OFFLINE.md) | Qué pasa al retirar el consentimiento y qué no se puede prometer. |
| 7 | [CON-030: arquitectura](../security/CON-030_ARQUITECTURA_PRIMERA_VERSION.md) | Apartados 4 (inventario de datos), 9 (integridad del código) y 10 (servidor, proveedor y métricas). Los riesgos están en el documento 8. |
| 8 | [CON-015: modelo de amenazas](../security/CON-015_MODELO_DE_AMENAZAS.md) | Borrador del 01-12-2026, actualizado el 03-12. Apartados 4 (actores), 5.4 (la pareja y el acceso físico), 6 (decisiones) y 7 (lo que pasa a la EIPD y lo que puede quitarse). |
| 9 | [CON-013: EIPD](../security/CON-013_EIPD.md) | Borrador del 01-12-2026, revisado el 03-12. Apartados 3 (proporcionalidad de cada alcance), 4 (riesgos), 5 (plazos), 7 (consultas) y 8 (conclusión). |
| 10 | [CON-013: violencia tecnológica](../security/CON-013_VIOLENCIA_TECNOLOGICA.md) | Borrador del 01-12-2026, actualizado el 03-12. Apartados 2 (escenarios), 3 (decisiones por función) y 5 (criterios de veto). |
| 11 | [Taxonomía local de variables](../taxonomy/consona-local-taxonomy-v1.0.0.md) | Apartados 4 y 5: las tres categorías de la v1 y su consentimiento. Apartado 6: lo que nunca se registra. |
| 12 | [Definición de la app](../../info/Consona_entrega_completa/archivos_compartidos/CONSONA_DEFINICION_DE_APP.md) | Alcance, público y exclusiones. |
| 13 | [CON-008: contrato del servicio](../security/CON-008_REQUERIMIENTOS_TECNICOS_Y_API.md) | Logs y retención (apartado 7). Pendiente de actualizar con ADR-003, como dice su cabecera. |
| 14 | [Revisión externa de seguridad](../security/CON-015_REVISION_EXTERNA_2026-12-01.md) | Opcional. La hizo otro sistema de IA el 01-12-2026, no una persona: no sustituye la revisión de seguridad independiente. La nota inicial resume las decisiones que se tomaron a partir de ella. |

## 7. Documentos pendientes

| Documento | Estado | Cuándo |
|---|---|---|
| Formulario de consentimiento (JUA-28) | Textos provisionales en el documento 2 (apartados 1.1, 4.2 y 4.3.1) | Después del dictamen, con sus condiciones. |
| Política de privacidad de la app | Sin redactar | Después del dictamen (pregunta 12, sobre los derechos). |
| Respuestas del proveedor de alojamiento | Preguntas preparadas en el apartado 10.3 de CON-030 | Antes de elegirlo (pregunta 1, sobre los papeles y el proveedor). |
| Base jurídica e información para él | Sin redactar | Después del dictamen (preguntas 2 y 5). |
| Procedimiento para ejercer derechos sin identificar a nadie | Sin redactar | Después del dictamen (pregunta 12). |
| Contratos de encargo (art. 28) | Sin firmar | Con el proveedor elegido (pregunta 1). |
| Condiciones de uso, con la prohibición de usar la app para vigilar, controlar o presionar | Sin redactar | Con la revisión de la persona experta en violencia (documento 10). |
| Registro de actividades (art. 30) | Hecho para la web (fuera del repositorio); falta la app | Con la arquitectura final. |
| Hoja informativa y consentimiento de las consultas y de la evaluación del piloto | Borrador del 14-12 (fuera del repositorio) | Para revisar con la pregunta 16. |

Todos son condición previa del piloto (puerta 5 de la [ruta crítica](../governance/ruta-critica-modelo-e.md)).

La política de privacidad de la lista de aviso de la web, que ya funciona, está en consonaapp.com/privacidad.html. Es un tratamiento distinto, pero sirve de referencia para la lista del piloto (pregunta 16, sobre la lista de evaluación del piloto).

## 8. Perfil buscado y condiciones

* **Especialidad:** protección de datos y salud digital. Abogada o abogado con esa especialidad, o delegada o delegado de protección de datos certificado.
* **Independencia:** sin relación con el proyecto.
* **Alcance y presupuesto acordados por escrito** antes de empezar.
* **Idioma:** castellano.

## 9. Pregunta añadida el 3 de diciembre de 2026

La [revisión arquitectónica](../security/JUA-42_REVISION_ARQUITECTONICA_MODELO_E.md) cerró sus 18 preguntas el 26 de noviembre. Tras la reevaluación de la EIPD del 1 de diciembre, se añade una:

19. **Consulta previa a la autoridad (art. 36 RGPD).** La EIPD (documento 9, apartado 4) deja tres riesgos residuales en nivel alto: el control por la pareja (RD-01), el consentimiento que no es libre (RD-02) y la retirada que no se cumple del todo (RD-04). El último puede bajar cuando las medidas estén implementadas y probadas; los dos primeros dependen sobre todo de la revisión de la persona experta en violencia de género o tecnológica. ¿Con qué criterio debe valorarse si el riesgo residual sigue siendo alto? Si lo sigue siendo, ¿es obligatoria la consulta previa a la AEPD antes del piloto? ¿Qué debería acompañarla?

## Anexo. Texto para solicitar presupuesto

> Hola:
>
> Busco una revisión jurídica independiente, en materia de protección de datos, para Consona, una app de educación sobre el ciclo menstrual para parejas. Está en fase de diseño y todavía no trata datos reales.
>
> La app trata datos de salud de una persona (fechas de la regla y, más adelante, algunos síntomas físicos) que ella comparte, con su consentimiento, con el móvil de su pareja. Los datos pasan por nuestro servidor cifrados de extremo a extremo, sin que podamos leerlos, y no hay cuentas ni correo.
>
> Necesitaría un dictamen escrito sobre 19 preguntas concretas: papeles en el tratamiento, base jurídica y consentimiento, datos cifrados y metadatos, conservación y supresión, derechos sin identificación, EIPD y una posible consulta previa a la AEPD, edad, una lista para evaluar el piloto y si la app podría considerarse producto sanitario. Tengo preparado un expediente de unas pocas páginas y la documentación técnica.
>
> ¿Podríais indicarme si os encaja, en qué plazo y con qué presupuesto?
>
> Gracias.
