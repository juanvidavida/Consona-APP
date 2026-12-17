# Consona: encargo para la revisión de violencia de género y violencia tecnológica

**Fecha:** 17-12-2026
**Incidencia:** JUA-44

## Qué se pide

Se pide la **revisión de una persona con experiencia en violencia de género o en violencia tecnológica** sobre las decisiones de diseño de Consona que afectan a la seguridad de la mujer cuyos datos se comparten. El resultado es un informe escrito y firmado.

La revisión **puede vetar o reducir funciones**: si una función pone en riesgo a ella y las medidas no bastan, se quita o se limita antes del piloto. Es una condición para empezar el piloto con personas reales, junto con la revisión jurídica y la revisión de seguridad independiente.

**El informe debería incluir:**

1. La respuesta a cada pregunta de este documento.
2. Los riesgos que no hayamos visto, cada uno con su gravedad, el caso concreto en que aparece y qué propone hacer.
3. Las funciones que vetaría o limitaría, y por qué.
4. Los cambios que propone en los textos que lee ella.
5. Una conclusión explícita: apto, apto con condiciones o no apto para un piloto pequeño con parejas reales.
6. Identidad, experiencia y fecha de quien firma.

**Qué queda fuera:** la seguridad informática del cifrado y del código, los aspectos jurídicos y el contenido educativo sobre el ciclo, que revisan otras personas. Los comentarios sobre ellos son bienvenidos.

No hay datos reales: todo el material usa datos inventados.

**Perfil:** experiencia profesional en violencia de género o en violencia tecnológica (control a través del móvil, vigilancia, acoso digital), sin relación con el proyecto. No hace falta formación técnica: este documento explica lo necesario. Alcance y presupuesto se acuerdan por escrito antes de empezar. Idioma de trabajo: castellano.

## Consona en una página

Consona es una aplicación para el móvil, en castellano y catalán, que enseña a un hombre cómo funciona el ciclo menstrual de su pareja, para que la acompañe mejor. Si ella lo consiente, también le muestra en qué fase del ciclo está, de forma aproximada. Es un proyecto personal, sin empresa detrás y sin ganar dinero con los datos.

- **Ella** es la dueña de los datos: las fechas de su regla. Tiene su propia app, pequeña, donde las apunta y decide qué comparte con él.
- **Él** usa la app principal. Solo recibe lo que ella decide compartir.
- **Cómo viajan los datos:** las fechas de ella se quedan en su móvil. Al de él solo llega el resultado de lo que ella comparte, por ejemplo «fase lútea», cifrado de forma que ni el proyecto ni nadie por el camino pueda leerlo. Sin cuentas, ni correo, ni teléfono.

**Estado:** no hay datos reales ni apps publicadas. Hay un prototipo con datos inventados. El piloto, con pocas parejas, está bloqueado hasta cumplir varias condiciones, entre ellas esta revisión.

## Por qué esta revisión

Consona pone datos de salud de ella en el móvil de su pareja. El diseño parte de que **la relación puede ser de control**, aunque la mayoría no lo sea: la pregunta no es si él es buena persona, sino qué hace la app para no convertirse en una herramienta de vigilancia cuando no lo es.

La evaluación de impacto en protección de datos (EIPD) deja hoy **tres riesgos en nivel alto**: control o vigilancia por su pareja, consentimiento que no es libre, y retirada que no se cumple del todo. Pueden bajar si una persona experta valida las medidas.

**Principios del diseño** ([CON-013](./CON-013_VIOLENCIA_TECNOLOGICA.md), apartado 1):

1. Ella decide sola, desde su móvil. Nada de lo que hace él puede ampliar lo que ella comparte.
2. La app no amplifica: no subraya ausencias, no cuenta días de más y no atribuye nada a ella. Nunca dice «retraso».
3. Salir es fácil y no le cuesta nada: dejar de compartir es inmediato y no le hace perder sus datos.
4. Honestidad sobre los límites: lo que la app no puede impedir (capturas, presión fuera de la app) se le dice a ella.
5. La información útil para acompañar se mantiene, con su rótulo, salvo que su función principal en una relación de control sea vigilar.

## Qué ve él y qué puede deducir

Ella elige qué compartir, por separado. Al emparejar las dos apps no se comparte nada: emparejar no es consentir.

| Lo que ella comparte | Lo que ve él | Lo que él puede deducir |
|---|---|---|
| Fase | La fase de cada día, hoy y las próximas semanas | Cuándo empieza cada regla que ella apunta, cuánto suelen durar sus ciclos y si pasa la fecha prevista sin que apunte una regla |
| Cuenta atrás | Cuántos días faltan, más o menos, para la próxima regla | Cuánto suelen durar sus ciclos y si pasa la fecha prevista sin que apunte una regla |
| Calendario (desactivado por defecto) | Las fechas y la duración de sus 6 últimas reglas, y las previstas | Lo mismo, de forma explícita. Si una regla prevista desaparece sin que ella apunte una, puede notarlo |

**Lo que no ve:** cuándo ni cuántas veces abre ella la app. Su app envía como mucho un mensaje al día, sin la hora, y le llega a él de madrugada (a las 01:01); lo que ella cambie le llega en uno o dos días. Si ella deja de compartir algo, le llega al momento.

**Lo que ella sí ve:** siempre, qué comparte y desde cuándo, y hasta qué fecha puede verlo él; un registro de los cambios de los últimos 90 días, por si alguien tocó su móvil; y, antes de compartir, exactamente lo que verá él, con lo que puede deducir escrito junto a cada opción.

**Lo que ella puede hacer sola:**

- Dejar de compartirlo todo sin la huella o la cara: basta con el móvil desbloqueado. Retirar solo una parte sí las pide, como cualquier cambio de lo que comparte.
- Una salida rápida, que vacía la pantalla y abre un buscador delante.
- Una ayuda con el 016 y otros recursos, escrita dentro de la app, que no deja rastro.
- Borrar todo.
- La app tiene un nombre y un icono que no dicen «ciclo», «regla» ni «Consona».

## Preguntas para la persona experta

**Para decidir**

1. **Salida discreta (V-08).** ¿Debería ella poder dejar de compartir sin que él lo note de inmediato? Por ejemplo, pausando el envío mientras la app de él sigue mostrando lo último hasta que caduque, a los 30 días. Hoy ya existe una salida lenta: si ella deja de abrir su app, la de él pasa a un estado neutro a los 30 días, igual que tras una retirada.
2. **Registrar sin compartir (V-10).** ¿Debería ella poder quedarse algo para sí mientras sigue compartiendo? Hay dos formas posibles: marcar una regla como «solo para mí», o una pausa en la que sigue apuntando y a él no le llega nada nuevo. ¿La protege, o se convierte en algo más que él le exija ver («enséñame lo que no me compartes»)?

**Para validar lo ya decidido**

3. **Dejar de compartirlo todo sin la huella o la cara (D-15).** ¿Ayuda a salir más de lo que facilita que otra persona, con el móvil de ella desbloqueado, corte la compartición?
4. **Lo que él puede deducir.** Reducir lo que recibe no lo evita, solo le quita precisión, así que se decidió mantenerlo y decírselo a ella junto a cada opción. ¿Es suficiente? ¿Hay alguna función que vetaría por esto, en especial la cuenta atrás o el calendario, frente a la vigilancia de un embarazo?
5. **Retirar algo se nota.** Si ella deja de compartir el calendario, él ve que ha desaparecido, y lo ve al momento. Ocultarlo exigiría enseñarle datos que ella ya no comparte. ¿Es aceptable, o cambiaría algo?
6. **El ritmo de envío.** ¿Le protege que él no sepa a qué hora ni cuántas veces abre ella la app? ¿Es aceptable que los cambios le lleguen a él con uno o dos días de retraso, salvo dejar de compartir?
7. **Emparejar juntos.** La app recomienda emparejar los dos móviles juntos, pero también permite hacerlo a distancia, con un código. ¿Debería exigir que estén juntos, o al revés, es más seguro para ella a distancia?
8. **Lo que ve él cuando ella sale.** Tras una retirada o una caducidad, la app de él dice «El seguimiento no está disponible», sin decir por qué ni cuándo. ¿Debería distinguir una retirada de una caducidad? ¿Protege a ella o la expone?

**Textos que lee ella**

9. ¿Son adecuados estos textos, en especial para una mujer en una relación de control?
   - Lo que él puede deducir, junto a cada opción ([CON-030 §2.1](./CON-030_ARQUITECTURA_PRIMERA_VERSION.md)), por ejemplo: «Tu pareja verá tu fase de cada día y la de las próximas semanas. Con eso puede saber cuándo empieza cada regla que apuntes, cuánto suelen durar tus ciclos y si pasa la fecha prevista sin que apuntes una regla.»
   - El indicador: «Tu pareja lo ve hasta el 31 de diciembre. Se renueva una vez al día, cuando abres Consona con conexión.»
   - La recomendación de emparejar juntos, la ayuda, la salida rápida y «borrar todo» (CON-030 §2.2 y §5.2).

**Seguimiento y límites**

10. **Criterios de veto y seguimiento en el piloto** (CON-013, apartados 5 y 6). ¿Son adecuados? En especial: preguntar a ella por separado si se ha sentido presionada, un contacto para avisar de un uso indebido que no deje rastro en su móvil, y quitar una función para todo el piloto si aparece un solo caso.
11. **Condiciones de uso.** Prohibirán de forma expresa usar Consona para vigilar, controlar o presionar. ¿Qué deberían decir y cómo?
12. **Riesgos que quedan** (CON-013, apartado 7, y la EIPD, apartado 4). ¿Son aceptables para un piloto pequeño? ¿Falta algún escenario?

## Material, en orden de lectura

| # | Documento | Qué leer |
|---|---|---|
| 1 | [CON-013: evaluación de violencia tecnológica](./CON-013_VIOLENCIA_TECNOLOGICA.md) | Todo. Los escenarios de control (E-01 a E-14), las decisiones por función (V-01 a V-10), qué ve ella, los criterios de veto, el seguimiento en el piloto y los riesgos que quedan. El apartado 8 resume lo que falta. |
| 2 | EIPD (se entrega aparte, en PDF: es un documento de cumplimiento y no está en el repositorio) | Apartado 3 (si cada opción de compartir es necesaria y proporcionada) y apartado 4 (riesgos, en especial RD-01, control por la pareja; RD-02, consentimiento que no es libre; y RD-04, retirada que no se cumple). |
| 3 | [CON-030: arquitectura](./CON-030_ARQUITECTURA_PRIMERA_VERSION.md) | Solo §2.1 (lo que ve ella antes de compartir) y §2.2 (el indicador, el registro de cambios, la salida rápida, la ayuda y «borrar todo»). El resto es técnico. |
| 4 | [Revisión de seguridad del 08-12: recuento](./CON-015_REVISION_SEGURIDAD_2026-12-08.md) | Opcional. El bloque US (seguridad de ella y uso indebido): qué se encontró y qué se hizo. |

Con los documentos 1 y 2 basta para empezar. **La app de ella todavía no tiene pantallas:** sus textos están en los documentos 1 y 3. Si ayuda, se puede preparar una maqueta de las pantallas que más le importen.

## Entregable y condiciones

El informe se entrega escrito y firmado, en PDF o en Word. Lleva un resumen de una página como máximo.

**De cada riesgo encontrado:** qué es, en qué caso aparece (quién hace qué y qué consigue), su gravedad y qué propone.

**Gravedad.** Es una propuesta; se puede usar otra si se explica.

| Gravedad | Qué significa |
|---|---|
| Crítica | Le permite a él vigilar o presionar a ella de forma directa, o le impide a ella salir. |
| Alta | Lo mismo, en condiciones realistas de una relación de control. |
| Media | Debilita una protección, o un texto puede ponerla en riesgo. |
| Baja | Afecta en casos poco probables. |
| Informativa | Mejora, sin riesgo demostrado. |

**Después del informe:** el proyecto responde a cada riesgo alto o crítico con una decisión: corregirlo, mitigarlo, vetar la función o aceptarlo de forma razonada. El encargo incluye una ronda para revisar esas respuestas.

**Condiciones:**

- **Independencia.** Sin relación previa con el proyecto ni con la persona que lo lleva. Cualquier posible conflicto de interés se declara antes de empezar.
- **Publicación del informe:** **[a acordar]**. La preferencia del proyecto es publicarlo en el repositorio, con el nombre de quien lo firma si lo acepta.
- **Esfuerzo:** **[a acordar]**. Se espera que la propuesta diga su estimación.
- **Presupuesto y forma de pago:** **[a acordar]**.
- **Calendario:** **[a acordar]**. El piloto no empieza sin el informe.
- **Preguntas durante la revisión:** el proyecto responde por escrito en un plazo de 2 días laborables **[a acordar: canal]**.

**Contacto:** **[a completar]**
