# Landing de consonaapp.com: formulario de aviso y despliegue en Plesk (IONOS)

La landing tiene una página por idioma (castellano en la raíz, catalán en `/ca/` e inglés en `/en/`). La portada detecta el idioma del navegador. El formulario de aviso y el de baja envían los datos a `suscribir.php` y `baja.php`, en el mismo servidor. No hay terceros, JavaScript, cookies ni doble opt-in.

| Carpeta del repositorio | Qué contiene | Dónde va |
|---|---|---|
| `landing-fuente/build.py` | Plantillas y textos de las páginas en los tres idiomas | No se despliega |
| `landing/` | Lo que genera `build.py`, más `suscribir.php`, `baja.php` y `fonts/` | `httpdocs/` (público) |
| `landing-servidor/` | `lib.php`, el esquema y el ejemplo de configuración; `pruebas.php` y `nginx.conf` | `lib.php` va a `consona-privado/` (privado); `pruebas.php` no se sube |

## Cambiar un texto

Los textos están en `landing-fuente/build.py`. No se editan las páginas de `landing/` a mano:

```
python3 landing-fuente/build.py
```

Después se suben al servidor las páginas que hayan cambiado.

## Estructura en el servidor

```
/var/www/vhosts/consonaapp.com/
├── httpdocs/                  ← contenido de landing/ (público)
│   ├── index.php              portada en castellano; redirige a /ca/ o /en/ según el navegador
│   ├── gracias.html  baja.html  baja-hecha.html  error.html  privacidad.html
│   ├── ca/                    las mismas páginas en catalán (con index.html)
│   ├── en/                    las mismas páginas en inglés (con index.html)
│   ├── suscribir.php  baja.php
│   ├── favicon.svg  apple-touch-icon.png   logo (origen en docs/marca/)
│   └── fonts/
└── consona-privado/           ← lib.php y config.php (privado)
```

En la raíz de `httpdocs` **no puede haber un `index.html`**. Si lo hubiera, el servidor lo serviría antes que `index.php` y se perdería la detección de idioma.

`suscribir.php` y `baja.php` cargan `../consona-privado/lib.php`. Plesk lo permite porque `open_basedir` vale `/var/www/vhosts/consonaapp.com/:/tmp/`.

## Cabeceras de seguridad (revisión del 08-12, CE-02)

Las cabeceras HTTP de la landing (CSP con `frame-ancestors`, HSTS y otras) salen de `CABECERAS`, en `landing-fuente/build.py`, que escribe dos archivos. No se editan a mano:

* `landing/.htaccess`, para Apache: va en `httpdocs/` con lo demás. Es un archivo oculto. Si en `httpdocs/` ya hubiera un `.htaccess`, juntar los dos.
* `landing-servidor/nginx.conf`, para nginx: **solo si nginx sirve los archivos estáticos sin pasar por Apache** (en Plesk, la opción «Servir archivos estáticos directamente con nginx»). Entonces se pega en consonaapp.com > Configuración de Apache y nginx > «Directivas adicionales de nginx». Quita la cabecera que venga de Apache o de PHP y pone la suya, para que salga una sola vez. **En consonaapp.com no hace falta (comprobado el 11-12):** con solo el `.htaccess`, la portada, las páginas estáticas y las fuentes llevan todas las cabeceras, una vez cada una.

Después de subir los dos, comprobar el sitio real desde el ordenador:

```
python3 landing-fuente/comprobar_cabeceras.py https://consonaapp.com
```

Hace cinco peticiones espaciadas (portada en PHP, páginas estáticas y una fuente) y dice qué cabecera falta, se repite o tiene otro valor.

**HSTS por fases (decidido el 11-12):** ahora, un año y solo consonaapp.com. Antes del piloto, comprobar que todos los subdominios tienen HTTPS (los de las apps, los de pruebas y los que crea Plesk, como el del correo web), pasar `HSTS` en `build.py` a `max-age=63072000; includeSubDomains; preload`, subirlo y apuntar el dominio en hstspreload.org. Salir de esa lista tarda meses.

## Límite de envíos y correos ajenos (revisión del 08-12, CE-03)

* **Límite por IP:** 5 altas o bajas por hora. En IPv6 cuenta el bloque /64, no la dirección entera: quien tiene IPv6 suele disponer de todo un /64 y, si no, podría saltárselo cambiando de dirección (`consona_prefijo_ip` en `lib.php`; pruebas en `pruebas.php`, que ejecuta la integración continua).
* **Riesgo aceptado (decidido el 11-12):** cualquiera puede apuntar o dar de baja un correo ajeno; por ejemplo, él el de ella, que recibiría después un aviso que no pidió. No hay doble confirmación: el alta en el piloto será consciente y voluntaria. La política de privacidad ya lo dice («Si alguien te apuntó sin tu permiso»).

## Instalación desde cero

1. **Requisitos en Plesk** (comprobados el 30-10-2026): PHP 8.3 FPM con `pdo_mysql`, MariaDB 10.11 y certificado SSL con redirección a HTTPS.
2. **Base de datos:** en *Databases › Add Database*:
   - un nombre propio (Plesk le antepone un prefijo); el nombre completo va en `config.php`;
   - un usuario propio, con contraseña generada y guardada en un gestor de contraseñas; también va en `config.php`;
   - desmarcar «User has access to all databases within the selected subscription».

   Después, en la pestaña SQL de phpMyAdmin, ejecutar `schema.sql`.
3. **Carpeta privada:** crear `consona-privado/` al lado de `httpdocs/`. Subir `lib.php` y `config.php` (a partir de `config.example.php`), y poner la contraseña en `config.php` con el editor de Plesk. `config.php` nunca va al repositorio.
4. **Parte pública:** subir el contenido de `landing/` a `httpdocs/`, con las carpetas `ca/` y `en/`.

## Actualización del 30-10-2026 (idiomas y baja por correo)

Para pasar de la primera versión (una página con los tres idiomas y baja con token) a esta:

1. En `consona-privado/`, sustituir `lib.php`. `config.php` no cambia.
2. En `httpdocs/`:
   - **borrar `index.html`**;
   - subir `index.php`, `gracias.html`, `baja.html`, `baja-hecha.html`, `error.html`, `privacidad.html`, `suscribir.php` y `baja.php`, reemplazando los que ya existan;
   - subir las carpetas `ca/` y `en/`.
3. En phpMyAdmin, pestaña SQL, sobre la base de datos de los avisos:

   ```sql
   ALTER TABLE suscripciones DROP COLUMN token_baja;
   ```

   Hay que hacerlo justo después del paso 2: el `suscribir.php` nuevo ya no rellena esa columna y las altas fallarían mientras exista.

## Actualización del 04-11-2026 (logo)

En `httpdocs/`, subir `favicon.svg` y `apple-touch-icon.png`, que son nuevos, y sustituir las páginas generadas de la raíz, `ca/` y `en/`. No cambian `suscribir.php`, `baja.php`, `fonts/` ni la carpeta privada.

## Pruebas después de desplegar

En una ventana privada:

1. **Idioma:** con el navegador en castellano, `consonaapp.com` muestra la portada en castellano. Con el navegador en catalán o en inglés, lleva a `/ca/` o `/en/`. El selector ES · CA · EN cambia de idioma, y ES no vuelve a redirigir.
2. **Alta:** apuntarse con un correo propio. Debe llevar a «Gracias» en el idioma de la página, y en phpMyAdmin debe aparecer la fila en `suscripciones`.
3. **Duplicado:** repetir con el mismo correo. También debe llevar a «Gracias», sin crear otra fila.
4. **Baja:** en «Date de baja», escribir ese correo. Debe llevar a «Listo» y la fila debe desaparecer. Con un correo que no esté apuntado, la respuesta debe ser la misma.
5. **Error:** un correo mal escrito (quitando `required` con las herramientas del navegador) debe llevar a «No se ha podido enviar».
6. **Externos:** en la pestaña Red del navegador, nada se carga desde fuera de `consonaapp.com`.

## Enviar el aviso (cuando abra el piloto)

Todavía no está automatizado. Cada aviso es un correo individual desde `hola@consonaapp.com`, en el idioma de la fila. **Nunca** se envía un correo con todas las direcciones en copia. Después de enviarlo, la política obliga a borrar la lista:

```sql
DELETE FROM suscripciones;
```

## Compromisos de la política de privacidad

El código y el mantenimiento deben cumplir lo que dice `privacidad.html`:

- Solo se guardan el correo, el idioma y la fecha del alta.
- La IP se guarda como huella HMAC y se borra a las 24 horas. Lo hacen `suscribir.php` y `baja.php` en cada envío.
- La portada lee el idioma del navegador y no lo guarda.
- Cualquiera puede borrarse con el formulario de baja, que responde igual esté o no el correo.
- Se envía un único aviso y después se borra la lista.
