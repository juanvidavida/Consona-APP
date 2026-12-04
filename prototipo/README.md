# Prototipo técnico del protocolo del modelo E

Código del protocolo que describe [CON-030](../docs/security/CON-030_ARQUITECTURA_PRIMERA_VERSION.md), con las pruebas del [modelo de amenazas](../docs/security/CON-015_MODELO_DE_AMENAZAS.md) (CON-015). Sigue el [plan del prototipo](../docs/security/CON-030_PLAN_PROTOTIPO.md). Seguimiento en JUA-65.

> **Prototipo con datos sintéticos.** No habilita datos reales, relé desplegado ni piloto. No está integrado en las apps de Consona, y no se integra hasta la puerta 3 de la [ruta crítica](../docs/governance/ruta-critica-modelo-e.md).

> **Para quien revise.** El diseño, el código y las pruebas los escribe el mismo equipo. Que las pruebas pasen no demuestra que el diseño sea seguro: muestra que el código hace lo que el diseño dice. Por eso hace falta la revisión independiente (JUA-64).

## Estado

| Fase | Qué | Estado |
|---|---|---|
| 1 | [Banco de dispositivos](./banco-dispositivos/README.md) y verificación local de passkeys | Probado el 03-12 en Android, iPhone y Mac ([resultados](./banco-dispositivos/resultados/README.md)); pendiente opcional con un segundo iPhone |
| 2 | Núcleo del protocolo: emparejamiento, claves, sobre, vigencia, pruebas de posesión | Hecho el 04-12: 96 pruebas automáticas |
| 3 | Relé simulado y recorrido completo | Hecho el 04-12: 121 pruebas automáticas en total |
| 4 | Cierre, copia, estados y pruebas generativas | Hecho el 04-12: 182 pruebas automáticas en total |
| 5 | Entrega para la revisión | Pendiente |

## Ejecutar las pruebas

```
npm ci
npm run test:protocolo
```

Sin red ni datos externos. Se ejecutan también en cada PR (`.github/workflows/pruebas.yml`).

## Del diseño al código

| CON-030 | Archivo | Pruebas |
|---|---|---|
| §5.1 Inventario y derivación de claves (HKDF con etiqueta por uso) | [`protocolo/claves.js`](./protocolo/claves.js) | [`claves.test.js`](./pruebas/claves.test.js) |
| §5.2 Emparejamiento: registro, compromiso, código de 6 cifras, prueba de posesión, límite de intentos | [`protocolo/emparejamiento.js`](./protocolo/emparejamiento.js) | [`emparejamiento.test.js`](./pruebas/emparejamiento.test.js), PA-01, PA-02, PA-38, PA-50 |
| §5.3 Sobre: formato fijo, cifrado, firma, cadena de claves, número | [`protocolo/sobre.js`](./protocolo/sobre.js) | PA-07, PA-08, PA-10, PA-46, PA-50 |
| §5.3, §6.2 Vigencia de 30 días y fecha más alta vista (D-11, H-03) | [`protocolo/vigencia.js`](./protocolo/vigencia.js) | [`vigencia-y-posesion.test.js`](./pruebas/vigencia-y-posesion.test.js), PA-29, PA-33 |
| §6.2 Qué acepta la app de él y cuándo pasa al estado neutro | [`protocolo/lector.js`](./protocolo/lector.js) | PA-05, PA-29, PA-33, PA-34, PA-45, PA-50 |
| §5.3 Emisión de sobres de uno en uno entre pestañas | [`protocolo/bloqueo.js`](./protocolo/bloqueo.js) y `EmisorSobres` en `sobre.js` | PA-46 |
| §5.4 Pruebas de posesión ante el relé | [`protocolo/pruebas-posesion.js`](./protocolo/pruebas-posesion.js) | [`vigencia-y-posesion.test.js`](./pruebas/vigencia-y-posesion.test.js), PA-07 |
| §5.3 y D-12 Resultado de cada alcance, calculado en el móvil de ella | [`protocolo/resultado.js`](./protocolo/resultado.js) (estimador provisional, P-5) | PA-15, PA-17, PA-18, PA-48 |
| §8 Verificación local de cada aserción (X-08) | [`protocolo/webauthn.js`](./protocolo/webauthn.js) · `verificarAsercion` | [`webauthn.test.js`](./pruebas/webauthn.test.js) (parte automática de PA-20) |
| §4.2 y D-14 Clave en reposo derivada de PRF | [`protocolo/webauthn.js`](./protocolo/webauthn.js) · `derivarClaveReposo` | [`webauthn.test.js`](./pruebas/webauthn.test.js); en dispositivo, PA-39 |
| Codificación de bytes | [`protocolo/codificacion.js`](./protocolo/codificacion.js) | Cubierta por las anteriores |
| §10.1 Esquema cerrado de `POST /v1/coordination` y respuestas de tamaño fijo (H-09) | [`rele-simulado/esquema.js`](./rele-simulado/esquema.js) | PA-37 |
| §10 Relé: ranuras, buzones, cierre, inactividad y métricas (D-06, D-09) | [`rele-simulado/rele.js`](./rele-simulado/rele.js) | PA-04, PA-11, PA-12, PA-13, PA-51 |
| CON-015 §8.1 Relé malicioso: inaccesible, respuestas perdidas, `not_available`, sobre repetido, cierre oculto | [`rele-simulado/modos-maliciosos.js`](./rele-simulado/modos-maliciosos.js) | PA-09, PA-29, PA-43, PA-44 |
| §5.2 Emparejamiento a través del relé | [`apps-simuladas/sesion-emparejamiento.js`](./apps-simuladas/sesion-emparejamiento.js) | [`recorrido-completo.test.js`](./pruebas/recorrido-completo.test.js), PA-21 |
| §2.2, §6.1, §6.4 App de ella: envío, indicador, cierre pendiente (D-11, D-15, X-01) | [`apps-simuladas/app-ella.js`](./apps-simuladas/app-ella.js) | PA-40, PA-43, PA-49 |
| §6.2, §6.4 App de él: lectura, estado neutro, borrado, cierre, sesión de visualización (D-C, X-15) | [`apps-simuladas/app-el.js`](./apps-simuladas/app-el.js) | PA-09, PA-29, PA-30, PA-31, PA-44, PA-49 |
| §7 Copia de seguridad: código de 128 bits, cabecera autenticada, solo datos propios (D-10, X-20) | [`protocolo/copia.js`](./protocolo/copia.js) | PA-06, PA-26, PA-32, PA-41, PA-42 |
| §8 Passkey antes de cada acción sensible; dejar de compartir sin ella (D-15) | [`apps-simuladas/desbloqueo.js`](./apps-simuladas/desbloqueo.js) | PA-03, PA-20, PA-30 |
| CON-007 §10.3 Máquina de estados del vínculo | [`protocolo/estados.js`](./protocolo/estados.js) | [`estados.test.js`](./pruebas/estados.test.js) y las generativas |
| §5.2 Un emparejamiento nuevo cierra el vínculo anterior (D-10) | `completarVinculo` en las dos apps | PA-25, PA-47 |
| CON-007 §10 Escenarios del modelo E | Las dos apps y el relé | [`m-01-06-modelo-e.test.js`](./pruebas/m-01-06-modelo-e.test.js) |
| CON-015 §8.1 Secuencias al azar con invariantes | [`pruebas/generativas.test.js`](./pruebas/generativas.test.js) | 25 semillas de 60 pasos, con recuento de cobertura |

**Pruebas de CON-015 que ya se ejecutan:** las 40 automáticas del plan (todas salvo las de dispositivo, las de revisión, PA-22, PA-24 y la retirada PA-36), más M-01 a M-06 de la matriz de CON-007 y las pruebas generativas. PA-20 y PA-30 tienen además una parte en dispositivo (banco de dispositivos).

**Las pruebas generativas detectan fallos de verdad:** al estropear a propósito la vigencia en la app de él, falla el invariante I1; al hacer que ignore el marcador de cierre, falla I5 en 6 de las 25 semillas (comprobado el 04-12).

**Lo que el código ha concretado** (CON-030 lo describía sin fijarlo; se recoge en su §5):

* El sobre mide 8 293 bytes: 1 de versión, 8 de número, 12 de nonce, 8 192 de contenido más 16 de autenticación, y 64 de firma. Los 8 192 bytes de contenido son provisionales: los fija el esquema del protocolo.
* Los sobres se numeran desde 1. La clave del sobre 0 sale del emparejamiento y la del sobre n, de la del n−1.
* La app de él no avanza la cadena más de 10 000 pasos de una vez.
* La `write_proof` firma el hash del sobre, no el sobre entero.
* El código de 6 cifras sale del hash del registro, no del secreto compartido: así las dos apps pueden mostrarlo antes de la prueba de posesión.

## Reglas del código

* Solo Web Crypto nativa, sin dependencias de ejecución. El mismo código funciona en el navegador y en Node.
* Cada módulo dice qué apartado de CON-030 implementa y qué pruebas lo cubren.
* Si el código obliga a precisar CON-030, se corrige el documento en el mismo cambio.
* Comentarios en castellano. Mejor obvio que ingenioso.
