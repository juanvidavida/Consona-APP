# Encargo de revisión de seguridad independiente — Consona: envío cifrado de la app de ella a la de él (modelo E)

**Para:** la persona o el equipo que haga la revisión de seguridad independiente.
**Estado:** borrador del 04-12-2026. Los puntos marcados con **[a acordar]** se cierran con quien acepte el encargo.
**Seguimiento interno:** JUA-64.

## 1. En pocas líneas

Consona es una app en piloto para parejas. Ella registra su ciclo menstrual en su móvil y decide qué parte comparte con él: la fase del día, una cuenta atrás hasta la próxima regla y, si quiere, su calendario. Lo que comparte viaja cifrado de extremo a extremo a través de un relé que no puede leerlo. Ella puede dejar de compartir cuando quiera.

En resumen, el diseño que se revisa es este:

* **Dos apps, una para cada persona.** No hay cuentas, correo ni teléfono.
* **Los datos de ella** (las fechas de su regla) solo se guardan en su móvil.
* **Al móvil de él** solo llega el resultado de lo que ella decide compartir, ya calculado en el móvil de ella.
* **El relé** guarda únicamente el último envío cifrado. No tiene ninguna clave.

Los documentos internos del proyecto llaman a este diseño **«modelo E»**. Aquí se describe por lo que hace, pero la etiqueta aparece en los títulos de los documentos enlazados.

Pedimos una revisión independiente del **diseño criptográfico y del protocolo**, y del **prototipo que lo implementa**, antes de tratar datos reales de salud. Sin un informe favorable, o con condiciones que cumplamos, el piloto no empieza.

Lo propio de este diseño es que **la pareja no es de confianza**. El modelo de amenazas supone que él puede querer controlar a ella: conoce el código de su móvil, puede modificar su propia app y puede presionarla. Las garantías se piensan frente a él tanto como frente al relé.

## 2. Qué se revisa

**Dentro:**

* El diseño de [CON-030](./CON-030_ARQUITECTURA_PRIMERA_VERSION.md), sobre todo:
  * §5: claves, emparejamiento, sobre, buzón y pruebas de posesión, con §5.5, que recoge lo que el código ha concretado;
  * §6: flujos de envío, lectura, retirada y cierre;
  * §7: copia de seguridad;
  * §8: passkey local y PRF;
  * §10: relé.
* El código del [prototipo](../../prototipo/README.md): `prototipo/protocolo/`, `prototipo/rele-simulado/` y `prototipo/apps-simuladas/`. Son unas 2 400 líneas de JavaScript sin dependencias de ejecución, y otras tantas de pruebas.
* El [modelo de amenazas CON-015](./CON-015_MODELO_DE_AMENAZAS.md) y sus 51 pruebas (PA-01 a PA-51): si faltan amenazas y si cada prueba comprueba lo que dice.
* La [tabla de garantías declaradas](./CON-030_GARANTIAS_DECLARADAS.md): lo que afirmamos, frente a quién y con qué supuestos.

**Fuera:**

* La interfaz y los textos de las apps.
* El cálculo del ciclo. El prototipo usa un estimador provisional: la seguridad no depende de él, solo de qué viaja.
* La infraestructura real del relé y del alojamiento, que todavía no existe.
* El análisis jurídico (RGPD, EIPD), que va por otra vía.
* La evaluación de violencia tecnológica, que la hace una persona experta en ese campo (JUA-44). Los comentarios sobre ella son bienvenidos.

**No hay datos reales.** Todo el material usa datos sintéticos.

## 3. Preguntas que pedimos contestar

Por orden de prioridad. Las garantías **G-xx** están en la [tabla de garantías](./CON-030_GARANTIAS_DECLARADAS.md).

1. **Emparejamiento (G-01 a G-05).** Hay un compromiso previo, un registro canónico, un código de 6 cifras derivado del hash del registro y una prueba de posesión. ¿Impide que el relé se ponga en medio con la probabilidad que afirmamos? ¿Hay algún ataque por el orden de los mensajes, por repetición o por la ranura? ¿Recomiendan un análisis formal, por ejemplo con ProVerif o Tamarin, antes del piloto?
2. **Sobre y cadena de claves (G-06 a G-11).** Se usan AES-256-GCM con clave de un solo uso, firma Ed25519, datos asociados, HKDF con etiquetas y un salto máximo de 10 000. ¿Es correcta la construcción? ¿Falta ligar algo?
3. **Frescura, retirada y cierre (G-12 a G-17).** ¿Se cumplen frente a un relé malicioso y frente a él con una app modificada? ¿Es suficiente la vigencia de 30 días como cota? Pedimos opinión sobre las propuestas abiertas RC-05 y RC-06 de la [revisión del código](./CON-015_REVISION_CODIGO_2026-12-04.md).
4. **Decisiones tras la revisión anterior.** Una revisión externa hecha por IA ([CON-015_REVISION_EXTERNA](./CON-015_REVISION_EXTERNA_2026-12-01.md)) encontró los fallos X-01 a X-25, y respondimos con las decisiones D-10 a D-15 (CON-030 §12). ¿Los resuelven? ¿Abren algún fallo nuevo?
5. **Relé y pruebas de posesión (G-18 a G-21).** ¿Es correcto el esquema cerrado, y bastan `write_proof`, `read_proof` y `close_proof`? Pedimos opinión sobre RC-07 a RC-09.
6. **Passkeys y PRF (G-22 a G-24).** ¿Es completa la verificación local de cada aserción? ¿Es correcta la derivación de la clave en reposo?
7. **Copia de seguridad (G-25, G-26).** ¿Es adecuado el formato? ¿Tiene sentido PBKDF2 con 600 000 iteraciones sobre un código aleatorio de 128 bits?
8. **Modelo de amenazas y pruebas.** ¿Qué amenazas faltan en CON-015? ¿Qué pruebas no comprueban lo que dicen? Las escribió el mismo equipo que el código, y en la revisión del 04-12 ya encontramos dos que no lo hacían (RC-01 y RC-02).
9. **Conclusión.** ¿Es apto para un piloto con pocas parejas y datos reales? Responder **sí**, **sí con condiciones** (cuáles) o **no** (por qué).

## 4. Material y orden de lectura

| Orden | Documento | Para qué |
|---|---|---|
| 1 | Este encargo | Qué se pide. |
| 2 | [Garantías declaradas](./CON-030_GARANTIAS_DECLARADAS.md) | Qué afirmamos, una a una. |
| 3 | [Guía del prototipo](../../prototipo/README.md) | Mapa del diseño al código, orden de lectura del código y estado de las 51 pruebas. |
| 4 | [CON-030](./CON-030_ARQUITECTURA_PRIMERA_VERSION.md), §0, §2, §5 a §8, §10 y §12 | El diseño. |
| 5 | [CON-015](./CON-015_MODELO_DE_AMENAZAS.md) | Actores, amenazas (AM-01 a AM-54) y pruebas. |
| 6 | [Revisión del código del 04-12](./CON-015_REVISION_CODIGO_2026-12-04.md) | Hallazgos ya conocidos y lo que ya se ha mirado. |
| 7 | [Revisión interna](./CON-015_REVISION_INTERNA_2026-12-01.md) y [revisión externa](./CON-015_REVISION_EXTERNA_2026-12-01.md) del 01-12 | Hallazgos anteriores y cómo se resolvieron. |
| 8 | [CON-007](./CON-007_AUTORIZACION_REVOCACION_Y_OFFLINE.md), §10, y su [matriz](./CON-007_MATRIZ_DE_PRUEBAS.md) | Estados del vínculo y escenarios M-01 a M-06. |
| 9 | [Resultados en dispositivos](../../prototipo/banco-dispositivos/resultados/README.md) | Passkeys, PRF y almacenamiento en Android, iPhone y Mac. |
| Contexto | [EIPD](./CON-013_EIPD.md) y [violencia tecnológica](./CON-013_VIOLENCIA_TECNOLOGICA.md) | Por qué el diseño es como es. No hace falta revisarlas. |

**Para ejecutar las pruebas** hace falta Node 24 o posterior, sin red ni datos externos:

```
git clone https://github.com/juanvidavida/Consona-APP.git
cd Consona-APP
npm ci
npm run test:protocolo     # 189 pruebas, unos segundos
npm run test:cobertura     # las mismas, con cobertura mínima
```

## 5. Lo que ya sabemos que es débil

Lo decimos de entrada para que el tiempo de la revisión vaya a lo que no sabemos:

* **El código servido** (CON-030 §9, AM-25 a AM-27). Una PWA ejecuta lo que le sirve el servidor: si alguien lo modifica, ninguna garantía se sostiene. Las medidas son organizativas y de vigilancia.
* **JavaScript** no garantiza tiempo constante ni permite borrar un secreto de la memoria.
* **El relé es simulado.** No hay servicio desplegado, y el esquema formal `consona-coordination-v1` está por escribir.
* **No se valida la forma interna** de cada alcance, solo qué alcances llegan (RC-13).
* **Faltan pruebas en dispositivo:** PA-27, la parte de desinstalación de PA-30, PA-35 en iPhone y PA-46 con Web Locks en un navegador real.
* **Propuestas abiertas** RC-05 a RC-10 de la [revisión del código](./CON-015_REVISION_CODIGO_2026-12-04.md).
* **Quién lo ha hecho:** el diseño, el código, las pruebas y las dos revisiones anteriores los ha hecho un equipo de una persona, con ayuda de IA. Ninguna revisión ha sido independiente hasta ahora.

## 6. Entregable

Un **informe escrito y firmado**, en español o en inglés, en PDF o Markdown, con:

* **Un resumen** para alguien sin formación en seguridad: una página como máximo.
* **Los hallazgos.** De cada uno:
  * identificador;
  * severidad: crítica, alta, media, baja o informativa;
  * componente, con documento y apartado o archivo y línea;
  * descripción;
  * un escenario concreto: quién lo hace, qué consigue y qué necesita;
  * recomendación.
* **La respuesta explícita a cada pregunta** del apartado 3.
* **La conclusión** de la pregunta 9.

**Criterio de severidad.** Es una propuesta; pueden usar el suyo si lo explican:

| Severidad | Qué significa |
|---|---|
| Crítica | Permite leer o alterar los datos de ella, o impedirle dejar de compartir, sin condiciones especiales. |
| Alta | Lo mismo, pero con condiciones realistas para alguno de los actores de CON-015 §4. |
| Media | Rompe una garantía declarada en algún caso, o la debilita de forma significativa. |
| Baja | Afecta a la disponibilidad, o a una garantía en casos poco probables. |
| Informativa | Mejora, sin fallo demostrado. |

**Después del informe:** respondemos a cada hallazgo alto o crítico con una decisión: corrección, mitigación o aceptación razonada. Pedimos **una ronda de verificación** de esas respuestas, incluida en el encargo.

## 7. Condiciones

* **Independencia.** Sin relación previa con el proyecto ni con la persona que lo lleva. Cualquier posible conflicto de interés se declara antes de empezar.
* **Repositorio público.** El código y los documentos ya son públicos. **Un hallazgo crítico o alto se comunica primero en privado** **[a acordar: canal]** y se publica cuando esté corregido o se haya decidido qué hacer.
* **Publicación del informe:** **[a acordar]**. Nuestra preferencia es publicarlo en el repositorio, con el nombre de quien lo firma si lo acepta.
* **Esfuerzo:** **[a acordar]**. Nuestra estimación, solo para orientar: entre 5 y 8 jornadas para las preguntas 1 a 9, más 1 jornada para la ronda de verificación. Esperamos que la propuesta diga la suya.
* **Presupuesto y forma de pago:** **[a acordar]**.
* **Calendario:** **[a acordar]**. El piloto no empieza sin el informe.
* **Preguntas durante la revisión:** respondemos por escrito en un plazo de 2 días laborables **[a acordar: canal]**.

## 8. Contacto

**[a completar]**
