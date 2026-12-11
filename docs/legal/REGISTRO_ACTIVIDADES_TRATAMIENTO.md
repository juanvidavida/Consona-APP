# Registro de actividades de tratamiento de Consona

**Artículo 30 del RGPD.** Versión del 11-12-2026. Recoge los tratamientos que existen hoy, todos de la página de presentación consonaapp.com. Los de la app (modelo E) se añadirán antes del piloto, con su política de privacidad y su consentimiento (JUA-28). Este registro se actualiza cada vez que cambie un tratamiento, un proveedor o un plazo.

**Origen:** revisión de seguridad y protección de datos del 08-12-2026, PD-02, que pedía tener ya el registro de la lista de aviso. Lo que aquí se dice coincide con la [política de privacidad de la landing](../../landing/privacidad.html) y con el código de [`landing-servidor/`](../../landing-servidor/README.md).

## Responsable del tratamiento

| | |
|---|---|
| Responsable | Juan Vidaechea, persona física |
| Contacto | hola@consonaapp.com |
| Delegado de protección de datos | No hay. No es obligatorio: no hay tratamiento a gran escala ni seguimiento sistemático (art. 37). |
| Representante en la Unión | No aplica: el responsable está en España. |

## Resumen

| # | Actividad | Base jurídica | Plazo |
|---|---|---|---|
| T-01 | Lista de aviso del piloto | Consentimiento (art. 6.1.a) | Hasta el aviso de apertura o la baja |
| T-02 | Correo de contacto | Consentimiento (art. 6.1.a), al escribirnos | Lo necesario para responder |
| T-03 | Seguridad de la web: registros del servidor y límite de envíos | Interés legítimo (art. 6.1.f) | 48 horas los registros; 24 horas la huella de la IP |

## T-01. Lista de aviso del piloto

| Campo | Contenido |
|---|---|
| Finalidad | Enviar un único aviso cuando abra el piloto de Consona. Sin publicidad ni otros envíos. |
| Base jurídica | Consentimiento (art. 6.1.a), con una casilla en el formulario que enlaza a la política de privacidad. La persona confirma además que tiene 18 años o más. Se retira con el formulario de baja o escribiendo a hola@consonaapp.com. |
| Personas afectadas | Quienes se apuntan en el formulario de consonaapp.com, sobre todo hombres que quieren acompañar a su pareja. |
| Datos | Dirección de correo, idioma de la página (es, ca o en) y fecha y hora del alta (UTC). No se pide el nombre. No son datos de salud, aunque apuntarse deja ver interés por una app sobre el ciclo menstrual. |
| Origen de los datos | La propia persona, en el formulario. Puede apuntarse un correo ajeno: el formulario no comprueba que sea de quien lo escribe. Es un **riesgo aceptado** (decidido el 11-12-2026, CE-03): el alta en el piloto será consciente y voluntaria, y la política explica cómo borrar un correo apuntado sin permiso. |
| Destinatarios | Ninguno. No se ceden datos. Los encargados del tratamiento figuran abajo. |
| Encargados | IONOS SE (alojamiento y base de datos); Namecheap, Inc., con su servicio Private Email (envío del aviso desde hola@consonaapp.com). |
| Transferencias internacionales | Namecheap puede tratar los datos en Estados Unidos, con las cláusulas contractuales tipo de la Comisión Europea de su acuerdo de tratamiento. |
| Plazo de supresión | Hasta enviar el aviso de apertura del piloto o hasta la baja, lo que ocurra antes. La baja borra el correo al momento. |
| Medidas de seguridad | Ver el apartado común. Además: la respuesta del formulario es la misma esté o no el correo apuntado, para que nadie pueda saber quién está en la lista. |

## T-02. Correo de contacto

| Campo | Contenido |
|---|---|
| Finalidad | Responder a lo que nos escriban a hola@consonaapp.com. |
| Base jurídica | Consentimiento (art. 6.1.a): la persona escribe por iniciativa propia. |
| Personas afectadas | Quienes escriben al buzón. |
| Datos | Dirección de correo y contenido del mensaje. No se piden datos de salud, pero alguien puede contarlos por iniciativa propia: se tratan solo para responder. |
| Destinatarios | Ninguno. |
| Encargados | Namecheap, Inc. (Private Email). |
| Transferencias internacionales | Estados Unidos, con las cláusulas contractuales tipo (como en T-01). |
| Plazo de supresión | Lo necesario para responder y atender lo que se pida. |
| Medidas de seguridad | Ver el apartado común. |

## T-03. Seguridad de la web: registros del servidor y límite de envíos

| Campo | Contenido |
|---|---|
| Finalidad | Mantener la web en funcionamiento y protegerla de abusos y ataques: registros de acceso del servidor y límite de 5 envíos por hora en los formularios de alta y de baja. |
| Base jurídica | Interés legítimo en la seguridad de la web (art. 6.1.f). La persona puede oponerse escribiendo a hola@consonaapp.com. |
| Personas afectadas | Quienes visitan la web o envían los formularios. |
| Datos | Registros del servidor: dirección IP, página pedida, fecha y hora y datos técnicos del navegador. Límite de envíos: una huella de la IP, HMAC-SHA-256 con un secreto del servidor, nunca la IP en claro; en IPv6, la huella del bloque /64. |
| Destinatarios | Ninguno. |
| Encargados | IONOS SE. |
| Transferencias internacionales | Ninguna conocida. Pendiente de que IONOS confirme si Imunify, su protección frente a ataques, envía datos fuera del EEE (ver «Pendiente»). |
| Plazo de supresión | Registros del servidor: 48 horas como máximo (rotación diaria con un solo archivo, desde el 01-12-2026). Huella de la IP: 24 horas. |
| Medidas de seguridad | Ver el apartado común. No se usan para analizar las visitas. |

## Medidas de seguridad comunes (art. 32)

* **Minimización:** sin nombre, sin cookies, sin analítica, sin JavaScript y sin recursos de terceros en la web.
* **Cifrado en tránsito:** HTTPS con redirección obligatoria y HSTS de un año.
* **Cabeceras de seguridad** versionadas en el repositorio y comprobadas en el sitio real: política de seguridad de contenido, prohibición de mostrar la web dentro de otra página y otras (CE-02).
* **Separación:** la lógica y la configuración, con la contraseña de la base de datos y el secreto de la huella, están fuera de la carpeta pública. La configuración no está en el repositorio.
* **Base de datos** con un usuario propio que solo accede a ella.
* **Contra abusos:** límite de envíos por IP o bloque /64, un campo trampa contra robots y respuestas que no revelan si un correo está en la lista.
* **Acceso:** solo el responsable accede al alojamiento, a la base de datos y al buzón. Contraseñas generadas y guardadas en un gestor de contraseñas, y verificación en dos pasos en las cuentas del alojamiento (IONOS), del dominio y del correo (Namecheap) y del repositorio (GitHub).
* **Código público y revisado:** el código de la web está en el repositorio y pasa pruebas automáticas en cada cambio.

## Pendiente

* **IONOS:** confirmar dónde están los servidores y las copias de seguridad, cuánto duran sus copias de la base de datos, si guarda registros propios y si Imunify envía datos fuera del EEE. Con la respuesta se completan T-01 y T-03.
* **Actividades de la app (modelo E):** añadirlas antes del piloto: los datos de ella, el vínculo y lo que recibe él, el servidor intermediario y las métricas agregadas. Las describen [CON-030](../security/CON-030_ARQUITECTURA_PRIMERA_VERSION.md) y la [EIPD](../security/CON-013_EIPD.md).
