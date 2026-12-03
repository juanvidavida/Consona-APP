# Prototipo técnico del protocolo del modelo E

Código del protocolo que describe [CON-030](../docs/security/CON-030_ARQUITECTURA_PRIMERA_VERSION.md), con las pruebas del [modelo de amenazas](../docs/security/CON-015_MODELO_DE_AMENAZAS.md) (CON-015). Sigue el [plan del prototipo](../docs/security/CON-030_PLAN_PROTOTIPO.md). Seguimiento en JUA-65.

> **Prototipo con datos sintéticos.** No habilita datos reales, relé desplegado ni piloto. No está integrado en las apps de Consona, y no se integra hasta la puerta 3 de la [ruta crítica](../docs/governance/ruta-critica-modelo-e.md).

> **Para quien revise.** El diseño, el código y las pruebas los escribe el mismo equipo. Que las pruebas pasen no demuestra que el diseño sea seguro: muestra que el código hace lo que el diseño dice. Por eso hace falta la revisión independiente (JUA-64).

## Estado

| Fase | Qué | Estado |
|---|---|---|
| 1 | [Banco de dispositivos](./banco-dispositivos/README.md) y verificación local de passkeys | Probado el 03-12 en Android, iPhone y Mac ([resultados](./banco-dispositivos/resultados/README.md)); pendiente opcional con un segundo iPhone |
| 2 | Núcleo del protocolo: emparejamiento, claves, sobre, vigencia, pruebas de posesión | Pendiente |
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
| §8 Verificación local de cada aserción (X-08) | [`protocolo/webauthn.js`](./protocolo/webauthn.js) · `verificarAsercion` | [`pruebas/webauthn.test.js`](./pruebas/webauthn.test.js) (parte automática de PA-20) |
| §4.2 y D-14 Clave en reposo derivada de PRF | [`protocolo/webauthn.js`](./protocolo/webauthn.js) · `derivarClaveReposo` | [`pruebas/webauthn.test.js`](./pruebas/webauthn.test.js); en dispositivo, PA-39 |
| Codificación de bytes | [`protocolo/codificacion.js`](./protocolo/codificacion.js) | Cubierta por las anteriores |

Esta tabla crece con cada fase. Al final llevará de cada apartado de CON-030 y de cada PA de CON-015 al código y a la prueba.

## Reglas del código

* Solo Web Crypto nativa, sin dependencias de ejecución. El mismo código funciona en el navegador y en Node.
* Cada módulo dice qué apartado de CON-030 implementa y qué pruebas lo cubren.
* Si el código obliga a precisar CON-030, se corrige el documento en el mismo cambio.
* Comentarios en castellano. Mejor obvio que ingenioso.
