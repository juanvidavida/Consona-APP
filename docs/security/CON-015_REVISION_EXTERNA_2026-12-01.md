> **Procedencia y estado (nota del proyecto, 01-12-2026).** Revisión hecha por otro agente de IA a partir del paquete exportado de CON-030, CON-015 (con la [revisión interna](./CON-015_REVISION_INTERNA_2026-12-01.md)), CON-007 y CON-013, en el commit `b82744d`. Se conserva tal como se recibió, sin editar. Es una opinión adicional: **no sustituye** la revisión de seguridad humana independiente que exige JUA-43.
>
> Producto la contrastó con los documentos (todo lo comprobado se sostiene) y decidió el mismo día:
>
> 1. **El vínculo no se recupera.** La copia de ella restaura solo sus propios datos; un móvil nuevo, de ella o de él, exige emparejar de nuevo con confirmación de ella (X-02, X-03, X-06, X-16; desaparecen la época y el aviso de cambio de móvil, V-07).
> 2. **Vigencia firmada del sobre: 30 días** desde el último sobre aceptado por el servidor intermediario. La app de él pasa al estado neutro sin explicar el motivo; la app de ella muestra la fecha hasta la que su pareja lo ve (X-05, X-15).
> 3. **A él le llega solo el resultado de cada alcance**, calculado en la app de ella; las fechas solo viajan si ella autoriza calendario o historial (X-10).
> 4. **Referencia del buzón fija** durante el vínculo, sin rotación; secreto hacia delante con la clave encadenada en cada sobre (X-07, X-17, X-24).
>
> Además: EIPD con RD-01, RD-02 y RD-04 en alto y RD-05 y RD-08 en medio, y la consulta previa del art. 36 como pregunta del expediente; PRF obligatoria en el piloto si el prototipo confirma soporte; dejar de compartir solo con el desbloqueo del móvil, sin passkey (a validar por la experta); los contadores de cierres y borrados por inactividad, solo como total acumulado del piloto; V-02, V-03 y V-06 se mantienen, y V-01 sin la fecha de la última regla.
>
> Pendiente: aplicar estas decisiones en CON-030, CON-015, CON-007, CON-013 y el expediente de JUA-22.

---

# Consona — Revisión independiente de seguridad v2 (versión compacta)

**Fecha:** 01-12-2026 | **Incidencia:** JUA-43 | **Base documental:** paquete identificado como commit `b82744d`.

## 1. Dictamen y alcance

**Modelo E: conforme con condiciones. Prototipos técnicos aislados con datos sintéticos: GO. Implementación integrada: condicionada a resolver las contradicciones del protocolo. Cierre definitivo de arquitectura y piloto con datos reales: NO-GO en el estado actual.**

Se revisan los siete documentos aportados: CON-030 (arquitectura), CON-015 (modelo de amenazas y revisión interna H-01 a H-11), CON-007 (autorización, retirada y offline, y matriz de pruebas), CON-013 (violencia tecnológica y EIPD). Se mantienen las dos PWA, la ausencia de cuentas y el servidor intermediario con cifrado de extremo a extremo como base razonable. La principal debilidad es el ciclo de vida del vínculo criptográfico y la distribución de datos al receptor.

Revisión documental asistida por IA, no certificación, auditoría de código ni pentest. Las severidades son valoraciones de diseño; no vulnerabilidades verificadas experimentalmente. No se verificó independientemente el commit del repositorio. Faltan los documentos completos JUA-42, CON-008, ADR-003, taxonomía y esquema definitivo; en particular, formato exacto de mensajes, registro y sustitución de credenciales, contenido de copias, autorización de operaciones y configuración real de infraestructura. Las observaciones sobre estos extremos son condicionales a la información disponible. No sustituye a la revisión humana independiente ni al dictamen jurídico o especializado en violencia tecnológica.

## 2. Cambios frente a la revisión inicial

| RI anterior | Estado actualizado |
|---|---|
| RI-01 Recuperaciones sucesivas | Confirmado (X-02, X-03). |
| RI-02 Rotación | Confirmado (X-07). |
| RI-03 Nonces AES-GCM | Retirada la objeción principal: CON-030 §5.3 sí especifica nonce aleatorio de 96 bits. Pendientes límites de uso por clave y nonces de almacenamiento/copia. |
| RI-04 Revocación ante servidor intermediario | Confirmado y ampliado (X-05). |
| RI-05 Dispositivo anterior | Confirmado (X-06). |
| RI-06 Desbloqueo | Confirmado (X-08); se prevé fallback de interfaz. |
| RI-07 Reintentos | Confirmado: aviso no limita intentos; integrado en X-04 y PA-38. |
| RI-08 Separación de claves | Pendiente (X-04, X-11, X-12). |
| RI-09 Secreto hacia delante | Condicionado (X-12). |
| RI-10 Actualizaciones PWA | Parcialmente atendido; autoUpdate razonable (X-19). |
| RI-11 Metadatos | Confirmado y ampliado (X-17, X-18). |
| RI-12 Coherencia | Ampliado (X-09, X-21 a X-25). |

## 3. Hallazgos consolidados (10 altos, 10 medios, 5 bajos)

### X-01 — Alta — El cierre puede destruir las credenciales necesarias para comunicarlo
**Fuente:** CON-030 §6.4 puntos 4 y 6, §11; CON-007 §5.
**Problema:** él borra las claves antes de enviar close; cualquiera puede cerrar offline y enviar en la próxima apertura. Close necesita clave de cierre y referencia.
**Escenario:** ella cierra sin conexión; se eliminan claves; al reconectar no puede autenticar el cierre y el buzón puede seguir activo.
**Corrección:** estado persistente de cierre pendiente. Bloquear y eliminar inmediatamente capacidades de lectura, escritura y descifrado aplicables; conservar solo referencia y capacidad exclusiva de cierre, sin posibilidad de reactivar. Reintento idempotente; eliminar la capacidad cuando proceda tras aceptación del servidor intermediario, sin afirmar borrado remoto. Si se desinstala antes de enviar, la entrega no está garantizada; hace falta caducidad independiente (X-05).

### X-02 — Alta — El contador de época no resuelve recuperaciones sucesivas
**Fuente:** CON-030 §5.3 y §7; CON-015 H-02, AM-39, PA-32.
**Problema:** incrementar la época de la copia no garantiza monotonía.
**Escenario:** copia (0,25); primera recuperación (1,1); él acepta (1,40); segunda recuperación de la misma copia produce (1,1), que se rechaza. Los borrados nuevos pueden no llegar.
**Corrección:** separar recuperación de datos propios y recuperación del vínculo. Nuevo emparejamiento si no hay continuidad autenticada y fresca. No confiar solo en una época indicada por el servidor intermediario malicioso. PA-32 debe contemplar restauraciones repetidas. H-02 sigue abierto.

### X-03 — Alta — Restauración de consentimientos retirados
**Fuente:** CON-030 §7; CON-007 §3–5 (invariante 10).
**Escenario:** ella guarda una copia cuando autoriza calendario e historial; luego retira esos permisos; tras perder el móvil restaura la copia. Si contiene consentimiento y claves, puede reanudar compartición ya revocada incluso con contador válido.
**Corrección:** datos propios y preferencias inocuas restaurables; consentimiento histórico no equivale a autorización vigente. No reactivar permisos o claves anteriores automáticamente. Exigir nueva decisión y nuevo vínculo si no hay continuidad segura. Confirmar contenido real de las copias (JUA-42 §8 no incluido).

### X-04 — Alta — Emparejamiento: autenticación incompleta de claves y reintentos
**Fuente:** CON-030 §5.1–5.2; CON-015 AM-01, AM-05, H-07.
**Problema:** el diagrama compromete clave pública de B + nonce, intercambia clave de A y deriva seis cifras de ambas claves y nonce. No especifica autenticación de la clave pública Ed25519 de ella, roles, sesión ni derivación exacta del SAS. La garantía de 1/1.000.000 por intento no está demostrada. Solo se describe confirmación explícita de ella y aviso tras dos fallos.
**Escenario:** una clave de firma distribuida fuera del intercambio autenticado podría sustituirse sin cambiar el código comparado, causando rechazo de sobres legítimos o, según las demás condiciones, comprometiendo autenticidad. Reintentos inducidos aumentan oportunidades.
**Corrección:** especificación completa del transcript autenticado, claves X25519 y Ed25519, roles, nonces, sesión, versión, compromisos, derivación uniforme de SAS, validación de X25519 (rechazar secreto completamente nulo), confirmación bilateral y prueba de posesión de claves. Limitar intentos localmente, usar nuevos compromisos por sesión y reinicio explícito. No atribuir automáticamente a un protocolo inspirado en ZRTP las garantías de ZRTP. Referencias RFC 6189 y RFC 7748.

### X-05 — Alta — Disponibilidad del servidor intermediario confundida con vigencia del consentimiento
**Fuente:** CON-030 §6.2 y §6.5; CON-015 AM-04, AM-35, AM-37; EIPD RD-04.
**Escenario:** servidor intermediario oculta cierre o sobre que reduce permisos y sigue devolviendo uno anterior auténtico. Él puede consultar el buzón, por lo que la caducidad offline no necesariamente se activa. También puede ocurrir con servidor intermediario honesto si ella pierde acceso y las lecturas de él mantienen el buzón activo.
**Corrección:** separar disponibilidad, frescura y autorización. Establecer vigencia máxima de un estado autenticado emitido por ella, no renovable por la mera consulta de él ni por repetición del sobre. Diferenciar vigencia de información, acceso offline e inactividad del buzón. Reconocer límites de reloj y cliente modificado: no se puede garantizar borrado de datos ya copiados ni entrega instantánea. No prometer que el contador firmado prueba que el estado es el último existente.

### X-06 — Alta — Cambio de credencial no invalida criptográficamente el dispositivo anterior
**Fuente:** CON-030 §5.1 y §7; H-11; PA-25.
**Escenario:** el nuevo móvil registra otra read_proof o write_proof y el servidor intermediario honesto rechaza al anterior; pero este conserva secreto compartido o claves y puede descifrar sobres nuevos si los obtiene por otra vía. La cadena simétrica tampoco protege el futuro tras compromiso.
**Corrección:** renovar claves y credenciales mediante intercambio autenticado al cambiar dispositivo. Para el MVP, nuevo emparejamiento confirmado por ella. PA-25 debe demostrar también que el antiguo dispositivo no descifra nuevos estados, no solo el rechazo HTTP. Revisar autorización de sustitución de credenciales.

### X-07 — Alta — Rotación del buzón sin transición completa
**Fuente:** CON-030 §5.4 y §6.2; H-01; PA-13, PA-31.
**Problema:** la siguiente referencia va dentro del sobre; ella escribe en nueva referencia y elimina antigua en misma petición. Él consulta última conocida y borra ante not_available. No está claro cuándo intenta la siguiente ni cómo obtiene clave correspondiente; tampoco qué ocurre tras varias rotaciones perdidas.
**Escenario:** el servidor intermediario realiza rotación pero se pierde su respuesta; ella no sabe si reintentar o avanzar estado. El receptor puede perder transiciones o recibir una referencia antigua retenida por servidor intermediario malicioso.
**Corrección:** máquina de estados, transición autenticada, atomicidad e idempotencia en servidor intermediario honesto, persistencia local transaccional, tratamiento de respuestas perdidas y referencias obsoletas, resincronización segura o nuevo emparejamiento. No renovar vigencia desde referencias antiguas. Considerar referencia estable durante la vida del vínculo para el MVP, evaluando impacto de metadatos (X-17). H-01 solo parcialmente resuelto.

### X-08 — Alta — Desbloqueo no vinculado necesariamente al cifrado local
**Fuente:** CON-030 §4.2 y §8; H-04; PA-39.
**Problema:** clave AES no extraíble guardada en IndexedDB; código del mismo origen puede usarla sin desbloqueo. PRF se evalúa, pero si no está disponible se mantiene la puerta de interfaz. No extraíble no significa hardware seguro ni acceso condicionado al desbloqueo.
**Escenario:** alguien con acceso a navegador/dispositivo puede utilizar las capacidades de descifrado aunque la pantalla esté bloqueada. §8 explicita verificación de firma, no el procedimiento WebAuthn completo.
**Corrección:** validar PRF para envolver/desenvolver la clave de datos, con material disponible durante sesión y protección tras bloquear; verificar desafío, origen, RP ID, credencial, firma, UP y UV. Alternativa con protección criptográfica efectiva (p. ej., frase robusta), o limitar piloto a dispositivos compatibles. No aceptar automáticamente fallback de interfaz; requiere decisión explícita basada en pruebas y riesgo. PRF no protege frente a código malicioso durante desbloqueo, coerción o todos los casos de passkey sincronizada.

### X-09 — Alta — CON-007 y CON-030 describen protocolos incompatibles
**Fuente:** CON-007 §2, §3 y §5, matriz A-07/S-01; CON-030 §3 y §5.3.
**Problema:** CON-007 original prohíbe tránsito de datos de ciclo y contempla señales genéricas; CON-030 transporta datos y alcances cifrados y aplica retirada parcial por ausencia en sobre. CON-007 deja caducidad pendiente; CON-030/EIPD la fijan en 30 días.
**Escenario:** pruebas antiguas rechazan un sobre válido del modelo E o se relajan informalmente, perdiendo garantías de seguridad.
**Corrección:** actualizar CON-007 y matriz: distinguir datos permitidos exclusivamente dentro del sobre, datos nunca en claro y datos prohibidos incluso cifrados; definir estados, versiones de consentimiento, retirada parcial/total y cierre; armonizar plazos y criterios de aceptación. No eliminar los invariantes útiles del protocolo anterior.

### X-10 — Alta — Granularidad de consentimiento en interfaz, no necesariamente en datos recibidos
**Fuente:** CON-030 §4.1 y §5.3; CON-007 §3; EIPD §3.1.
**Escenario:** ella autoriza fase, no calendario ni historial. Si él recibe fechas/duraciones para calcular fase, podría reconstruir información no autorizada para mostrarse. Ocultar pantallas no impide acceder a datos descifrados en su dispositivo.
**Corrección:** diferenciar consentimiento para recibir fechas originales, calcular fase y mostrar calendario/historial. Evaluar cálculo en móvil de ella y envío solo de resultado mínimo autorizado, con granularidad y vigencia adecuadas. Enviar transiciones futuras detalladas también puede permitir inferencias; la fase sigue siendo dato de salud. La alternativa tiene coste de actualización y disponibilidad, por lo que debe evaluarse, no imponerse sin estudio. Revisar proporcionalidad en EIPD. PA-15 y PA-18 deben inspeccionar contenido descifrado, no solo interfaz.

### X-11 — Media — Pruebas de posesión insuficientemente especificadas
**Fuente:** CON-030 §5.4 y §10.2.
**Escenario:** reproducción de una petición válida antigua tras rotación, sustitución de credencial o cierre; no se define si son tokens reutilizables o pruebas ligadas a una operación. Dedup con event_ref no basta para demostrar resistencia a repetición.
**Corrección:** especificar generación, entropía, alcance, verificadores, autenticación de operaciones, repetición, rotación, autorización de sustitución y relación con el estado del vínculo. Elevar severidad si aparecen fallos de autorización concretos.

### X-12 — Media — La cadena HKDF no garantiza por sí sola secreto hacia delante
**Fuente:** CON-030 §5.1, §5.3 y §7; H-05; PA-34.
**Escenario:** se conserva secreto raíz capaz de reconstruir la clave inicial, o copias con claves anteriores; comprometer el conjunto de secretos permite descifrar sobres antiguos. Los nuevos sobres completos pueden volver a incluir datos históricos.
**Corrección:** inventario de claves (propietario, generación, uso, almacenamiento, extractabilidad, copia y destrucción); separación de contextos con HKDF info; eliminar material que reconstruya claves pasadas cuando sea viable. Probar compromiso de todos los secretos conservados y copias, no solo AES actual. No introducir Double Ratchet completo para un MVP unidireccional; reconocer que cadena simétrica no aporta recuperación de seguridad futura tras compromiso. Claves extraíbles sí añaden riesgo de exportación, aunque código malicioso también pueda usar las no extraíbles.

### X-13 — Media — Borrado parcial y total insuficientemente diferenciados
**Fuente:** CON-030 §11; CON-007 §3 y §7.
**Escenario:** al retirar historial se elimina también último contador; una respuesta antigua podría reintroducir datos borrados. Subir a alta si se confirma esa semántica.
**Corrección:** separar datos por alcance, permisos, claves locales, estado del vínculo y estado antirrepetición. Conservar lo imprescindible para impedir reactivación, sin conservar datos retirados. Definir qué claves se eliminan en cada alcance.

### X-14 — Media — Passkey puede obstaculizar retirada en situaciones de pérdida de control
**Fuente:** CON-030 §8; CON-013 violencia tecnológica.
**Escenario:** ella pierde control de la credencial o no puede completar verificación y no logra cerrar. La passkey es útil para ampliar permisos, pero puede introducir barrera de salida.
**Corrección:** evaluar vía exclusiva de reducción/cierre sin acceso a datos ni ampliación de permisos; ponderar riesgo de denegación de servicio frente a impedir retirada. Decisión con especialista JUA-44.

### X-15 — Media — Sesiones permanentemente abiertas
**Fuente:** CON-030 §6.2; AM-37; PA-30.
**Escenario:** él mantiene app en primer plano y nunca dispara evento de retorno; retirada no se comprueba durante uso prolongado.
**Corrección:** límite de sesión de visualización y comprobar vigencia antes de nueva consulta; no introducir vigilancia o sondeo de segundo plano innecesario. Reloj de máximo observado solo detecta ciertos retrocesos, no congelación, restauración de almacenamiento ni cliente modificado.

### X-16 — Media — Aviso autenticado de recuperación reproducible o perdible
**Fuente:** CON-030 §7; H-08; PA-21/PA-36.
**Escenario:** servidor intermediario reproduce marca auténtica antigua; o la elimina al entregar respuesta que se pierde antes de que ella la procese. El secreto compartido tampoco distingue por sí solo todos los dispositivos autorizados.
**Corrección:** vincular autenticación a operación concreta, dispositivo, identificador único y vínculo; rechazar repeticiones y definir entrega idempotente. El aviso no sustituye la autorización del nuevo dispositivo.

### X-17 — Media — El servidor intermediario puede vincular directamente referencias rotatorias
**Fuente:** CON-030 §5.4; AM-13; EIPD RD-06.
**Escenario:** escribir nueva referencia y borrar antigua en la misma petición revela la asociación al servidor intermediario sin correlacionar IP.
**Corrección:** reconocer protección limitada de la rotación, no desvinculación ante operador observador. Reevaluar beneficio frente a complejidad. OHTTP podría reducir asociación IP-contenido bajo supuestos de independencia, pero no es requisito inicial ni elimina correlación temporal.

### X-18 — Media — Métricas: umbral de diez no garantiza anonimato
**Fuente:** CON-030 §10.4; EIPD RD-05.
**Escenario:** diferencias entre semanas y conocimiento contextual permiten inferir cierres, emparejamientos o actividad de una pareja; el umbral limita consulta, no recogida.
**Corrección:** reducir o posponer métricas no imprescindibles, evitar contadores demasiado específicos, evaluar inferencia y retención, no afirmar anonimización sin evidencia. No cruzar con listas ni logs.

### X-19 — Media — Integridad de código: garantías y ciclo de actualización
**Fuente:** CON-030 §9; AM-25 a AM-27; EIPD RD-03.
**Escenario:** servidor sirve código selectivamente modificado a un usuario, sin detectarlo monitor externo; SW antiguo/actualización interrumpida conserva versión vulnerable. Una huella mostrada por el propio código no constituye verificación independiente.
**Corrección:** mantener autoUpdate (manual tampoco protege frente a servidor malicioso), separar credenciales y alojamiento del servidor intermediario/código cuando viable; huellas publicadas independientemente, compilación reproducible, CSP/HSTS, vigilancia externa, revisión dependencias y respuesta a incidentes/versiones incompatibles. SRI cuando aplicable, sin confundirlo con defensa frente a HTML controlado por atacante. Corregir afirmación de que app nativa firmada aporta protección completa: reduce sustitución selectiva pero no elimina riesgo de cadena de suministro.

### X-20 — Media — Formato de seguridad de copias no completo
**Fuente:** CON-030 §7.
**Escenario:** copia manipulada, antigua o incompatible restaura material o estado indebido; parámetros de cifrado no especificados.
**Corrección:** definir PBKDF2 (PRF, salt aleatorio, parámetros/versionado), AEAD y nonces, contenido exacto, validación de estructura/tamaño/versiones, política de restauración y caducidad. Código aleatorio de 128 bits es adecuado; Argon2id no imprescindible solo por ese secreto de alta entropía. Copias externas no pueden borrarse remotamente. Completar pruebas de alteración y recuperación.

### Hallazgos bajos (documentales)

| ID | Fuente y problema | Corrección |
|---|---|---|
| X-21 | CON-030 §10.3: 24 h logs como alternativa; CON-015/EIPD: 48 h. | Unificar criterio y justificarlo; verificar todos los proveedores y subencargados. |
| X-22 | Revisión interna agrupa H-10 como baja, detalle dice media. | Unificar severidad. |
| X-23 | CON-015 FC-5 sigue diciendo que passkey no protege vista tras D-C. | Actualizar frontera. |
| X-24 | Rotar como máximo una vez cada 30 días no equivale a intervalo máximo de 30 días; depende de aperturas. | Definir semántica precisa. |
| X-25 | EIPD enumera cinco riesgos medios, pero RD-10 también es medio. | Corregir recuento y conclusión. |

## 4. Estado de H-01 a H-11

| H | Estado consolidado |
|---|---|
| H-01 | Parcial: rotación en apertura resuelve caso inicial, no transiciones perdidas (X-07). |
| H-02 | Abierto: recuperaciones sucesivas y consentimientos antiguos (X-02/03). |
| H-03 | Parcial: máximo reloj no garantiza tiempo real (X-05/15). |
| H-04 | Abierto: PRF en evaluación y fallback débil (X-08). |
| H-05 | Condicionado a inventario y copias (X-12). |
| H-06 | Conforme en diseño: orígenes distintos, RP ID específico por app y pruebas (PA-35). |
| H-07 | Parcial: aviso no limita intentos (X-04). |
| H-08 | Parcial: autenticidad no garantiza frescura/entrega (X-16). |
| H-09 | Conforme como mitigación parcial: tamaño fijo no elimina tiempos, frecuencia, estados HTTP ni diferencias de tráfico. |
| H-10 | Residual: asociación IP-buzón y referencias; verificar proveedor (X-17/18/21). |
| H-11 | Abierto: rotación de credencial no excluye criptográficamente al anterior (X-06). |

## 5. EIPD: reevaluación provisional

No se sostiene todavía la afirmación de que ningún riesgo residual es alto. La reducción debe justificarse con probabilidad e impacto tras mitigaciones demostrables, no solo con intención de producto. Las siguientes son valoraciones técnicas provisionales que deben validarse por especialistas.

| Riesgo | Actual | Propuesta |
|---|---|---|
| RD-01 Control de pareja | Medio | Alto |
| RD-02 Consentimiento no libre | Medio | Alto |
| RD-03 Acceso de terceros | Medio | Alto hasta resolver protocolo |
| RD-04 Retirada/supresión | Medio | Alto |
| RD-05 Inferencias por metadatos | Bajo | Medio |
| RD-06 Identificación pareja | Medio | Medio condicionado a proveedor |
| RD-07 Transferencias | Pendiente | Pendiente |
| RD-08 Uso anticonceptivo | Bajo | Medio provisional |
| RD-09 Estereotipos | Bajo | Bajo/medio según contenido |
| RD-10 Menores | Medio | Medio |
| RD-11 Pérdida de datos | Bajo | Bajo |
| RD-12 Pérdida acceso de él | Bajo | Bajo |
| RD-13 Información insuficiente | Bajo | Pendiente del formulario |

RD-01/02: que la coerción ocurra fuera de la app no demuestra reducción del daño; Consona puede aportar una capacidad adicional de vigilancia. RD-04 depende de garantías aún no demostradas (X-01/02/03/05/15). RD-05: sobre fijo y ausencia de logs propios no impiden inferencias por tráfico directo. El proveedor (D-05) debe acreditar logs de servidor, panel, proxy, CDN, Imunify, copias, subencargados y región. No introducir OHTTP obligatoriamente para el piloto, pero no aceptar metadatos sin esa verificación.

La consulta previa a la AEPD (art. 36 RGPD) no debe darse por descartada mientras la valoración residual siga abierta. Si persiste alto riesgo no suficientemente mitigable, corresponde valorar consulta previa con revisión jurídica. No se emite conclusión legal definitiva.

## 6. Violencia tecnológica y proporcionalidad

| Decisión | Revisión externa |
|---|---|
| V-01 Estado sin confirmar | Preferir opción C: dejar de estimar al perder vigencia. Opción B aún muestra fecha de última regla, utilizable para inferencias reproductivas. |
| V-02 Cuenta atrás | Posponer en piloto inicial. |
| V-03 Calendario/historial | No compartir inicialmente; quitar marcas de ausencia ayuda pero no elimina inferencia. |
| V-04 Indicador permanente | Mantener; incorporar estado de sincronización/retirada pendiente. |
| V-05 Alta a distancia | Condicionada a emparejamiento autenticado. |
| V-06 Franja edad | Prescindir inicialmente si utilidad no demostrada. |
| V-07 Aviso cambio móvil | Mantener tras resolver X-16. |
| V-08 Salida discreta | Pendiente de experta: distinguir parar nuevas comparticiones, comunicar cierre y qué muestra receptor; ponderar represalias y exposición prolongada. |
| V-09 Icono/nombre discreto | Favorable, sin prometer invisibilidad. |

No tratar al receptor como confiable (FC-7). El veto ante un único caso de control durante piloto es adecuado pero no sustituye minimización previa; los casos pueden no reportarse y una actualización no borra lo ya copiado. Mantener preguntas a ella por separado, canal seguro de incidentes y recursos de ayuda; revisar seguridad de contacto. No activar síntomas/variables todavía. La vista de lo que ve él debe calcularse localmente, sin iframe ni intercambio entre orígenes, e indicar que es simulación y no confirmación del contenido que conserva él.

## 7. Pruebas: modificaciones a PA-01 a PA-39

| Prueba | Cambio necesario |
|---|---|
| PA-01/02 | Autenticar también clave firma, roles, versiones, transcript y confirmaciones bilaterales; no exigir que todo ataque produzca siempre SAS distinto (existe probabilidad residual). |
| PA-06 | Probar estados posteriores a copia pero anteriores a retirada. |
| PA-08 | Añadir alteración, verificación autenticada y gestión de claves: blobs opacos no demuestran criptografía segura. |
| PA-13 | Estado receptor, transición y fallos. |
| PA-14 | Armonizar 24/48 h de logs y verificar proveedor real. |
| PA-15 | Comparar contenido descifrado, no solo pantallas. |
| PA-18 | No recibir ciclos innecesarios/no autorizados. |
| PA-19/20 | Aserciones WebAuthn completas, protección criptográfica y acceso tras bloqueo. |
| PA-25 | Móvil antiguo no descifra nuevos sobres, además del rechazo por servidor intermediario. |
| PA-26 | Copias alteradas, obsoletas, restauraciones sucesivas. |
| PA-27 | Comprobar si volcado contiene clave utilizable. |
| PA-29 | Servidor intermediario accesible con sobre obsoleto; reloj manipulado. |
| PA-30 | Sesiones permanentemente abiertas; reinicio y desinstalación. |
| PA-31 | Receptor inactivo, varias rotaciones y respuestas perdidas. |
| PA-32 | Segunda restauración de misma copia y borrados posteriores. |
| PA-34 | Compromiso de todos los secretos y copias conservados. |
| PA-36 | Marca auténtica repetida o perdida. |
| PA-38 | Límites efectivos de intentos y sesiones nuevas, no solo aviso. |
| PA-39 | Definir plataformas admitidas y probar PRF/fallback real. |

### Nuevas pruebas propuestas (numeración provisional, sustituye propuestas PA-40+ de la revisión inicial)

| ID | Escenario | Resultado exigido |
|---|---|---|
| PA-40 | Cerrar offline y reiniciar | Solo queda capacidad exclusiva de cierre, sin nueva compartición. |
| PA-41 | Copia anterior a retirada parcial | Permiso no se reactiva automáticamente. |
| PA-42 | Recuperar dos veces misma copia | Sin retroceso inseguro ni reutilización del vínculo. |
| PA-43 | Perder respuesta de rotación | Consistencia o recuperación segura. |
| PA-44 | Servidor intermediario repite indefinidamente sobre | No prolonga autorización. |
| PA-45 | Retirada parcial seguida de sobre antiguo | No restaura alcance. |
| PA-46 | Dos pestañas escriben simultáneamente | Estado consistente y gestión segura de nonces. |
| PA-47 | Dispositivo anterior conserva claves | No descifra nuevos estados de vínculo renovado. |
| PA-48 | Fase autorizada, historial no | No se transmiten datos históricos innecesarios. |
| PA-49 | Cierre pendiente seguido de desinstalación | No se promete entrega; límite de vigencia aplicable. |
| PA-50 | Sobres, claves y copias malformados | Rechazo sin cambiar estado autorizado. |
| PA-51 | Recuperar tras cierre definitivo | Vínculo extinguido no se reactiva automáticamente. |

Probar también actualización de Service Worker, compatibilidad de versiones, pérdida de passkey/PRF, reintentos y concurrencia, integridad de copias, cache y logs reales, nueva pareja con claves anteriores, pérdida de respuesta de cierre y pruebas negativas de autorización de operaciones del servidor intermediario. Modelar transiciones con máquina de estados o pruebas generativas: secuencias de lecturas, escrituras, cierres, recuperaciones, pérdidas y reinicios; verificar invariantes, no solo ejemplos. Estas pruebas no se han ejecutado. Solo datos sintéticos.

## 8. Arquitectura mínima propuesta

Mantener dos PWA, ausencia de cuentas, un endpoint de servidor intermediario, Web Crypto (X25519/Ed25519/AES-GCM/HKDF), copia cifrada de datos propios de ella, separación de orígenes, indicador y vista previa local. Evitar recuperación automática de vínculo; copia de él solo ajustes propios o eliminar; nuevo dispositivo = nuevo emparejamiento autenticado. Evaluar referencia estable durante vida del vínculo frente a rotación; cadena de claves solo si su ciclo de vida se resuelve. Priorizar PRF, vigencia autenticada de estados, minimización de información en receptor y educación general offline. Posponer historial, cuenta atrás, síntomas y métricas no imprescindibles. No exigir Double Ratchet, OHTTP ni app nativa en MVP.

No se propone una caducidad universal de 24–72 h: es una opción de producto que reduce exposición, pero puede inutilizar gran parte del ciclo si ella abre la app con poca frecuencia. Distinguir vigencia del estado firmado, máximo acceso offline e inactividad de buzón. Los 30 días actuales no justifican por sí solos vigencia de consentimiento. Ningún plazo garantiza borrado frente a receptor malicioso con datos ya descifrados.

## 9. Plan por incidencias existentes

| Incidencia | Trabajo propuesto |
|---|---|
| JUA-43 | X-04, X-11/12/16: especificación criptográfica, amenazas, pruebas, revisión independiente humana. |
| JUA-47 | X-01 a X-08 y X-20: cierre, recuperación, rotación, vigencia, almacenamiento, formato de copia; proveedor D-05. |
| JUA-20 | X-09, X-13/14/15: actualizar CON-007 y matriz, estados de autorización. |
| JUA-44 | X-10, X-17/18: minimización, violencia tecnológica y reevaluación EIPD. |
| JUA-22 | Dictamen jurídico: proporcionalidad, riesgos residuales, proveedor y consulta previa. |
| JUA-17 | Salida de datos: cargas cifradas, CSP, logs, caché y datos no autorizados. |
| JUA-18 | Borrado parcial/total, cierre pendiente, recuperación. |
| JUA-46 | X-19: actualizaciones, incidentes, versiones vulnerables y cierre piloto. |

X-21 a X-25: armonizar documentos en sus incidencias de origen. Agrupación propuesta; no se han editado incidencias ni repositorio.

## 10. Lo que se sostiene

- Dos orígenes con RP ID específico, almacenamiento y Service Worker separados; vista previa local de solo lectura.
- Primitivas nativas adecuadas, nonce aleatorio GCM de 96 bits sujeto a límites por clave, código de recuperación aleatorio de 128 bits.
- Copia de él sin datos de ella como principio; no garantiza ausencia de claves capaces de acceder a ellos.
- Sobres y respuestas de tamaño fijo como mitigación parcial, no ocultación completa de tráfico.
- Denegación por defecto, consentimiento granular, ausencia de observaciones introducidas por él, exclusión inicial de aprendizaje local y estimaciones no persistidas.
- Borrado ante ausencia definitiva del buzón: fallo seguro razonable, diferenciando error temporal y rotación; not_available no acredita retirada de ella.
- Actualización automática razonable, controles de integridad, reconocimiento de FC-4 y sus límites.
- FC-7, separación retirada solicitada/borrado confirmado y revisión especializada en violencia tecnológica son esenciales.

## 11. Condiciones de cierre y conclusión

Antes de datos reales: resolver o descartar justificadamente hallazgos altos; especificar protocolo, ciclo de claves, recuperación, rotación y revocación; validar cifrado local; actualizar CON-007 y matriz; comprobar minimización real en receptor; verificar infraestructura y logs; revisar EIPD y violencia tecnológica; obtener dictamen jurídico; ejecutar pruebas sintéticas en dispositivos reales; revisar código e infraestructura y contingencia; obtener revisión humana independiente requerida por JUA-43.

**Tres decisiones prioritarias:** (1) separar recuperación de datos propios de recuperación del vínculo; (2) separar conectividad del servidor intermediario de vigencia de autorización; (3) reconsiderar qué información llega realmente al móvil de él, no solo qué muestra la interfaz.

**Conclusión:** modelo E conforme con condiciones, arquitectura no conforme para cierre definitivo en su estado actual, piloto real NO-GO. Prototipos aislados sintéticos admisibles como investigación, sujetos a las puertas de gobernanza del proyecto. Mantener JUA-43 pendiente de resolución y verificación. Si no pueden mitigarse los riesgos, considerar modelo A (educación sin datos de otra persona), tal como prevé la EIPD.

## Referencias técnicas (para contrastar criterios, no evidencias de implementación)

- RFC 6189, ZRTP: https://www.rfc-editor.org/rfc/rfc6189.html
- RFC 7748, X25519: https://www.rfc-editor.org/rfc/rfc7748.html
- RFC 5869, HKDF: https://www.rfc-editor.org/rfc/rfc5869.html
- NIST SP 800-38D, GCM: https://csrc.nist.gov/pubs/sp/800/38/d/final
- WebAuthn Level 3 (PRF, verificación): https://www.w3.org/TR/webauthn-3/
- Web Crypto API: https://www.w3.org/TR/webcrypto/
- Signal Double Ratchet: https://signal.org/docs/specifications/doubleratchet/
- RFC 9458, Oblivious HTTP: https://www.rfc-editor.org/rfc/rfc9458.html
- OWASP HTML5 Security: https://cheatsheetseries.owasp.org/cheatsheets/HTML5_Security_Cheat_Sheet.html
- RGPD, arts. 35 y 36: https://eur-lex.europa.eu/eli/reg/2016/679/oj

**Nota de edición:** versión compacta de la revisión v2, no nueva auditoría. Se eliminan gráficos interactivos, repeticiones y citas propias de la interfaz de ChatGPT; se conservan referencias por documento/apartado, identificadores, valoración, escenarios, correcciones, pruebas, limitaciones y conclusión. Las pequeñas precisiones de redacción no implican validación técnica adicional.
