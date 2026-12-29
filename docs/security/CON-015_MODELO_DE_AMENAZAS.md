# CON-015 — Modelo de amenazas de la primera versión del modelo E

**Estado:** borrador, 01-12-2026. Catálogo de amenazas, decisiones D-A a D-D y plazos (apartado 6), pruebas PA-01 a PA-39 (apartado 8) y correcciones de la [revisión interna](./CON-015_REVISION_INTERNA_2026-12-01.md) aplicadas el mismo día (bloque H). **Actualizado el 03-12-2026** con las decisiones que siguieron a la [revisión externa](./CON-015_REVISION_EXTERNA_2026-12-01.md) (X-01 a X-25): bloque I, amenazas AM-43 a AM-54, pruebas PA-40 a PA-51 y cambios en las anteriores. **Actualizado del 10 al 14-12-2026** con la revisión de seguridad y protección de datos del 08-12: AM-55 y el bloque J (AM-56 a AM-63). **Actualizado el 28 y el 29-12-2026:** final de la estimación (AM-15, AM-17, PA-17) y duraciones habituales (AS-1, AM-48). Pendiente de la revisión de seguridad humana independiente.
**Incidencia:** JUA-43. Condición C7 de ADR-001 y parte de P6 de ADR-002.
**Parte de:** la [arquitectura de la primera versión](./CON-030_ARQUITECTURA_PRIMERA_VERSION.md) (CON-030), la [revisión arquitectónica](./JUA-42_REVISION_ARQUITECTONICA_MODELO_E.md) (JUA-42) y [CON-007](./CON-007_AUTORIZACION_REVOCACION_Y_OFFLINE.md).
**Alimenta:** la EIPD y la evaluación de violencia tecnológica (CON-013, JUA-44) y el expediente de revisión jurídica (JUA-22).
**No habilita** implementación, datos reales ni piloto.

> Este documento recoge qué puede salir mal, quién podría provocarlo y qué lo impide. Sustituye a la tabla de riesgos R-01 a R-12 de CON-030 (apartado 13), que queda incorporada aquí con su número original entre paréntesis.

## 0. Cómo leerlo

* **Probabilidad:** baja, media o alta, con el diseño actual y para el piloto (pocas parejas, sin interés económico para un atacante).
* **Impacto:** bajo, medio o alto, **medido sobre ella**, que es la titular de los datos de salud. Cuando el daño es para él, se indica.
* **Residual:** lo que queda después de las mitigaciones.
* **Destino:**
  * **Aceptado:** el residual es bajo y se explica a quien corresponda.
  * **EIPD:** el residual pasa a la EIPD (JUA-44) para que lo valore.
  * **Puede vetar:** si JUA-44 no lo considera aceptable, la función se quita o se reduce.
  * **Decisión:** hace falta una decisión de producto (apartado 6).
  * **Desaparece:** una decisión posterior quitó la función que la causaba. La fila se conserva para que se pueda seguir el cambio.
* Las decisiones D-01 a D-15 son de CON-030 (apartado 12); D-A a D-D, de este documento (apartado 6).

## 1. Alcance y supuestos

**Entra:** la primera versión del modelo E tal como la describe CON-030: dos PWA (la de él y una mínima para ella), un servidor intermediario con un buzón por pareja y sobres cifrados de extremo a extremo con el resultado de lo que ella comparte, passkey local y métricas agregadas. Sin copia de seguridad desde el 10-12 (D3b).

**No entra:**

* **El aprendizaje local** (ADR-002): la primera versión no lo tiene.
* **La observación de la pareja:** está fuera de la taxonomía v1.
* **Las variables:** están previstas pero sin aprobar. Se tratan aquí porque el sobre ya tiene sitio para ellas, pero no aumentan el riesgo hasta que se activen.
* **Una app nativa:** cambiaría el apartado 5.5 (código servido).

**Supuestos:**

* El sistema operativo y el navegador de cada móvil funcionan como dicen. Un móvil con software malicioso queda fuera de lo que Consona puede proteger (AM-29).
* Web Crypto cumple lo que promete y las claves no extraíbles no salen del navegador.
* El piloto tiene pocas parejas, sin datos de terceros ni dinero de por medio. Eso hace improbable un atacante con recursos, pero no una pareja que quiere controlar.

## 2. Activos

| # | Activo | Dónde está | Por qué importa |
|---|---|---|---|
| AS-1 | Datos de ella: fechas y duraciones, también las habituales si las indica (28-12); más adelante, si se aprueban, variables. La franja de edad ya no se pide (17-12, D4) | Su móvil | Son datos de salud (art. 9 RGPD). |
| AS-2 | Resultado de lo que ella comparte: fase y previsión de 35 días y, si los comparte, calendario e historial | Móvil de él | Datos de salud en un dispositivo que ella no controla. |
| AS-3 | Consentimiento por alcance | Móvil de ella | Decide qué sale y qué no. |
| AS-4 | Claves del vínculo: de los sobres, de firma, de escritura, de cierre y secreto de lectura (CON-030 §5.1) | Los dos móviles | Quien las tiene puede leer, escribir o cerrar. |
| AS-5 | Buzón: sobre, marcador de cierre, número del último sobre y verificadores | Servidor intermediario | Contiene los datos cifrados y el estado del vínculo. |
| AS-6 | Metadatos: cuándo se envía y se lee, IP en tránsito, referencia fija del buzón, día de actividad y totales | Servidor intermediario, proveedor y red | Pueden seguir el ciclo de ella o señalar a la pareja (pregunta 7 del expediente). |
| AS-7 | Código servido: las dos PWA y su Service Worker, y la cadena que las compila | Alojamiento, GitHub y dependencias | Quien lo cambia puede sacar las claves. |
| AS-8 | ~~Copias de seguridad y códigos de recuperación~~ | — | **Desaparece el 10-12 (D3b):** no hay copia de seguridad (CON-030 §7). |
| AS-9 | Passkeys | Sistema del móvil y, a veces, su nube | Protegen las acciones sensibles y, con PRF, los datos. |
| AS-10 | Lo que se ve en pantalla: fase, cuenta atrás, calendario, «no se puede estimar» | Los dos móviles | Se puede mirar por encima del hombro o fotografiar. |

## 3. Fronteras de confianza

| # | Frontera | Qué se confía y qué no |
|---|---|---|
| FC-1 | Móvil de ella ↔ servidor intermediario | El servidor intermediario no es de confianza para el contenido: solo ve sobres cifrados y firmados. |
| FC-2 | Servidor intermediario ↔ móvil de él | Igual. La app de él comprueba firma, número y vigencia antes de aceptar nada. |
| FC-3 | Servidor intermediario ↔ proveedor de alojamiento | El proveedor ve lo mismo que el servidor intermediario, más sus propios logs y copias. |
| FC-4 | Servidor de código ↔ navegador | **Es la frontera débil:** el navegador ejecuta lo que le sirven. Lo tratan el apartado 9 de CON-030 y el bloque E de este documento. |
| FC-5 | Persona ↔ móvil | Quien tiene el móvil desbloqueado con la app abierta ve lo que la app muestra. La passkey protege las acciones y, desde D-C, la vista al volver a la app tras unos minutos. Con PRF (D-14), protege también los datos guardados; sin PRF, solo tapa la pantalla *(corregido el 03-12, X-23)*. |
| FC-6 | Móvil ↔ nube del sistema | Copias del sistema y sincronización de passkeys quedan fuera del control de la app. |
| FC-7 | **Ella ↔ él** | **La relación no es una frontera de confianza.** El diseño no puede suponer que él actúa siempre a favor de ella. Es la frontera propia de Consona. |

## 4. Actores

| # | Actor | Qué puede hacer | Qué busca |
|---|---|---|---|
| AC-1 | **Él, si quiere controlar** | Tiene su móvil y lo que ella comparte. Puede estar cerca del móvil de ella y conocer su código de desbloqueo. Puede presionar. Puede modificar su propia app. | Saber más de lo que ella decide compartir, vigilar un embarazo, impedir que retire el consentimiento. |
| AC-2 | Otra persona con acceso físico a un móvil | Familia, compañeros de piso, una nueva pareja de él, quien encuentra un móvil perdido. | Curiosidad, control o daño. |
| AC-3 | Quien opera el servidor intermediario (Consona) | Ve el buzón y las peticiones. Puede cambiar el servidor y el código servido. | Por error, por curiosidad o por una orden judicial. |
| AC-4 | Proveedor de alojamiento y sus subencargados (IONOS, Imunify) | Ve logs, copias de seguridad y tráfico del servidor. | Lo mismo que AC-3, desde fuera del proyecto. |
| AC-5 | Atacante en la red | Ve y puede alterar el tráfico si HTTPS falla. | Interceptar o suplantar. |
| AC-6 | Atacante remoto | Roba una cuenta (alojamiento, GitHub, dominio) o compromete una dependencia. | Sacar claves o datos a escala. |
| AC-7 | Dispositivo comprometido | Software malicioso o cuenta de Apple o Google en manos de otra persona. | Todo lo que vea ese móvil. |

## 5. Catálogo de amenazas

### 5.1. Bloque A: emparejamiento

| # | Amenaza | Actor | Probabilidad / impacto | Mitigación | Residual | Destino |
|---|---|---|---|---|---|---|
| AM-01 (R-01) | El servidor intermediario sustituye las claves al emparejar y se queda en medio, leyendo los sobres. | AC-3, AC-4, AC-6 | Baja / alto | Compromiso previo sobre todas las claves públicas de B; código de 6 cifras derivado del registro completo (claves, papeles, versión y ranura) que los dos comparan y confirman (CON-030 §5.2, X-04). La prueba de posesión del final confirma las claves, pero no protege frente a quien está en medio, que puede calcular las dos (G-04). Límite de intentos, no solo aviso (H-07). | Que no comparen el código de verdad. Una probabilidad de uno entre un millón por intento. Las garantías del protocolo están por demostrar en la revisión independiente. | Aceptado, con prueba de interfaz. |
| AM-02 | Él empareja su app con la de ella usando el móvil de ella, sin que ella lo sepa o sin que lo decida. | AC-1 | Media / alto | La confirmación del código y el consentimiento solo se hacen en la app de ella, con desbloqueo (§5.2 y §8). Indicador permanente (V-04). | Si él conoce el código de desbloqueo de ella, puede hacerlo él (ver AM-23). | EIPD. Puede vetar el alta sin que ella esté presente. |
| AM-03 | Un tercero usa el código de invitación para colarse en el emparejamiento. | AC-2, AC-5 | Baja / medio | El código de invitación solo localiza la ranura. La ranura caduca en minutos y el código de 6 cifras delata a un tercero. Desde el 14-12 el código es la ranura de 40 bits, en 8 caracteres (CON-030 §5.2): adivinar una de las 1 000 abiertas como mucho exige unos mil millones de intentos, y el servidor intermediario no reparte una en uso. | Que la pareja no compare el código. **Plazo de la ranura: 10 minutos** (decidido el 01-12). | Aceptado. |

### 5.2. Bloque B: sobres y servidor intermediario

| # | Amenaza | Actor | Probabilidad / impacto | Mitigación | Residual | Destino |
|---|---|---|---|---|---|---|
| AM-04 (R-02) | El servidor intermediario devuelve a él un sobre antiguo con datos que ella ya borró. | AC-3, AC-4 | Baja / medio | Número creciente dentro del sobre; la app de él rechaza uno igual o menor (§5.3). Vigencia de 30 días firmada por ella (D-11). | El servidor intermediario puede ocultar el sobre más reciente y seguir entregando el anterior hasta que caduque, 30 días como máximo. *(Antes: la copia de él guardaba el último contador, D-A; ya no hace falta, porque el vínculo no se recupera, D-10.)* | EIPD. |
| AM-05 (R-03) | Él escribe sobres falsos en nombre de ella. | AC-1 | Baja / medio | Firma de ella y `write_proof` con su clave de escritura (§5.4). | Ninguno relevante. | Aceptado. |
| AM-06 | El servidor intermediario lee los sobres. | AC-3, AC-4 | Baja / alto | Cifrado de extremo a extremo; el servidor intermediario no tiene claves. | Solo a través de código servido modificado (bloque E). | Aceptado; el residual está en el bloque E. |
| AM-07 (R-10) | El servidor intermediario pierde o borra un buzón por error, o lo hace creer borrado (`not_available`), y la app de él borra los datos de ella. | AC-3, AC-4 | Baja / bajo para ella, medio para él | Se acepta: ante la duda, se protegen los datos de ella (§6.2). | Hay que emparejar de nuevo. | Aceptado. |
| AM-08 | Las copias de seguridad de la base de datos del proveedor conservan sobres ya borrados. | AC-4 | Media / medio | Pregunta 5 al proveedor (CON-030 §10.3). Los sobres siguen cifrados, cada uno con su clave, que se borra al pasar a la siguiente (AM-41). | Depende de la respuesta del proveedor. | EIPD; condiciona D-05. |

### 5.3. Bloque C: metadatos

| # | Amenaza | Actor | Probabilidad / impacto | Mitigación | Residual | Destino |
|---|---|---|---|---|---|---|
| AM-09 (R-08) | Las aperturas de la app de ella siguen su ciclo, porque las sugerencias aparecen cerca de la regla. | AC-3, AC-4 | Media / medio | Sobre de tamaño fijo con el estado completo, haya cambios o no; desde el 17-12, como mucho uno al día, en la primera apertura, y lo que cambie después va en el del día siguiente, así que un segundo envío no delata un cambio (CON-030 §6.1). Peticiones y respuestas del servidor intermediario también de tamaño fijo (H-09; peticiones desde el 10-12). Un solo dominio neutro para el servidor intermediario (§10.1). El servidor intermediario no guarda cuándo se usa cada buzón: solo el día del último uso, sobrescrito (D-06). | Quien vea el tráfico en directo puede notar la correlación. El tamaño fijo no oculta tiempos, frecuencia ni códigos de estado. Una retirada de un alcance sale fuera del sobre diario: el servidor intermediario sabe que ese día ella retiró algo. | EIPD (pregunta 7). |
| AM-10 | Las lecturas de él también siguen el ciclo de ella (por ejemplo, más consultas antes de la regla). | AC-3, AC-4 | Media / medio | Las mismas que AM-09: nada por buzón. | Igual que AM-09. | EIPD (pregunta 7). |
| AM-11 | La IP en tránsito permite relacionar un buzón con una persona, a través de los logs del proveedor o de Imunify. | AC-4 | Media / medio | La app no registra IP. Logs del alojamiento a 48 horas como máximo (desde el 01-12; el mismo plazo en CON-030 §10.3, X-21). | Los logs propios del proveedor y de Imunify, sin respuesta todavía. Además, el servidor intermediario ve en directo qué dos IP acceden al mismo buzón: qué dos personas forman una pareja (H-10, R-12 de CON-030), y cuál es la de ella (US-11, 11-12): solo la app de ella envía sobres (`put_envelope`), y en el emparejamiento sus claves públicas miden distinto que las de él (130 bytes frente a 66). No queda guardado, porque no se registran IP ni cuerpos de peticiones (§10.1). Un intermediario que oculte la IP queda para una versión posterior. | EIPD; condiciona D-05. |
| AM-12 (R-11) | Con pocas parejas, los totales señalan a una pareja. | AC-3 | Baja / medio | Solo totales de todo el piloto, sin referencias, fechas ni semanas, y nada sobre aperturas (§10.4, D3a, 10-12). La duración de los vínculos, solo por tramos. | Con pocas parejas entrevistadas, siempre cabe alguna deducción: no se afirma que sean anónimas. El consentimiento del estudio lo dice (sustituye al umbral de 10 buzones). | EIPD. |
| AM-13 | La referencia del buzón permite seguir a la pareja a lo largo del tiempo. | AC-3, AC-4 | Media / bajo | **Referencia fija durante el vínculo** (D-13). No identifica a nadie por sí sola. | Quien guarde el tráfico puede seguir a la pareja por la referencia durante todo el vínculo. La rotación anterior no lo evitaba, porque el servidor intermediario veía qué referencia sustituía a cuál (X-17). | EIPD (RD-06). |
| AM-55 (US-09) | Un registro del proveedor, de su cortafuegos de aplicación o de una copia guarda el cuerpo de una consulta de él, con el secreto de lectura, y quien lo tenga consulta el buzón: ve si está cerrado y, por el número del sobre, cuántas veces abre ella su app. | AC-4 | Baja / medio | El secreto no va en la URL, cabeceras ni cookies (CON-030 §5.4). El servidor intermediario no registra cuerpos, y tampoco nada delante de él (§10.1). Pregunta 8 al proveedor (§10.3). No da el contenido ni permite escribir ni cerrar. | Depende de la respuesta del proveedor. Si no puede asegurarlo: cambiar de proveedor o lectura por desafío (§5.4). | Condiciona D-05. |

### 5.4. Bloque D: la pareja y el acceso físico

Es el bloque propio de Consona. JUA-44 lo retoma en la evaluación de violencia tecnológica.

| # | Amenaza | Actor | Probabilidad / impacto | Mitigación | Residual | Destino |
|---|---|---|---|---|---|---|
| AM-14 | Presión para que ella consienta, o para que acepte más alcances de los que quiere. | AC-1 | Media / alto | Alcances opcionales y por separado; vista previa de lo que verá él (§2.1); el consentimiento solo se da en la app de ella. La app de él no distingue «no lo comparte» de «no hay datos» (D-B). El sobre solo lleva el resultado de los alcances compartidos, sin marcar los demás (D-12). | La presión ocurre fuera de la app. Quien inspeccione la app de él ve qué alcances recibe, igual que en pantalla, pero no cuáles ha decidido ella no compartir. | EIPD. |
| AM-15 | Presión para que ella confirme la regla, o uso de «sin fecha reciente» para pedirle explicaciones. | AC-1 | Media / medio | Las sugerencias solo aparecen en la app de ella. Pasada la ventana, la app de él deja de estimar y dice «La estimación no está disponible en este momento. Puedes consultar la información general sobre el ciclo.» (texto de la revisión de violencia, 29-12), sin atribuir nada a ella, sin fecha de la última regla y sin contar ciclos (V-01, opción C desde el 28-12). Sin avisos a él. | La presión ocurre fuera de la app. | EIPD. Puede vetar el estado «sin fecha reciente» si se usa para controlar. |
| AM-16 | Presión para que ella no retire el consentimiento, o retirada que no se respeta. | AC-1 | Media / alto | Ella deja de compartir sola, desde su app, sin passkey (D-15), de dos formas: ya, o dejando que caduque (V-08, 17-12), una salida lenta en la que él ve lo último hasta la vigencia. El cierre se aplica en el móvil de él al abrirlo y, si no llega, la vigencia lo limita a 30 días (D-11). La señal de cierre es la misma venga de quien venga. | Si él no cerró, sabe que fue ella. Mientras él no abra su app, o hasta la vigencia, los datos siguen en su móvil (AM-35). | EIPD. |
| AM-17 | Uso de la cuenta atrás o del calendario para vigilar un posible embarazo. | AC-1 | Media / alto | La app nunca dice «retraso». Sin marcas de ausencia en el calendario (V-03). | Que la estimación se detenga lo sugiere sin decirlo (desde el 28-12 no hay fases de ciclos supuestos: V-01, opción C, por la revisión clínica de JUA-16). Con la fase o la cuenta atrás, él sabe si pasa la fecha prevista sin que ella apunte una regla; quitarle la marca no basta, porque sabe cuándo se esperaba (17-12, D2 parte 2). Se le dice a ella (CON-030 §2.1). | **Puede vetar** la cuenta atrás y el calendario, o limitar lo que muestran sin confirmación. |
| AM-18 | El historial de 6 ciclos se usa como reproche o para controlar. | AC-1 | Media / medio | Alcance opcional y desactivado por defecto (V-03); 6 ciclos como máximo (DA-10). Sus fechas solo llegan al móvil de él si ella lo comparte (D-12). | El historial existe mientras ella lo comparta. | **Puede vetar** o reducir el historial. |
| AM-19 | La franja de edad revela la etapa vital a través del contenido que se destaca. | AC-1, AC-2 | — | **Desaparece (17-12, revisión del 08-12, D4):** la franja de edad ya no se pide ni viaja; la app de él descarta un sobre que la traiga. | — | — |
| AM-20 | El aviso de cambio de móvil de él (D-08) genera desconfianza o se usa para presionar. | AC-1 | — | — | — | **Desaparece (D-10):** ya no hay aviso; un móvil nuevo exige emparejar de nuevo y ella lo confirma. |
| AM-21 | Otra persona ve los datos de ella en el móvil de él, desbloqueado o compartido. | AC-2 | Media / medio | Desbloqueo para ver al volver a la app tras unos minutos sin usarla (D-C), y la vista se cierra sola tras unos minutos abierta (X-15). Clave en reposo derivada del desbloqueo con PRF, obligatoria en el piloto si el prototipo confirma soporte (D-14). | Quien tenga el móvil de él con la app abierta, o conozca su código de desbloqueo. | EIPD. |
| AM-22 | Otra persona ve los datos de ella en el móvil de ella. | AC-1, AC-2 | Media / medio | Igual que AM-21. Además, salida rápida que cierra la vista al momento y «borrar todo» con passkey (CON-030 §2.2, US-07, 11-12). | Igual que AM-21. | EIPD. |
| AM-23 (R-05) | Él, u otra persona, usa el móvil de ella desbloqueado para confirmar, cambiar alcances o impedir la retirada. | AC-1, AC-2 | Media / alto | Desbloqueo con passkey antes de cada acción sensible (§8). Indicador permanente con la fecha «desde» de cada alcance (V-04) y registro de cambios recientes de 90 días en la app de ella, aunque el cambio se deshaga después (§2.2, 10-12). | Si conoce el código de desbloqueo, o la obliga a desbloquear, no hay protección técnica (JUA-42 §5). Como dejar de compartir no pide passkey (D-15), alguien con su móvil puede cortar la compartición: solo es una molestia. | EIPD. |
| AM-24 | Capturas de pantalla o notas fuera de la app. | AC-1 | Alta / medio | Ninguna técnica. Se dice con claridad a ella. | Todo lo que él copie queda fuera del borrado. | Aceptado, con información a ella. |

### 5.5. Bloque E: código servido y cadena de suministro

| # | Amenaza | Actor | Probabilidad / impacto | Mitigación | Residual | Destino |
|---|---|---|---|---|---|---|
| AM-25 (R-04) | Una dependencia comprometida mete código que saca las claves. | AC-6 | Baja / alto | Pocas dependencias, fijadas y revisadas (CON-030 §9.3). Desde el 11-12 (CE-04), `npm audit` en CI: ningún aviso en lo que llega al móvil y ninguno alto ni crítico en las herramientas. | Una dependencia maliciosa que pase la revisión, o que aún no tenga aviso publicado. Una app nativa tampoco lo evitaría (X-19). | EIPD. |
| AM-26 | Cuenta robada o servidor atacado: se sirve código modificado. | AC-6 | Baja / alto | Verificación en dos pasos, bloqueo del dominio, HSTS, CSP y vigilancia externa (§9.3). Desde el 11-12 (CE-01), CSP y HSTS versionadas, huellas publicadas desde CI y comparación de lo servido con ellas (`scripts/entrega/`). | El tiempo hasta que la vigilancia lo detecta; mientras no esté programada, hasta que alguien ejecute la comparación. | EIPD. |
| AM-27 | Una versión distinta servida solo a una persona, por el proveedor o por una orden judicial. | AC-3, AC-4 | Baja / alto | Huella publicada fuera del servidor de la app. | La vigilancia externa no lo ve, y la huella que muestra la propia app no es una verificación independiente. Con la actualización automática (D-04), la versión dirigida puede sustituirse por la honrada en la visita siguiente sin dejar rastro en el móvil (revisión del 08-12, CE-05). Una app nativa firmada lo reduce, pero no elimina el riesgo de la cadena de suministro (X-19). | EIPD. Se dice en el formulario (JUA-28). |
| AM-28 | Claves creadas como extraíbles para poder meterlas en la copia (CON-030 §5.1). | — | — | — | — | **Desaparece (D-10):** ninguna clave del vínculo va en la copia, así que todas son no extraíbles. |
| AM-29 | Móvil con software malicioso o cuenta del sistema en manos de otra persona. | AC-7 | Baja / alto | Fuera del alcance de la app. | Todo lo que ese móvil ve. | Aceptado, con información a ella. |

### 5.6. Bloque F: copias de seguridad y recuperación (sin copia desde el 10-12, D3b)

| # | Amenaza | Actor | Probabilidad / impacto | Mitigación | Residual | Destino |
|---|---|---|---|---|---|---|
| AM-30 (R-07) | Otra persona usa la copia de él para recuperar su app y leer los sobres. | AC-2 | — | La copia de él ya no lleva nada del vínculo (D-10). | Ninguno: con la copia no se puede leer el buzón. | **Desaparece (D-10).** |
| AM-31 | Él consigue la copia de ella y su código de recuperación, y con ellos todos sus datos. | AC-1 | — | — | — | **Desaparece (D3b, 10-12):** no hay copia. |
| AM-32 (R-06) | La passkey sincronizada en la nube del sistema se usa desde otro dispositivo. | AC-7 | Baja / medio | Por evaluar (§8). | Quien tenga la cuenta de Apple o Google y el código del móvil. | EIPD. |
| AM-33 | Copias del sistema o análisis del disco recuperan datos del navegador. | AC-2, AC-7 | Baja / medio | Cifrado en reposo, con PRF si hay soporte (§4.2). | Depende de cada plataforma. Hay que comprobarlo en dispositivos reales. | Aceptado, con prueba. |
| AM-34 (R-09) | El navegador borra los datos de ella por falta de espacio o de uso. | — | Media / bajo | Persistencia e instalación exigida en iPhone y Android (D-03). Sin copia (D3b): ella vuelve a apuntar su última regla. | Disponibilidad, no privacidad. | Aceptado. |

### 5.7. Bloque G: retirada, cierre y sin conexión

| # | Amenaza | Actor | Probabilidad / impacto | Mitigación | Residual | Destino |
|---|---|---|---|---|---|---|
| AM-35 | Tras la retirada, el móvil de él no se conecta, o el servidor intermediario oculta el cierre, y sigue mostrando los datos de ella. | AC-1, AC-3 | Media / alto | Mensajes honestos (CON-007, O-01 a O-04). El borrado se aplica en cuanto abre la app con conexión. **Vigencia de 30 días firmada por ella** (D-11; sustituye a la caducidad sin conexión, D-D): pasada esa fecha, su app deja de mostrarlos aunque el servidor intermediario responda. | Hasta la fecha de vigencia del último sobre, que ella ve en su app (§2.2). Una app modificada puede ignorarla. | EIPD. |
| AM-36 | Él desinstala la app sin cerrar el vínculo y los datos quedan en el navegador. | AC-1 | Media / medio | Cifrado en reposo. | Depende de si el navegador borra la base al desinstalar. Hay que comprobarlo. | Aceptado, con prueba. |
| AM-37 | La app solo comprueba el buzón al arrancar, y la retirada tarda días en aplicarse aunque él la esté usando. | — | Media / medio | La app comprueba el buzón al arrancar, al volver a primer plano y al desbloquear tras el cierre de la sesión de visualización (CON-030 §6.2, X-15). | Ninguno relevante. | Aceptado. |

### 5.8. Bloque H: hallazgos de la revisión interna

Amenazas que encontró la [revisión interna del 01-12-2026](./CON-015_REVISION_INTERNA_2026-12-01.md). Las correcciones se aplicaron en CON-030 el mismo día. Los hallazgos H-04, H-07, H-08, H-09, H-10 y H-11 mejoran amenazas que ya estaban (AM-21, AM-01, AM-20, AM-09, AM-11 y AM-30). La revisión externa mostró que las correcciones de H-01 y H-02 solo cubrían el caso sencillo; las decisiones D-10 y D-13 las sustituyen.

| # | Amenaza | Actor | Probabilidad / impacto | Mitigación | Residual | Destino |
|---|---|---|---|---|---|---|
| AM-38 (H-01) | Si la referencia del buzón cambia y ella no abre su app, o se pierde una rotación, la app de él recibe `not_available` y borra los datos de ella sin que los haya retirado. | — | — | Referencia fija durante el vínculo (D-13). | — | **Desaparece (D-13):** ya no hay rotación. |
| AM-39 (H-02) | Tras recuperar ella su app, su contador vuelve atrás y la app de él rechaza todos sus sobres, también sus borrados. | — | — | El vínculo no se recupera: un móvil nuevo empareja de nuevo y el número empieza de cero con claves nuevas (D-10). | — | **Desaparece (D-10).** |
| AM-40 (H-03) | Él atrasa el reloj del móvil para que no se cumpla la vigencia. | AC-1 | Media / alto | La app guarda la fecha más alta vista; si el reloj retrocede, da la vigencia por cumplida y borra (CON-030 §6.2). | Un reloj detenido a propósito, una restauración del almacenamiento o una app modificada (X-15). | EIPD. |
| AM-41 (H-05) | Quien obtenga la clave de un móvil lee también sobres antiguos que hubiera guardado. | AC-3, AC-4 | Baja / medio | Clave encadenada **en cada sobre**; la anterior se borra; el secreto compartido se borra tras el emparejamiento (CON-030 §5.1 y §5.3, X-12). | El sobre en curso. Una cadena simétrica no protege los sobres futuros tras robar la clave actual: hay que emparejar de nuevo. Tampoco los sobres que el servidor intermediario impidió aceptar a la app de él y guardó, si después roban su móvil (CON-030 G-10). | Aceptado, con prueba. |
| AM-42 (H-06) | Las dos apps en el mismo origen comparten almacenamiento, Service Worker y passkeys. | AC-6 | Baja / medio | Un origen por app (CON-030 §0). | Ninguno relevante. | Aceptado, con prueba. |

### 5.9. Bloque I: hallazgos de la revisión externa

Amenazas que encontró la [revisión externa del 01-12-2026](./CON-015_REVISION_EXTERNA_2026-12-01.md), hecha por otra IA. Producto decidió el mismo día cómo tratarlas (CON-030, D-10 a D-15) y se aplicaron el 03-12. Los hallazgos X-04, X-08, X-12, X-17, X-19 y X-21 mejoran amenazas que ya estaban (AM-01, AM-21, AM-41, AM-13, AM-27 y AM-11). X-16 desaparece con D-10.

| # | Amenaza | Actor | Probabilidad / impacto | Mitigación | Residual | Destino |
|---|---|---|---|---|---|---|
| AM-43 (X-01) | Quien cierra sin conexión borra las claves y después no puede autenticar el cierre: el buzón sigue activo. | — | Media / alto | **Cierre pendiente:** se borran al momento las claves de lectura, escritura y descifrado, y se conserva solo la referencia y la clave de cierre, que no sirven para reactivar nada. Reintento idempotente en cada apertura (CON-030 §6.4). | Si desinstala la app antes de reconectar, el cierre no llega; la vigencia lo limita a 30 días (D-11). | Aceptado, con prueba. |
| AM-44 (X-02, X-03) | Restaurar una copia reactiva un permiso que ella ya había retirado, o repite el contador y sus borrados dejan de llegar. | — | — | La copia de ella no lleva consentimientos ni nada del vínculo (D-10). | Ninguno. | **Desaparece (D-10).** |
| AM-45 (X-05) | Un servidor intermediario malicioso, o uno honesto mientras ella no puede abrir su app, sigue entregando para siempre un sobre auténtico pero antiguo: de antes de un cierre o de una retirada de alcance. Las consultas de él mantenían vivo el buzón. | AC-3, AC-4 | Media / alto | Vigencia firmada por ella; repetir un sobre no la renueva, ni tampoco las consultas de él (D-11). Desde el 10-12, las consultas de él tampoco cuentan como actividad: el buzón se borra a los 90 días sin envíos de ella (CON-030 §6.5). | Hasta 30 días. No prueba que el sobre sea el último que ella envió. | EIPD (RD-04). |
| AM-46 (X-06) | El móvil anterior conserva las claves del vínculo y descifra sobres nuevos si los consigue por otra vía. | AC-1, AC-2 | — | Móvil nuevo, emparejamiento nuevo, con claves nuevas; el vínculo anterior se cierra (D-10). | El móvil anterior puede descifrar sobres del vínculo antiguo que alguien haya guardado, no los del nuevo. | Aceptado, con prueba. |
| AM-47 (X-07) | Una rotación del buzón a medias, o una respuesta perdida, deja a las dos apps con referencias distintas. | — | — | Referencia fija (D-13). | — | **Desaparece (D-13).** |
| AM-48 (X-10) | Ella comparte la fase, no el historial, pero el móvil de él recibe las fechas y duraciones de seis ciclos: una app modificada las ve. | AC-1 | Media / alto | **A él solo le llega el resultado de cada alcance**, calculado en la app de ella; las fechas, solo con calendario o historial (D-12). | La fase con el día del ciclo deja deducir el inicio de la regla en curso, y la previsión, la siguiente: es lo que él ve en pantalla. Guardando lo que ve cada día, puede reconstruir las fechas de las reglas que ella apunta aunque no comparta el calendario. **Aceptado el 17-12 (D2 parte 2):** reducir lo que recibe solo le quitaría precisión; se le dice a ella junto a cada alcance (CON-030 §2.1, G-09). Desde el 17-12, además, ella puede apuntar una regla «solo para mí» (V-10, G-31). Desde el 28-12, si ella indica sus duraciones habituales, él también puede deducirlas (CON-030 §4.1). | EIPD (RD-01). Persona experta de JUA-44. |
| AM-49 (X-11) | El servidor intermediario, o quien intercepte una petición, repite una petición válida antigua. | AC-3, AC-5 | Baja / medio | `write_proof` firma el número del sobre y el servidor intermediario solo acepta números mayores; leer no cambia el estado; cerrar es idempotente; no hay sustitución de credenciales (CON-030 §5.4). | Ninguno relevante. | Aceptado, con prueba. |
| AM-50 (X-13) | Al dejar de compartir un alcance se borra también el número del último sobre, y un sobre antiguo vuelve a traer lo retirado. | AC-3 | Baja / alto | El número y la fecha más alta vista se conservan mientras dure el vínculo; solo se borra el resultado del alcance (CON-030 §11). | Ninguno relevante. | Aceptado, con prueba. |
| AM-51 (X-14) | Ella no puede dejar de compartir porque ha perdido la passkey o no puede completar la verificación. | AC-1 | Media / alto | Dejar de compartir no pide passkey (D-15). La referencia y la clave de cierre quedan fuera del envoltorio PRF (CON-030 §4.2). | Lo valida la persona experta de JUA-44. | EIPD (RD-04). |
| AM-52 (X-15) | Él deja la app abierta en primer plano y nunca se entera de una retirada. | AC-1 | Media / medio | La vista se cierra sola tras unos minutos; para volver hace falta desbloquear, y eso consulta el buzón. La vigencia se comprueba con el reloj local (CON-030 §6.2). | Una app modificada. | Aceptado, con prueba. |
| AM-53 (X-18) | Los totales semanales de cierres o abandonos se cruzan con lo que alguien cuenta en una entrevista. | AC-3 | Baja / medio | Cierres y borrados por inactividad, solo como total del piloto (decidido el 01-12). Desde el 10-12 no hay ningún total semanal (D3a). | Ver AM-12. | EIPD (RD-05). |
| AM-54 (X-20) | Una copia alterada, antigua o de otra versión restaura un estado indebido. | AC-1 | — | — | — | **Desaparece (D3b, 10-12):** no hay copia. Los sobres y mensajes malformados siguen en PA-50. |

### 5.10. Bloque J: amenazas de la revisión del 08-12

Amenazas que la revisión de seguridad y protección de datos del 08-12-2026 echó en falta en este modelo. Las correcciones están en CON-030 desde el 10-12; aquí se recogen como amenazas para que no dependan de la memoria de quien las corrigió. Otras dos ya estaban y se ampliaron: la versión dirigida que se sustituye sin rastro (AM-27, 11-12) y las lecturas de él que mantenían vivo el buzón (AM-45, 10-12). Lo que él puede deducir de la fase (AM-48) espera a la decisión D2, que se valora con JUA-44.

| # | Amenaza | Actor | Probabilidad / impacto | Mitigación | Residual | Destino |
|---|---|---|---|---|---|---|
| AM-56 | El servidor intermediario provoca un error o pierde una respuesta a mitad del emparejamiento, o la app hace dos consultas a la vez, para que una app vuelva a leer y acepte otras claves después de revelar las suyas. | AC-3, AC-4 | Baja / alto | Cada app fija lo que recibe antes de enviar lo que depende de ello y no lo vuelve a leer. Tras un error después de enviar, la sesión termina y cuenta como fallo (H-07); solo un fallo de red deja reintentar, y el reintento reenvía los mismos bytes. Dos consultas a la vez comparten una sola ejecución. El servidor intermediario responde igual a una petición repetida (CON-030 §5.2). | Lo que no cubran las pruebas ni el análisis formal; lo comprueba la revisión independiente (JUA-64). | Aceptado, con prueba. |
| AM-57 | Con una red lenta, la respuesta a un envío del vínculo anterior llega cuando ya hay uno nuevo y cambia su estado. | AC-3, AC-5 | Baja / medio | Un vínculo a la vez. Tras esperar a la red, la app ignora la respuesta si el vínculo ya no es el actual (CON-030 §5.2). | Ninguno relevante. | Aceptado, con prueba. |
| AM-58 | Un vínculo nuevo, quizá con otra persona o con otro móvil, empieza compartiendo lo que ella compartía en el anterior, sin que lo elija. | AC-1, AC-2 | Media / alto | Al cerrar un vínculo se borra su elección de qué compartir. Un vínculo nuevo empieza sin compartir nada y ella vuelve a elegir, con passkey (CON-030 §5.2, D-10). | Ninguno técnico. | Aceptado, con prueba. |
| AM-59 | «Guardar ahora, descifrar después»: el operador, el alojamiento o quien grabe el tráfico guarda los mensajes del emparejamiento, los sobres y el TLS para descifrarlos cuando un ordenador cuántico pueda romper X25519. Con el emparejamiento grabado, obtendría todas las claves del vínculo. | AC-3, AC-4, AC-5 | Baja / alto | El servidor intermediario solo guarda el último sobre y lo borra al cerrar o tras 90 días sin envíos (CON-030 §6.4, §6.5). | X25519 y el TLS clásico no resisten a un ordenador cuántico, y quien grabe el tráfico no depende de lo que borre el servidor. Lo que lo resuelve es un emparejamiento híbrido (X-Wing) cuando Web Crypto tenga ML-KEM (CON-030 §5.1, G-07). Un TLS híbrido solo protege frente a quien grabe la red, y el alojamiento actual no lo ofrece (comprobado el 14-12, CON-030 §10.1). | EIPD. |
| AM-60 | El reloj del móvil de él se adelanta, o le llega un sobre con un número muy por delante del último, y su app deja de mostrar lo que ella comparte. | AC-1, AC-3 | Baja / bajo | Falla en el sentido prudente: la app de él no muestra nada hasta que la hora real alcance la fecha más alta vista, y descarta un sobre más de 10 000 números por delante del último aceptado (CON-030 §5.5, §6.2). | Es disponibilidad, no privacidad. La fecha «hasta» que ve ella no asegura que él lo vea (CON-030 §2.2). | Aceptado, con prueba. |
| AM-61 | El indicador de ella da una fecha anterior a la real hasta la que él puede verlo: por una respuesta perdida, al aceptarse un cierre o al emparejar de nuevo. Ella se fía de una fecha que no es cierta. | AC-3 | Media / medio | La app guarda la vigencia de cada sobre antes de enviarlo, como peor caso; la conserva al aceptarse el cierre; y el indicador sigue diciendo hasta cuándo pudo verlo la pareja anterior. Los textos dicen «como máximo hasta» (CON-030 §2.2, §6.1). | Una app modificada en el móvil de él puede seguir mostrando lo que ya descifró: el indicador habla de la app publicada. | Aceptado, con prueba. |
| AM-62 | Él sabe cuándo y cuántas veces abre ella su app, porque cada apertura envía un sobre, y nota si deja de compartir o retira un alcance. | AC-1 | Media / medio | **Mitigada el 17-12 (D2, parte 1):** como mucho un sobre al día, con la fecha de emisión sin hora, y el servidor intermediario lo publica a las 01:01 peninsulares (CON-030 §6.1 y §10.1, G-29). Si ella abre la app para dejar de compartir, el sobre de esa apertura no le llega (US-12). El número no avanza a saltos: con un sobre al día solo cuenta días, que él ya ve por la fecha. | Él ve qué días abre ella la app y cuándo retira un alcance (sale al momento). Un servidor intermediario que colabore con él puede publicar antes. Lo que no se ve se valora con D2 parte 2 y US-04, en JUA-44. | PA-52. |
| AM-63 | Quien comparte la red de casa con ella, como él, distingue qué hace ella con la app por el tamaño o el destino de sus peticiones. | AC-1, AC-5 | Media / medio | Peticiones y respuestas del mismo tamaño, y un solo dominio neutro para el servidor intermediario, igual para las dos apps (CON-030 §10.1, 10-12). | Él conoce el subdominio de su propia app; los tiempos y la frecuencia se siguen viendo (AM-09). | Aceptado, con prueba. |

## 6. Decisiones

Decididas el 01-12-2026, con la recomendación propuesta. Las decisiones que siguieron a la revisión externa están en CON-030 (D-10 a D-15).

| # | Pregunta | Opciones | Decisión |
|---|---|---|---|
| D-A (AM-04, R-02) | ¿Cómo sabe él el último contador válido tras recuperar su app en otro móvil? | Guardarlo en su copia de seguridad. Pedírselo a la app de ella en el siguiente sobre. Aceptar el riesgo. | ~~Guardarlo en su copia de seguridad.~~ **Sin efecto desde el 01-12 (D-10):** el vínculo ya no se recupera, así que no hay contador que conservar. |
| D-B (AM-14) | ¿Ve él la diferencia entre «ella no comparte esto» y «no hay datos»? | Sí, con un texto neutro. No: la app de él muestra solo lo que hay. | **No.** La app de él muestra solo lo que hay. Si él no sabe qué ha decidido ella no compartir, tiene menos motivos para presionar. |
| D-C (AM-21, AM-22) | ¿La app pide desbloqueo también para ver los datos de ella, y no solo para actuar? | No (hoy). Sí, al abrir la app. Sí, al abrir la app tras unos minutos sin usarla. | **Sí, al volver a la app tras unos minutos sin usarla.** Protege el móvil compartido sin pedirlo a cada momento. Los minutos los fija el prototipo. Desde el 03-12, la vista también se cierra tras esos minutos abierta (X-15). |
| D-D (AM-35) | ¿Caducan los datos de ella en el móvil de él si lleva mucho tiempo sin poder consultar el buzón? | No. Sí, tras un plazo sin conexión con el servidor intermediario. | ~~Sí, tras 30 días sin conexión.~~ **Sustituida el 01-12 por D-11:** vigencia de 30 días firmada por ella en cada sobre, que vale también cuando el servidor intermediario responde. |

## 7. Lo que pasa a la EIPD y lo que puede vetar

**Puede vetar o reducir funciones** (JUA-44 decide):

* Cuenta atrás y calendario (AM-17).
* Historial de 6 ciclos (AM-18).
* Estado «sin fecha reciente» (AM-15).
* Alta sin que ella esté presente (AM-02).

**Pasa a la EIPD** para valorar su residual: AM-02, AM-04, AM-08, AM-09 a AM-16, AM-19, AM-21 a AM-23, AM-25 a AM-27, AM-31, AM-32, AM-35, AM-40, AM-45, AM-48, AM-51 y AM-53.

**Plazos decididos el 01-12:** ranura de emparejamiento, 10 minutos; comprobación del buzón también al volver a primer plano. **Fijados por la EIPD el 01-12:** umbral de las métricas (AM-12), 10 buzones; desaparece el 10-12 con D3a (solo totales del piloto). **Decididos tras la revisión externa (01-12):** vigencia del sobre (D-11), 30 días, que sustituye a la caducidad sin conexión; la rotación del buzón desaparece (D-13).

## 8. Pruebas

Las 54 pruebas de este apartado llevan el prefijo **PA** (prueba de amenaza) para no confundirlas con las de la [matriz de CON-007](./CON-007_MATRIZ_DE_PRUEBAS.md), que se citan como «CON-007 R-01», ni con los riesgos de CON-030 («R-01» entre paréntesis en el catálogo). La matriz de CON-007 las enlaza desde su apartado 4. **Desde el 04-12, el prototipo ejecuta las automáticas en cada cambio;** las de dispositivo y de revisión se hacen a mano. El estado de cada una está en la [guía del prototipo](../../prototipo/README.md#las-51-pruebas-de-con-015).

### 8.1. Reglas

* Se aplican las reglas de CON-007 §1: solo datos sintéticos, entorno aislado y borrado al terminar.
* **Servidor intermediario simulado** con modos maliciosos: sustituir claves, devolver sobres antiguos, repetir siempre el mismo sobre, ocultar un cierre, borrar buzones, responder `not_available`, perder respuestas. Nunca se prueba contra un servidor intermediario de producción.
* **Reloj inyectado** en el motor y en las apps, para simular plazos (10 minutos, 30 días) sin esperar.
* **Comprobar el contenido, no solo la pantalla.** Cuando una prueba habla de lo que recibe él, se inspecciona el sobre descifrado y el almacenamiento, no solo lo que se ve (X-10).
* **Secuencias, no solo ejemplos.** Además de los casos de la tabla, el prototipo ejecuta pruebas generativas con secuencias al azar de envíos, lecturas, cierres, cambios de alcance, relojes atrasados de él, pérdidas de respuesta y emparejamientos nuevos, y comprueba en cada paso los invariantes de CON-007 §3 y de la máquina de estados de CON-007 §10.
  * **Límites (10-12):** las secuencias no incluyen emparejamientos manipulados, el reloj de ella adelantado, reinicios ni sobres alterados. Cada uno tiene su prueba propia (PA-01/02 con el servidor intermediario, RC-05/06, PA-40 y PA-08), y no se amplían para el piloto. Las restauraciones desaparecen con la copia de seguridad. El invariante I1 admite 24 horas y 5 minutos más allá de la vigencia (el margen decidido en RC-05 y RC-06), así que no detectaría un día de más; ese margen lo vigilan las pruebas de RC-05/06.
* **Tipo de prueba:**
  * **Automática:** se ejecuta en cada cambio.
  * **Dispositivo:** hay que hacerla en móviles reales (iOS y Android) y anotar el resultado. Algunas documentan un comportamiento que la app no controla.
  * **Revisión:** la hace una persona sobre textos, configuración o respuestas del proveedor.

### 8.2. Matriz

| # | Amenaza | Tipo | Preparación sintética | Acción | Resultado exigido | Evidencia |
|---|---|---|---|---|---|---|
| PA-01 | AM-01 | Automática | Emparejamiento con el servidor intermediario simulado en modo «sustituir clave». | El servidor intermediario cambia, después del compromiso, cualquiera de las claves públicas de B, incluida la de firma de ella. | La app A detecta que no coincide con el compromiso y aborta. No se comparte nada. | Traza del emparejamiento y estado vacío. |
| PA-02 | AM-01 | Automática | Servidor intermediario que sustituye las claves antes del compromiso. | Completar el emparejamiento; repetir cambiando solo el papel o la versión. | Los códigos de 6 cifras son distintos (salvo la probabilidad residual de uno entre un millón, que no se exige descartar). La interfaz no deja continuar sin la confirmación de los dos, y «no coincide» aborta y borra la ranura. Sin una prueba de posesión válida del otro, el vínculo no queda activo. | Códigos generados, traza y captura de la interfaz. |
| PA-03 | AM-02, AM-23 | Automática | App de ella con la passkey simulada. | Confirmar el código y dar el consentimiento sin una aserción válida. | Se rechaza. La app de él no tiene ninguna pantalla para confirmar ni consentir (CON-007 A-01). | Prueba negativa e inventario de pantallas. |
| PA-04 | AM-03 | Automática | Ranura abierta con reloj inyectado. | Usar la ranura a los 11 minutos; reutilizar el código de invitación tras emparejar. | Error genérico en los dos casos. La ranura no existe en la base del servidor intermediario. | Respuestas del servidor intermediario e inspección de `pairing_slot`. |
| PA-05 | AM-04 | Automática | Él ha aceptado el sobre número 5. | El servidor intermediario devuelve el sobre 4 y luego otra vez el 5. | Los dos se descartan. Los datos de él no cambian. | Estado antes y después. |
| PA-06 | AM-30 (D-10) | Automática | Él empieza en un móvil nuevo, sin copia (D3b). | Abrir la app nueva. | No tiene ningún dato de ella ni nada del vínculo, y no puede consultar ningún buzón. | Estado de la app y traza de red. |
| PA-07 | AM-05 | Automática | Vínculo activo. | Él envía un sobre firmado con su clave y con una `write_proof` inventada. | El servidor intermediario lo rechaza por la prueba de escritura. Si llegara, la app de él lo rechazaría por la firma. | Respuestas del servidor intermediario y prueba de verificación de firma. A través del servidor intermediario simulado, desde el 10-12: «G-20: … sin la prueba de escritura de ella» en `garantias-sin-prueba-previa.test.js`. |
| PA-08 | AM-06 | Automática | Varios buzones con sobres sintéticos. | Volcar la base del servidor intermediario; cambiar un byte de un sobre, de sus datos asociados o de su firma. | Solo hay blobs de tamaño fijo y verificadores, sin ninguna clave ni dato legible. La app de él rechaza los sobres alterados sin cambiar su estado. | Volcado, inspección de bytes (con CON-007 S-01) y pruebas negativas. Desde el 10-12, volcado completo del servidor intermediario simulado con varios buzones. |
| PA-09 | AM-07 | Automática | Él tiene datos sintéticos de ella. | El servidor intermediario responde `not_available`. | La app de él borra los datos de ella y las claves, lo explica y no vuelve a mostrarlos. | Inventario de almacenamiento y captura. |
| PA-10 | AM-09, AM-10 | Automática | App de ella con y sin cambios pendientes. | Abrirla varias veces. | Todos los sobres tienen exactamente el mismo tamaño, haya cambios o no. Desde el 10-12, todas las peticiones de las apps (emparejar, enviar, consultar, cerrar) miden lo mismo. Desde el 17-12, ella envía como mucho un sobre al día (PA-52). | Registro de peticiones del servidor intermediario simulado. |
| PA-11 | AM-09, AM-10, AM-12 | Automática | Semana sintética con envíos, lecturas y un cierre. | Inspeccionar la base y los logs del servidor intermediario. | Por buzón solo existen el día de la última actividad, sobrescrito, y el de creación, que se borra al cerrar. Las métricas son totales del piloto: sin referencias de buzón, fechas ni semanas, y sin contar aperturas. No hay IP ni horas. | Volcado de la base y de los logs. |
| PA-12 | AM-12 | Automática | Tres parejas: una cierra a los 3 días, otra deja de usarlo a los 13 y otra sigue más de 3 meses. | Consultar las métricas. | La duración de los vínculos solo aparece por tramos, sin fechas: dos terminados (menos de 1 semana; de 1 a 4 semanas) y uno activo (más de 3 meses). Desde el 10-12 sustituye a la prueba del umbral de 10 buzones (D3a). | Respuesta de la consulta. |
| PA-13 | AM-13 (D-13) | Automática | Vínculo activo, reloj inyectado. | Avanzar 60 días con aperturas de ella. | La referencia no cambia. Ninguna petición escribe en otra referencia. | Inspección de `mailbox` y del registro de peticiones. |
| PA-14 | AM-08, AM-11, AM-55 | Revisión | Respuestas del proveedor a las preguntas de CON-030 §10.3. | Revisar la configuración del alojamiento del servidor intermediario. | Logs de acceso del servidor intermediario desactivados o a 48 horas como máximo, igual en todos los documentos; copias de seguridad según lo respondido; Imunify y subencargados documentados. Nada guarda el cuerpo de las peticiones (pregunta 8), o la decisión de §5.4 de CON-030 tomada. | Capturas del panel y respuestas por escrito. |
| PA-15 | AM-14 (D-B) | Automática | Dos estados: un alcance que ella no comparte y un alcance compartido sin datos. | Mostrar la app de él en los dos estados y descifrar los dos sobres. | Las pantallas son idénticas y el contenido descifrado no distingue los dos casos. | Comparación de capturas y de sobres descifrados. |
| PA-16 | AM-15, AM-17 | Revisión | Todos los textos de la app de él. | Buscar expresiones prohibidas: «retraso», «embarazo», «debería», «no ha confirmado» y equivalentes. | No aparece ninguna. El estado «sin fecha reciente» no lleva la fecha de la última regla ni cuenta ciclos. | Lista revisada y versión de los textos. |
| PA-17 | AM-17 | Automática | Última regla con la ventana prevista ya pasada y sin regla nueva. | Mostrar la cuenta atrás y el calendario de él. | Sin números negativos ni días de más. Desde el día siguiente al final de la ventana, ni fase, ni cuenta atrás, ni reglas previstas: un estado neutro «sin fecha reciente» *(28-12, revisión clínica de JUA-16)*. | Capturas con varias fechas sintéticas. |
| PA-18 | AM-18 | Automática | Siete ciclos sintéticos; historial compartido y, en otra prueba, no compartido. | Confirmar el séptimo y descifrar el sobre. | Con historial, el sobre lleva solo los 6 últimos y el más antiguo desaparece del móvil de él. Sin historial, el sobre no lleva ninguna fecha anterior. | Sobres descifrados e inventario de los dos móviles. |
| PA-19 | AM-21, AM-22 (D-C) | Automática y dispositivo | Las dos apps con datos sintéticos. | Pasar la app a segundo plano más minutos de los fijados y volver. | Se pide desbloqueo antes de mostrar ningún dato de ella. En dispositivo: comprobar qué muestra el selector de apps del sistema. | Captura y nota de cada plataforma. |
| PA-20 | AM-23, AM-51 | Automática | App de ella con aserciones simuladas: ninguna, con otro desafío, otro origen, otro RP ID, otra credencial o sin la marca UV. | Confirmar una regla, cambiar un alcance, borrar y dejar de compartir (crear una copia, hasta el 10-12). | Las tres primeras se rechazan con cualquier aserción inválida. **Dejar de compartir funciona sin aserción** (D-15). | Pruebas negativas y positivas. |
| PA-21 | AM-02 (D-10) | Automática | Él instala la app en un móvil nuevo. | Intentar recibir datos de ella. | Solo con un emparejamiento nuevo que ella confirma en su app. Hasta entonces no sale ningún sobre hacia el móvil nuevo. | Traza y estado de los dos. |
| PA-22 | AM-25, AM-26 | Automática | Repositorio en un commit fijo. | Compilar dos veces, en entornos limpios, con `npm ci`. | Las dos huellas coinciden con la publicada. | Huellas y registro de la compilación. |
| PA-23 | AM-26 | Automática | App servida con las cabeceras de CON-030 §9.3. | Intentar cargar un script de otro origen y conectar con un origen distinto del servidor intermediario. | El navegador lo bloquea. | Informe de CSP en el entorno de prueba. |
| PA-24 | AM-26 | Automática | Copia de la app servida en un entorno de pruebas, con la vigilancia externa activa. | Cambiar un archivo servido. | La vigilancia avisa en su siguiente ciclo. | Aviso recibido y tiempo hasta el aviso. |
| PA-25 | AM-46 (D-10) | Automática | Vínculo activo; él cambia de móvil: ella deja de compartir y empareja con el móvil nuevo (un vínculo a la vez, CON-030 §5.2, 09-12). | El móvil antiguo abre su app. | El vínculo antiguo está cerrado: el móvil antiguo recibe el marcador o `not_available` y borra los datos de ella y sus claves. | Respuestas del servidor intermediario e inventario del móvil antiguo. |
| PA-26 | — | — | — | — | **Retirada el 10-12:** probaba la copia de seguridad, que desaparece con D3b. | — |
| PA-27 | AM-33 | Dispositivo | Apps instaladas con datos sintéticos. | Inspeccionar en bruto la IndexedDB y una copia del sistema; buscar una clave utilizable; borrar la clave y volver a inspeccionar. | Los registros están cifrados y el volcado no contiene una clave que los descifre sin la app (con PRF, sin el desbloqueo). | Volcados por plataforma. |
| PA-28 | AM-32 | Dispositivo | Passkey creada en un móvil con sincronización activa. | Intentar usarla desde otro dispositivo de la misma cuenta. | Se documenta qué pasa en cada plataforma. | Nota por plataforma para la EIPD. |
| PA-29 | AM-35 (D-11) | Automática | Él con datos de ella; servidor intermediario inaccesible; reloj inyectado. | Llegar a la fecha de vigencia del último sobre. | Pasa al estado neutro y borra el resultado de ella. Antes de esa fecha, lo muestra indicando que puede no estar al día. | Inventario y capturas. |
| PA-30 | AM-36, AM-37, AM-52 | Automática y dispositivo | Él con la app abierta en segundo plano y, en otra prueba, en primer plano sin parar; ella cierra el vínculo. | Volver a la app sin reiniciarla; esperar en primer plano más minutos de los fijados. En dispositivo: desinstalar la PWA sin cerrar el vínculo. | Al volver, se consulta el buzón y se borran los datos de ella. En primer plano, la vista se cierra y al desbloquear se consulta el buzón. Tras desinstalar, se documenta si el navegador conserva la base. | Traza de red, inventario y nota por plataforma. |
| PA-31 | AM-35, AM-45 (D-11) | Automática | Vínculo activo; reloj inyectado; ella no abre su app durante 45 días. | Abrir la app de él cada día; el día 45, abrir la de ella. | La app de él pasa al estado neutro el día 30 aunque consulte cada día. El día 45 sale un sobre nuevo, él vuelve a ver lo que ella comparte y el indicador de ella muestra la fecha nueva. | Inventario de los dos y capturas. |
| PA-32 | AM-44 (D-10) | Automática | Ella pierde el móvil con un vínculo activo y empieza en otro, volviendo a apuntar sus reglas (sin copia, D3b). | Abrir la app nueva; emparejar de nuevo; borrar un dato. | La app nueva no comparte nada ni tiene claves del vínculo. Tras emparejar, el borrado llega a la app de él. | Estado de los dos antes y después. |
| PA-33 | AM-40 | Automática | Él con datos de ella; reloj inyectado. | Atrasar el reloj del móvil por debajo de la fecha más alta vista. | La app da la vigencia por cumplida y borra. | Inventario y traza del reloj. |
| PA-34 | AM-41 | Automática | Diez sobres sintéticos guardados aparte. | Con todo lo que conservan los dos móviles y sus copias, intentar descifrar los nueve primeros. | Falla. Ni las claves anteriores ni el secreto compartido existen en ningún sitio. | Pruebas negativas e inventario de claves. Desde el 10-12, con todo lo que guardan las dos apps, probando cada clave tal cual y las que se derivan de ella. |
| PA-35 | AM-42 | Automática | Las dos apps servidas como en producción. | Inspeccionar origen, almacenamiento, Service Worker y passkey de cada una. | Orígenes distintos; ninguna puede leer el almacenamiento de la otra. | Informe del navegador. |
| PA-36 | — | — | — | — | **Retirada el 03-12:** probaba la marca de cambio de móvil, que desaparece con D-10. | — |
| PA-37 | AM-09 (H-09) | Automática | Servidor intermediario con un buzón en cada estado posible. | Medir el tamaño de cada respuesta. | Todas tienen el mismo tamaño. | Registro de tamaños. |
| PA-38 | AM-01 (H-07, X-04) | Automática | Servidor intermediario simulado que corta el emparejamiento. | Intentar emparejar cuatro veces seguidas. | Tras el segundo fallo, la app avisa. Tras el tercero, no deja abrir otra ranura durante el tiempo fijado. Cada intento usa claves y nonce nuevos. | Captura y traza. |
| PA-39 | AM-21, AM-22 (H-04, D-14) | Dispositivo | Apps instaladas en las plataformas que se quieren admitir en el piloto. | Comprobar si la extensión PRF está disponible y, si lo está, leer la base sin desbloqueo. | Se documenta el soporte por plataforma y versión. Con PRF, los datos no se descifran sin desbloqueo. La lista de plataformas admitidas sale de aquí. | Nota por plataforma. |
| PA-40 | AM-43 | Automática | Vínculo activo; sin red. | Ella deja de compartir y reinicia la app; después, recupera la red. | Mientras no hay red, solo quedan la referencia y la clave de cierre, y no sale ni se acepta ningún sobre. Con red, el cierre se envía y, aceptado, también se borran. | Inventario de claves en cada paso y traza. |
| PA-41 | — | — | — | — | **Retirada el 10-12:** probaba que restaurar una copia no reactivaba un permiso; sin copia (D3b), no hay nada que restaurar. | — |
| PA-42 | — | — | — | — | **Retirada el 10-12:** probaba una copia restaurada dos veces; sin copia (D3b). | — |
| PA-43 | — (D-13) | Automática | Servidor intermediario simulado que aplica un `put_envelope` y pierde la respuesta. | Ella vuelve a abrir su app. | El indicador dice «No se ha podido actualizar» con la fecha del sobre que pudo salir: la más lejana que él puede ver (peor caso; antes del 09-12, la fecha anterior). También al dejar de compartir. En la siguiente apertura sale un sobre con un número mayor y el estado queda coherente. | Traza, capturas y estado del servidor intermediario. |
| PA-44 | AM-45 | Automática | Servidor intermediario simulado que entrega siempre el mismo sobre auténtico; reloj inyectado. | Él consulta cada día durante 31 días. | El día de la vigencia, su app pasa al estado neutro. Las consultas no la renuevan. | Inventario y capturas. |
| PA-45 | AM-50 | Automática | Ella deja de compartir el calendario; él acepta ese sobre. | El servidor intermediario devuelve un sobre anterior que sí traía el calendario. | Se descarta. El calendario no vuelve. | Estado antes y después. |
| PA-46 | AM-49 | Automática | App de ella abierta en dos pestañas. | Las dos envían a la vez. | Los números son distintos y consecutivos; ninguna clave cifra dos sobres. | Traza y registro del servidor intermediario. |
| PA-47 | AM-46 | Automática | Vínculo antiguo con sus claves conservadas aparte; emparejamiento nuevo. | Intentar descifrar los sobres del vínculo nuevo con las claves del antiguo. | Falla. | Pruebas negativas. |
| PA-48 | AM-48 | Automática | Ella comparte la fase, no el calendario ni el historial. | Descifrar el sobre. | Contiene la fase y la previsión con sus rótulos, y ninguna fecha ni duración de reglas anteriores. | Sobre descifrado. |
| PA-49 | AM-43 | Automática | Ella cierra sin red y desinstala antes de reconectar; reloj inyectado. | Abrir la app de él cada día. | La app de ella no prometió la entrega: mostró la fecha máxima. La app de él pasa al estado neutro en la fecha de vigencia. | Capturas e inventario. |
| PA-50 | AM-54 | Automática | Sobres y mensajes de emparejamiento malformados o de otra versión (las copias, hasta el 10-12). | Enviarlos a cada app. | Se rechazan sin cambiar el estado autorizado. | Pruebas negativas y estado antes y después. |
| PA-51 | AM-49 | Automática | Vínculo cerrado. | Intentar escribir o cerrar de nuevo en esa referencia. | El servidor intermediario solo devuelve el marcador y rechaza escrituras. Nada reactiva el vínculo. | Respuestas del servidor intermediario y estado de la app. |
| PA-52 | AM-62, AM-09 | Automática | Vínculo activo; servidor intermediario con la publicación real; reloj inyectado. | Ella abre la app varias veces el mismo día, a horas distintas, cambia algo, retira un alcance, y abre la app para dejar de compartir. | Un solo sobre al día; el cambio va en el del día siguiente; la emisión no lleva hora; él ve el sobre nuevo a las 01:01, a la misma hora la envíe ella cuando la envíe; la retirada llega al momento; si ella cierra antes de las 01:01, el sobre de ese día no le llega. Los días del cambio de hora, las 01:01 existen una sola vez. | `us-02-08-12-envio-diario.test.js` (17-12). |
| PA-53 | AM-16 | Automática | Vínculo activo; ella elige «dejar que caduque». | Abrir su app varios días, apuntar una regla, retirar un alcance, reanudar y, en otra pareja, esperar 91 días. | Sin passkey; no sale nada salvo la retirada; él ve lo último hasta la vigencia y después, nada; reanudar pide passkey y envía al momento; tras 90 días, el vínculo está cerrado y ella conserva sus datos. | `v-08-dejar-que-caduque.test.js` (17-12). |
| PA-54 | AM-48, AM-17 | Automática | Dos parejas iguales; en una, ella apunta hoy una regla «solo para mí»; en la otra, no la apunta. | Ella abre su app; él abre la suya. Después, marcar y desmarcar una regla ya compartida. | Lo que recibe él es idéntico en las dos parejas; la regla privada no aparece en el calendario; al marcar una ya compartida, desaparece con el sobre del día siguiente y vuelve al desmarcarla; todo pide passkey. Las generativas lo comprueban en cada paso (I7). | `v-10-solo-para-mi.test.js` (17-12). |

**Ejecución (04-12-2026):** las 40 pruebas automáticas de este apartado se ejecutan en el [prototipo técnico](../../prototipo/README.md), en cada PR; su README dice dónde está cada una y en qué estado. **Resultados en dispositivo** (PA-19, PA-23, PA-28, PA-35 y PA-39): en [`prototipo/banco-dispositivos/resultados/`](../../prototipo/banco-dispositivos/resultados/README.md). Android, 03-12-2026: PRF disponible y estable, CSP correcta y orígenes separados; la vista de apps abiertas muestra los datos aunque la página los tape (D-C, residual en AM-21 y AM-22). iPhone, pendiente.

Además, el prototipo prueba la actualización del Service Worker y la compatibilidad entre versiones de las dos apps, la pérdida de la passkey o de PRF, y que la app de él rechaza cualquier operación del servidor intermediario fuera del esquema (X-19, CON-030 §14).

### 8.3. Cobertura

| Amenazas | Cómo se verifican |
|---|---|
| AM-16 | CON-007 R-01 a R-04 y O-01 a O-05, más PA-20, PA-30 y PA-40. |
| AM-08, AM-11, AM-55 | PA-14, por revisión. Dependen de las respuestas del proveedor. |
| AM-19, AM-24, AM-27, AM-29 | Sin prueba técnica: no hay nada que la app pueda impedir. Se verifica que se explican a ella en el formulario de consentimiento (JUA-28). |
| AM-20, AM-28, AM-38, AM-39, AM-47 | Desaparecen; sin prueba. |
| AM-34 | Disponibilidad; lo cubre la prueba de persistencia del prototipo de CON-030 §14. |
| AM-56 a AM-61, AM-63 | Pruebas del prototipo fuera de la numeración PA: AM-56, PA-01 y PA-02 con el servidor intermediario (`pa-01-02-emparejamiento-con-rele.test.js`); AM-57, «Una respuesta tardía del vínculo anterior no afecta al nuevo» y AM-58, «Un vínculo nuevo empieza sin compartir nada» (`pa-40-49-cierre-pendiente.test.js`); AM-60, `rc-05-06-relojes.test.js`; AM-61, PA-43 y las pruebas del indicador de `pa-40-49-cierre-pendiente.test.js` y `recorrido-completo.test.js`; AM-63, PA-10. |
| AM-62 | PA-52 (17-12). |
| AM-59 | Sin prueba: depende de G-07. |
| Todas las demás | Al menos una prueba PA de la tabla anterior. |

## 9. Qué falta para cerrar JUA-43

* Ejecutar las pruebas del apartado 8 cuando exista el prototipo (CON-030 §14).
* Actualización de la revisión técnica del 08-12 con lo que cambió después ([resumen](./CON-015_ACTUALIZACION_REVISION_2026-12-29.md)). *Hasta el 29-12 aquí se pedía una revisión humana independiente; producto decidió ese día que la del 08-12 basta para el piloto.* La revisión externa del 01-12 la hizo otra IA y no la sustituye.
* Revisión por seguridad y, para el bloque D y AM-51, por la persona experta en violencia tecnológica de JUA-44.
