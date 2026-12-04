# Prototipo técnico del protocolo del modelo E

Código del protocolo que describe [CON-030](../docs/security/CON-030_ARQUITECTURA_PRIMERA_VERSION.md), con las pruebas del [modelo de amenazas](../docs/security/CON-015_MODELO_DE_AMENAZAS.md) (CON-015). Sigue el [plan del prototipo](../docs/security/CON-030_PLAN_PROTOTIPO.md). Seguimiento en JUA-65.

> **Prototipo con datos sintéticos.** No habilita datos reales, relé desplegado ni piloto. No está integrado en las apps de Consona, y no se integra hasta la puerta 3 de la [ruta crítica](../docs/governance/ruta-critica-modelo-e.md).

> **Para quien revise.** El diseño, el código y las pruebas los escribe el mismo equipo. Que las pruebas pasen no demuestra que el diseño sea seguro: muestra que el código hace lo que el diseño dice. Por eso hace falta la revisión independiente (JUA-64).

## Estado

| Fase | Qué | Estado |
|---|---|---|
| 1 | [Banco de dispositivos](./banco-dispositivos/README.md) y verificación local de passkeys | Probado el 03-12 en Android, iPhone y Mac ([resultados](./banco-dispositivos/resultados/README.md)); pendiente opcional con un segundo iPhone |
| 2 | Núcleo del protocolo: emparejamiento, claves, sobre, vigencia, pruebas de posesión | Hecho el 04-12: 96 pruebas automáticas |
| 3 | Relé simulado y recorrido completo | Pendiente |
| 4 | Cierre, copia, estados y pruebas generativas | Pendiente |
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

**Pruebas de CON-015 que ya se ejecutan:** PA-01, PA-02, PA-05, PA-07, PA-08, PA-10, PA-15, PA-17, PA-18, PA-33, PA-34, PA-38, PA-45, PA-46, PA-48, PA-50, la parte sin relé de PA-29 y la parte automática de PA-20. Las del relé y el recorrido completo llegan en la fase 3.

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
