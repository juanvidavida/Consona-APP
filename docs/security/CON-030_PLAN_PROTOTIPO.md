# CON-030 — Plan del prototipo técnico del modelo E

**Estado:** aprobado, 03-12-2026, con las decisiones P-1 a P-5 del apartado 7. **Fase 1 casi cerrada (03-12):** banco de dispositivos publicado y probado en un Android, un iPhone y Safari y Chrome del Mac ([resultados](../../prototipo/banco-dispositivos/resultados/README.md)). PRF funciona y es estable en las dos plataformas; Safari no guarda claves X25519, que el diseño nunca guarda. Pendiente opcional, con un segundo iPhone: la página de él, el caso dudoso de la vista de apps y PRF en otro dispositivo. **Fase 2 hecha (04-12):** núcleo del protocolo en `prototipo/protocolo/`, con 96 pruebas automáticas; adelanta PA-45 y la parte sin servidor intermediario de PA-29, previstas para la fase 3. **Fase 3 hecha (04-12):** servidor intermediario simulado, modos maliciosos y las dos apps simuladas de extremo a extremo, con 121 pruebas en total; adelanta PA-40, prevista para la fase 4. **Fase 4 hecha (04-12):** copia de seguridad, passkey en las acciones sensibles, máquina de estados, M-01 a M-06 y pruebas generativas; 182 pruebas en total y las 40 PA automáticas del plan. **Fase 5 hecha (04-12):** el [README del prototipo](../../prototipo/README.md) es la guía para la persona revisora, con el orden de lectura, las 51 PA y lo que el prototipo no hace; el paquete de JUA-64 enlaza al código.
**Incidencias:** JUA-47 (CON-030 §14, prototipo técnico) y JUA-64 (revisión de seguridad independiente y ejecución de las pruebas).
**Parte de:** la [arquitectura de la primera versión](./CON-030_ARQUITECTURA_PRIMERA_VERSION.md) (CON-030) y el [modelo de amenazas](./CON-015_MODELO_DE_AMENAZAS.md) (CON-015).
**No habilita** datos reales, servidor intermediario desplegado, emparejamiento entre personas reales ni piloto. Es la salida que la [ruta crítica](../governance/ruta-critica-modelo-e.md) permite antes de aprobar la arquitectura: código con datos sintéticos, sin servicio externo.

> El protocolo del modelo E solo existe sobre el papel. Este plan lo convierte en código público, legible y probado, para tres fines: comprobar en móviles reales lo que hoy es una suposición, ejecutar las pruebas del modelo de amenazas y que la persona revisora de JUA-64 vea código además de documentos.

## 0. Resumen

| Pieza | Qué es |
|---|---|
| Banco de dispositivos | Dos páginas estáticas, una por origen, para comprobar en iPhone y Android las passkeys, PRF, X25519, Ed25519, la instalación y el tiempo de PBKDF2. Va primero, porque su resultado puede cambiar el diseño. |
| Biblioteca del protocolo | Código JavaScript puro, sin dependencias, que funciona igual en el navegador y en Node: claves, emparejamiento, sobre, vigencia, pruebas de posesión, cierre, copia y máquina de estados. |
| Servidor intermediario simulado | El servidor intermediario de CON-030 §10 en memoria, con el esquema cerrado y modos maliciosos para las pruebas. Nunca se despliega. |
| Pruebas | Las pruebas PA de CON-015 que se pueden automatizar, una por archivo con su número, más pruebas generativas con secuencias al azar. |
| Entrega para la revisión | Un mapa que lleva de cada apartado de CON-030 y de cada PA al código y a la prueba, y las pruebas ejecutándose en cada cambio. |

## 1. Objetivos

1. **Validar en dispositivos reales** lo que CON-030 da por supuesto. Del resultado dependen decisiones abiertas:
   * si PRF funciona en una PWA instalada (D-14) y, por tanto, qué móviles pueden participar en el piloto;
   * la versión mínima del navegador para X25519 y Ed25519 (D-02);
   * la persistencia con la app instalada en iPhone (D-03);
   * si 600 000 iteraciones de PBKDF2 tardan demasiado (§7);
   * los minutos de la sesión de visualización (D-C, §6.2).
2. **Implementar el protocolo** de CON-030 §5 a §7 tal como está escrito, para encontrar lo que el papel no dice. Cada hueco encontrado vuelve a CON-030 como corrección o pregunta.
3. **Ejecutar las pruebas** del modelo de amenazas (CON-015 §8) y de la matriz de CON-007 (M-01 a M-06) y guardar su evidencia para JUA-64.

## 2. Reglas

* **Solo datos sintéticos.** Fechas inventadas, generadas por las propias pruebas. Nada de datos de una persona real, tampoco del equipo.
* **Sin servicio externo.** El servidor intermediario es simulado y corre en la memoria del proceso o en `localhost`. El banco de dispositivos son páginas estáticas que no envían nada a ningún sitio.
* **Sin dependencias nuevas de ejecución.** Solo Web Crypto nativa (D-02). Las pruebas usan `node --test`, como el motor actual.
* **Separado de la app actual.** Todo va en una carpeta `prototipo/`. No se toca `src/App.jsx` ni la compilación que se publica. Integrarlo en las apps es la puerta 3.
* **Escrito para quien lo revise.** Comentarios en castellano, nombres claros, cada módulo con el apartado de CON-030 que implementa y las PA que lo prueban. Mejor un código obvio que uno ingenioso.
* **Sin telemetría, analítica ni informes de errores remotos**, tampoco en el banco de dispositivos.
* **Una sola fuente de verdad.** Si el código y CON-030 no coinciden, se corrige uno de los dos en el mismo cambio y se anota.

## 3. Estructura del código

```
prototipo/
  README.md                  mapa para la persona revisora (apartado 6)
  protocolo/                 biblioteca pura: navegador y Node
    codificacion.js          bytes, base64url, campos de longitud fija
    claves.js                inventario de CON-030 §5.1, etiquetas HKDF
    emparejamiento.js        §5.2: compromiso, registro, código de 6 cifras, prueba de posesión, intentos
    sobre.js                 §5.3: contenido, cifrado, cadena de claves, firma, tamaño fijo
    vigencia.js              §5.3 y §6.2: fecha de vigencia y fecha más alta vista
    pruebas-posesion.js      §5.4: write_proof, read_proof, close_proof
    lector.js                §6.2: qué acepta la app de él y cuándo pasa al estado neutro
    cierre.js                §6.4: cierre pendiente y reintento
    copia.js                 §7: formato de la copia y restauración
    estados.js               máquina de estados del vínculo (CON-007 §10.3)
    resultado.js             resultado por alcance (D-12), con un estimador provisional
    webauthn.js              verificación local de aserciones y PRF (§8)
  rele-simulado/
    rele.js                  CON-030 §10: una ruta, esquema cerrado, buzones en memoria
    modos-maliciosos.js      sustituir claves, repetir u ocultar sobres, perder respuestas…
  pruebas/
    pa-01-sustitucion-tras-compromiso.test.js
    …                        una por PA automática, con su número en el nombre
    generativas.test.js      secuencias al azar con semilla fija
  banco-dispositivos/
    ella/                    página estática del primer origen
    el/                      página estática del segundo origen
```

**El estimador de `resultado.js` es provisional.** El motor auditado de la estimación (CON-032, JUA-48) aún no está portado. La seguridad del protocolo no depende de cómo se calcule la fase, solo de qué viaja y cómo. El prototipo usa un cálculo simple, marcado como tal, que produce la misma forma de resultado (fase, rótulo y cuenta atrás de 35 días). Cuando exista el motor, se sustituye sin cambiar el protocolo.

## 4. Fases

Cada fase termina con algo que se puede ver y revisar, en un PR propio.

### Fase 1. Banco de dispositivos

**Por qué primero:** si PRF no funciona en una PWA instalada en iPhone, cambia D-14 y, con ella, quién puede participar. Mejor saberlo antes de escribir el resto.

**Qué comprueba**, en cada móvil y con la página instalada y sin instalar:

| Comprobación | Decide | Prueba |
|---|---|---|
| Crear una passkey con verificación de usuario y usarla | §8 | PA-19, PA-20 |
| La extensión PRF: si existe, si da el mismo valor en cada desbloqueo y si sin desbloqueo no se descifra | D-14 | PA-39 |
| X25519, Ed25519, HKDF y AES-GCM en Web Crypto | D-02 | — |
| Modo `standalone` y `navigator.storage.persist()` | D-03 | — |
| Tiempo de PBKDF2 con 600 000 iteraciones | §7 | — |
| Qué pasa con una passkey sincronizada en otro dispositivo de la misma cuenta | §8 | PA-28 |
| Lo que muestra el selector de apps del sistema al volver | D-C | PA-19 |
| Dos orígenes distintos: ninguno lee el almacenamiento del otro | H-06 | PA-35 |
| Las cabeceras de CON-030 §9.3 bloquean scripts y conexiones ajenas | §9.3 | PA-23 |

**Entrega:** las dos páginas, una nota por plataforma y versión anotada en CON-015 (PA-39), la lista de plataformas admitidas y una propuesta para D-14 si hace falta cambiarla.

### Fase 2. Núcleo del protocolo

Emparejamiento, claves, sobre, vigencia y pruebas de posesión, con sus pruebas automáticas.

**Pruebas:** PA-01, PA-02, PA-05, PA-07, PA-08, PA-10, PA-15, PA-17, PA-18, PA-33, PA-34, PA-38, PA-46 (con el bloqueo simulado), PA-48 y PA-50.

### Fase 3. Servidor intermediario simulado y recorrido completo

El servidor intermediario de CON-030 §10 en memoria, con las dos apps simuladas hablando con él de extremo a extremo y los modos maliciosos de CON-015 §8.1.

**Pruebas:** PA-04, PA-09, PA-11, PA-12, PA-13, PA-21, PA-29, PA-31, PA-37, PA-43, PA-44, PA-45, PA-49 y PA-51.

### Fase 4. Cierre, copia, estados y pruebas generativas

Cierre pendiente, formato de la copia, máquina de estados del vínculo y verificación local de WebAuthn con aserciones sintéticas.

**Pruebas:** PA-03, PA-06, PA-20, PA-25, PA-26, PA-30 (la parte automática), PA-32, PA-40, PA-41, PA-42, PA-47 y M-01 a M-06.

**Pruebas generativas:** secuencias al azar, con semilla fija para poder repetirlas, de envíos, lecturas, cierres, cambios de alcance, restauraciones, respuestas perdidas, relojes atrasados y reinicios. En cada paso se comprueban los invariantes de CON-007 §3 y las transiciones prohibidas de CON-007 §10.3.

### Fase 5. Entrega para la revisión

* `prototipo/README.md` con el mapa del apartado 6.
* Las pruebas ejecutándose en cada PR (apartado 7, P-3).
* El paquete de la revisión de JUA-64 actualizado con el enlace al código y la forma de ejecutarlo.
* Lo que el código haya mostrado que falta o sobra en CON-030 y CON-015, corregido o como pregunta para la persona revisora.

## 5. Cobertura de las pruebas de CON-015

| Cómo | Pruebas |
|---|---|
| Automática en el prototipo | 40, repartidas en las fases 2 a 4. |
| En dispositivo real (fase 1) | 6: PA-19, PA-23, PA-27, PA-28, PA-35 y PA-39. También la parte de PA-30 y PA-46 que depende del navegador. |
| Por revisión | PA-14 (respuestas del proveedor) y PA-16 (textos de la app de él). |
| Fuera del prototipo | PA-22 (compilación reproducible de las apps publicadas) y PA-24 (vigilancia externa, que espera a que se defina en CON-030 §9.3). PA-36 está retirada. |

Las pruebas se ejecutan con `npm run test:protocolo`, sin red y en unos segundos, salvo las de dispositivo.

## 6. Cómo lo verá la persona revisora

* **El código está en el repositorio público**, en `prototipo/`, junto a los documentos que implementa.
* **Un mapa** en `prototipo/README.md`, con tres tablas:
  * cada apartado de CON-030 y el archivo que lo implementa;
  * cada PA de CON-015 y el archivo de prueba que la ejecuta, con su estado;
  * lo que el prototipo no hace, y por qué.
* **Las pruebas se pueden ejecutar** con un solo comando, y se ejecutan solas en cada cambio.
* **Las diferencias con el papel, a la vista.** Cada vez que el código obligue a precisar CON-030, el cambio va en el mismo PR y queda anotado.
* **Advertencia en el propio README:** el código y las pruebas los escribe el mismo equipo que escribió el diseño. Que las pruebas pasen no demuestra que el diseño sea seguro; por eso hace falta la revisión.

## 7. Decisiones

Todas decididas el 03-12-2026.

| # | Pregunta | Opciones | Decisión |
|---|---|---|---|
| P-1 | ¿Dónde se alojan las dos páginas del banco de dispositivos? Las passkeys exigen HTTPS y un dominio propio por origen. | Dos subdominios en el alojamiento actual (por ejemplo, `pruebas-ella.consonaapp.com` y `pruebas-el.consonaapp.com`). GitHub Pages, que no da dos orígenes distintos sin dos repositorios. | **Decidido: dos subdominios en el alojamiento actual.** Solo archivos estáticos, sin servidor intermediario ni base de datos, y sin datos de nadie. |
| P-2 | ¿En qué móviles se prueba? | Los que tengas a mano, como mínimo un iPhone y un Android recientes. Más modelos y versiones, prestados. | **Decidido: el Android del equipo y un iPhone prestado.** Un iPhone con una versión de iOS anterior, si se consigue, para fijar la versión mínima. Ver la nota de abajo. |
| P-3 | ¿Se ejecutan las pruebas en cada PR con GitHub Actions? | Sí. No: solo en local. | **Decidido: sí.** La persona revisora ve que pasan sin tener que fiarse. Solo usa datos sintéticos. |
| P-4 | ¿Cómo se sigue en Linear? | Una subincidencia de JUA-47 para el prototipo. Todo dentro de JUA-47. | **Decidido: una subincidencia de JUA-47** (JUA-65), relacionada con JUA-64, con una casilla por fase. |
| P-5 | ¿Estimador provisional o esperar al motor auditado (JUA-48)? | Provisional, marcado como tal. Portar antes CON-032. | **Decidido: provisional.** El protocolo no depende del cálculo, y esperar retrasaría la revisión. |

**Nota sobre el iPhone prestado (P-2).** En iPhone, una passkey se guarda en el llavero de iCloud de quien presta el móvil y se sincroniza con sus otros dispositivos. No lleva datos de nadie, pero queda en su cuenta. El banco de dispositivos lo explicará antes de crearla, usará un nombre que la identifique como prueba de Consona y dirá cómo borrarla al terminar (Ajustes > Contraseñas). La prueba de sincronización (PA-28) solo se hace si quien presta el móvil está de acuerdo.

## 8. Riesgos

| Riesgo | Qué se hace |
|---|---|
| PRF no funciona en una PWA instalada en iPhone. | Se sabe en la fase 1, antes del resto. Se decide entonces, con las pruebas delante, como dice D-14. |
| Web Crypto se comporta distinto en Safari, Chrome y Node. | La biblioteca se prueba en Node y, en la fase 1, en los navegadores reales. Las diferencias se anotan. |
| El código descubre huecos en CON-030. | Es uno de sus fines. Cada hueco vuelve a CON-030 en el mismo PR. |
| Que un prototipo que funciona se tome por un permiso para seguir. | Las reglas del apartado 2 y la cabecera de cada archivo lo dicen: no habilita datos reales ni integración en las apps. |
| El mismo equipo escribe el diseño, el código y las pruebas. | Se dice en el README, y la revisión independiente de JUA-64 revisa las tres cosas. |

## 9. Qué no hace

* No despliega el servidor intermediario ni ningún servicio con datos.
* No integra el protocolo en la app actual ni en una app de ella.
* No implementa el motor auditado de la estimación (JUA-48).
* No cubre la vigilancia externa del código servido ni la compilación reproducible de las apps publicadas (CON-030 §9.3).
* No sustituye la revisión de seguridad independiente, la jurídica ni la de la persona experta en violencia tecnológica.
