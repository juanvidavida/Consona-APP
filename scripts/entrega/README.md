# Entrega del código

Lo mínimo de [CON-030 §9.3](../../docs/security/CON-030_ARQUITECTURA_PRIMERA_VERSION.md#93-medidas) para servir la app (revisión del 08-12, CE-01). Sigstore, atestaciones y un verificador externo quedan fuera del piloto.

| Archivo | Qué hace |
|---|---|
| `cabeceras.js` | Las cabeceras HTTP de la app, en un solo sitio: CSP estricta, HSTS del subdominio y el resto. |
| `comprobar.js` | Comprueba la construcción (CSP en la página y antes de todo, nada en línea, `.htaccess` completo) y calcula las huellas. |
| `preparar.js` | Se ejecuta con `npm run build`, después de Vite: escribe `dist/.htaccess`, comprueba y deja en `salida-entrega/` las huellas (`SHA256SUMS`) y las directivas de nginx (`nginx.conf`). |
| `comprobar-servido.js` | Compara lo que sirve el alojamiento con las huellas publicadas y comprueba las cabeceras. |
| `entrega.test.js` | Pruebas: `npm run test:entrega`. |

## En cada PR y en main

El flujo [Entrega](../../.github/workflows/entrega.yml) construye dos veces desde cero con `npm ci`, exige que salgan los mismos archivos (PA-22) y publica las huellas en el resumen de la ejecución, con el commit, y como artefacto durante 90 días.

## Subir al alojamiento (Plesk de IONOS)

1. Usar la construcción del artefacto de la ejecución de main del commit que se publica, o construir en local con `npm ci` y `npm run build` y comprobar que `salida-entrega/SHA256SUMS` es igual al de esa ejecución.
2. Subir el contenido de `dist/` a la raíz del subdominio, **incluido `.htaccess`**, que es un archivo oculto.
3. En Plesk, el subdominio > Configuración de Apache y nginx > «Directivas adicionales de nginx»: pegar `salida-entrega/nginx.conf`. Hace falta porque nginx sirve los archivos estáticos sin pasar por Apache (lo vio el banco de dispositivos). Si una cabecera sale repetida, quitarla de uno de los dos sitios.
4. Comprobar desde fuera del servidor:

   ```sh
   npm run entrega:comprobar-servido -- https://subdominio.consonaapp.com salida-entrega/SHA256SUMS
   ```

   Si algo no coincide, el script lo dice y termina con error. Es la base de la vigilancia externa (PA-24): programarlo fuera del servidor de la app queda pendiente.

**Límite:** nada de esto detecta una versión distinta servida solo a una persona (AM-27). Para eso haría falta un verificador externo a la app, que queda fuera del piloto.
