# Consona: qué ha cambiado desde la revisión de seguridad del 08-12-2026

**Fecha:** 29-12-2026.
**Punto de partida:** la revisión de seguridad y privacidad del 08-12, sobre el commit `f9db887`.
**Para qué sirve:** para que quien hizo aquella revisión pueda actualizarla sin leerlo todo otra vez. El detalle de cada hallazgo está en el [recuento](./CON-015_REVISION_SEGURIDAD_2026-12-08.md).

## Las tres revisiones de Consona

| Revisión | Quién | Estado |
|---|---|---|
| Técnica: seguridad y privacidad | Una persona experta, con relación personal con quien lleva el proyecto | Hecha y aplicada. Con su actualización, es la revisión técnica para el piloto (decisión del 29-12). **Este documento sirve para actualizarla** |
| Violencia de género y tecnológica | Una persona experta (identidad confidencial) | Hecha el 17-12 y aplicada. Sobre tres cambios del 28 y el 29-12 hay una revisión independiente favorable (29-12), con ajustes ya aplicados |
| Médica: contenidos y estimación | Una doctora en medicina | Aprobada con cambios, ya aplicados (28 y 29-12) |

La segunda y la tercera cambiaron cosas que la técnica no ha visto: están en el apartado 2.

## En resumen

- **Los dos hallazgos altos están tratados.** MV-01 (intermediario en el emparejamiento) está corregido y comprobado con ProVerif. US-01 (lo que él deduce de la fase) se acepta: G-09 está corregida y ella lo lee antes de compartir.
- **De los 62 hallazgos y recomendaciones, 44 están corregidos o hechos.** Quedan 4 que dependen de otras personas o de pruebas en móviles; el resto se corrigió en parte, se simplificó o se aceptó con su motivo.
- **Después se han añadido funciones que la revisión no vio** (apartado 2). Desde el 17-12 no han cambiado el emparejamiento, las claves, el sobre ni el servidor intermediario: solo el cálculo del resultado y la app de ella.
- **Todo sigue siendo un prototipo con datos sintéticos.** No hay servidor desplegado ni datos reales.

| | En la revisión (`f9db887`) | Hoy |
|---|---|---|
| Pruebas del protocolo | 205 | 363 |
| Garantías declaradas | 26 | 31 numeradas, 2 de ellas retiradas con la copia |
| Amenazas | 54 | 63 (AM-19 ya no aplica) |
| Pruebas de amenaza (PA) | 51 | 54, varias retiradas |

## 1. Lo que cambió por la revisión (09-12 al 17-12)

| Tema | Antes | Ahora | Hallazgos |
|---|---|---|---|
| Emparejamiento | Aceptaba valores nuevos después de revelar los suyos | Cada app fija lo que recibe antes de responder; un error termina la sesión; las llamadas simultáneas comparten una sola ejecución. «No coincide» borra la ranura | MV-01, G-03, G-09 |
| Invitación | Ranura larga | Código de 8 caracteres (40 bits), 10 minutos, sin enlace ni QR; el límite de intentos no se salta recargando | PD-03, MV-12 |
| Vínculos | Podían solaparse y heredar lo compartido | Uno a la vez, y cada uno empieza sin compartir nada | MV-04 a MV-06, D5 |
| Envío | Un sobre en cada apertura | Como mucho uno al día, sin hora, publicado a las 01:01. Las retiradas salen al momento | US-02, US-08, US-12 |
| Indicador de ella | Podía dar una fecha demasiado temprana | Da siempre la fecha más lejana hasta la que él puede verlo | MV-02, MV-03, G-13 |
| Servidor intermediario | Tamaños distintos, hora del cierre, métricas semanales | Peticiones de tamaño fijo, solo el día del cierre, totales del piloto y límites frente al abuso | US-06, MV-11, MV-16, MV-21 |
| Datos en el móvil de ella | Todas las fechas, papelera y copia de seguridad | Seis ciclos, sin papelera ni copia | PD-01, D3b |
| Control por la pareja | — | Registro de cambios de 90 días, salida rápida, ayuda y «borrar todo» | US-05, US-07 |
| Entrega del código | Sin protección | CSP, HSTS por fases, construcción comprobada y huellas publicadas | CE-01, CE-02 |

## 2. Lo que la revisión no vio

### Por la revisión de violencia de género y tecnológica (17-12)

- **«Dejar que caduque» (V-08, G-30).** Una segunda forma de dejar de compartir: la app de ella no envía nada más y él ve lo último hasta que caduca, 30 días como máximo. No pide passkey; reanudar, sí. Una retirada durante la pausa sale igualmente y renueva la fecha. Con «solo para mí», resuelve **US-03**.
- **Regla «solo para mí» (V-10, G-31).** Cuenta para la estimación de ella y no entra en lo que se calcula para él.
- **Aviso antes de retirar algo (V-12).** Ella ve cómo lo verá él a partir de entonces.

### Por la revisión clínica y el diseño del consentimiento (28-12)

- **Sin estimación pasada la ventana prevista.** Si no hay una fecha nueva, a él no le llegan fase, cuenta atrás ni regla prevista. Antes veía fases de ciclos supuestos. Que la estimación se detenga le sigue diciendo que algo ha cambiado. El texto es neutro: «La estimación no está disponible en este momento. Puedes consultar la información general sobre el ciclo.»
- **Una sola regla prevista en el calendario.** Antes, hasta tres.
- **Duraciones habituales: un dato nuevo de ella.** Puede indicar cuánto suelen durar su ciclo y su regla. Pide passkey, se queda en su móvil y se borra con «borrar todo». **Él puede deducirlo** del resultado: ningún campo lo nombra, pero la fase y la cuenta atrás cambian y, si ella comparte el calendario, una regla sin duración apuntada lleva la habitual, marcada como referencia, en lugar de 5 días.
- **Ayuda en la app de él**, con el 112, el 024 y el 016: contenido fijo, igual para todos, que no dice nada de ella; abrirla no usa la red ni se registra (CON-013, V-13).

### Demostraciones (18-12 al 29-12)

Hay una demostración de cada app sobre el código del prototipo. Desde la suya, ella puede leer todo el contenido educativo que lee él; no usa sus datos ni pide desbloquear. Los enlaces a las fuentes abren webs externas y quedan en el historial del navegador, que puede sincronizarse con otros dispositivos; se avisa antes.

## 3. Lo que sigue pendiente

| Qué | De quién depende |
|---|---|
| Que el proveedor no registre cuerpos de petición (US-09, aceptado con esa condición; PA-14) | Respuesta del alojamiento |
| Pruebas en móviles: passkey y PRF tras actualizar o restaurar, y salida rápida (G-08, parte de US-07) | Banco de dispositivos |
| Documentos de protección de datos y hoja informativa de las entrevistas (PD-02, PD-07) | Dictamen jurídico |
| Encargados y transferencias en la política de privacidad (PD-05) | Publicación de la web completa |
| Actualización de la revisión técnica (apartado 4) | Quien hizo la del 08-12 |

Los riesgos aceptados y lo que queda fuera del piloto están en el [apartado 4 del recuento](./CON-015_REVISION_SEGURIDAD_2026-12-08.md#4-lo-que-queda-fuera-con-su-motivo).

## 4. Lo que se pide para actualizar la revisión

1. **MV-01 y US-01:** ¿los das por resueltos tal como están?
2. **«Dejar que caduque» y «solo para mí»:** ¿ves algún caso en que salga algo que ella no espera, o en que él note más de lo que decimos?
3. **Duraciones habituales:** ¿basta con decirle a ella que él puede deducirlas, o lo cambiarías?
4. **El dictamen del 08-12 era «todavía no apto para datos reales».** ¿Cambia? Tu revisión es la que usará el proyecto como revisión técnica para el piloto: ¿estás de acuerdo? ¿Qué falta, a tu juicio, para un piloto pequeño con datos reales?

## 5. Dónde mirar

| Qué | Dónde |
|---|---|
| Emparejamiento corregido | [`emparejamiento.js`](../../prototipo/protocolo/emparejamiento.js), [`sesion-emparejamiento.js`](../../prototipo/apps-simuladas/sesion-emparejamiento.js) y el [modelo ProVerif](./proverif/README.md) |
| Lo que se calcula para él | [`resultado.js`](../../prototipo/protocolo/resultado.js) |
| Pausa, «solo para mí» y duraciones | [`app-ella.js`](../../prototipo/apps-simuladas/app-ella.js); pruebas [`v-08`](../../prototipo/pruebas/v-08-dejar-que-caduque.test.js), [`v-10`](../../prototipo/pruebas/v-10-solo-para-mi.test.js) y [`duraciones-habituales`](../../prototipo/pruebas/duraciones-habituales.test.js) |
| Envío diario | [`publicacion.js`](../../prototipo/rele-simulado/publicacion.js) y [`us-02-08-12`](../../prototipo/pruebas/us-02-08-12-envio-diario.test.js) |
| Qué se afirma y con qué límites | [Garantías declaradas](./CON-030_GARANTIAS_DECLARADAS.md) |

Para ver todo el cambio en el código: `git diff f9db887 -- prototipo/protocolo prototipo/rele-simulado prototipo/apps-simuladas`. Las pruebas se ejecutan con `npm ci` y `npm run test:protocolo` (Node 24 o posterior).
