# CON-015 — Revisión de seguridad y privacidad del 08-12-2026: qué se hizo con cada hallazgo

**Fecha:** 17-12-2026; actualizado el 29-12-2026: US-03 y G-13, ya hechos, y la decisión sobre G-10. Lo que ha cambiado desde la revisión, en la [actualización del 29-12](./CON-015_ACTUALIZACION_REVISION_2026-12-29.md).
**Incidencia:** JUA-64 (preparación de la revisión independiente).
**Quién la hizo:** una persona experta en seguridad que tiene **relación personal con quien lleva el proyecto**; por eso no se presenta como revisión independiente. **Decisión de producto del 29-12-2026:** esta revisión, actualizada con los cambios posteriores, es la revisión técnica que se exige para el piloto. No se encarga otra; el [encargo](./JUA-64_ENCARGO_REVISION_INDEPENDIENTE.md) que se había preparado queda en reserva.
**Sobre qué:** el commit `f9db887` (08-12-2026): la arquitectura (CON-030), las garantías, el modelo de amenazas (CON-015), el prototipo técnico, la landing y los documentos de protección de datos.

Este documento resume los hallazgos con palabras del proyecto y dice qué se hizo con cada uno. El informe original, sus pruebas de concepto y el inventario de trabajo se guardan fuera del repositorio. Se publica ahora porque ya no queda ningún hallazgo sin corregir o sin decisión que pueda poner en riesgo a nadie.

## 1. Resumen

**Dictamen de la revisión:** todavía no apto para datos reales. Dos hallazgos altos:

- **MV-01:** tras un error, o con dos llamadas simultáneas, la sesión de emparejamiento aceptaba valores nuevos después de haber revelado los suyos, y un servidor intermediario malicioso podía ponerse en medio con el mismo código de 6 cifras en las dos apps.
- **US-01:** compartir solo la fase dejaba deducir la fecha de la última regla, la duración del ciclo y un posible retraso, en contra de la garantía G-09.

**Antes de cambiar nada (09-12)**, el proyecto reprodujo los dos en copias fuera del repositorio: el ataque de MV-01 funcionaba y la corrección propuesta lo cerraba. Los modelos ProVerif que acompañaban la revisión necesitaron dos ajustes para dar resultado. El modelo del código corregido está en [`proverif/`](./proverif/README.md).

**Cómo se trató:** un elemento por vez, cada uno con su propio cambio, una prueba nueva que falla con el código anterior cuando había código, y los documentos en el mismo PR (#36 a #93, del 09-12 al 17-12). Las decisiones de producto las tomó quien lleva el proyecto.

**Resultado:**

| | N.º | Cuáles |
|---|---|---|
| Corregidos o hechos | 44 | MV-01 a MV-08, MV-11 a MV-14, MV-16, MV-18, MV-19, MV-21; US-02, US-03, US-05 a US-08, US-12; CE-01, CE-02, CE-04, CE-06; PD-01, PD-03, PD-04, PD-06, PD-08; G-01 a G-07, G-09, G-11 a G-14 |
| Corregidos en parte, con el resto fuera por un motivo | 3 | MV-17, MV-22, CE-03 |
| Simplificados: desaparecen al quitar la función | 2 | MV-20, US-10 |
| Documentados o aceptados, con su motivo | 9 | MV-09, MV-10, MV-15, US-01, US-04, US-09, US-11, CE-05, G-10 |
| Pendientes de otras personas | 4 | PD-02, PD-05, PD-07, G-08 |
| **Total** | **62** | 22 MV, 12 US, 6 CE, 8 PD y 14 G |

Además, la revisión planteaba cinco decisiones de producto (D1 a D5), y del contraste con otras apps de pareja salieron tres ideas (N-01 a N-03).

**Cifras del prototipo:** de 205 pruebas a **296**; garantías declaradas, de 26 a **29**; amenazas, de 54 a **63** (AM-19 desaparece); pruebas de amenaza, de 51 a **52** (al 17-12, antes de la revisión de violencia).

## 2. Decisiones de producto

| # | Qué se planteaba | Decisión | PR |
|---|---|---|---|
| D1 | Emparejar solo en persona, con un QR | **No.** Se mantiene el código de 6 cifras, corregido (MV-01), y la app recomienda emparejar juntos, con los dos móviles delante. El QR queda fuera del piloto: obliga a rehacer el protocolo, a añadir una librería y a escanear dentro de una PWA en iPhone. | #36, #78 |
| D2 | Compartir lo mínimo con él | **Parte 1:** como mucho un sobre al día, con la fecha sin hora, publicado a las 01:01; las retiradas, al momento (US-02, US-08, US-12). **Parte 2:** lo que recibe él se mantiene, porque reducirlo solo le quita precisión, y se le dice a ella junto a cada alcance lo que él puede deducir (US-01). | #90, #91 |
| D3a | Métricas semanales | **Solo totales de todo el piloto**, con consentimiento, sin umbral y nada sobre aperturas. | #56 |
| D3b | Copia de seguridad | **Fuera del piloto.** Si ella pierde el móvil, vuelve a apuntar su última regla y emparejan de nuevo. | #60 |
| D4 | Una sola categoría que compartir | **Se mantienen las categorías separadas**, con un registro de cambios para ella. La franja de edad y las variables quedan fuera. | #64, #92 |
| D5 | Un vínculo a la vez | **Sí.** No se empareja de nuevo hasta que el cierre anterior llega al servidor intermediario. | #40 |

## 3. Hallazgos, uno por uno

### Protocolo y prototipo (MV)

| # | Gravedad | Hallazgo | Qué se hizo | PR |
|---|---|---|---|---|
| MV-01 | Alta | Tras un error o con dos llamadas a la vez, la sesión de emparejamiento acepta valores nuevos después de revelar los suyos: ataque de intermediario completo. | Corregido: cada app fija lo que recibe antes de enviar lo que depende de ello; un error tras enviar termina la sesión; los reintentos reenvían los mismos bytes; las llamadas simultáneas comparten una sola ejecución. Modelo formal en ProVerif. | #36, #89 |
| MV-02 | Media | Al aceptarse el cierre, el indicador de ella pierde la fecha hasta la que él puede verlo. | Corregido. | #37 |
| MV-03 | Media | Si se pierde la respuesta a un envío, el indicador se queda corto. | Corregido: el indicador da siempre la fecha más lejana que él puede ver. | #38 |
| MV-04 | Media | Emparejar con un cierre pendiente borra la fecha del vínculo anterior. | Corregido con D5: un vínculo a la vez. | #40 |
| MV-05 | Baja | Una respuesta tardía del vínculo anterior detiene el nuevo. | Corregido. | #43 |
| MV-06 | Media | Un vínculo nuevo hereda lo que se compartía con el anterior. | Corregido: un vínculo nuevo empieza sin compartir nada. | #44 |
| MV-07 | Baja | Las lecturas de él mantienen vivo el buzón sin límite. | Corregido: solo los envíos de ella cuentan como actividad. | #45 |
| MV-08 | Media | Las pruebas no detectan que se quiten protecciones clave. | Corregido: pruebas nuevas que fallan con cada mutación. Fuera: mutaciones en CI. | #46 |
| MV-09 | Baja | La confidencialidad hacia delante solo cubre los sobres que él ya aceptó. | Documentado en G-10. Una cadena que avance con el tiempo queda fuera del piloto. | #47 |
| MV-10 | Info | La prueba de posesión final no protege frente al servidor intermediario. | Documentado en G-04: confirma las claves; lo que protege es el código comparado. | #48 |
| MV-11 | Baja | El servidor intermediario guarda la hora exacta del cierre. | Corregido: solo el día. | #50 |
| MV-12 | Baja | El límite de intentos se salta recargando; un tercero puede gastarlo. | Corregido lo primero. Lo segundo se acepta: no se distingue de un ataque en medio (G-02). | #51 |
| MV-13 | Baja | Campos con nombres heredados (`__proto__`…) hacen fallar al servidor intermediario. | Corregido. | #52 |
| MV-14 | Baja | Dejar de compartir durante un emparejamiento deja un buzón huérfano. | Corregido. | #53 |
| MV-15 | Info | Un reloj de él adelantado o 10 000 sobres sin leer bloquean el vínculo. | Documentado (CON-030 §6.2, G-13) y con pruebas que fijan el comportamiento. | #55 |
| MV-16 | Info | El umbral de las métricas deja ver semanas con pocas parejas. | Corregido con D3a. | #56 |
| MV-17 | Info | Varias mejoras sin fallo demostrado. | Corregida una: una respuesta ilegible cuenta como fallo de red. Las demás, fuera: son informativas. | #57 |
| MV-18 | Baja | Dos `crear_buzon` a la vez reabren un buzón cerrado. | Corregido. | #58 |
| MV-19 | Baja | Una operación que no es texto se ejecuta. | Corregido. | #59 |
| MV-20 | Baja | Una copia manipulada cuesta mucho cálculo antes de rechazarse. | Desaparece con D3b. | #60 |
| MV-21 | Baja | Sin límite de emparejamientos abiertos ni de tamaño de petición. | Corregido: límites concretos en CON-030 §10.1. | #61 |
| MV-22 | Info | Codificación no canónica, firmas maleables y reloj no numérico. | Corregido el reloj no numérico. Lo demás, fuera: sin fallo demostrado. | #62 |

### Seguridad de ella y uso indebido (US)

| # | Gravedad | Hallazgo | Qué se hizo | PR |
|---|---|---|---|---|
| US-01 | Alta | Compartir la fase deja deducir la última regla, la duración del ciclo y un posible retraso. | Aceptado y dicho: G-09 corregida, y ella ve junto a cada alcance lo que él puede deducir (CON-030 §2.1). Lo valida la persona experta de JUA-44. | #91 |
| US-02 | Media | Él sabe cuándo y cuántas veces abre ella la app. | Corregido: un sobre al día, publicado a las 01:01 (G-29). Él sigue viendo qué días. | #90 |
| US-03 | Media | No hay forma discreta de dejar de compartir ni de usar la app solo para ella. | Corregido (17-12), con lo que decidió la persona experta: «dejar que caduque» (V-08, G-30) y regla «solo para mí» (V-10, G-31). | #91, #99, #100 |
| US-04 | Media | Retirar una categoría se nota. | Aceptado como inherente: ocultarlo exigiría enseñarle datos que ella ya no comparte (CON-013, V-08). | #94 |
| US-05 | Media | La app de ella no registra emparejamientos ni cambios, y el indicador no dice desde cuándo. | Corregido: registro de 90 días y fecha por alcance. | #64 |
| US-06 | Media | El tamaño de las peticiones delata la operación, y el dominio, el papel. | Corregido: peticiones de tamaño fijo y dominio neutro. | #63 |
| US-07 | Media | Faltan salida rápida, ayuda y «borrar todo». | Corregido (G-27, G-28). Falta comprobarlo en dispositivo. | #65 |
| US-08 | Baja | El número del sobre y los registros del proveedor dan las aperturas por día. | Corregido frente a él. El servidor intermediario y el proveedor ven qué días, no cuántas veces. | #90 |
| US-09 | Baja | El secreto de lectura viaja igual en cada consulta. | Documentado: nada debe registrar cuerpos de petición (CON-030 §10.1). Si el proveedor no lo asegura, se cambia de proveedor o se pasa a una lectura por desafío. Espera su respuesta. | #66 |
| US-10 | Baja | La copia empieza con una marca en claro. | Desaparece con D3b. | #60 |
| US-11 | Info | El servidor intermediario sabe qué IP es la de ella. | Documentado: inherente al diseño; no se guarda. | #67 |
| US-12 | Info | Abrir la app para dejar de compartir envía antes un sobre. | Corregido: el cierre borra el sobre pendiente, y a él no le llega. | #90 |

### Código y entrega de la aplicación (CE)

| # | Gravedad | Hallazgo | Qué se hizo | PR |
|---|---|---|---|---|
| CE-01 | Media | Sin protección de la entrega del código. | Corregido: CSP y cabeceras desde una sola fuente, construcción comprobada en CI y huellas publicadas. Fuera: un verificador externo a la app. | #68 |
| CE-02 | Baja | La landing no envía HSTS ni `frame-ancestors`. | Corregido; HSTS por fases. | #69 |
| CE-03 | Baja | Lista de espera sin doble confirmación; límite por IPv6 completa. | Corregido el límite (por /64). La doble confirmación se acepta como riesgo: el alta en el piloto es consciente. | #70 |
| CE-04 | Baja | Avisos de `npm audit` en las herramientas. | Corregido, con auditoría en CI. | #71 |
| CE-05 | Info | Una versión nueva se instala sin aviso, y una dirigida se borra igual. | Documentado (CON-030 §9.2) y en el consentimiento. | #72 |
| CE-06 | Info | La interfaz decía que los datos de ciclo no se envían a ningún servidor. | Corregido el texto. | #73 |

### Protección de datos (PD)

| # | Gravedad | Hallazgo | Qué se hizo | PR |
|---|---|---|---|---|
| PD-01 | Media | El móvil de ella guarda todas las fechas, sin límite. | Corregido: guarda 6 ciclos y borrar es borrar, sin papelera. | #74 |
| PD-02 | Media | Faltan documentos para el piloto (política, consentimiento, registro, contratos, derechos). | En parte: el registro de actividades de la landing existe, fuera del repositorio. El resto es condición previa del piloto y espera al dictamen jurídico (JUA-22). | #76, #82 |
| PD-03 | Media | El consentimiento puede no ser libre con una pareja que controla. | Corregido en lo que toca al diseño: recomendación de emparejar juntos, código de invitación corto y sin enlace. Lo valida la persona experta. | #78, #79 |
| PD-04 | Media | Una versión anterior, hecha con una herramienta externa, guardaba datos en un servidor ajeno. | Comprobado: no tenía usuarios ni datos reales, y se ha borrado. | — |
| PD-05 | Baja | Faltan encargados y transferencias en la política de privacidad. | Decidido: va en la política de la web completa, al publicarla. | — |
| PD-06 | Baja | Las maquetas de revisión cargan recursos de terceros. | Corregido: fuentes del sistema. | #77 |
| PD-07 | Baja | Las entrevistas no tienen hoja informativa, consentimiento ni plazo. | Decidido: conversaciones y cuestionarios, sin grabar; paquete preparado fuera del repositorio. Falta elegir la herramienta de cuestionarios. | #81 |
| PD-08 | Info | El repositorio no dice cómo comunicar una vulnerabilidad. | Corregido: `SECURITY.md` y comunicación privada de vulnerabilidades en GitHub. | #80 |

### Valoración general y otras recomendaciones (G)

| # | Recomendación | Qué se hizo | PR |
|---|---|---|---|
| G-01 | Explicar frente a quién protege el cifrado. | Hecho: frente al servidor, no frente a él. | #88 |
| G-02 | Valorar un modelo más sencillo. | Aplicado en D1 a D5. | — |
| G-03 | Análisis formal del emparejamiento. | Hecho: modelo ProVerif del código corregido, tres consultas verdaderas. | #89 |
| G-04 | Documentos desactualizados. | Corregidos. | #49, #83 |
| G-05 | Garantías mal descritas (G-04, G-09, G-10). | Corregidas. | #47, #48, #91 |
| G-06 | Amenazas que faltaban. | Añadidas: AM-56 a AM-63. | #85 |
| G-07 | Postcuántico. | Comprobado el TLS del alojamiento; el paso a un emparejamiento postcuántico queda escrito para cuando Web Crypto lo permita. | #86 |
| G-08 | Pruebas en dispositivo de la passkey y de PRF. | **Pendiente** del banco de dispositivos (JUA-65). | — |
| G-09 | «No coincide» no borraba la ranura en el servidor intermediario. | Corregido: `pair_cancel`. | #84 |
| G-10 | Revisión independiente. | **No se encarga para el piloto** (decisión de producto del 29-12): basta la revisión del 08-12, actualizada. | — |
| G-11 | No publicar MV-01 ni US-01 hasta corregirlos. | Cumplido. | — |
| G-12 | Avisar de los ajustes a los modelos ProVerif. | Hecho. | — |
| G-13 | Un texto de la app de ella decía «lo ve hasta» en el caso de error. | Corregido (28-12), tras la revisión clínica: «puede verlo como máximo hasta». | #120 |
| G-14 | El término «relé». | Corregido: «servidor intermediario». | #39 |

## 4. Lo que queda fuera, con su motivo

- **Fuera del piloto:** el emparejamiento por QR (D1), la copia de seguridad (D3b), la franja de edad y las variables (D4), una cadena de claves que avance con el tiempo (MV-09), las mutaciones en CI (MV-08), el verificador externo del código servido (CE-01) y el emparejamiento postcuántico hasta que Web Crypto lo permita (G-07).
- **Informativas sin fallo demostrado:** el resto de MV-17 y MV-22.
- **Riesgos aceptados:** que un tercero gaste intentos de emparejamiento (MV-12), la lista de espera sin doble confirmación (CE-03), lo que él puede deducir de lo que ella comparte (US-01), que se note retirar una categoría (US-04), que el servidor intermediario vea la IP de ella y qué días abre la app (US-08, US-11).

## 5. Pendiente de otras personas

| Quién | Qué |
|---|---|
| Persona experta en violencia (JUA-44) | Las condiciones de uso (N-02). US-03, US-01 y D-15 los trató en su revisión del 17-12. |
| Banco de dispositivos (JUA-65) | G-08 y la salida rápida de US-07. |
| Dictamen jurídico (JUA-22) | PD-02 y PD-07. |
| Proveedor del alojamiento | US-09 (que nada registre cuerpos de petición) y PA-14. |
| Quien hizo esta revisión | Actualizarla con lo que cambió después ([resumen del 29-12](./CON-015_ACTUALIZACION_REVISION_2026-12-29.md)). |

## 6. Ideas que no venían de la revisión

Del contraste con otras apps de pareja (09-12) y de las decisiones de D2:

| # | Idea | Qué se hizo | PR |
|---|---|---|---|
| N-01 | Que ella vea, antes de compartir, exactamente lo que le llegará a él. | Hecho: la vista previa usa la misma función que el envío. | #87 |
| N-02 | Prohibir de forma expresa los usos coercitivos en las condiciones de uso. | Condición previa del piloto; se redacta con la persona experta. | #82 |
| N-03 | Registrar sin compartir: una regla «solo para mí» o una pausa. | Hecho las dos cosas (17-12): V-10 y V-08. | #91, #99, #100 |
