# Consona: paquete para la revisión de seguridad independiente

**Fecha:** 10-12-2026

## Qué se pide

Se pide una **revisión de seguridad independiente del diseño** de la primera versión de Consona, en la que los datos de ella se quedan en su móvil y al de él solo le llega, cifrado de extremo a extremo, lo que ella decide compartir (modelo E), con un informe escrito y firmado. El protocolo existe también como prototipo técnico con datos sintéticos: código público y 227 pruebas que se pueden ejecutar. La revisión es de arquitectura, protocolo criptográfico, modelo de amenazas y código del prototipo.

**Copia con versión:** este texto es el mismo que el del paquete que se comparte con la persona revisora. Esta copia queda fijada en cada commit del repositorio, para que el informe pueda citar exactamente la versión que se revisó.

**Terminología:** desde el 09-12-2026 los documentos dicen «servidor intermediario» donde antes decían «relé» (traducción literal de *relay*). Los nombres del código no cambian: `rele-simulado/`, `Rele`, `ReleMalicioso`.

**El informe debería incluir:**

1. Hallazgos, cada uno con su severidad (crítica, alta, media, baja o informativa), el escenario que lo provoca y una corrección propuesta.
2. La respuesta a cada una de las preguntas de este documento.
3. Si las decisiones D-10 a D-15 resuelven los hallazgos altos de la revisión anterior, que hizo un sistema de IA (X-01 a X-10).
4. Si el protocolo de emparejamiento ofrece las garantías que se le atribuyen.
5. Lo que falte en el modelo de amenazas o en sus pruebas.
6. Una conclusión explícita: conforme, conforme con condiciones o no conforme para un piloto pequeño con datos reales.
7. Identidad, credenciales y fecha de quien firma.

El formato, el criterio de severidad y las condiciones están al final, en «Entregable y condiciones».

**Qué queda fuera:**

- la interfaz y los textos de las apps;
- el cálculo del ciclo: el prototipo usa un estimador provisional, y la seguridad no depende de él, solo de qué viaja;
- la infraestructura real del servidor intermediario y del alojamiento, que aún no existe;
- un pentest;
- los aspectos jurídicos y de violencia de género, que revisan otras personas, aunque los comentarios sobre ellos son bienvenidos.

No hay datos reales: todo el material usa datos sintéticos.

**Perfil:** experiencia en criptografía aplicada y seguridad de aplicaciones web, sin relación con el proyecto. Alcance y presupuesto se acuerdan por escrito antes de empezar. Idioma de trabajo: castellano; el informe puede ir en inglés.

## Consona en una página

Consona es una aplicación web (PWA) en castellano y catalán que enseña a la persona que acompaña cómo funciona el ciclo menstrual de su pareja. Si ella da su consentimiento, también le muestra una estimación prudente de la fase. Es un piloto personal, sin entidad jurídica ni monetización basada en datos.

- **Ella** es la titular de los datos de salud: las fechas de su regla. Tiene una app mínima donde los registra y decide qué comparte.
- **Él** es quien acompaña y usa la app principal. Recibe solo lo que ella comparte.
- **Cómo viajan los datos (modelo E):** los datos de ella se quedan en su móvil; al de él solo pasa lo que ella decide compartir, cifrado de extremo a extremo, a través de un servidor intermediario que no puede leerlos. Sin cuentas, correo ni teléfono.

**Estado:** no hay datos reales, ni servidor desplegado, ni apps con el protocolo integrado. Hay un prototipo de la interfaz y un prototipo técnico del protocolo, los dos con datos ficticios. El piloto con datos reales está bloqueado hasta cumplir varias condiciones, entre ellas esta revisión.

**Lo que más preocupa al proyecto** es que la relación puede ser de control: el diseño no supone que él actúe siempre a favor de ella (frontera FC-7 del modelo de amenazas). La evaluación de impacto deja hoy tres riesgos residuales en nivel alto: control por la pareja, consentimiento que no es libre y retirada que no se cumple del todo.

## Arquitectura y protocolo, en resumen

Dos PWA en orígenes distintos y un servidor intermediario con una sola ruta `POST`. La app de ella calcula lo que comparte, lo cifra y lo firma; el servidor intermediario guarda solo el último sobre; la app de él lo comprueba y lo muestra mientras esté vigente.

```mermaid
flowchart LR
  ella["<b>App de ella</b><br/>Registra fechas y decide qué comparte<br/>Calcula fase y previsión de 35 días<br/>Firma cada sobre y fija su vigencia<br/>Claves: firma, escritura y cierre<br/>Datos cifrados con PRF del desbloqueo"]
  rele["<b>Servidor intermediario de Consona</b><br/>Un buzón por pareja, con referencia fija<br/>Guarda solo el último sobre o el cierre<br/>Comprueba pruebas de posesión y número<br/>No puede descifrar; sin IP ni logs propios"]
  el["<b>App de él</b><br/>Solo muestra el resultado recibido<br/>Acepta un sobre si la firma es válida,<br/>su número es mayor y sigue vigente<br/>A los 30 días sin sobre: estado neutro<br/>Claves: lectura, descifrado y cierre"]
  ella -- "Cada apertura: sobre cifrado y firmado" --> rele
  rele -- "Al abrir o volver: último sobre, con read_proof" --> el
  ella -.-|"Código de 6 cifras comparado en persona o por teléfono"| el
```

*Solo la app de ella escribe; el servidor intermediario guarda el sobre sin leerlo.*

El emparejamiento también pasa por el servidor intermediario, pero lo que lo protege es el código que las dos personas comparan fuera de él. Cualquiera de los dos puede cerrar el vínculo.

| Pieza | Diseño | CON-030 |
| --- | --- | --- |
| Emparejamiento | Compromiso previo sobre todas las claves públicas de la app invitada; código de 6 cifras derivado con HKDF del registro completo; confirmación en las dos apps (la de ella, con desbloqueo); prueba de posesión final; tres intentos fallidos bloquean una hora. | §5.2 |
| Claves | Una por uso, con etiqueta HKDF propia. Secreto compartido borrado tras el emparejamiento. Ninguna clave del vínculo va en la copia, así que todas son no extraíbles. | §5.1 |
| Sobre | Resultado de cada alcance compartido (fase y cuenta atrás de 35 días; calendario solo si lo comparte). AES-256-GCM con una clave por sobre, encadenada con HKDF. Firma Ed25519 de ella. Tamaño fijo. | §5.3 |
| Vigencia | Fecha firmada, 30 días tras la emisión. Un número creciente impide repetir sobres antiguos. La app de él guarda la fecha más alta vista para que atrasar el reloj no la alargue. | §5.3, §6.2 |
| Buzón y pruebas | Referencia fija. `write_proof` firma el número del sobre y el servidor intermediario solo acepta números mayores; `read_proof` es un token de 256 bits; `close_proof`, una firma idempotente. Sin sustitución de credenciales. | §5.4 |
| Cierre | Cierre pendiente: se borran al momento las claves de lectura y escritura y se conserva solo la capacidad de cerrar, que se reintenta. Marcador de 30 días en el servidor intermediario. | §6.4 |
| Copia | Solo datos propios, nunca el vínculo. PBKDF2-HMAC-SHA-256 (600 000 iteraciones) sobre un código aleatorio de 128 bits; AES-256-GCM con la cabecera como datos asociados. | §7 |
| Almacenamiento | IndexedDB cifrada; clave envuelta con PRF de WebAuthn si hay soporte. Verificación local completa de cada aserción. | §4.2, §8 |
| Código servido | Actualización automática, dependencias fijadas, CSP estricta, HSTS, huellas publicadas y vigilancia externa. | §9 |

## Decisiones recientes y revisiones previas

El diseño ya ha pasado dos revisiones, ninguna humana e independiente. La segunda cambió el protocolo en seis puntos, que conviene revisar con especial atención.

| Fecha | Revisión | Resultado |
| --- | --- | --- |
| 01-12-2026 | Revisión externa por un sistema de IA, sobre el commit `b82744d` | 25 hallazgos (X-01 a X-25), 10 altos. Prototipos sintéticos sí; piloto con datos reales, no. |
| 01-12-2026 | Revisión interna asistida, por quien redactó el modelo de amenazas | 11 hallazgos (H-01 a H-11). Varias correcciones solo cubrían el caso sencillo. |

**Decisiones de producto tomadas tras la revisión externa** (CON-030 §12):

| # | Decisión | Hallazgos que resuelve |
| --- | --- | --- |
| D-10 | El vínculo nunca se recupera desde una copia. Un móvil nuevo, de ella o de él, exige emparejar de nuevo con su confirmación. | X-02, X-03, X-06, X-16 |
| D-11 | Cada sobre lleva una fecha de vigencia firmada por ella: 30 días. Pasada esa fecha, la app de él deja de mostrar nada, aunque el servidor intermediario responda. | X-05, X-15 |
| D-12 | A él solo le llega el resultado de cada alcance, calculado en el móvil de ella. Las fechas de reglas anteriores solo viajan si ella comparte el calendario o el historial. | X-10 |
| D-13 | La referencia del buzón es fija durante el vínculo. La clave se encadena en cada sobre. | X-07, X-17, X-24 |
| D-14 | En el piloto, la clave en reposo se deriva del desbloqueo (PRF de WebAuthn), si el prototipo confirma soporte en PWA instaladas. | X-08 |
| D-15 | Para dejar de compartir, ella no necesita passkey: basta con el móvil desbloqueado. | X-14 |

Los hallazgos que no requerían decisión de producto (X-01, X-04, X-11, X-12, X-13, X-19, X-20) se especificaron en CON-030. Las erratas X-21 a X-25 se corrigieron.

**Lo que el código del prototipo cambió del diseño (04-12, CON-030 §5.5):**

- **Hueco en el cierre:** cuando él cerraba, la app de ella no se enteraba, porque solo escribe en el buzón. Ahora el servidor intermediario responde «cerrado» a un `put_envelope` con una `write_proof` válida.
- **Compromiso obligatorio:** la app que invita no puede completar el emparejamiento sin comprobar el compromiso.
- **Claves X25519 solo en memoria:** Safari no las guarda en IndexedDB (devuelve `null`), y el diseño ya no las guardaba; ahora es una regla explícita.

**Revisión del código del prototipo (04-12, no independiente):** encontró 14 hallazgos ([RC-01 a RC-14](./CON-015_REVISION_CODIGO_2026-12-04.md)). Dos muestran que dos pruebas se daban por buenas sin probar lo que dicen; todos los que pedían cambios están corregidos o aplicados:

- **RC-01 (PA-46):** dos aperturas a la vez de la app de ella emitían el mismo sobre con la misma clave, porque el estado se leía fuera del bloqueo.
- **RC-02 (PA-38):** las apps no aplicaban el límite de intentos de emparejamiento; solo existía como función.
- **RC-03 y RC-04:** dos reintentos de cierre a la vez rompían la máquina de estados, y faltaba una prueba de un sobre firmado que no se descifra.
- **Aprobadas y aplicadas el 04-12, RC-05 a RC-10:** la app de él descarta sobres con fechas incoherentes o emitidos más de 24 horas por delante de su reloj (RC-05) y tolera 5 minutos de retroceso (RC-06); crear el buzón exige la firma de ella y se puede repetir (RC-07, RC-08); se acepta RC-09; y tras un cierre el indicador de ella dice hasta cuándo pudo verlo él (RC-10). Al aplicarlas, las pruebas generativas ampliadas encontraron otro fallo, RC-14, ya corregido.

## Preguntas para la persona revisora

Son los puntos donde el proyecto tiene menos certeza. El informe puede ir más allá. Entre paréntesis, los apartados de CON-030 y las [garantías declaradas](./CON-030_GARANTIAS_DECLARADAS.md) (G-xx) a las que se refiere cada grupo.

**Emparejamiento (CON-030 §5.2; G-01 a G-05)**

1. ¿El registro autenticado (claves X25519 y Ed25519, papeles, versión, ranura y nonce), el compromiso previo y el código de 6 cifras bastan frente a un servidor intermediario malicioso que se pone en medio? ¿Es correcta la derivación del código (64 bits del hash del registro reducidos a 6 cifras)?
2. ¿Es suficiente el límite de tres intentos, con una hora de espera? La prueba de posesión final confirma que las dos apps tienen el mismo secreto, pero no protege frente a quien se pone en medio, que puede calcular las dos (G-04): ¿aporta algo más o sobra?
3. ¿Recomiendan un análisis formal del emparejamiento, por ejemplo con ProVerif o Tamarin, antes del piloto?

**Sobre, vigencia y buzón (§5.3 a §6.2; G-06 a G-13 y G-18 a G-21)**

4. ¿Es correcta la construcción del sobre: AES-256-GCM con una clave de un solo uso, firma Ed25519 de ella, datos asociados con versión, referencia y número, HKDF con una etiqueta por uso y un salto máximo de 10 000? ¿Falta ligar algo?
5. ¿La vigencia firmada de 30 días, con la fecha más alta vista por el reloj, limita de verdad lo que puede hacer un servidor intermediario que oculta el sobre más reciente?
6. ¿La clave encadenada en cada sobre, con el secreto compartido borrado tras el emparejamiento, da el secreto hacia delante que se describe?
7. ¿Las pruebas de posesión (`write_proof` firmada con el número del sobre, `read_proof` como token estático, `close_proof` idempotente) resisten la repetición? ¿Es aceptable un token de lectura estático?
8. ¿Qué se pierde con la referencia fija del buzón frente a la rotación que había antes?

**Cierre y retirada (§6.4 y CON-007 §10; G-14 a G-17)**

9. ¿El cierre pendiente evita los fallos de un cierre sin conexión? ¿La máquina de estados del vínculo deja algún camino para reactivarlo?
10. ¿Dejar la referencia y la clave de cierre fuera del envoltorio PRF, para que ella pueda salir sin passkey, abre algún riesgo?

**Almacenamiento, copia y código servido (§4.2, §7, §8 y §9; G-22 a G-26)**

11. ¿La verificación local de WebAuthn y el uso de PRF descritos son correctos? ¿Qué debe probar el prototipo antes de exigir PRF?
12. ¿Es adecuado el formato de la copia de seguridad? ¿Tiene sentido PBKDF2 con 600 000 iteraciones sobre un código aleatorio de 128 bits?
13. ¿Son realistas las medidas de integridad del código servido (huellas publicadas, compilación reproducible, vigilancia externa) para una PWA?

**Modelo de amenazas, pruebas y código (CON-015 y prototipo)**

14. ¿Faltan amenazas o actores? ¿Las severidades y los residuales son razonables?
15. ¿Las 51 pruebas (PA-01 a PA-51) demuestran lo que dicen? ¿Qué prueba falta? Las escribió el mismo equipo que el código, y la revisión del 04-12 ya encontró dos que no lo hacían (RC-01 y RC-02).
16. ¿El código del prototipo hace lo que dice CON-030? ¿Hay algo en él que contradiga el diseño o lo debilite, en especial en el emparejamiento, en lo que acepta la app de él y en el servidor intermediario?
17. ¿Son adecuadas las decisiones RC-05 a RC-10 de la revisión del código, ya aplicadas? En especial el margen de 24 horas de RC-05, la tolerancia de 5 minutos de RC-06 y que la app de ella avise de un reloj atrasado en lugar de dejar de enviar.

## Documentos, en orden de lectura

Todos están en el repositorio público del proyecto. En esta copia, los enlaces son relativos: llevan a los documentos tal como estaban en el mismo commit que este archivo.

| # | Documento | Qué leer |
| --- | --- | --- |
| 1 | [Garantías declaradas](./CON-030_GARANTIAS_DECLARADAS.md) | Todo: las 26 garantías (G-01 a G-26), frente a quién, con qué código, con qué prueba y con qué límites, y lo que el diseño no garantiza. |
| 2 | [CON-030: arquitectura de la primera versión](./CON-030_ARQUITECTURA_PRIMERA_VERSION.md) | El documento principal: §4 (datos), §5 (claves, emparejamiento, sobre y buzón), §5.5 (lo que concretó el prototipo), §6 (flujos), §7 (copia), §8 (desbloqueo), §9 (código servido) y §12 (decisiones). |
| 3 | [CON-015: modelo de amenazas](./CON-015_MODELO_DE_AMENAZAS.md) | Todo: activos, fronteras, actores, 54 amenazas en 9 bloques y 51 pruebas. |
| 4 | [Revisión del código del prototipo](./CON-015_REVISION_CODIGO_2026-12-04.md) | Hallazgos RC-01 a RC-14, qué se hizo con cada uno y lo que ya se ha comprobado. |
| 5 | [Revisión externa por IA](./CON-015_REVISION_EXTERNA_2026-12-01.md) | Los hallazgos X-01 a X-25, para contrastar las decisiones D-10 a D-15. La nota inicial resume qué se decidió. |
| 6 | [Revisión interna](./CON-015_REVISION_INTERNA_2026-12-01.md) | Apartado 6: estado de H-01 a H-11. |
| 7 | [CON-007: autorización, retirada y sin conexión](./CON-007_AUTORIZACION_REVOCACION_Y_OFFLINE.md) | Apartados 3 (invariantes) y 10 (datos, estados y plazos del envío cifrado entre las dos apps, el modelo E). |
| 8 | [Matriz de pruebas de CON-007](./CON-007_MATRIZ_DE_PRUEBAS.md) | Escenarios M-01 a M-06. |
| 9 | [EIPD](./CON-013_EIPD.md) | Contexto. Apartado 4: riesgos, en especial RD-03 (acceso de terceros) y RD-04 (retirada). |
| 10 | [Revisión arquitectónica JUA-42](./JUA-42_REVISION_ARQUITECTONICA_MODELO_E.md) | Opcional. Por qué se eligió este diseño (modelo E): §4.4 (cifrado) y §4.5 (lo que ve el servidor). |
| 11 | [ADR-003: servidor intermediario cifrado](../governance/ADR-003_RELE_CIFRADO_MODELO_E.md) | Opcional. La excepción que permite el servidor intermediario y sus salvaguardas (§4). |
| 12 | [Prototipo técnico](../../prototipo/README.md) | Su README es la guía: orden de lectura del código, cómo ejecutar las pruebas y el laboratorio, dónde está cada una de las 51 PA y lo que el prototipo no hace. |
| 13 | [Resultados en dispositivos](../../prototipo/banco-dispositivos/resultados/README.md) | PRF, passkeys, protección contra código ajeno y almacenamiento, en un Android, un iPhone y un Mac. |

Con los documentos 1 y 2 basta para empezar; el 4 dice lo que ya se encontró en el código y el 12 lleva al código.

**Para ejecutar las pruebas** hace falta Node 24 o posterior, sin red ni datos externos:

```
git clone https://github.com/juanvidavida/Consona-APP.git
cd Consona-APP
npm ci
npm run test:protocolo     # 227 pruebas, unos segundos
npm run test:cobertura     # las mismas, con cobertura mínima
```

**Para verlo funcionar** (opcional; solo hace falta Node 24 o posterior, sin instalar nada más): descargar el proyecto con `git clone` o con **Code → Download ZIP** en GitHub, ejecutar `node prototipo/laboratorio/servir.mjs` en su carpeta y abrir http://localhost:4310 en un navegador reciente. Es el laboratorio del protocolo: una página que hace funcionar el mismo código del prototipo y muestra lado a lado la app de ella, el servidor intermediario y la app de él: qué guarda cada uno, qué ve cada persona y por qué la app de él acepta o descarta cada sobre. Se pueden provocar casos (cortar la red, atrasar el reloj de él, un servidor intermediario que repite sobres u oculta un cierre) o ejecutar uno de sus cinco guiones. Datos sintéticos; no guarda nada y solo funciona en el propio ordenador.

## Pruebas, límites y supuestos

**Las 40 pruebas automáticas ya se ejecutan**, en cada cambio, en el prototipo técnico: solo con datos sintéticos y un servidor intermediario simulado con modos maliciosos. Las de dispositivo se hicieron en un Android, un iPhone y un Mac el 03-12. En total son 227 pruebas; GitHub Actions exige una cobertura mínima (hoy, 99,0 % de líneas y 90,1 % de ramas) y CodeQL analiza el código en cada cambio: el 10-12 no tiene alertas abiertas. Las maquetas de diseño exportadas en HTML se excluyen del análisis porque no son código de la app (explicado en la revisión del código).

| Conjunto | Qué cubre | Estado (10-12) |
| --- | --- | --- |
| PA-01 a PA-51 | Una o más pruebas por amenaza: emparejamiento, sobres, metadatos, acceso físico, código servido, copias, retirada y hallazgos de las dos revisiones | Las 40 automáticas pasan; PA-38 y PA-46 se corrigieron el 04-12 (RC-01, RC-02). De las 6 de dispositivo, hechas en parte. Pendientes: 2 de revisión (proveedor y textos) y 2 que dependen de las apps publicadas |
| M-01 a M-06 | Lo propio de este diseño (modelo E): resultado por alcance, retirada parcial, cierre sin conexión, vigencia, salida sin passkey, nuevo vínculo | Pasan |
| A, R, O, S | Autorización, retirada, borrado y caso sin conexión del protocolo original | Pendientes de las apps reales (JUA-18) |
| Generativas | 25 secuencias al azar de 60 pasos, con seis invariantes | Pasan, con recuento de cobertura |

Las pruebas generativas ejecutan secuencias al azar de envíos, lecturas, cierres, cambios de alcance, nuevos emparejamientos, respuestas perdidas y relojes atrasados, y comprueban los invariantes en cada paso. Para comprobar que detectan fallos, se estropearon a propósito dos cosas: con la vigencia desactivada en la app de él falló un invariante, en 1 de las 25 secuencias, y con el marcador de cierre ignorado, otro, en 2 de las 25 (comprobado de nuevo el 10-12).

**Supuestos del modelo:**

- El sistema operativo y el navegador funcionan como dicen. Un móvil con software malicioso queda fuera.
- Solo Web Crypto nativa, sin librerías de terceros: X25519, Ed25519, HKDF, AES-256-GCM y PBKDF2.
- Piloto pequeño, sin interés económico para un atacante con recursos, pero sí para una pareja que quiere controlar.

**Límites que el proyecto ya reconoce:**

- En una PWA, quien sirve el código puede cambiarlo; una versión distinta servida a una sola persona no la detecta la vigilancia externa.
- La vigencia no prueba que el sobre sea el último que ella envió, y una app de él modificada puede ignorarla.
- El servidor intermediario ve en directo qué dos IP acceden al mismo buzón.
- Lo que él copie fuera de la app (capturas, notas) queda fuera de cualquier borrado.
- La vista de apps abiertas del móvil muestra los datos aunque la página los tape: una web no puede impedir esa captura (banco de dispositivos).
- La passkey se sincroniza con la cuenta de Google o de iCloud, y el gestor de contraseñas muestra la dirección de la web.
- Con relojes desfasados, la cota de 30 días puede alargarse hasta 24 horas, el margen que admite la app de él (RC-05). Si el reloj de ella va adelantado más de eso, la app de él descarta sus sobres y la de ella no puede saberlo: su indicador sigue diciendo hasta cuándo los ve él.
- JavaScript no garantiza tiempo constante ni permite borrar un secreto de la memoria.
- El servidor intermediario es simulado: no hay servicio desplegado, y el esquema formal de los mensajes (`consona-coordination-v1`) está por escribir.
- No se valida la forma interna de cada alcance, solo qué alcances llegan (RC-13).
- Faltan pruebas en dispositivo: PA-27, la parte de desinstalación de PA-30, PA-35 en iPhone y PA-46 con Web Locks en un navegador real.
- El diseño, el código, las pruebas y las revisiones anteriores los ha hecho un equipo de una persona, con ayuda de IA. Ninguna revisión ha sido independiente hasta ahora.

**Pendiente de terceros:** el proveedor del servidor intermediario (logs, región y subencargados, CON-030 §10.3), el dictamen jurídico y la revisión de la persona experta en violencia tecnológica.

## Entregable y condiciones

El informe se entrega escrito y firmado, en castellano o en inglés, en PDF o Markdown. Lleva un resumen de una página como máximo para alguien sin formación en seguridad.

**De cada hallazgo:** identificador, severidad, componente (documento y apartado, o archivo y línea), descripción, un escenario concreto (quién lo hace, qué consigue y qué necesita) y recomendación.

**Criterio de severidad.** Es una propuesta; se puede usar otro si se explica.

| Severidad | Qué significa |
| --- | --- |
| Crítica | Permite leer o alterar los datos de ella, o impedirle dejar de compartir, sin condiciones especiales. |
| Alta | Lo mismo, pero con condiciones realistas para alguno de los actores del modelo de amenazas (CON-015 §4). |
| Media | Rompe una garantía declarada en algún caso, o la debilita de forma significativa. |
| Baja | Afecta a la disponibilidad, o a una garantía en casos poco probables. |
| Informativa | Mejora, sin fallo demostrado. |

**Después del informe:** el proyecto responde a cada hallazgo alto o crítico con una decisión: corrección, mitigación o aceptación razonada. El encargo incluye una ronda de verificación de esas respuestas.

**Condiciones:**

- **Independencia.** Sin relación previa con el proyecto ni con la persona que lo lleva. Cualquier posible conflicto de interés se declara antes de empezar.
- **Hallazgos graves.** El código y los documentos son públicos. Un hallazgo crítico o alto se comunica primero en privado **[a acordar: canal]** y se publica cuando esté corregido o se haya decidido qué hacer.
- **Publicación del informe:** **[a acordar]**. La preferencia del proyecto es publicarlo en el repositorio, con el nombre de quien lo firma si lo acepta.
- **Esfuerzo:** **[a acordar]**. Estimación del proyecto, solo para orientar: entre 5 y 8 jornadas para las preguntas, más 1 jornada para la ronda de verificación. Se espera que la propuesta diga la suya.
- **Presupuesto y forma de pago:** **[a acordar]**.
- **Calendario:** **[a acordar]**. El piloto no empieza sin el informe.
- **Preguntas durante la revisión:** el proyecto responde por escrito en un plazo de 2 días laborables **[a acordar: canal]**.

**Contacto:** **[a completar]**
