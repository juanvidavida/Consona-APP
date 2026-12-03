# Banco de dispositivos

Fase 1 del [plan del prototipo](../../docs/security/CON-030_PLAN_PROTOTIPO.md). Dos páginas estáticas, una por origen, que comprueban en un móvil real lo que [CON-030](../../docs/security/CON-030_ARQUITECTURA_PRIMERA_VERSION.md) da por supuesto.

| Página | Dirección |
|---|---|
| Ella | `https://pruebas-ella.consonaapp.com` |
| Él | `https://pruebas-el.consonaapp.com` |

Las dos hacen lo mismo. Son dos para comprobar que dos orígenes no comparten almacenamiento ni passkeys (H-06, PA-35).

**Solo datos inventados.** Las páginas no hacen ninguna llamada de red (la CSP lleva `connect-src 'none'`) y no tienen analítica. Los resultados solo salen del móvil si alguien los copia.

## Qué comprueba

**Versión 2** (03-12-2026), tras las pruebas en Android: botón de instalación, cuatro formas de proteger el dato en la vista de apps y comprobación de si el navegador y la app instalada comparten los datos.

| Sección | Qué | Decide | Prueba |
|---|---|---|---|
| 0. Instalar | Botón «Instalar»: en Android abre el diálogo del navegador; en iPhone muestra los pasos | §4.2, D-03 | — |
| 1. Este móvil | HTTPS, passkeys, desbloqueo del móvil, si anuncia PRF, Web Locks | — | — |
| 2. Cifrado | X25519, Ed25519, HKDF, AES-GCM; claves no extraíbles guardadas y usadas tras cerrar la app | D-02 | — |
| 3. Tiempo de la copia | PBKDF2 con 600 000 iteraciones, tres veces | §7 | — |
| 4. Almacenamiento | `persist()`, cuota, una marca que la otra página no debe ver y si el navegador y la app instalada comparten los datos | D-03, H-06 | PA-35 |
| 5. Passkey y PRF | Crear, desbloquear, verificar en local; con PRF, cifrar y volver a descifrar en otro desbloqueo | §8, D-14 | PA-19, PA-20, PA-39 |
| 6. Código ajeno | La CSP bloquea un script y una conexión de otro sitio | §9.3 | PA-23 |
| 7. Vista de apps abiertas | Si el dato se ve en la miniatura, con cuatro formas de protegerlo: ninguna, taparlo al pasar a segundo plano, taparlo al perder el foco y mostrarlo solo 5 segundos al tocarlo | D-C | PA-19 |
| 8. Passkey sincronizada | Si aparece en otro dispositivo de la misma cuenta (opcional) | §8 | PA-28 |

## Archivos

| Archivo | Qué es |
|---|---|
| `plantilla/` | La página: `index.html`, `app.js` (las comprobaciones), `almacen.js` (IndexedDB), `estilo.css` y `cabeceras.js` (las cabeceras HTTP, en un solo sitio). |
| `preparar.mjs` | Genera `salida/ella` y `salida/el`, cada una autosuficiente, con los módulos del protocolo que usa copiados en `lib/`. |
| `servir.mjs` | Sirve las dos en el ordenador, con las mismas cabeceras. |
| `salida/` | Lo generado. No va a git: se sube al alojamiento. |

La verificación de las passkeys y la clave derivada de PRF son las de la biblioteca del protocolo (`../protocolo/webauthn.js`), con sus pruebas automáticas en `../pruebas/webauthn.test.js`. El banco no tiene una versión propia.

## Probar en el ordenador

```
npm run banco:preparar
npm run banco:servir
```

Abre `http://localhost:4301` (ella) y `http://localhost:4302` (él) en Chrome o Safari. Con Touch ID se pueden probar las passkeys. Límite: las dos páginas comparten el identificador de sitio `localhost`, así que la separación de passkeys solo se comprueba con los subdominios reales.

## Subir al alojamiento (Plesk de IONOS)

Para cada página, `ella` y `el`:

1. **Crear el subdominio** en Plesk: Sitios web y dominios > Añadir subdominio, `pruebas-ella` (o `pruebas-el`) de `consonaapp.com`. Raíz de documentos propia, por ejemplo `pruebas-ella.consonaapp.com/`.
2. **Certificado HTTPS:** SSL/TLS > Let's Encrypt para el subdominio. Las passkeys no funcionan sin HTTPS.
3. **Sin PHP:** en la configuración de PHP del subdominio, desactivarlo. Son archivos estáticos.
4. **Generar y subir:** `npm run banco:preparar` y subir el contenido de `salida/ella` (o `salida/el`) a la raíz del subdominio, **incluido `.htaccess`**, que es un archivo oculto.
5. **Cabeceras en nginx:** en Plesk, el subdominio > Configuración de Apache y nginx > «Directivas adicionales de nginx», pegar el contenido de `salida/nginx-ella.conf` (o `nginx-el.conf`). Hace falta porque nginx sirve los archivos estáticos sin pasar por Apache, y entonces el `.htaccess` no se aplica.
6. **Comprobar las cabeceras** desde el ordenador:

   ```
   curl -sI https://pruebas-ella.consonaapp.com/ | grep -iE 'content-security|strict-transport|x-content-type'
   ```

   Deben salir las tres. Si una sale repetida, quitar la del `.htaccess` o la de nginx, no las dos.
7. **Logs:** el subdominio tiene sus propios logs de acceso. Aplicar la misma retención de 48 horas que el dominio principal (EIPD).

Cuando terminen las pruebas, se pueden borrar los dos subdominios. Si la vigilancia o la revisión los necesitan después, se dejan, con las páginas actualizadas.

## Hacer las pruebas en un móvil

Hace falta el móvil desbloqueado con huella, cara o código, y unos 15 minutos por página.

1. **En el navegador:** abre la página de ella en Chrome (Android) o Safari (iPhone).
2. **Sección 2:** pulsa «Comprobar el cifrado».
3. **Sección 3:** pulsa «Medir». Espera a que termine.
4. **Sección 4:** pulsa «Comprobar».
5. **Sección 5:** lee el aviso, «Crear la passkey de prueba» y después «Desbloquear».
6. **Sección 6:** pulsa «Comprobar».
7. **Instálala con el botón de la sección 0.** En Android abre el diálogo de Chrome; si no aparece, menú de Chrome > «Instalar aplicación». En iPhone, el botón muestra los pasos: compartir de Safari > «Añadir a pantalla de inicio».
8. **Abre la app instalada** desde la pantalla de inicio y repite los pasos 2 a 6. En la sección 4, mira si aparece la marca del navegador: en iPhone se espera que no, porque Safari y la app instalada guardan los datos por separado. En la sección 5, crea otra passkey: la del navegador puede no servir en la app instalada.
9. **PRF estable:** cierra la app, bloquea el móvil, vuelve a abrirla y pulsa «Desbloquear» otra vez. Repítelo al día siguiente si se puede.
10. **Sección 7, en la app instalada:** prueba las cuatro formas una a una. Elige una, abre la vista de apps abiertas, mira la miniatura y marca si se lee el dato. Con «Mostrarlo solo 5 segundos», haz las dos pruebas que indica.
11. **La otra página:** abre la página de él en el mismo móvil, pulsa la sección 4 y comprueba que no aparece la marca de ella. Haz también la sección 5: la passkey de una página no debe aparecer en la otra.
12. **Qué queda guardado (opcional, PA-27, solo Android con el ordenador):** conecta el móvil por USB con la depuración activada, abre `chrome://inspect` en el Chrome del ordenador, inspecciona la página y mira Application > IndexedDB > `consona-banco`. El registro de PRF (`registro-prf`) debe ser solo bytes cifrados, y no debe haber ninguna clave derivada de PRF. Anota lo que ves.
13. **Resultados:** en cada página, «Copiar los resultados» y envíalos.
14. **Limpieza:** «Borrar la passkey de prueba» en cada página y en cada modo (navegador e instalada) y, después, «Borrar todo lo de esta página». Comprueba en el gestor de contraseñas que no queda ninguna «Prueba Consona».

### En iPhone

* Usa **Safari** para la prueba principal. Desde iOS 16.4, Chrome y otros navegadores también pueden añadir una web a la pantalla de inicio, y todos usan por dentro el motor de Safari (WebKit). Pero en Chrome la passkey puede guardarse en el Gestor de contraseñas de Google en lugar del llavero de iCloud, y eso mezclaría dos variables. Una pasada con Chrome, si se hace, va aparte.
* PRF necesita una versión reciente de iOS. Anota la versión (Ajustes > General > Información) y el modelo: Safari no los da completos.
* Lo más importante: si PRF aparece como disponible en la app instalada (sección 5) y si el dato se ve en la vista de apps con cada forma de protegerlo (sección 7).

### Si el iPhone es prestado

* Explícale a quien te lo presta que se creará una passkey de prueba en su llavero de iCloud, que no lleva datos de nadie y que la borrarás al terminar.
* La sección 8 (sincronización con sus otros dispositivos) solo si está de acuerdo.
* Al terminar, comprueba con esa persona que en la app Contraseñas (o Ajustes > Contraseñas) no queda ninguna «Prueba Consona».

## Qué hacer con los resultados

Se anotan, por plataforma y versión, en CON-015 (PA-19, PA-23, PA-27, PA-28, PA-35 y PA-39) y en el apartado 4 del plan. Si PRF no funciona en alguna plataforma, se decide D-14 con esos datos delante.
