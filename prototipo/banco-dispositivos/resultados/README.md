# Resultados del banco de dispositivos

Un archivo JSON por móvil y página, tal como lo copia la página, más este resumen. Solo llevan datos de prueba: navegador, resultados y fechas. Las huellas de PRF son los 8 primeros bytes de un SHA-256 y no revelan la salida de PRF.

## Resumen

| Comprobación | Motorola edge 60 neo · Android 16 · Chrome 158 · Gestor de contraseñas de Google (03-12) | iPhone · Safari |
|---|---|---|
| X25519, Ed25519, HKDF, AES-GCM (D-02) | ✓ En navegador e instalada | Pendiente |
| Claves no extraíbles guardadas y usadas tras cerrar la app | ✓ | Pendiente |
| PBKDF2, 600 000 iteraciones (§7) | ✓ 96 ms de mediana | Pendiente |
| Persistencia (`persist()`, D-03) | Ella: ✗ en navegador, ✓ instalada · Él: ✓ en navegador | Pendiente |
| Marca de otro origen visible (H-06, PA-35) | ✓ No: ninguna página ve la marca de la otra | Pendiente |
| Passkey: algoritmo | ES256 (no Ed25519) | Pendiente |
| Verificación local completa (§8, PA-20) | ✓ | Pendiente |
| Contador de firmas | Siempre 0 | Pendiente |
| PRF disponible (D-14, PA-39) | ✓ Desde la creación | Pendiente |
| PRF estable entre desbloqueos, con cierre y bloqueo | ✓ Misma huella; el registro se descifra | Pendiente |
| CSP bloquea conexión y script ajenos (PA-23) | ✓ | Pendiente |
| Dato visible en la vista de apps, sin tapar (D-C, PA-19) | Sí | Pendiente |
| Dato visible en la vista de apps, tapándolo | **Sí: taparlo no funciona** | Pendiente |
| Passkey sincronizada en otro dispositivo (PA-28) | Sí | Pendiente |
| Passkey de una página usable en la otra (PA-35) | ✓ No: la página de él desbloquea con su propia passkey y la verificación local confirma su identificador de sitio | Pendiente |

Chrome reduce el texto del navegador a «Android 10; K» sea cual sea la versión: la versión real de Android y el modelo se anotan a mano (aquí, Motorola edge 60 neo con Android 16).

## Qué significa para el diseño

1. **PRF funciona y es estable en Android con Chrome.** D-14 es viable en Android. Falta el iPhone.
2. **PBKDF2 con 600 000 iteraciones tarda 0,1 s.** El parámetro aprobado se mantiene.
3. **Chrome concede la persistencia según su propio criterio.** A la app instalada se la dio; en el navegador, a la página de ella se la negó y a la de él se la dio. Depende del uso y de otras señales del navegador, así que no se puede contar con ella sin instalar. Refuerza el botón de instalación (CON-030 §4.2). **Decidido el 03-12:** la instalación pasa a ser obligatoria también en Android (D-03).
4. **La passkey es ES256 y su contador es siempre 0.** La verificación local ya admite ES256. El contador no sirve para detectar una passkey copiada; el diseño no se apoya en él.
5. **Taparlo al pasar a segundo plano no impide que la vista de apps muestre el dato.** El sistema hace la captura antes de que la página reaccione, y una web no tiene la protección de captura de las apps nativas. Afecta a D-C (AM-21, AM-22): queda como residual, salvo que otra técnica funcione (por ejemplo, taparlo al perder el foco). Se prueba en la versión 2 del banco.
6. **Cada página solo puede usar su propia passkey.** El navegador solo deja usar una passkey en el sitio para el que se creó, y la verificación local comprueba además ese identificador. La separación de orígenes (H-06) se confirma en Android para el almacenamiento y para las passkeys.
7. **La passkey se sincroniza con otros dispositivos de la cuenta de Google.** Confirma el residual de AM-32: quien tenga esa cuenta y el desbloqueo de otro dispositivo puede usarla.
