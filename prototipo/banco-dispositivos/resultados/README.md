# Resultados del banco de dispositivos

Un archivo JSON por móvil y página, tal como lo copia la página, más este resumen. Solo llevan datos de prueba: navegador, resultados y fechas. Las huellas de PRF son los 8 primeros bytes de un SHA-256 y no revelan la salida de PRF.

## Resumen

| Comprobación | Motorola edge 60 neo · Android 16 · Chrome 158 · Gestor de contraseñas de Google (03-12) | iPhone 14 Pro (MQ2F3J/A) · iOS 27.2.1 · Safari, app instalada · llavero de iCloud (03-12) |
|---|---|---|
| X25519, Ed25519, HKDF, AES-GCM (D-02) | ✓ En navegador e instalada | ✓ |
| Claves no extraíbles guardadas y usadas tras cerrar la app | ✓ | **✗ Las X25519 vuelven como `null`;** el resto, ✓ (diagnóstico en Safari del Mac) |
| PBKDF2, 600 000 iteraciones (§7) | ✓ 96 ms de mediana | ✓ 86 ms de mediana |
| Persistencia (`persist()`, D-03) | Ella: ✗ en navegador, ✓ instalada · Él: ✓ en navegador | ✓ Instalada |
| Marca de otro origen visible (H-06, PA-35) | ✓ No: ninguna página ve la marca de la otra | Pendiente de la página de él |
| Passkey: algoritmo | ES256 (no Ed25519) | ES256 |
| Verificación local completa (§8, PA-20) | ✓ | ✓ |
| Contador de firmas | Siempre 0 | Siempre 0 |
| PRF disponible (D-14, PA-39) | ✓ Desde la creación | ✓ Desde la creación, en la app instalada |
| PRF estable entre desbloqueos, con cierre y bloqueo | ✓ Misma huella; el registro se descifra | ✓ Misma huella; el registro se descifra |
| CSP bloquea conexión y script ajenos (PA-23) | ✓ | Pendiente (no se hizo en la app instalada) |
| Dato visible en la vista de apps, sin tapar (D-C, PA-19) | Sí | Sí |
| Dato visible en la vista de apps, tapándolo | **Sí: taparlo al pasar a segundo plano no funciona** (versión 1) | Sí con las tres formas: al pasar a segundo plano, al perder el foco y mostrándolo solo 5 segundos (este último, por confirmar) |
| Passkey sincronizada en otro dispositivo (PA-28) | Sí | Sí: aparece en el Mac de la misma cuenta de iCloud (MacBook Air M3, macOS Sequoia 15.6.1) |
| Passkey de una página usable en la otra (PA-35) | ✓ No: la página de él desbloquea con su propia passkey y la verificación local confirma su identificador de sitio | Pendiente de la página de él |

Safari, desde iOS 26, muestra siempre «iPhone OS 18_7» en el texto del navegador: la versión real (iOS 27.2.1) se anota a mano. Los resultados del iPhone llegaron incompletos: falta el principio y las pruebas hechas en Safari antes de instalar, que se guardan por separado.

Chrome reduce el texto del navegador a «Android 10; K» sea cual sea la versión: la versión real de Android y el modelo se anotan a mano (aquí, Motorola edge 60 neo con Android 16).

## Qué significa para el diseño

1. **PRF funciona y es estable en Android y en iPhone**, en la app instalada. D-14 es viable en las dos plataformas.
2. **PBKDF2 con 600 000 iteraciones tarda 0,1 s.** El parámetro aprobado se mantiene.
3. **Chrome concede la persistencia según su propio criterio.** A la app instalada se la dio; en el navegador, a la página de ella se la negó y a la de él se la dio. Depende del uso y de otras señales del navegador, así que no se puede contar con ella sin instalar. Refuerza el botón de instalación (CON-030 §4.2). **Decidido el 03-12:** la instalación pasa a ser obligatoria también en Android (D-03).
4. **La passkey es ES256 y su contador es siempre 0.** La verificación local ya admite ES256. El contador no sirve para detectar una passkey copiada; el diseño no se apoya en él.
5. **Taparlo al pasar a segundo plano no impide que la vista de apps muestre el dato.** El sistema hace la captura antes de que la página reaccione, y una web no tiene la protección de captura de las apps nativas. Afecta a D-C (AM-21, AM-22): queda como residual, salvo que otra técnica funcione (por ejemplo, taparlo al perder el foco). Se prueba en la versión 2 del banco.
6. **Cada página solo puede usar su propia passkey.** El navegador solo deja usar una passkey en el sitio para el que se creó, y la verificación local comprueba además ese identificador. La separación de orígenes (H-06) se confirma en Android para el almacenamiento y para las passkeys.
7. **La passkey se sincroniza con los otros dispositivos de la cuenta**, de Google en Android y de iCloud en iPhone. Confirma el residual de AM-32: quien tenga esa cuenta y el desbloqueo de otro dispositivo puede usarla.
8. **El gestor de contraseñas delata la app.** En el Mac, la ficha de la passkey se titula «Consona» y muestra la dirección `pruebas-ella.consonaapp.com` y el nombre de usuario. Quien abra el gestor en cualquier dispositivo de la cuenta ve que ella usa Consona, aunque el icono y el nombre en la pantalla de inicio sean discretos (V-09). La app de ella necesita una dirección y un nombre de usuario que no digan «Consona» (CON-013, V-09; JUA-41).
9. **Safari no guarda claves X25519 en IndexedDB.** En el iPhone y en Safari del Mac (26.6.2), guardarlas no da error, pero leerlas devuelve `null`, tanto la privada como la pública. Ed25519, AES-GCM, HMAC y ECDSA P-256 se guardan y se recuperan bien, también al volver a abrir. Diagnosticado con la versión 3 del banco en el Mac. **No cambia el diseño:** en CON-030 las claves X25519 solo existen durante el emparejamiento y nunca se guardan; ahora es una regla explícita (§5.1). La alternativa de guardar claves como bytes cifrados con la clave de PRF también funciona, por si hiciera falta.
