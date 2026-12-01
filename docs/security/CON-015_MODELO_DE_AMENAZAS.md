# CON-015 — Modelo de amenazas de la primera versión del modelo E

**Estado:** primer borrador, 01-12-2026. Catálogo de amenazas, decisiones D-A a D-D y plazos (apartado 6), pruebas PA-01 a PA-39 (apartado 8) y correcciones de la [revisión interna](./CON-015_REVISION_INTERNA_2026-12-01.md) aplicadas el mismo día (bloque H). Pendiente de la revisión de seguridad independiente.
**Incidencia:** JUA-43. Condición C7 de ADR-001 y parte de P6 de ADR-002.
**Parte de:** la [arquitectura de la primera versión](./CON-030_ARQUITECTURA_PRIMERA_VERSION.md) (CON-030), la [revisión arquitectónica](./JUA-42_REVISION_ARQUITECTONICA_MODELO_E.md) (JUA-42) y [CON-007](./CON-007_AUTORIZACION_REVOCACION_Y_OFFLINE.md).
**Alimenta:** la EIPD y la evaluación de violencia tecnológica (CON-013, JUA-44) y el expediente de revisión jurídica (JUA-22).
**No habilita** implementación, datos reales ni piloto.

> Este documento recoge qué puede salir mal, quién podría provocarlo y qué lo impide. Sustituye a la tabla de riesgos R-01 a R-11 de CON-030 (apartado 13), que queda incorporada aquí con su número original entre paréntesis.

## 0. Cómo leerlo

* **Probabilidad:** baja, media o alta, con el diseño actual y para el piloto (pocas parejas, sin interés económico para un atacante).
* **Impacto:** bajo, medio o alto, **medido sobre ella**, que es la titular de los datos de salud. Cuando el daño es para él, se indica.
* **Residual:** lo que queda después de las mitigaciones.
* **Destino:**
  * **Aceptado:** el residual es bajo y se explica a quien corresponda.
  * **EIPD:** el residual pasa a la EIPD (JUA-44) para que lo valore.
  * **Puede vetar:** si JUA-44 no lo considera aceptable, la función se quita o se reduce.
  * **Decisión:** hace falta una decisión de producto (apartado 6).

## 1. Alcance y supuestos

**Entra:** la primera versión del modelo E tal como la describe CON-030: dos PWA (la de él y una mínima para ella), un relé con un buzón por pareja y sobres cifrados de extremo a extremo, copia de seguridad cifrada, passkey local y métricas agregadas.

**No entra:**

* **El aprendizaje local** (ADR-002): la primera versión no lo tiene.
* **La observación de la pareja:** está fuera de la taxonomía v1.
* **Las variables:** están previstas pero sin aprobar. Se tratan aquí porque el sobre ya tiene sitio para ellas, pero no aumentan el riesgo hasta que se activen.
* **Una app nativa:** cambiaría el apartado 4.5 (código servido).

**Supuestos:**

* El sistema operativo y el navegador de cada móvil funcionan como dicen. Un móvil con software malicioso queda fuera de lo que Consona puede proteger (AM-29).
* Web Crypto cumple lo que promete y las claves no extraíbles no salen del navegador.
* El piloto tiene pocas parejas, sin datos de terceros ni dinero de por medio. Eso hace improbable un atacante con recursos, pero no una pareja que quiere controlar.

## 2. Activos

| # | Activo | Dónde está | Por qué importa |
|---|---|---|---|
| AS-1 | Datos de ella: fechas, duraciones, franja de edad y, si se aprueban, variables | Su móvil | Son datos de salud (art. 9 RGPD). |
| AS-2 | Copia descifrada de lo que ella comparte | Móvil de él | Mismo dato, en un dispositivo que ella no controla. |
| AS-3 | Consentimiento por alcance | Móvil de ella (y lo necesario en el de él) | Decide qué sale y qué no. |
| AS-4 | Claves del vínculo: intercambio, firma de ella, escritura, cierre y secreto compartido | Los dos móviles | Quien las tiene puede leer, escribir o cerrar. |
| AS-5 | Buzón: sobre, marcador de cierre, marca de cambio de móvil (D-08) y verificadores | Relé | Contiene los datos cifrados y el estado del vínculo. |
| AS-6 | Metadatos: cuándo se envía y se lee, IP en tránsito, día de actividad y totales semanales | Relé, proveedor y red | Pueden seguir el ciclo de ella (pregunta 7 del expediente). |
| AS-7 | Código servido: las dos PWA y su Service Worker, y la cadena que las compila | Alojamiento, GitHub y dependencias | Quien lo cambia puede sacar las claves. |
| AS-8 | Copias de seguridad y códigos de recuperación | Donde cada uno los guarde | La de ella contiene todos sus datos. |
| AS-9 | Passkeys | Sistema del móvil y, a veces, su nube | Protegen las acciones sensibles. |
| AS-10 | Lo que se ve en pantalla: fase, cuenta atrás, calendario, «sin confirmar» | Los dos móviles | Se puede mirar por encima del hombro o fotografiar. |

## 3. Fronteras de confianza

| # | Frontera | Qué se confía y qué no |
|---|---|---|
| FC-1 | Móvil de ella ↔ relé | El relé no es de confianza para el contenido: solo ve sobres cifrados y firmados. |
| FC-2 | Relé ↔ móvil de él | Igual. La app de él comprueba firma y contador antes de aceptar nada. |
| FC-3 | Relé ↔ proveedor de alojamiento | El proveedor ve lo mismo que el relé, más sus propios logs y copias. |
| FC-4 | Servidor de código ↔ navegador | **Es la frontera débil:** el navegador ejecuta lo que le sirven. Lo tratan el apartado 9 de CON-030 y el bloque E de este documento. |
| FC-5 | Persona ↔ móvil | Quien tiene el móvil desbloqueado en la mano ve lo que la app muestra. La passkey protege acciones, no la vista. |
| FC-6 | Móvil ↔ nube del sistema | Copias del sistema y sincronización de passkeys quedan fuera del control de la app. |
| FC-7 | **Ella ↔ él** | **La relación no es una frontera de confianza.** El diseño no puede suponer que él actúa siempre a favor de ella. Es la frontera propia de Consona. |

## 4. Actores

| # | Actor | Qué puede hacer | Qué busca |
|---|---|---|---|
| AC-1 | **Él, si quiere controlar** | Tiene su móvil y los datos que ella comparte. Puede estar cerca del móvil de ella y conocer su código de desbloqueo. Puede presionar. | Saber más de lo que ella decide compartir, vigilar un embarazo, impedir que retire el consentimiento. |
| AC-2 | Otra persona con acceso físico a un móvil | Familia, compañeros de piso, una nueva pareja de él, quien encuentra un móvil perdido. | Curiosidad, control o daño. |
| AC-3 | Quien opera el relé (Consona) | Ve el buzón y las peticiones. Puede cambiar el servidor y el código servido. | Por error, por curiosidad o por una orden judicial. |
| AC-4 | Proveedor de alojamiento y sus subencargados (IONOS, Imunify) | Ve logs, copias de seguridad y tráfico del servidor. | Lo mismo que AC-3, desde fuera del proyecto. |
| AC-5 | Atacante en la red | Ve y puede alterar el tráfico si HTTPS falla. | Interceptar o suplantar. |
| AC-6 | Atacante remoto | Roba una cuenta (alojamiento, GitHub, dominio) o compromete una dependencia. | Sacar claves o datos a escala. |
| AC-7 | Dispositivo comprometido | Software malicioso o cuenta de Apple o Google en manos de otra persona. | Todo lo que vea ese móvil. |

## 5. Catálogo de amenazas

### 5.1. Bloque A: emparejamiento

| # | Amenaza | Actor | Probabilidad / impacto | Mitigación | Residual | Destino |
|---|---|---|---|---|---|---|
| AM-01 (R-01) | El relé sustituye las claves al emparejar y se queda en medio, leyendo los sobres. | AC-3, AC-4, AC-6 | Baja / alto | Compromiso previo y código de 6 cifras que los dos comparan (CON-030 §5.2). Aviso tras dos emparejamientos fallidos seguidos (H-07). | Que no comparen el código de verdad. La app debe hacerlo obligatorio y claro. | Aceptado, con prueba de interfaz. |
| AM-02 | Él empareja su app con la de ella usando el móvil de ella, sin que ella lo sepa o sin que lo decida. | AC-1 | Media / alto | La confirmación del código y el consentimiento solo se hacen en la app de ella, con desbloqueo (§5.2 y §8). | Si él conoce el código de desbloqueo de ella, puede hacerlo él (ver AM-23). | EIPD. Puede vetar el alta sin que ella esté presente. |
| AM-03 | Un tercero usa el código de invitación para colarse en el emparejamiento. | AC-2, AC-5 | Baja / medio | El código de invitación solo localiza la ranura. La ranura caduca en minutos y el código de 6 cifras delata a un tercero. | Que la pareja no compare el código. **Plazo de la ranura: 10 minutos** (decidido el 01-12). | Aceptado. |

### 5.2. Bloque B: sobres y relé

| # | Amenaza | Actor | Probabilidad / impacto | Mitigación | Residual | Destino |
|---|---|---|---|---|---|---|
| AM-04 (R-02) | El relé devuelve a él un sobre antiguo con datos que ella ya borró. | AC-3, AC-4 | Baja / medio | Contador creciente dentro del sobre; la app de él rechaza uno igual o menor (§5.3). Su copia de seguridad guarda el último contador (D-A). | Tras recuperar su app en otro móvil, él solo conoce el contador de la fecha de su copia (D-A). | Aceptado. |
| AM-05 (R-03) | Él escribe sobres falsos en nombre de ella. | AC-1 | Baja / medio | Firma de ella y `write_proof` (§5.4). | Ninguno relevante. | Aceptado. |
| AM-06 | El relé lee los sobres. | AC-3, AC-4 | Baja / alto | Cifrado de extremo a extremo; el relé no tiene claves. | Solo a través de código servido modificado (bloque E). | Aceptado; el residual está en el bloque E. |
| AM-07 (R-10) | El relé pierde o borra un buzón por error, o lo hace creer borrado (`not_available`), y la app de él borra los datos de ella. | AC-3, AC-4 | Baja / bajo para ella, medio para él | Se acepta: ante la duda, se protegen los datos de ella (§6.2). | Hay que emparejar de nuevo. | Aceptado. |
| AM-08 | Las copias de seguridad de la base de datos del proveedor conservan sobres ya borrados. | AC-4 | Media / medio | Pregunta 5 al proveedor (CON-030 §10.3). Los sobres siguen cifrados. | Depende de la respuesta del proveedor. | EIPD; condiciona D-05. |

### 5.3. Bloque C: metadatos

| # | Amenaza | Actor | Probabilidad / impacto | Mitigación | Residual | Destino |
|---|---|---|---|---|---|---|
| AM-09 (R-08) | Las aperturas de la app de ella siguen su ciclo, porque las sugerencias aparecen cerca de la regla. | AC-3, AC-4 | Media / medio | Sobre en cada apertura y de tamaño fijo. Respuestas del relé también de tamaño fijo (H-09). El relé no guarda cuándo se usa cada buzón: solo el día del último uso, sobrescrito (D-06). | Quien vea el tráfico en directo puede notar la correlación. | EIPD (pregunta 7). |
| AM-10 | Las lecturas de él también siguen el ciclo de ella (por ejemplo, más consultas antes de la regla). | AC-3, AC-4 | Media / medio | Las mismas que AM-09: nada por buzón. | Igual que AM-09. | EIPD (pregunta 7). |
| AM-11 | La IP en tránsito permite relacionar un buzón con una persona, a través de los logs del proveedor o de Imunify. | AC-4 | Media / medio | La app no registra IP. Logs del alojamiento a 48 horas como máximo (desde el 01-12). | Los logs propios del proveedor y de Imunify, sin respuesta todavía. Además, el relé ve en directo qué dos IP acceden al mismo buzón: qué dos personas forman una pareja (H-10, R-12 de CON-030). Un intermediario que oculte la IP queda para una versión posterior. | EIPD; condiciona D-05. |
| AM-12 (R-11) | Con pocas parejas, los totales semanales señalan a una pareja. | AC-3 | Baja / bajo | Solo semanas, sin referencias y umbral mínimo para consultarlos (§10.4). | Umbral de 10 buzones, fijado por la EIPD. | EIPD. |
| AM-13 | La referencia del buzón permite seguir a la pareja a lo largo del tiempo. | AC-3, AC-4 | Baja / bajo | La referencia rota y la anterior se borra (§5.4). **Como máximo cada 30 días**, en la siguiente apertura de ella (decidido el 01-12; H-01). | Quien guarde el tráfico puede enlazar la referencia vieja con la nueva por la IP. | Aceptado. |

### 5.4. Bloque D: la pareja y el acceso físico

Es el bloque propio de Consona. JUA-44 lo retoma en la evaluación de violencia tecnológica.

| # | Amenaza | Actor | Probabilidad / impacto | Mitigación | Residual | Destino |
|---|---|---|---|---|---|---|
| AM-14 | Presión para que ella consienta, o para que acepte más alcances de los que quiere. | AC-1 | Media / alto | Alcances opcionales y por separado; vista previa de lo que verá él (§2.1); el consentimiento solo se da en la app de ella. La app de él no distingue «no lo comparte» de «no hay datos» (D-B). | La presión ocurre fuera de la app. El alcance viaja en el sobre (CON-030 §5.3), así que quien inspeccione el almacenamiento de la app de él podría verlo. JUA-44 puede valorar quitarlo del sobre. | EIPD. |
| AM-15 | Presión para que ella confirme la regla, o uso de «sin confirmar» para pedirle explicaciones. | AC-1 | Media / medio | Las sugerencias solo aparecen en la app de ella. La app de él trata la falta de registro como falta de información, sin juicio (S-02). Sin avisos a él. | La presión ocurre fuera de la app. | EIPD. Puede vetar el estado «sin confirmar» si se usa para controlar. |
| AM-16 | Presión para que ella no retire el consentimiento, o retirada que no se respeta. | AC-1 | Media / alto | Ella retira sola, desde su app. El cierre se aplica en el móvil de él al abrirlo. La señal de cierre es la misma venga de quien venga. | Si él no cerró, sabe que fue ella. Mientras él no abra su app, los datos siguen en su móvil (AM-35). | EIPD. |
| AM-17 | Uso de la cuenta atrás o del calendario para vigilar un posible embarazo. | AC-1 | Media / alto | La app nunca dice «retraso». | Una cuenta atrás que pasa de cero, o un calendario sin regla nueva, lo sugieren sin decirlo. | **Puede vetar** la cuenta atrás y el calendario, o limitar lo que muestran sin confirmación. |
| AM-18 | El historial de 6 ciclos se usa como reproche o para controlar. | AC-1 | Media / medio | Alcance opcional; propuesta de 6 ciclos y no más (DA-10). | El historial existe mientras ella lo comparta. | **Puede vetar** o reducir el historial. |
| AM-19 | La franja de edad revela la etapa vital a través del contenido que se destaca. | AC-1, AC-2 | Baja / bajo | Alcance opcional; solo destaca contenido educativo. | Lo que el contenido deja entrever. | EIPD. |
| AM-20 | El aviso de cambio de móvil de él (D-08) genera desconfianza o se usa para presionar. | AC-1 | Baja / bajo | Hecho neutro, sin alarma. Lo revisa JUA-44. La marca va autenticada con el secreto compartido: el relé no puede inventarla (H-08). | Ninguno técnico. | EIPD. |
| AM-21 | Otra persona ve los datos de ella en el móvil de él, desbloqueado o compartido. | AC-2 | Media / medio | Desbloqueo para ver al volver a la app tras unos minutos sin usarla (D-C). Si la plataforma lo permite, la clave en reposo se deriva del desbloqueo (PRF de WebAuthn, H-04). | Quien tenga el móvil de él con la app abierta, o conozca su código de desbloqueo. Sin PRF, el desbloqueo protege la pantalla, no los datos. | EIPD. |
| AM-22 | Otra persona ve los datos de ella en el móvil de ella. | AC-1, AC-2 | Media / medio | Igual que AM-21 (D-C). | Igual que AM-21. | EIPD. |
| AM-23 (R-05) | Él, u otra persona, usa el móvil de ella desbloqueado para confirmar, cambiar alcances o impedir la retirada. | AC-1, AC-2 | Media / alto | Desbloqueo con passkey antes de cada acción sensible (§8). | Si conoce el código de desbloqueo, o la obliga a desbloquear, no hay protección técnica (JUA-42 §5). | EIPD. |
| AM-24 | Capturas de pantalla o notas fuera de la app. | AC-1 | Alta / medio | Ninguna técnica. Se dice con claridad a ella. | Todo lo que él copie queda fuera del borrado. | Aceptado, con información a ella. |

### 5.5. Bloque E: código servido y cadena de suministro

| # | Amenaza | Actor | Probabilidad / impacto | Mitigación | Residual | Destino |
|---|---|---|---|---|---|---|
| AM-25 (R-04) | Una dependencia comprometida mete código que saca las claves. | AC-6 | Baja / alto | Pocas dependencias, fijadas y revisadas (CON-030 §9.3). | Una dependencia maliciosa que pase la revisión. | EIPD. |
| AM-26 | Cuenta robada o servidor atacado: se sirve código modificado. | AC-6 | Baja / alto | Verificación en dos pasos, bloqueo del dominio, HSTS, CSP y vigilancia externa (§9.3). | El tiempo hasta que la vigilancia lo detecta. | EIPD. |
| AM-27 | Una versión distinta servida solo a una persona, por el proveedor o por una orden judicial. | AC-3, AC-4 | Baja / alto | Huella publicada que la app muestra en «Acerca de». | La vigilancia externa no lo ve. Solo una app nativa firmada lo resuelve. | EIPD. Se dice en el formulario (JUA-28). |
| AM-28 | Claves creadas como extraíbles para poder meterlas en la copia (CON-030 §5.1). | AC-6 | Baja / medio | Solo se envuelven con la clave de la copia; nunca salen en claro. | Un código malicioso podría leerlas, pero ese código ya podría usar las claves igualmente (AM-25). | Aceptado: no añade riesgo sobre el bloque E. |
| AM-29 | Móvil con software malicioso o cuenta del sistema en manos de otra persona. | AC-7 | Baja / alto | Fuera del alcance de la app. | Todo lo que ese móvil ve. | Aceptado, con información a ella. |

### 5.6. Bloque F: copias de seguridad y recuperación

| # | Amenaza | Actor | Probabilidad / impacto | Mitigación | Residual | Destino |
|---|---|---|---|---|---|---|
| AM-30 (R-07) | Otra persona usa la copia de él para recuperar su app y leer los sobres. | AC-2 | Baja / medio | Hace falta el código de recuperación; al recuperar, se invalida el móvil anterior y se avisa a ella (D-08, autenticado por H-08). | Hasta que ella abre su app y ve el aviso. Quien use la copia también deja a él sin acceso (H-11). | EIPD. |
| AM-31 | Él consigue la copia de ella y su código de recuperación, y con ellos todos sus datos. | AC-1 | Media / alto | Código aleatorio de 128 bits que genera la app. | En una relación de control, él puede encontrar el código apuntado u obligarla a dárselo. | EIPD. |
| AM-32 (R-06) | La passkey sincronizada en la nube del sistema se usa desde otro dispositivo. | AC-7 | Baja / medio | Por evaluar (§8). | Quien tenga la cuenta de Apple o Google y el código del móvil. | EIPD. |
| AM-33 | Copias del sistema o análisis del disco recuperan datos del navegador. | AC-2, AC-7 | Baja / medio | Cifrado en reposo con clave no extraíble (§4.2). | Depende de cada plataforma. Hay que comprobarlo en dispositivos reales. | Aceptado, con prueba. |
| AM-34 (R-09) | El navegador borra los datos de ella por falta de espacio o de uso. | — | Media / bajo | Persistencia e instalación exigida en iPhone (D-03); copia de seguridad. | Disponibilidad, no privacidad. | Aceptado. |

### 5.7. Bloque G: retirada, cierre y sin conexión

| # | Amenaza | Actor | Probabilidad / impacto | Mitigación | Residual | Destino |
|---|---|---|---|---|---|---|
| AM-35 | Tras la retirada, el móvil de él no se conecta y sigue mostrando los datos de ella. | AC-1 | Media / alto | Mensajes honestos (CON-007, O-01 a O-04). El borrado se aplica en cuanto abre la app con conexión. | Los datos de ella caducan en el móvil de él tras 30 días sin poder consultar el buzón (D-D). Hasta entonces, siguen ahí. | EIPD. |
| AM-36 | Él desinstala la app sin cerrar el vínculo y los datos quedan en el navegador. | AC-1 | Media / medio | Cifrado en reposo. | Depende de si el navegador borra la base al desinstalar. Hay que comprobarlo. | Aceptado, con prueba. |
| AM-37 | La app solo comprueba el buzón al arrancar, y la retirada tarda días en aplicarse aunque él la esté usando. | — | Media / medio | La app comprueba el buzón al arrancar y al volver a primer plano (decidido el 01-12; CON-030 §6.2). | Ninguno relevante. | Aceptado. |

### 5.8. Bloque H: hallazgos de la revisión interna

Amenazas que encontró la [revisión interna del 01-12-2026](./CON-015_REVISION_INTERNA_2026-12-01.md). Las correcciones se aplicaron en CON-030 el mismo día. Los hallazgos H-04, H-07, H-08, H-09, H-10 y H-11 mejoran amenazas que ya estaban (AM-21, AM-01, AM-20, AM-09, AM-11 y AM-30).

| # | Amenaza | Actor | Probabilidad / impacto | Mitigación | Residual | Destino |
|---|---|---|---|---|---|---|
| AM-38 (H-01) | Si la referencia del buzón cambia con el periodo y ella no abre su app, la app de él recibe `not_available` y borra los datos de ella sin que los haya retirado. | — | Alta / medio | La referencia siguiente viaja en el sobre y solo cambia cuando ella escribe (CON-030 §5.4). | Ninguno relevante. | Aceptado, con prueba. |
| AM-39 (H-02) | Tras recuperar ella su app, su contador vuelve atrás y la app de él rechaza todos sus sobres, también sus borrados. | — | Media / alto | Contador (época, número) firmado; cada recuperación sube la época (CON-030 §5.3). | Ninguno relevante. | Aceptado, con prueba. |
| AM-40 (H-03) | Él atrasa el reloj del móvil para que no se cumplan los 30 días sin conexión. | AC-1 | Media / alto | La app guarda la fecha más alta vista; si el reloj retrocede, borra (CON-030 §6.2). | Detener el reloj por completo, a propósito. | EIPD. |
| AM-41 (H-05) | Quien obtenga la clave de un móvil lee también sobres antiguos que hubiera guardado. | AC-3, AC-4 | Baja / medio | Clave encadenada en cada rotación; la anterior se borra (CON-030 §5.3). | Los sobres del periodo en curso. | Aceptado, con prueba. |
| AM-42 (H-06) | Las dos apps en el mismo origen comparten almacenamiento, Service Worker y passkeys. | AC-6 | Baja / medio | Un origen por app (CON-030 §0). | Ninguno relevante. | Aceptado, con prueba. |

## 6. Decisiones

Decididas el 01-12-2026, con la recomendación propuesta.

| # | Pregunta | Opciones | Decisión |
|---|---|---|---|
| D-A (AM-04, R-02) | ¿Cómo sabe él el último contador válido tras recuperar su app en otro móvil? | Guardarlo en su copia de seguridad. Pedírselo a la app de ella en el siguiente sobre. Aceptar el riesgo. | **Guardarlo en su copia de seguridad.** No lleva datos de ella y protege hasta la fecha de la copia. |
| D-B (AM-14) | ¿Ve él la diferencia entre «ella no comparte esto» y «no hay datos»? | Sí, con un texto neutro. No: la app de él muestra solo lo que hay. | **No.** La app de él muestra solo lo que hay. Si él no sabe qué ha decidido ella no compartir, tiene menos motivos para presionar. |
| D-C (AM-21, AM-22) | ¿La app pide desbloqueo también para ver los datos de ella, y no solo para actuar? | No (hoy). Sí, al abrir la app. Sí, al abrir la app tras unos minutos sin usarla. | **Sí, al volver a la app tras unos minutos sin usarla.** Protege el móvil compartido sin pedirlo a cada momento. Los minutos los fija el prototipo. |
| D-D (AM-35) | ¿Caducan los datos de ella en el móvil de él si lleva mucho tiempo sin poder consultar el buzón? | No. Sí, tras un plazo sin conexión con el relé. | **Sí, tras 30 días sin conexión** (plazo fijado por la EIPD). Impide guardarlos indefinidamente a propósito. |

## 7. Lo que pasa a la EIPD y lo que puede vetar

**Puede vetar o reducir funciones** (JUA-44 decide):

* Cuenta atrás y calendario (AM-17).
* Historial de 6 ciclos (AM-18).
* Estado «sin confirmar» (AM-15).
* Alta sin que ella esté presente (AM-02).

**Pasa a la EIPD** para valorar su residual: AM-02, AM-08, AM-09 a AM-12, AM-14 a AM-16, AM-19, AM-20, AM-23, AM-25 a AM-27, AM-30 a AM-32 y AM-40.

**Plazos decididos el 01-12:** ranura de emparejamiento, 10 minutos; rotación de la referencia del buzón, 30 días; comprobación del buzón también al volver a primer plano. **Fijados por la [EIPD](./CON-013_EIPD.md) el 01-12:** caducidad sin conexión (D-D), 30 días; umbral de las métricas (AM-12), 10 buzones.

**Pasan también a la EIPD:** AM-21, AM-22 y AM-35, por las decisiones D-C y D-D.

## 8. Pruebas

Las 39 pruebas de este apartado llevan el prefijo **PA** (prueba de amenaza) para no confundirlas con las de la [matriz de CON-007](./CON-007_MATRIZ_DE_PRUEBAS.md), que se citan como «CON-007 R-01», ni con los riesgos de CON-030 («R-01» entre paréntesis en el catálogo). La matriz de CON-007 las enlaza desde su apartado 4.

### 8.1. Reglas

* Se aplican las reglas de CON-007 §1: solo datos sintéticos, entorno aislado y borrado al terminar.
* **Relé simulado** con modos maliciosos: sustituir claves, devolver sobres antiguos, borrar buzones, responder `not_available`. Nunca se prueba contra un relé de producción.
* **Reloj inyectado** en el motor y en las apps, para simular plazos (10 minutos, 30 días) sin esperar.
* **Tipo de prueba:**
  * **Automática:** se ejecuta en cada cambio.
  * **Dispositivo:** hay que hacerla en móviles reales (iOS y Android) y anotar el resultado. Algunas documentan un comportamiento que la app no controla.
  * **Revisión:** la hace una persona sobre textos, configuración o respuestas del proveedor.

### 8.2. Matriz

| # | Amenaza | Tipo | Preparación sintética | Acción | Resultado exigido | Evidencia |
|---|---|---|---|---|---|---|
| PA-01 | AM-01 | Automática | Emparejamiento con el relé simulado en modo «sustituir clave». | El relé cambia la clave de B después del compromiso. | La app A detecta que la clave no coincide con el compromiso y aborta. No se comparte nada. | Traza del emparejamiento y estado vacío. |
| PA-02 | AM-01 | Automática | Relé que sustituye las claves antes del compromiso. | Completar el emparejamiento. | Los dos códigos de 6 cifras son distintos. La interfaz no deja continuar sin confirmar que coinciden, y «no coinciden» aborta y borra la ranura. | Códigos generados y captura de la interfaz. |
| PA-03 | AM-02, AM-23 | Automática | App de ella con la passkey simulada. | Confirmar el código y dar el consentimiento sin una aserción válida. | Se rechaza. La app de él no tiene ninguna pantalla para confirmar ni consentir (CON-007 A-01). | Prueba negativa e inventario de pantallas. |
| PA-04 | AM-03 | Automática | Ranura abierta con reloj inyectado. | Usar la ranura a los 11 minutos; reutilizar el código de invitación tras emparejar. | Error genérico en los dos casos. La ranura no existe en la base del relé. | Respuestas del relé e inspección de `pairing_slot`. |
| PA-05 | AM-04 | Automática | Él ha aceptado el sobre con contador 5. | El relé devuelve el sobre 4 y luego otra vez el 5. | Los dos se rechazan. Los datos de él no cambian. | Estado antes y después. |
| PA-06 | AM-04 (D-A) | Automática | Copia de él hecha con contador 5. | Recuperar en otra instalación; el relé devuelve el sobre 4. | Se rechaza. La copia no contiene ningún dato de ella. | Inspección de la copia descifrada con el código sintético. |
| PA-07 | AM-05 | Automática | Vínculo activo. | Él envía un sobre firmado con su clave y con una `write_proof` inventada. | El relé lo rechaza por la prueba de escritura. Si llegara, la app de él lo rechazaría por la firma. | Respuestas del relé y prueba de verificación de firma. |
| PA-08 | AM-06 | Automática | Varios buzones con sobres sintéticos. | Volcar la base del relé. | Solo hay blobs de tamaño fijo y verificadores. Ninguna clave ni dato legible. | Volcado e inspección de bytes (con CON-007 S-01). |
| PA-09 | AM-07 | Automática | Él tiene datos sintéticos de ella. | El relé responde `not_available`. | La app de él borra los datos de ella, lo explica y no vuelve a mostrarlos. | Inventario de almacenamiento y captura. |
| PA-10 | AM-09, AM-10 | Automática | App de ella con y sin cambios pendientes. | Abrirla varias veces. | Sale un sobre en cada apertura, haya cambios o no, y todos tienen exactamente el mismo tamaño. | Registro de peticiones del relé simulado. |
| PA-11 | AM-09, AM-10, AM-12 | Automática | Semana sintética con envíos y lecturas. | Inspeccionar la base y los logs del relé. | Por buzón solo existe el día de la última actividad, sobrescrito. `weekly_metrics` no tiene referencias de buzón. No hay IP ni horas. | Volcado de la base y de los logs. |
| PA-12 | AM-12 | Automática | Menos buzones que el umbral mínimo. | Consultar las métricas. | No devuelve cifras. | Respuesta de la consulta. |
| PA-13 | AM-13 | Automática | Vínculo activo, reloj inyectado. | Avanzar 30 días y abrir la app de ella. | Escribe en la referencia nueva. La anterior no existe en el relé. | Inspección de `mailbox` antes y después. |
| PA-14 | AM-08, AM-11 | Revisión | Respuestas del proveedor a las preguntas de CON-030 §10.3. | Revisar la configuración del alojamiento del relé. | Logs de acceso del relé desactivados o a 48 horas como máximo; copias de seguridad según lo respondido; Imunify documentado. | Capturas del panel y respuestas por escrito. |
| PA-15 | AM-14 (D-B) | Automática | Dos estados: un alcance que ella no comparte y un alcance compartido sin datos. | Mostrar la app de él en los dos estados. | Las pantallas son idénticas. | Comparación de capturas. |
| PA-16 | AM-15, AM-17 | Revisión | Todos los textos de la app de él. | Buscar expresiones prohibidas: «retraso», «embarazo», «debería», «no ha confirmado» y equivalentes. | No aparece ninguna. «Sin confirmar» se explica como falta de información. | Lista revisada y versión de los textos. |
| PA-17 | AM-17 | Automática | Última regla con cuenta atrás ya cumplida y sin regla nueva. | Mostrar la cuenta atrás y el calendario de él. | Sin números negativos ni días de más: un estado neutro de «sin confirmar». | Capturas con varias fechas sintéticas. |
| PA-18 | AM-18 | Automática | Siete ciclos sintéticos. | Confirmar el séptimo. | Los dos móviles conservan solo los 6 últimos. El más antiguo desaparece también de cálculos y derivados. | Inventario de almacenamiento de los dos. |
| PA-19 | AM-21, AM-22 (D-C) | Automática y dispositivo | Las dos apps con datos sintéticos. | Pasar la app a segundo plano más minutos de los fijados y volver. | Se pide desbloqueo antes de mostrar ningún dato de ella. En dispositivo: comprobar qué muestra el selector de apps del sistema. | Captura y nota de cada plataforma. |
| PA-20 | AM-23 | Automática | App de ella sin aserción válida. | Confirmar una regla, cambiar un alcance, borrar, cerrar el vínculo y crear una copia. | Las cinco acciones se rechazan. | Pruebas negativas. |
| PA-21 | AM-20 | Automática | Él recupera su app en otro móvil. | Ella abre su app dos veces. | El aviso aparece una sola vez, con el texto aprobado, y la marca desaparece del relé al entregarla. | Captura e inspección de `mailbox`. |
| PA-22 | AM-25, AM-26 | Automática | Repositorio en un commit fijo. | Compilar dos veces, en entornos limpios, con `npm ci`. | Las dos huellas coinciden con la publicada. | Huellas y registro de la compilación. |
| PA-23 | AM-26 | Automática | App servida con las cabeceras de CON-030 §9.3. | Intentar cargar un script de otro origen y conectar con un origen distinto del relé. | El navegador lo bloquea. | Informe de CSP en el entorno de prueba. |
| PA-24 | AM-26 | Automática | Copia de la app servida en un entorno de pruebas, con la vigilancia externa activa. | Cambiar un archivo servido. | La vigilancia avisa en su siguiente ciclo. | Aviso recibido y tiempo hasta el aviso. |
| PA-25 | AM-30 | Automática | Él recupera su app con la copia. | El móvil anterior intenta leer el buzón. | El relé lo rechaza. Se crea la marca de D-08. | Respuestas del relé e inspección de `mailbox`. |
| PA-26 | AM-31 | Automática | Copia de ella con datos sintéticos. | Generar varios códigos de recuperación; intentar abrir la copia sin el código o con uno erróneo. | Códigos de 128 bits generados por la app, sin campo para elegirlos. La copia no se abre sin el código correcto. | Muestras de códigos y pruebas negativas. |
| PA-27 | AM-33 | Dispositivo | Apps instaladas con datos sintéticos. | Inspeccionar en bruto la IndexedDB y una copia del sistema; borrar la clave y volver a inspeccionar. | Los registros están cifrados. Sin la clave, no se pueden leer. | Volcados por plataforma. |
| PA-28 | AM-32 | Dispositivo | Passkey creada en un móvil con sincronización activa. | Intentar usarla desde otro dispositivo de la misma cuenta. | Se documenta qué pasa en cada plataforma. | Nota por plataforma para la EIPD. |
| PA-29 | AM-35 (D-D) | Automática | Él con datos de ella; relé inaccesible; reloj inyectado. | Superar el plazo sin poder consultar el buzón. | Borra los datos de ella y lo explica. Antes del plazo, los muestra indicando que pueden no estar al día. | Inventario y capturas. |
| PA-30 | AM-36, AM-37 | Automática y dispositivo | Él con la app abierta en segundo plano; ella cierra el vínculo. | Volver a la app sin reiniciarla. En dispositivo: desinstalar la PWA sin cerrar el vínculo. | Al volver, se consulta el buzón y se borran los datos de ella. Tras desinstalar, se documenta si el navegador conserva la base. | Traza de red, inventario y nota por plataforma. |
| PA-31 | AM-38 | Automática | Vínculo activo; reloj inyectado; ella no abre su app. | Avanzar 60 días y abrir la app de él varias veces. | La app de él sigue encontrando el buzón y conserva los datos de ella. Cuando ella abre su app, la referencia cambia una sola vez y la de él la sigue. | Inventario de los dos y de `mailbox`. |
| PA-32 | AM-39 | Automática | Él ha aceptado (época 0, número 40). Ella recupera desde una copia de número 25. | Ella borra un dato y abre su app. | Su sobre lleva (época 1, número 1) y la app de él lo acepta y borra el dato. Un sobre (época 0, número 41) se rechaza. | Estado de los dos antes y después. |
| PA-33 | AM-40 | Automática | Él con datos de ella; relé inaccesible; reloj inyectado. | Atrasar el reloj del móvil por debajo de la fecha más alta vista. | La app da el plazo por cumplido y borra. | Inventario y traza del reloj. |
| PA-34 | AM-41 | Automática | Tres rotaciones del buzón con sobres sintéticos guardados aparte. | Con la clave actual, intentar descifrar los sobres de periodos anteriores. | Falla. Las claves anteriores no existen en ningún móvil. | Pruebas negativas e inventario de claves. |
| PA-35 | AM-42 | Automática | Las dos apps servidas como en producción. | Inspeccionar origen, almacenamiento, Service Worker y passkey de cada una. | Orígenes distintos; ninguna puede leer el almacenamiento de la otra. | Informe del navegador. |
| PA-36 | AM-20 (H-08) | Automática | Relé simulado que añade una marca de cambio de móvil sin código. | Ella abre su app. | La app descarta la marca y no muestra el aviso. | Captura y traza. |
| PA-37 | AM-09 (H-09) | Automática | Relé con un buzón en cada estado posible. | Medir el tamaño de cada respuesta. | Todas tienen el mismo tamaño. | Registro de tamaños. |
| PA-38 | AM-01 (H-07) | Automática | Relé simulado que corta el emparejamiento. | Intentar emparejar tres veces. | Tras el segundo fallo seguido, la app avisa y recomienda esperar o cambiar de red. | Captura. |
| PA-39 | AM-21, AM-22 (H-04) | Dispositivo | Apps instaladas en iOS y Android. | Comprobar si la extensión PRF de WebAuthn está disponible y, si lo está, leer la base sin desbloqueo. | Se documenta el soporte. Con PRF, los datos no se descifran sin desbloqueo. | Nota por plataforma. |

### 8.3. Cobertura

| Amenazas | Cómo se verifican |
|---|---|
| AM-16 | CON-007 R-01 a R-04 y O-01 a O-05, más PA-30. |
| AM-08, AM-11 | PA-14, por revisión. Dependen de las respuestas del proveedor. |
| AM-19, AM-24, AM-27, AM-29 | Sin prueba técnica: no hay nada que la app pueda impedir. Se verifica que se explican a ella en el formulario de consentimiento (JUA-28). |
| AM-28 | Aceptado sin prueba propia: su riesgo está dentro del de AM-25. |
| AM-34 | Disponibilidad; lo cubre la prueba de persistencia del prototipo de CON-030 §14. |
| Todas las demás | Al menos una prueba PA de la tabla anterior. |

## 9. Qué falta para cerrar JUA-43

* Ejecutar las pruebas del apartado 8 cuando exista el prototipo (CON-030 §14).
* Revisión de seguridad independiente del catálogo, de las correcciones del bloque H y de sus pruebas.
* Revisión por seguridad y, para el bloque D, por la persona experta en violencia tecnológica de JUA-44.
