# CON-030 — Arquitectura de la primera versión del modelo E

**Estado:** borrador, 26-11-2026. Decididas el mismo día D-01 a D-04 y D-06 a D-08 (§12), y D-09 el 01-12. Correcciones de la [revisión interna de seguridad](./CON-015_REVISION_INTERNA_2026-12-01.md) (H-01 a H-10) aplicadas el 01-12. Decisiones D-10 a D-15, tomadas el 01-12 tras la [revisión externa](./CON-015_REVISION_EXTERNA_2026-12-01.md) (X-01 a X-25), aplicadas el 03-12: sustituyen la recuperación del vínculo, la época del contador, la rotación del buzón y el aviso de cambio de móvil (D-08). D-05 espera a JUA-22. Pendiente de revisión por producto, seguridad e ingeniería.
**Incidencia:** JUA-47. Puerta 2 de la [ruta crítica](../governance/ruta-critica-modelo-e.md).
**Parte de:** las decisiones de la [revisión arquitectónica del modelo E](./JUA-42_REVISION_ARQUITECTONICA_MODELO_E.md) (JUA-42), [CON-007](./CON-007_AUTORIZACION_REVOCACION_Y_OFFLINE.md) y [CON-008](./CON-008_REQUERIMIENTOS_TECNICOS_Y_API.md).
**No habilita** datos reales, despliegue, emparejamiento ni piloto. Es arquitectura, no implementación (puerta 3).

> Este documento convierte las decisiones de JUA-42 en componentes, datos, claves y flujos comprobables. Cuando JUA-42 y este documento no coincidan, manda JUA-42 hasta que se corrija aquí. Las decisiones están en §12; los riesgos que pasan al modelo de amenazas, en §13.

## 0. Resumen

| Pieza | Propuesta |
|---|---|
| Clientes | Dos PWA estáticas (React + Vite) del mismo repositorio y con el mismo motor local: la de él y una mínima para ella (D-01, decidido el 26-11). La de ella puede mostrar, si ella lo pide, lo que ve él (§2.1). **Cada app en su propio origen** (dos subdominios), con su CSP, su Service Worker y su passkey (JUA-43, H-06). Los nombres de los subdominios no dicen de quién es cada app (10-12, §10.1). |
| Datos locales | IndexedDB, con cifrado en reposo. En el piloto, la clave se deriva del desbloqueo con la extensión PRF de WebAuthn si el prototipo confirma que funciona (D-14). Nada sensible en `localStorage`, cookies ni caché del Service Worker. |
| Criptografía | Solo Web Crypto nativa, sin librerías de terceros: X25519, Ed25519, HKDF y AES-256-GCM (PBKDF2 solo lo usaba la copia, que salió del piloto el 10-12). La app exige un navegador que las tenga (D-02). |
| Emparejamiento | Siempre por el servidor, verificado con un código de 6 cifras y un compromiso previo para que el servidor no pueda forzar el código (§5.2). **El vínculo no se recupera:** un móvil nuevo, de ella o de él, exige emparejar de nuevo (D-10). |
| Qué recibe él | **Solo el resultado de cada alcance**, calculado en la app de ella: la fase y una previsión de 35 días con sus rótulos. Las fechas solo viajan si ella comparte el calendario o el historial (D-12, §5.3). |
| Envío | **Un sobre al día como máximo**, en la primera apertura de ella, con solo la fecha. El servidor intermediario lo publica a las **01:01 peninsulares**: él no sabe a qué hora ni cuántas veces abre ella la app. Dejar de compartir un alcance sale y se publica al momento (§6.1; 17-12, revisión del 08-12, D2 parte 1). |
| Vigencia | Cada sobre lleva una fecha de vigencia firmada por ella: **30 días** desde el día de su emisión. Cuenta la del último sobre que el servidor intermediario ha aceptado. Pasada esa fecha, la app de él deja de mostrar nada, aunque el servidor intermediario siga respondiendo (D-11, §6.2). La app de ella muestra hasta qué fecha lo ve él (§2.2). |
| Servidor intermediario | Un único origen, una ruta `POST`, un buzón por pareja con **referencia fija** mientras dure el vínculo (D-13), el último sobre y un marcador de cierre. Sin cuentas, correos, cookies ni logs de contenido o IP. |
| Integridad | Proteger las cuentas y las dependencias, publicar la huella de cada versión y vigilar desde fuera que lo servido coincide con lo publicado (§9). |
| Desbloqueo | Passkey local con verificación de usuario antes de confirmar, cambiar el consentimiento o borrar, y para ver los datos de ella al volver a la app tras unos minutos sin usarla (§8). **Para dejar de compartir, a ella le basta con tener el móvil desbloqueado, sin passkey** (D-15). |

## 1. Punto de partida

| Hoy | Consecuencia |
|---|---|
| React 19 y Vite 8, con `vite-plugin-pwa` (Workbox) en modo `autoUpdate`. | El Service Worker precachea recursos estáticos. Se mantiene la actualización automática (D-04, §9.2). |
| No hay `fetch`, WebSocket, `sendBeacon` ni almacenamiento de datos de ciclo. | La única llamada de red será el adaptador de coordinación (CON-008 §8). Cualquier otra es un fallo. |
| `src/motor/` tiene módulos puros (`fechas.js`, `sugerencia.js`) con pruebas. | El motor se comparte entre las dos apps y no sabe nada de red ni de almacenamiento. |
| La landing está en un alojamiento europeo con PHP y MySQL. | Es una opción para el servidor intermediario, pero hay que comprobar que permite desactivar los logs de acceso (§10, D-05). |

## 2. Vista general

```mermaid
flowchart LR
  subgraph E["Móvil de ella"]
    EUI["Interfaz: consentimiento,<br/>fechas, sugerencias"]
    EM["Motor local"]
    ES["Almacén local cifrado"]
    EC["Cripto y desbloqueo"]
    EA["Adaptador de coordinación<br/>(único fetch)"]
  end
  subgraph S["Servidor intermediario de Consona"]
    SP["POST /v1/coordination"]
    SB["Buzón: último sobre<br/>o marcador de cierre"]
  end
  subgraph R["Móvil de él"]
    RA["Adaptador de coordinación<br/>(único fetch)"]
    RC["Cripto y desbloqueo"]
    RS["Almacén local cifrado"]
    RM["Motor local"]
    RUI["Interfaz: «Hoy», «Comprender»"]
  end
  EA -->|"sobre cifrado,<br/>tamaño fijo"| SP
  SP --- SB
  SP -->|"último sobre"| RA
```

| Componente | Hace | No hace nunca |
|---|---|---|
| Interfaz | Muestra y recoge lo que cada persona decide. | Llamar a la red o guardar nada por su cuenta. |
| Motor | Calcula fase, día, ventana, estimación y sugerencias, a partir de datos inyectados. | Leer el reloj, la red o el almacén directamente. |
| Almacén local | Guarda los datos de cada dispositivo (§4) y los borra según CON-007. | Guardar en `localStorage`, cookies, Cache Storage ni en el Service Worker. |
| Cripto y desbloqueo | Claves, sobres, compromiso del emparejamiento y passkey. | Sacar una clave privada del dispositivo. |
| Adaptador de coordinación | Única ruta de red hacia el servidor intermediario. Valida cada petición contra el esquema cerrado antes de enviarla. | Enviar alcance, fechas, fases, identidad o texto libre en claro. |
| Servidor intermediario | Emparejar, guardar el último sobre, entregarlo y cerrar el vínculo. | Descifrar, registrar contenido o IP, enviar correos o notificaciones. |

### 2.1. Vista de lo que ve él, en la app de ella (decidido el 26-11)

**Decisión.** Hay dos apps, y la de ella es mínima (D-01). Pero ella puede ver lo mismo que ve él cuando quiera, con una invitación del tipo:

> ES: ¿Quieres ver la app completa, tal como puede verla tu pareja?
> CA: Vols veure l'app completa, tal com la pot veure la teva parella?

*(28-12, revisión clínica de JUA-16, SUG-07: «puede verla» en lugar de «la ve», para no afirmar que la recibe.)*

**Cómo se hace: simulación local con sus propios datos.**

* La vista usa las pantallas de la app de él («Hoy», «Comprender», calendario y cuenta atrás) con el **mismo resultado por alcance que va en el sobre** (§5.3). Es lo que él vería ahora con lo que ella comparte.
* Se calcula en el móvil de ella con el mismo motor. Sin red, sin sobre y sin guardar nada: al salir, no queda ningún derivado (§4.1). Sin `iframe` ni intercambio con el origen de la app de él (H-06).
* Es solo de lectura. No hay botones de él que funcionen.
* El código de esa vista se carga solo cuando ella la abre (un fragmento aparte de la compilación). En el uso diario, la app sigue siendo mínima, y la vista forma parte de la misma huella publicada (§9).
* **Antes de consentir**, también sirve para ver qué vería él con cada alcance activado. Refuerza el consentimiento informado (JUA-28).
* **Exactamente lo que le llega (14-12, N-01 del benchmarking de apps de pareja):** la vista previa usa la misma función que el envío, con los alcances que ella esté eligiendo, y una prueba comprueba que coincide con lo que muestra la app de él el mismo día. No pide passkey, porque no cambia nada, y funciona antes de emparejar. Si ella todavía no ha apuntado ninguna regla, usa reglas inventadas y lo dice:
  > ES: Ejemplo con datos inventados: todavía no has apuntado ninguna regla.
  > CA: Exemple amb dades inventades: encara no has apuntat cap regla.

  El texto final lo revisan JUA-28 y la persona experta de JUA-44.

**Lo que él puede deducir (17-12, revisión del 08-12, D2 parte 2).** Solo le llega lo que ella comparte, pero con eso él puede deducir más de lo que ve en pantalla, y las categorías se solapan: compartir solo la fase, durante unos meses, da casi lo mismo que el calendario de las reglas pasadas. Reducir lo que recibe él no lo evita, solo le quita precisión, así que se decidió mantenerlo y decírselo a ella **junto a cada alcance**, en la vista previa y en el consentimiento (JUA-28). Textos de ejemplo; los revisan JUA-28 y la persona experta de JUA-44, y el catalán, JUA-66. No dicen «retraso» (S-02): él no sabe si hay retraso, solo si ella ha apuntado una regla.

| Alcance | ES | CA |
|---|---|---|
| Fase | Tu pareja verá tu fase de cada día y la de las próximas semanas. Con eso puede saber cuándo empieza cada regla que apuntes, cuánto suelen durar tus ciclos y si pasa la fecha prevista sin que apuntes una regla. | La teva parella veurà la teva fase de cada dia i la de les properes setmanes. Amb això pot saber quan comença cada regla que apuntis, quant solen durar els teus cicles i si passa la data prevista sense que apuntis cap regla. |
| Cuenta atrás | Tu pareja verá cuántos días faltan, más o menos, para tu próxima regla. Con eso puede saber cuánto suelen durar tus ciclos y si pasa la fecha prevista sin que apuntes una regla. | La teva parella veurà quants dies falten, més o menys, per a la teva propera regla. Amb això pot saber quant solen durar els teus cicles i si passa la data prevista sense que apuntis cap regla. |
| Calendario | Tu pareja verá las fechas y la duración de tus seis últimas reglas, y la próxima prevista. Si la prevista desaparece sin que apuntes una regla, puede notarlo. | La teva parella veurà les dates i la durada de les teves sis últimes regles, i la propera prevista. Si la prevista desapareix sense que apuntis cap regla, ho pot notar. |
| Todos, debajo | Aunque no compartas el calendario, con la fase o la cuenta atrás tu pareja puede ir conociendo tus fechas con el tiempo. | Encara que no comparteixis el calendari, amb la fase o el compte enrere la teva parella pot anar coneixent les teves dates amb el temps. |

**Por qué no por web.** Para que una web le muestre lo que ve él con sus datos, habría que enviarlos a otro sitio, y eso rompe el modelo. Por web solo se puede enseñar una demostración con datos ficticios, que es útil para conocer Consona, pero no dice qué ve él de ella. Puede añadirse como enlace aparte.

**Límites que hay que decir en la vista:**

* Muestra lo que él puede ver, no lo que está mirando. La app no sabe si él la abre ni cuándo, y no se lo dice a nadie.
* Es una simulación con los datos de ella, no una confirmación de lo que conserva la app de él.
* Si las dos apps tienen versiones distintas, el contenido educativo puede variar un poco. La vista indica la versión con la que se ha generado.
* Lo que él tenga apuntado fuera de la app (una captura, una nota) queda fuera.

### 2.2. Indicador permanente y discreción de la app de ella (decidido el 01-12)

Decisiones V-04 y V-09 de la [evaluación de violencia tecnológica](./CON-013_VIOLENCIA_TECNOLOGICA.md) (JUA-44).

* **Indicador permanente (V-04).** La pantalla principal de la app de ella dice siempre, en una línea, qué comparte y desde cuándo, con un acceso directo a dejar de compartir:
  > ES: Compartes con tu pareja: fase y cuenta atrás, desde el 3 de marzo. · Dejar de compartir

  Si alguien activó algo desde su móvil sin que ella lo supiera, lo ve la siguiente vez que abre la app. Tras una ruptura, le recuerda que sigue compartiendo. El texto final lo revisa la persona experta de JUA-44.
* **Se calcula en local** con el consentimiento por alcance y la fecha en que aceptó cada uno (§4.1). No necesita red. Cada alcance tiene su propia fecha: si un día se añade el calendario, su «desde» es ese día, aunque la fase se comparta desde antes (10-12).
* **Cambios recientes (10-12, revisión del 08-12, US-05).** La app de ella guarda, solo en su móvil, un registro de los últimos 90 días con lo que cambia el vínculo: emparejamientos, alcances que empieza o deja de compartir, dejar de compartir y cierres que llegan de la otra app, cada uno con su fecha y hora. Así ve lo que alguien haya hecho con su móvil, aunque lo deshiciera después: por ejemplo, activar el calendario, abrir la app para que salga el historial y volver a desactivarlo. No se borra al cerrar el vínculo ni se puede borrar suelto (solo con «borrar todo», US-07). Ejemplo de texto, pendiente de JUA-28 y de la persona experta de JUA-44:
  > ES: Cambios recientes · 3 de marzo, 23:40: empezaste a compartir el calendario.
  > CA: Canvis recents · 3 de març, 23:40: vas començar a compartir el calendari.

  **Pendiente de JUA-44:** la revisión propone además que ampliar lo compartido surta efecto con un retraso y un aviso en la siguiente apertura. Desde el 17-12 el retraso ya existe: lo que ella amplía va en el sobre del día siguiente y él lo ve a las 01:01 (§6.1). Falta decidir el aviso.
* **Hasta cuándo lo ve él (D-11, decidido el 01-12; peor caso desde el 09-12).** Debajo, la fecha de vigencia del último sobre que ha salido de su app (§5.3), no la de la última apertura. Se guarda antes de enviarlo: si el servidor intermediario guarda el sobre y la respuesta se pierde, él puede verlo hasta esa fecha, así que el indicador nunca dice menos de lo que él puede ver:
  > ES: Tu pareja puede verlo como máximo hasta el 31 de diciembre. Se renueva una vez al día, cuando abres Consona con conexión.
  > CA: La teva parella ho pot veure com a màxim fins al 31 de desembre. Es renova un cop al dia, quan obres Consona amb connexió.

  *(28-12, revisión clínica de JUA-16, SUG-06: «puede verlo como máximo», como el caso de error. Debajo, un «Más información» con la renovación, la retirada y las copias externas: [`app-ella-sugerencias-v0.1.2.md`](../education/app-ella-sugerencias-v0.1.2.md), SUG-06.)*

  **Cuándo le llegan los cambios (17-12, §6.1).** Lo que ella cambie no le llega a él al momento, salvo dejar de compartir. Texto de ejemplo; lo revisan JUA-28 y JUA-44, y el catalán, JUA-66:
  > ES: Tu pareja no ve los cambios al momento: le llegan en uno o dos días, si abres Consona. Lo que dejes de compartir le llega enseguida.
  > CA: La teva parella no veu els canvis al moment: li arriben en un o dos dies, si obres Consona. El que deixis de compartir li arriba de seguida.

  Si no ha llegado la confirmación del último envío, o ella abrió la app sin conexión, lo dice, y la fecha pasa a ser un máximo:
  > ES: No se ha podido actualizar. Tu pareja puede verlo como máximo hasta el 28 de diciembre.
  > CA: No s'ha pogut actualitzar. La teva parella pot veure-ho com a màxim fins al 28 de desembre.

  * Es una fecha y no una cuenta atrás de días: se entiende de un vistazo y no cambia mientras la app está abierta.
  * **«Hasta» es un máximo.** Si ella deja de compartir antes, la app de él lo borra en cuanto se abre con conexión (§6.4).
  * **Él no ve ningún contador.** Su app pasa al estado neutro cuando llega la fecha (§6.2).
  * El «Más información» dice que es la app de Consona de él la que lo borra en esa fecha, y que lo que él haya copiado fuera de la app, o una app modificada, queda fuera.
  * **«Hasta» no asegura que él lo esté viendo (10-12).** Su app puede dejar de mostrarlo antes de esa fecha: si su reloj fue adelantado (§6.2) o si ella envió más de 10 000 sobres sin que él abriera la app (§5.5). La app de ella no puede saberlo. El «Más información» también lo dice.
  * Se explica también al dar el consentimiento (JUA-28). Sin notificaciones fuera de la app.
  * El texto final, en las dos lenguas, lo revisan JUA-28 y la persona experta de JUA-44.
* **Nombre identificable (V-09, cambiado el 17-12).** La app de ella se llama «Consona Ella»: ella tiene soberanía sobre su teléfono, y el nombre dice qué app es (revisión de la persona experta de JUA-44). El icono, en JUA-41. *Antes (01-12): nombre e icono que no dijeran «ciclo», «regla» ni «Consona».*
* **Mensajes contra la coerción (V-11, 17-12).** La bienvenida, el consentimiento y la ayuda de la app de ella dicen que Consona no es una app de control y que no tiene que aceptar presiones; la app de él, en su bienvenida, que presionarla no tiene cabida. Textos ES/CA en CON-013, V-11.
* **Dos formas de dejar de compartir (V-08, 17-12, revisión de la persona experta de JUA-44).** Las dos, sin passkey (D-15). Textos de ejemplo; los revisan JUA-28 y la persona experta, y el catalán, JUA-66:
  > ES: Dejar de compartir ya: tu pareja deja de verlo en cuanto abra su app con conexión.
  > CA: Deixar de compartir ara: la teva parella deixa de veure-ho tan bon punt obri la seva app amb connexió.

  > ES: Dejar que caduque: no se envía nada más. Tu pareja ve lo último hasta el 31 de diciembre y después, nada. Puedes reanudar o dejar de compartir cuando quieras.
  > CA: Deixar que caduqui: no s'envia res més. La teva parella veu l'últim fins al 31 de desembre i després, res. Pots reprendre o deixar de compartir quan vulguis.

  «Dejar que caduque» es una pausa dentro del vínculo (`dejarQueCaduque()` en el prototipo): no sale ningún envío más, salvo una retirada pendiente (§6.1), y ella sigue apuntando. El indicador lo dice:
  > ES: En pausa: tu pareja ve lo último que compartiste hasta el 31 de diciembre; después, nada.
  > CA: En pausa: la teva parella veu l'últim que vas compartir fins al 31 de desembre; després, res.

  Reanudar pide passkey, como volver a compartir, y envía al momento. Retirar algo durante la pausa sale enseguida y renueva la fecha, porque es lo único que se envía. Tras 90 días sin envíos, el vínculo queda cerrado (§6.5). **Límite:** el sobre del día, si ya salió al abrir la app, se publica a las 01:01 y alarga la fecha un día.
* **Aviso al retirar algo (V-12, 17-12, revisión de la persona experta de JUA-44).** Cuando ella va a dejar de compartir una parte, antes de pedir la passkey la app le enseña cómo lo verá él a partir de entonces, con la misma función que la vista previa (§2.1), qué deja de ver y la opción de dejar de compartir del todo (`antesDeRetirar()` en el prototipo; sin red, sin passkey y sin cambiar nada). Textos de ejemplo; los revisan JUA-28 y la persona experta, y el catalán, JUA-66:
  > ES: Así lo verá tu pareja a partir de ahora. Notará que ya no está el calendario. · Dejar de compartir del todo
  > CA: Així ho veurà la teva parella a partir d'ara. Notarà que ja no hi és el calendari. · Deixar de compartir del tot

  Retirar algo se sigue notando (US-04, inherente): el aviso hace que ella lo sepa antes de confirmar.
* **Registrar sin compartir (V-10, 17-12, revisión de la persona experta de JUA-44).** Al apuntar una regla, o después, ella puede marcarla como «solo para mí». Cuenta para su estimación, pero no para lo que le llega a él: para él es como si no la hubiera apuntado, y pasada la fecha prevista ve «sin fecha reciente», como cuando no apunta nada. Pide passkey, como apuntar una regla. Marcar como «solo para mí» una regla ya compartida le llega a él con el sobre del día siguiente, como borrarla (§6.3). Textos de ejemplo; los revisan JUA-28 y la persona experta, y el catalán, JUA-66:
  > ES: Solo para mí: tu estimación la tiene en cuenta; para tu pareja es como si no la hubieras apuntado.
  > CA: Només per a mi: la teva estimació la té en compte; per a la teva parella és com si no l'haguessis apuntat.

  La otra forma de V-10, la pausa, es «dejar que caduque» (V-08, arriba).
* **Salida rápida (11-12, revisión del 08-12, US-07).** Un botón siempre visible en la app de ella. Al pulsarlo, por este orden:
  1. **La app quita de la pantalla, al momento, todo dato de ella y se bloquea.** Para volver a ver algo hace falta la passkey (D-C, §8). Es el paso que protege.
  2. **Abre la página de un buscador conocido delante de la app.** En una app instalada, la web de fuera se abre encima (en iPhone, una ventana de Safari; en Android, una pestaña de Chrome); en el navegador, sustituye a la página con `location.replace`, para que «Atrás» no vuelva a la app. Sirve para disimular.
  3. **La app sigue abierta debajo, bloqueada.** Ninguna app puede cerrarse sola: ni una web app (`window.close()` no hace nada en una app instalada) ni una nativa en iPhone. En el selector de apps tiene que verse la pantalla vacía; para quitarla de ahí, ella la desliza fuera, como cualquier app. El «Más información» se lo dice.

  No espera a nada, no llama al servidor intermediario y no se anota en el registro de cambios; un envío o un cierre que ya estuvieran en curso siguen solos. **Por comprobar en el banco de dispositivos, en iPhone y Android, antes del piloto:** cómo se ve el buscador delante, qué pasa al cerrarlo y que el selector de apps muestra la pantalla vacía. El banco ya vio que tapar los datos al pasar a segundo plano no basta (PA-19); aquí se vacía antes de abrir el buscador, pero hay que verlo. Qué buscador, y si hace falta también un gesto, lo decide JUA-44. **Modo señuelo o de coacción: fuera** de la primera versión.
* **Ayuda (11-12, US-07).** Una pantalla de la app de ella con el 112, el 024 *(desde el 28-12, revisión clínica de JUA-16, PR-24)*, el 016 (teléfono, WhatsApp 600 000 016 y correo 016-online@igualdad.gob.es) y, en Cataluña, el 900 900 120. Va escrita en la propia app: abrirla no llama al servidor intermediario, no carga nada de fuera, no cambia la dirección de la página (no queda en el historial del navegador) y no se anota en el registro. Solo tiene enlaces para llamar, ninguno a una web. La app de él no tiene esta pantalla, con su salida rápida y su «borrar todo» (CON-013 §6). *(28-12)* Sí tiene su propia ayuda, con los números generales de urgencia (112, 024 y 016, el mismo texto que DER-02 de «Antes de la regla»; C.3 del mapa de pantallas; condiciones en CON-013, V-13): es contenido fijo, igual para todos, que no dice nada de ella. Ejemplo de texto, pendiente de JUA-28 y de la persona experta de JUA-44:
  > ES: 016: gratuito, confidencial y de día y de noche. La llamada no aparece en la factura, pero sí en el registro de llamadas del móvil: puedes borrarla después.

  **Avisar de un problema (17-12, CON-013 §6):** la ayuda incluye la dirección hola@consonaapp.com para copiarla, sin botón que abra el correo, con el aviso de que el mensaje queda en su correo enviado. Texto ES/CA en CON-013 §6.
* **Borrar todo (11-12, US-07).** Con passkey (§8). Cancela un emparejamiento en curso o cierra el vínculo (§6.4), y borra sus fechas, lo que comparte, las fechas «desde», el registro de cambios y la fecha del vínculo anterior. Sin conexión, solo quedan la referencia del buzón, la clave de cierre y la fecha hasta la que él lo ve, para el aviso «Cerrando el vínculo: tu pareja lo ve como máximo hasta el {fecha}»; al enviarse el cierre, no queda nada, ni esa fecha. Se conserva el límite de intentos de emparejamiento (§5.2): no dice nada de su ciclo, y borrarlo permitiría saltárselo. La passkey sigue en el gestor de contraseñas del móvil: el «Más información» explica cómo borrarla desde los ajustes del sistema. Sustituye, para ella, al «borrar todo» de la pantalla C.1, hoy parcial.

## 3. Qué cambia respecto a CON-008

CON-008 se diseñó para un servidor intermediario de estados sin contenido. Con JUA-42 (opción 3), el servidor intermediario transporta además un sobre cifrado. El resto de sus reglas se mantiene: ruta única, `POST`, esquema cerrado, sin cookies, `no-store`, errores genéricos y sin listados.

| Operación (CON-008 §5.1) | Primera versión |
|---|---|
| `bootstrap` | Se divide en `pair_open`, `pair_commit`, `pair_key`, `pair_reveal`, `pair_poll`, `pair_confirm` y `pair_cancel` (§5.2). |
| `transition` | `put_envelope` (solo ella) y `close` (cualquiera de los dos, §6.4). |
| `retrieve` | `get_envelope` (él, al abrir su app). |
| Campos nuevos | `envelope`: blob opaco de tamaño fijo. `envelope_number`: número del sobre, en claro (§5.4). `immediate`: el sobre lleva una retirada y se publica al momento (§6.1, 17-12). `write_proof`, `read_proof` y `close_proof`: pruebas de posesión (§5.4). |

No hay operación para sustituir credenciales ni para recuperar un buzón: los verificadores se fijan al emparejar y no cambian (D-10).

Estos cambios se formalizan en CON-008 y en ADR-003 (JUA-29) cuando se acepte JUA-42 (§6 de ese documento).

## 4. Datos en cada sitio

### 4.1. Inventario

| Dato | Móvil de ella | Servidor intermediario | Móvil de él |
|---|---|---|---|
| Fechas de inicio y duraciones | Sí, las de los últimos 6 ciclos: 7 inicios (11-12, PD-01) | Solo dentro del sobre, y solo si ella comparte el calendario o el historial (D-12) Nunca las marcadas «solo para mí» (V-10). | Solo si ella comparte el calendario o el historial, y solo las que muestra esa pantalla (§5.3) |
| Duración habitual de su ciclo y de su regla, si las indica (28-12, CON-033 §6) | Sí, hasta que las retire o «borrar todo» | No: ningún campo del sobre las nombra | No como tales, pero el resultado cambia con ellas y puede deducirlas (debajo) |
| Resultado de cada alcance: fase de hoy y previsión de 35 días con sus rótulos, cuenta atrás en intervalo | Calculado al enviar, no guardado | Solo dentro del sobre | Sí, el del último sobre vigente |
| Variables consentidas | Sí | Solo dentro del sobre | Sí, si el alcance lo permite |
| Consentimiento por alcance | Sí | No | No. Solo recibe el resultado de los alcances que ella comparte (D-B) |
| Fecha de aceptación de cada alcance (§2.2) | Sí | No | No |
| Registro de cambios recientes, 90 días (§2.2) | Sí, hasta «borrar todo» | No | No |
| ~~Papelera (30 días)~~ | **Desaparece (11-12, PD-01):** borrar es borrar | — | — |
| Fase, día, ventana, estimación | Calculadas, no guardadas | No | No las calcula: muestra el resultado del sobre |
| Aplazamiento de sugerencias | Sí | No | No |
| Claves privadas del vínculo | Sí | Nunca | Sí |
| Claves públicas del vínculo | Sí | Solo durante el emparejamiento | Sí |
| Verificadores de `write_proof`, `read_proof` y `close_proof` | No | Sí (hashes o claves públicas), fijos durante el vínculo | No |
| Referencia del buzón | Sí (derivada), fija | Sí | Sí (derivada), fija |
| Último día de actividad del buzón | No | Sí, solo el día y sobrescrito (D-06) | No |
| Credencial de la passkey | Sí (el sistema) | No | Sí (el sistema) |
| Número del último sobre | Sí | Sí, para rechazar repeticiones (§5.4) | Sí, el del último aceptado |
| Fecha de vigencia del último sobre aceptado (D-11) | Sí, para el aviso de §2.2 | No | Sí, firmada dentro del sobre |
| Fecha más alta vista por el reloj (H-03) | No | No | Sí |

Las estimaciones se calculan cada vez y no se guardan. Así, borrar un dato de origen no deja un derivado atrás (CON-007 §7). En el móvil de él, el resultado del último sobre sustituye al anterior y se borra al caducar.

**Lo que el resultado deja ver (D-12; corregido el 17-12, D2 parte 2).** La fase de hoy con el día del ciclo deja deducir cuándo empezó la regla en curso, y la previsión, cuándo podría llegar la siguiente: es lo que él ve en pantalla y no se puede evitar. Si ella no comparte el calendario ni el historial, las fechas y duraciones de sus reglas anteriores no viajan tal cual, **pero él puede reconstruirlas** si guarda lo que ve cada día: cada regla que ella apunta cambia la fase y el día del ciclo. Se le dice a ella junto a cada alcance (§2.1).

**Duraciones habituales (28-12; anotado el 29-12).** Son opcionales y no son un alcance: declararlas o cambiarlas pide passkey (§8), se quedan en el móvil de ella y solo ajustan el cálculo, que le llega a él con el sobre del día siguiente (§6.1). Pero él puede deducirlas. La del ciclo, por la cuenta atrás o la próxima regla prevista, sobre todo con menos de dos ciclos apuntados, que es cuando se usa. La de la regla, por los días de menstruación de la fase; y, si ella comparte el calendario, porque una regla sin duración apuntada lleva la habitual marcada como referencia, y sin indicarla son siempre 5 días. Los textos de §2.1 ya dicen que él puede saber cuánto suelen durar sus ciclos con la fase o la cuenta atrás; **falta decidir si el de la fase o el del calendario mencionan también la duración de la regla** (producto, con JUA-28 y la persona experta de JUA-44).

### 4.2. Almacenamiento

* **IndexedDB** para todo lo persistente. Una base por papel, con versión de esquema.
* **Cifrado en reposo:** cada registro se cifra con una clave AES-GCM. Hay dos niveles (D-14):
  * **Con PRF (exigido en el piloto si el prototipo confirma soporte):** la clave de los datos se envuelve con una clave derivada del desbloqueo mediante la extensión PRF de WebAuthn (§8). Sin desbloqueo, los datos no se pueden descifrar, ni siquiera con el código de la propia app.
  * **Sin PRF:** una clave creada con `extractable: false` y guardada en la propia IndexedDB. Protege frente a copias del almacenamiento hechas fuera de la app, como algunas copias de seguridad del sistema o análisis forenses del disco. **No** protege frente a código del mismo origen, que puede usarla sin desbloqueo: el desbloqueo solo tapa la pantalla. «No extraíble» no significa hardware seguro.
  * **Qué no protege ninguno de los dos:** a quien tiene el móvil desbloqueado con la app abierta, a quien obliga a desbloquear y a un código malicioso que se ejecute mientras la app está desbloqueada. Hay que decirlo así, sin prometer más.
  * **Fuera del envoltorio PRF:** la referencia del buzón y la capacidad de cierre (§5.1), cifradas solo con la clave no extraíble. Así, ella puede dejar de compartir aunque pierda la passkey (D-15, §6.4). Con ellas no se pueden leer datos ni ampliar lo que se comparte.
* **Persistencia:** pedir `navigator.storage.persist()`. Si el navegador lo deniega, puede borrar los datos por falta de espacio, y en iOS Safari los borra si la web no se usa en 7 días salvo que esté instalada en la pantalla de inicio. Como no hay copia de seguridad (§7, D3b), perderlos obliga a volver a apuntar la última regla. **Decisión (D-03, ampliada el 03-12):** la app de ella exige estar instalada en la pantalla de inicio antes de compartir nada, **en iPhone, iPad y Android**; lo comprueba con el modo de visualización `standalone`. *(Hasta el 03-12, en Android solo se recomendaba. El banco de dispositivos mostró que Chrome no garantiza la persistencia sin instalar: la negó a una página en el navegador y la concedió a la app instalada. Sin ella, puede borrar los datos si falta espacio.)*
  * **Botón de instalación visible (decidido el 03-12):** las dos apps muestran un botón «Instalar» mientras no estén instaladas, sin obligar a buscar la opción en el menú del navegador. En Android, con Chrome, el botón abre el diálogo del navegador (evento `beforeinstallprompt`). En iPhone, Safari no deja instalar desde la página: el botón muestra los pasos (botón de compartir > «Añadir a pantalla de inicio»). En la app de ella, el botón y el nombre que se instala siguen V-09: no dicen «ciclo», «regla» ni «Consona».
* **Borrado:** para borrar, se borran los registros y la clave de cifrado en reposo. Sin clave, cualquier resto ilegible no se puede descifrar. Inventario completo en §11.

## 5. Claves y emparejamiento

### 5.1. Claves de cada dispositivo

**Inventario de claves (JUA-43, X-12; actualizado el 03-12).** Cada clave tiene un solo uso. Las que se derivan con HKDF llevan una etiqueta `info` propia (por ejemplo, `consona/v1/sobre`), para que una no sirva en lugar de otra.

| Clave | Quién la tiene | Cuándo se crea | Para qué | ¿Sale del móvil? | Cuándo se destruye |
|---|---|---|---|---|---|
| Par de intercambio (X25519) | Cada móvil | Al emparejar, nuevo en cada intento | Derivar el secreto compartido. | No | Al terminar el emparejamiento. |
| Secreto compartido | Los dos | Al emparejar, por X25519 y HKDF sobre el registro del emparejamiento (§5.2) | Derivar las cuatro claves siguientes. | No | En cuanto se derivan. Así no queda nada que reconstruya claves pasadas. |
| Clave de confirmación | Los dos | Derivada del secreto compartido | Demostrar al final del emparejamiento que los dos tienen el mismo secreto (§5.2). | No | Al terminar el emparejamiento. |
| Clave del sobre número *n* | Los dos | La primera, derivada del secreto compartido; cada una, de la anterior con HKDF (§5.3) | Cifrar y descifrar el sobre *n*. | No | Al pasar a la siguiente. |
| Referencia del buzón | Los dos | Derivada del secreto compartido | Localizar el buzón. Fija durante el vínculo (D-13). | No | Al cerrar el vínculo. |
| Secreto de lectura | Él | Derivado del secreto compartido | `read_proof`. El servidor intermediario guarda solo su hash. | No | Al cerrar el vínculo. |
| Par de firma de los sobres (Ed25519) | Ella (privada); él (pública) | Al emparejar | Firmar cada sobre. Él comprueba que viene de ella y no de otra persona, ni siquiera de él mismo. | No | Al cerrar el vínculo. |
| Par de escritura (Ed25519) | Ella (privada); el servidor intermediario (pública) | Al emparejar | `write_proof`: solo ella puede sustituir el sobre. Separado del de firma, para que el servidor intermediario nunca tenga una clave que valga para los sobres. | No | Al cerrar el vínculo. |
| Par de cierre (Ed25519) | Cada móvil el suyo (privada); el servidor intermediario (las dos públicas) | Al emparejar | `close_proof`: cualquiera de los dos puede cerrar el vínculo. Fuera del envoltorio PRF (§4.2). | No | Cuando el servidor intermediario acepta el cierre (§6.4). |
| Clave de los datos en reposo (AES-GCM) | Cada app | Al instalar | Cifrar el almacén local (§4.2). | No | Al borrar los datos de la app. |

**Las claves X25519 no se guardan nunca (03-12-2026).** Solo existen en memoria mientras dura el emparejamiento; si la app se cierra a mitad, se empieza de nuevo. Además de ser lo que pide el inventario, es obligado: Safari (WebKit, en iOS 27.2.1 y en macOS) guarda las claves X25519 en IndexedDB sin dar error, pero al leerlas devuelve `null`. Las Ed25519, AES-GCM, HMAC y ECDSA sí se conservan ([banco de dispositivos](../../prototipo/banco-dispositivos/resultados/README.md)).

**Ninguna clave sale del móvil:** no hay copia de seguridad (D3b, 10-12), y antes tampoco llevaba ninguna del vínculo (D-10). Por eso todas se crean como no extraíbles cuando Web Crypto lo permite. La cadena de claves de los sobres puede obligar a tener sus bytes en memoria un instante al derivar la siguiente: lo comprueba el prototipo.

**Algoritmos (D-02):** X25519 para el intercambio y Ed25519 para las firmas, de Web Crypto. Al abrirse, la app comprueba que el navegador los tiene. Si no, pide actualizar el móvil antes de emparejar y no ofrece otra vía: un solo código que mantener y probar.

**Postcuántico (14-12, revisión del 08-12, G-07).** X25519 no resiste a un ordenador cuántico. Quien guarde hoy los mensajes del emparejamiento, también el propio servidor intermediario o el alojamiento, podría descifrar después todo el vínculo («guardar ahora, descifrar después», AM-59 de CON-015). La parte simétrica (HKDF con SHA-256 y AES-256-GCM, con claves de 256 bits) no tiene ese problema. Cuando los navegadores que exige la app ofrezcan ML-KEM-768 en Web Crypto, el emparejamiento pasará a un intercambio híbrido, por ejemplo X-Wing (X25519 más ML-KEM-768), sin librerías de terceros (D-02). Un TLS híbrido en el servidor intermediario (§10.1) protege frente a quien grabe la red, pero no frente a quien opera el servidor o el alojamiento, que ven los mensajes del emparejamiento dentro del TLS: la protección de verdad es la del emparejamiento.

### 5.2. Emparejamiento verificado

El intercambio de claves pasa por el servidor (JUA-42 §4.4, punto 2). Un servidor malicioso podría sustituir las claves y leer los sobres. Lo impide el código de 6 cifras que los dos comparan, pero solo si el servidor no puede probar claves hasta dar con el mismo código. Para eso hace falta un **compromiso previo**, como en ZRTP:

```mermaid
sequenceDiagram
  participant A as App que invita
  participant S as Servidor intermediario
  participant B as App invitada
  A->>S: pair_open (ranura temporal)
  A-->>B: código de invitación (en persona, mensaje o teléfono)
  B->>S: pair_commit: hash(claves públicas de B + nonce + registro)
  S->>A: compromiso de B
  A->>S: pair_key: claves públicas de A
  S->>B: claves públicas de A
  B->>S: pair_reveal: claves públicas de B + nonce
  S->>A: claves públicas de B + nonce
  Note over A: comprueba el compromiso
  Note over A,B: los dos muestran el mismo código de 6 cifras,<br/>derivado del registro completo
  Note over A,B: lo comparan en persona o por teléfono<br/>y lo confirman en las dos apps (ella, con desbloqueo)
  A->>S: pair_confirm: prueba de que tiene el secreto
  B->>S: pair_confirm: prueba de que tiene el secreto
  S->>A: prueba de B
  S->>B: prueba de A
  Note over A,B: si las dos pruebas son válidas, el vínculo queda activo
```

**Qué se intercambia (JUA-43, X-04; especificado y aprobado por producto el 03-12).** «Claves públicas» incluye, de cada app, su clave X25519 y su clave pública de cierre; y de la app de ella, además, sus claves públicas de firma de los sobres y de escritura (§5.1). Todas forman parte del **registro del emparejamiento**, junto con la versión del protocolo, la referencia de la ranura, el papel de cada app (ella o él) y el nonce de B. Nada de lo que viaja queda fuera del registro.

* **Compromiso previo.** Cuando B se compromete, todavía no conoce las claves de A. Cuando A envía las suyas, ya no puede cambiar las de B. El compromiso cubre todas las claves públicas de B, no solo la de intercambio.
* **Código de 6 cifras.** Se deriva con HKDF del hash del registro completo, tomando 64 bits y reduciéndolos a 6 cifras. Así, el código es uniforme y cambia si cambia cualquier clave, el papel o la versión. Con el compromiso, un atacante en medio tiene, en cada intento, una probabilidad de uno entre un millón de que los dos códigos coincidan. El protocolo se inspira en ZRTP (RFC 6189), pero no hereda sus garantías: hay que demostrarlas para este diseño en la revisión independiente.
* **Validación.** Cada app rechaza un secreto X25519 nulo (RFC 7748, §6.1) y cualquier mensaje con una versión, un papel o una longitud de clave inesperados.
* **Confirmación de los dos.** Cada persona confirma en su app que el código coincide; en la app de ella, con desbloqueo. «No coincide» en cualquiera de las dos aborta, borra las claves del intento y la ranura. Para borrar la ranura, la app pide `pair_cancel` al servidor intermediario; lo hace también al cancelar y cuando la sesión falla. Sin red, la ranura caduca sola a los 10 minutos (14-12, revisión del 08-12, G-09: hasta entonces solo se borraba en la app).
* **Emparejad juntos (14-12, revisión del 08-12, PD-03).** Las pantallas de emparejamiento de las dos apps, la que invita y la invitada, lo dicen antes de mostrar el código de invitación:
  > ES: Lo mejor es que os emparejéis juntos, con los dos móviles delante. Si no podéis, copia el código y envíaselo: caduca en 10 minutos.
  > CA: El millor és que us emparelleu junts, amb els dos mòbils al davant. Si no podeu, copia el codi i envia-l'hi: caduca en 10 minuts.

  *Cambiado el 17-12 (revisión de la persona experta de JUA-44): antes, «Emparejad los dos juntos, con los dos móviles delante». Las dos formas valen; el texto lo deja claro y dice que el código caduca.* Es una recomendación: la app no lo comprueba. Comparar el código por teléfono sigue siendo posible, porque se mantiene el código de 6 cifras y no se empareja solo por QR en persona (D1, decidido el 09-12). Con los dos delante, ella ve lo que confirma y lo que consiente en su propio móvil. El texto final, en las dos lenguas, lo revisan JUA-28 y la persona experta de JUA-44.
* **Prueba de posesión.** Tras confirmar, cada app envía un código de autenticación del registro hecho con la clave de confirmación (§5.1). Solo si la del otro es válida queda activo el vínculo. Es una confirmación de claves, no una defensa frente a quien se pone en medio: quien está en medio tiene los dos secretos y puede calcular las dos pruebas, así que frente a eso solo protege la comparación del código de 6 cifras (G-04 de las garantías declaradas). Hasta que el vínculo está activo no se comparte nada; después, ella elige qué comparte, da su consentimiento y sale el primer sobre.
* **Intentos (H-07, X-04).** Cada intento usa claves, nonce y ranura nuevos. Cada app cuenta los intentos fallidos o cancelados: tras dos seguidos, avisa de que puede haber un problema y recomienda emparejar en otra red; tras tres, no deja abrir otra ranura durante una hora (aprobado por producto el 03-12). El aviso solo no basta: el límite es lo que impide sumar intentos. El intento se guarda en el móvil al abrir la sesión, así que recargar la app no lo borra (10-12). Un fallo provocado por un tercero que conozca el código de invitación también cuenta: no se distingue de un ataque en medio (límite aceptado el 10-12, G-02).
* La ranura de emparejamiento caduca a los 10 minutos y se borra al terminar (JUA-43, decidido el 01-12).
* **Código de invitación (decidido el 14-12, revisión del 08-12).** Es la propia ranura: 40 bits al azar que reparte el servidor intermediario, que nunca reparte una ranura en uso. La app que invita lo muestra en grande como 8 caracteres en base 32 de Crockford, en dos bloques (`K7QM-4TXR`), con un botón «Copiar». No hay enlace ni QR. En persona se lee y se teclea; por mensaje se copia y se pega; por teléfono se dicta. Al leerlo, la app admite minúsculas, espacios y guiones, y lee la I y la L como 1 y la O como 0; la U no está en el alfabeto. Un código mal escrito da error sin enviar nada y no cuenta como intento. Lleva letras y el de verificación son 6 cifras: no se confunden. La caducidad sigue en 10 minutos, y una sesión caducada cuenta como intento fallido. La pantalla lo dice:
  > ES: Caduca en 10 minutos. Emparejad cuando estéis los dos a la vez.
  > CA: Caduca en 10 minuts. Emparelleu-vos quan hi sigueu tots dos alhora.

  El código solo localiza la ranura; no es secreto de seguridad. Lo que protege es la comparación del código de 6 cifras. Adivinarlo no compensa: con 2⁴⁰ códigos posibles y como mucho 1 000 ranuras abiertas a la vez (§10.1), hacen falta unos mil millones de intentos por acierto, y acertar solo deja estropear ese emparejamiento (límite aceptado el 10-12, G-02). Sin enlace no hay página web ni vista previa de mensajería por la que pase: el mensaje solo lleva 8 caracteres. El texto final, en las dos lenguas, lo revisan JUA-28 y la persona experta de JUA-44.
* **Puede invitar cualquiera de los dos** (D-07, decidido el 26-11). Invite quien invite, la confirmación del código y el consentimiento se hacen siempre en la app de ella.
* **Móvil nuevo, emparejamiento nuevo (D-10).** Es la única forma de compartir desde otro móvil, de ella o de él. No se hereda nada: ni claves, ni consentimiento (al cerrar un vínculo se borra su elección de qué compartir, y en el nuevo vuelve a elegir, con passkey), ni datos de ella en el móvil de él.
* **Un vínculo a la vez (decidido el 09-12).** La app de ella solo empareja si no tiene un vínculo activo ni un cierre pendiente. «Emparejar de nuevo» cierra antes el vínculo actual (§6.4) y, si el cierre no llega al servidor intermediario, no abre el emparejamiento:
  > ES: Estamos terminando de cerrar el vínculo anterior. Vuelve a intentarlo cuando tengas conexión.
  > CA: Estem acabant de tancar el vincle anterior. Torna-ho a provar quan tinguis connexió.

  Con una red lenta, la respuesta a un envío del vínculo anterior puede llegar cuando ya hay uno nuevo: la app la ignora, porque solo cuenta la respuesta del vínculo actual.

  Durante un emparejamiento, «dejar de compartir» lo cancela. Si ella cancela mientras se crea el buzón, su app lo cierra en cuanto el servidor intermediario lo confirma, y la app de él, al ver el cierre, lo borra todo: no queda un buzón huérfano (10-12). Sin conexión, ese buzón, vacío, se borra a los 90 días sin envíos (§6.5).

  Mientras no pase la fecha de vigencia del último sobre del vínculo anterior, el indicador (§2.2) lo sigue diciendo, también durante y después del emparejamiento nuevo:
  > ES: Vínculo anterior: pudo verlo como máximo hasta el 28 de diciembre.
  > CA: Vincle anterior: ho va poder veure com a màxim fins al 28 de desembre.
* **Si él pierde el móvil, se lo roban o se le rompe.** El cierre no necesita ese móvil: lo envía la app de ella. Mientras ella no cierre, quien tenga el móvil y pueda desbloquear la app seguiría recibiendo lo que comparte. La app de él lo explica en «Datos» *(hasta el 29-12, en su ayuda; CON-013, V-13)*:
  > ES: Si pierdes el móvil, pídele que deje de compartir o que os emparejéis de nuevo.
  > CA: Si perds el mòbil, demana-li que deixi de compartir o que us torneu a emparellar.
* **Modelo formal.** Hay un modelo simbólico de este emparejamiento en ProVerif ([`proverif/`](./proverif/README.md)). Con un servidor intermediario que puede provocar errores y reintentos, las claves se autentican en los dos sentidos y lo que ella comparte sigue en secreto. Es un modelo escrito a mano, no el código: si el emparejamiento cambia, hay que revisarlo.

### 5.3. Sobre

* **Contenido**, antes de cifrar (D-12, decidido el 01-12): versión, número del sobre, fecha de emisión, fecha de vigencia y **el resultado de cada alcance que ella comparte**, calculado en su móvil con el mismo motor que la vista de §2.1. Después, relleno hasta el tamaño fijo.

  | Alcance | Qué va en el sobre |
  |---|---|
  | Fase | La fase de cada día, desde hoy hasta 35 días después, con su rótulo («estimada» o, pasada la ventana prevista sin una fecha nueva, «sin estimación», sin fase; antes del 28-12 había también «sin fecha reciente» con una fase supuesta), el día del ciclo cuando se muestra y la ventana de la fase. Lo justo para pintar «Hoy» y la rueda (panel §3 y §3.1). |
  | Cuenta atrás | El intervalo de cada día de esos 35 (por ejemplo, «dentro de 3 a 7 días»). |
  | Calendario o historial | Solo si ella los comparte: las fechas de inicio y duración de las reglas anteriores, 6 como máximo, y la próxima prevista en intervalo (panel §3.4; desde el 28-12, una sola, por la revisión clínica de JUA-16). |
  | ~~Franja de edad~~ | **Fuera (decidido el 09-12, aplicado el 17-12; revisión del 08-12, D4):** él no la necesita para acompañar. La app de ella ya no la pide, y la de él descarta un sobre que la traiga. |
  | Variables | **Fuera del piloto** (09-12, D4): aún no existen. Cuando se activen, lo que diga su consentimiento (CON-009). |

  Un alcance que ella no comparte no aparece, ni siquiera vacío. **La previsión cubre 35 días** (confirmado por producto el 03-12), algo más que la vigencia, para que mientras el sobre esté vigente él tenga siempre la fase del día, también con diferencias de reloj. Ya no viajan las fechas y duraciones de seis ciclos para que la app de él calcule: aunque su app no las mostrara, una app modificada podría leerlas (X-10).
* **Cifrado:** AES-256-GCM con nonce aleatorio de 96 bits. Cada clave cifra un solo sobre, así que no hay riesgo de repetir nonce con la misma clave. Datos asociados: versión del protocolo, referencia del buzón y número del sobre.
* **Clave encadenada por sobre (JUA-43, H-05; D-13):** la clave del sobre *n* se deriva de la del sobre *n−1* con HKDF. La app de ella deriva la siguiente y borra la anterior en cada envío. La app de él, al aceptar el sobre *n*, avanza desde la última clave que tiene tantos pasos como haga falta y borra las intermedias. Quien obtenga la clave actual no puede leer sobres anteriores que alguien haya guardado, si la app de él ya los aceptó. **Límites:** una cadena simétrica no protege los sobres futuros si alguien roba la clave actual; para eso habría que emparejar de nuevo. Por la misma razón, tampoco protege los sobres que un servidor intermediario malicioso haya impedido aceptar a la app de él (devolviéndole un sobre antiguo) y haya guardado: si después roban el móvil de él, se pueden descifrar. Cubrirlo exigiría que la cadena avanzara también con el tiempo, y queda fuera del piloto (G-10). No se usa un protocolo como Double Ratchet: para un envío en un solo sentido sería mucha complejidad (X-12).
* **Firma** de ella, con su clave de firma de los sobres, sobre el sobre cifrado y sus datos asociados.
* **Tamaño fijo:** el máximo del contenido de la tabla, con todos los alcances y las variables de la taxonomía v1. Se fija en el esquema del protocolo.
* **Número del sobre (JUA-43, H-02; D-10):** crece en uno en cada envío. **No avanza a saltos** (decidido el 17-12, revisión del 08-12): con un sobre al día (§6.1), el número solo cuenta los días con envío y las retiradas, que él ya ve por la fecha y el servidor intermediario por las peticiones. La app de él solo acepta un sobre con un número mayor que el del último aceptado. Así, el servidor intermediario no puede devolverle un sobre antiguo con datos que ella ya borró, o con un alcance que ya no comparte (§13, R-02). Como el vínculo no se recupera nunca, el número no vuelve atrás y **ya no hace falta la época**: si ella cambia de móvil, empareja de nuevo y el número empieza de cero en un vínculo nuevo, con claves nuevas.
* **Fecha de emisión, solo el día (17-12, revisión del 08-12, US-08):** sin hora, para que quien lea el sobre no sepa a qué hora lo envió ella. Es el inicio de ese día en UTC.
* **Fecha de vigencia (D-11, decidido el 01-12):** 30 días después de la emisión, firmada por ella. La app de él deja de mostrar el sobre al llegar esa fecha, aunque el servidor intermediario siga respondiendo y aunque él consulte el buzón cada día (§6.2). Repetir un sobre no lo renueva: solo un sobre nuevo de ella, con un número mayor, trae una fecha nueva. Así se separan tres cosas que antes iban juntas: que el servidor intermediario responda, que el estado sea reciente y que ella lo siga autorizando (X-05).
  * **Qué no garantiza.** No prueba que el sobre sea el último que ella ha enviado: un servidor intermediario malicioso puede ocultar uno más reciente durante, como máximo, esos 30 días. No borra lo que una app modificada haya copiado. Y depende del reloj del móvil de él (§6.2, H-03).
* **Dos pestañas a la vez (PA-46).** La app de ella construye y envía los sobres de uno en uno, con un bloqueo entre pestañas (Web Locks API), para que dos envíos no usen el mismo número ni la misma clave.

### 5.4. Buzón y pruebas de posesión

* **Referencia del buzón fija (D-13, decidido el 01-12):** se deriva con HKDF del secreto compartido al emparejar y no cambia mientras dure el vínculo. *(Antes rotaba como máximo cada 30 días, con la referencia siguiente dentro del sobre (H-01). La revisión externa mostró que la rotación aportaba poco, porque el servidor intermediario ve qué referencia nueva sustituye a la vieja en la misma petición (X-17), y abría muchos casos de fallo: respuestas perdidas, varias rotaciones sin leer, referencias antiguas retenidas (X-07, X-24).)* El coste: quien guarde el tráfico del servidor intermediario puede seguir a la pareja durante todo el vínculo por la referencia. Pasa a la EIPD (RD-06).
* **`write_proof` (X-11):** en cada `put_envelope`, la app de ella firma con su clave de escritura la operación, la referencia del buzón, el número del sobre y el hash del sobre. El servidor intermediario comprueba la firma con la clave pública que registró al emparejar y **solo acepta un número mayor que el último que aceptó**. Así, repetir una petición antigua no sirve. Él no tiene la clave de escritura, así que no puede sustituir ni borrar el sobre de ella, solo cerrar el vínculo.
* **`read_proof`:** un secreto de 256 bits derivado del secreto compartido, que solo tiene la app de él. El servidor intermediario guarda solo su hash. Leer no cambia nada en el buzón, así que repetir una lectura solo devuelve el mismo sobre cifrado.
  * **Límite (11-12, revisión del 08-12, US-09):** el secreto viaja igual en cada consulta. Quien guarde el cuerpo de una petición de él (un registro del proveedor, de su cortafuegos de aplicación o de una copia) puede consultar el buzón como él mientras dure el vínculo. No lee el contenido ni puede escribir ni cerrar, pero ve si el vínculo está cerrado y, como el número del sobre va en claro, cuántos sobres envía ella: cuántas veces abre su app. **Decisión:** no se cambia el protocolo; se exige que nada registre los cuerpos de las peticiones (§10.1) y se pregunta al proveedor (§10.3, pregunta 8). Si el proveedor no puede asegurarlo, se decide entonces entre cambiar de proveedor y una lectura por desafío (el servidor intermediario manda un valor nuevo y la app de él lo firma), que añade un viaje de ida y vuelta en cada consulta.
* **`close_proof`:** la firma, con la clave de cierre de quien cierra, de la operación y la referencia del buzón. El servidor intermediario tiene las claves públicas de cierre de los dos. Cerrar es idempotente: repetir la petición no cambia nada.
* **Sin sustitución.** Los verificadores se registran al emparejar y no se pueden cambiar. No hay operación para registrar un móvil nuevo en un buzón existente (D-10). Tras un cierre, el servidor intermediario solo responde con el marcador de cierre (§6.4) y rechaza cualquier escritura.
* Ninguna referencia ni prueba va en la URL, en cabeceras ni en cookies (CON-008 §5.3).

### 5.5. Concreción en el prototipo (04-12-2026)

El [prototipo técnico](../../prototipo/README.md) (JUA-65, fases 2 a 4) implementa los apartados 5 a 8 y 10 y fija lo que aquí quedaba abierto. Mientras no exista el esquema formal (§14), el código de `prototipo/protocolo/` es la referencia del detalle:

* **Sobre:** 8 293 bytes: versión (1), número (8), nonce (12), contenido cifrado (8 192 + 16 de autenticación) y firma (64). Los 8 192 bytes de contenido son provisionales.
* **Numeración:** los sobres se numeran desde 1. La clave del sobre 0 sale del emparejamiento y la del sobre n, de la del n−1. La app de él no avanza la cadena más de 10 000 pasos de una vez: si ella envía más de 10 000 sobres sin que él abra la app, la de él los descarta todos y hay que emparejar de nuevo. Con un sobre por apertura, son años; falla en el sentido prudente (10-12).
* **Registro del emparejamiento:** etiqueta, ranura (5 bytes, que es también el código de invitación, §5.2; 16 bytes hasta el 14-12), nonce de B (32 bytes) y las claves públicas de A y de B, cada una con su versión y su papel. El código de 6 cifras sale del hash del registro, no del secreto compartido, para que las dos apps puedan mostrarlo antes de la prueba de posesión. Su seguridad descansa en el compromiso previo.
* **`write_proof`** firma el hash del sobre, no el sobre entero.
* **Contenido:** se rechaza cualquier campo o alcance que no esté previsto, aunque llegue cifrado y firmado (CON-007 §10.1).
* **Creación del buzón:** al terminar el emparejamiento, la app de ella pide `crear_buzon` con los verificadores: su clave pública de escritura, el hash del secreto de lectura y las claves públicas de cierre de los dos. El servidor intermediario borra la ranura en ese momento. Ella deriva el secreto de lectura solo para calcular ese hash y no lo guarda.
* **Cierre visto por ella (corrige un hueco de §6.4):** cuando él cierra, la app de ella no consulta el buzón, solo escribe. Si el buzón está cerrado y la `write_proof` es válida, el servidor intermediario responde «cerrado» al `put_envelope`; si no existe, `not_available`. En los dos casos, la app de ella pierde las claves del vínculo y conserva sus datos. Solo quien tiene la clave de escritura de ella se entera del cierre.
* **Primer contacto de él:** antes de ver el buzón por primera vez, un `not_available` no borra nada en la app de él: todavía no hay datos de ella que proteger.
* **Estado neutro:** tras caducar la vigencia, la app de él sigue en neutro hasta que acepta un sobre nuevo.
* **Respuestas del servidor intermediario:** todas miden 12 288 caracteres, con un sobre en base64url y relleno.
* **Vínculo anterior:** la app de ella no guarda una lista de cierres pendientes: como mucho tiene el del vínculo actual (un vínculo a la vez, §5.2), y `emparejarDeNuevo()` cierra antes de abrir la sesión. La app de él sí guarda el cierre de su vínculo anterior en una lista y lo reintenta en cada apertura hasta que el servidor intermediario lo acepta.
* **Sesión de visualización (D-C):** 5 minutos, provisional. La vista de los datos de ella se cierra sola y, para volver a verla, hay que desbloquear; al desbloquear se consulta el buzón.
* **Passkey:** la piden confirmar el código, cambiar lo que se comparte, registrar o borrar una regla y, en la app de él, cerrar el vínculo y desbloquear la vista. Dejar de compartir no la pide (D-15).
* **Concurrencia** ([revisión del código del 04-12](./CON-015_REVISION_CODIGO_2026-12-04.md)):
  * La app de ella lee y guarda el estado del emisor de sobres (número y clave) **dentro** del bloqueo entre pestañas. Si lo leyera antes, dos pestañas emitirían el mismo número con la misma clave (RC-01).
  * Si ella deja de compartir mientras se emite un sobre, ese sobre no sale.
  * Un reintento de cierre solo cambia el estado si el cierre sigue pendiente (RC-03).
* **Límite de intentos en las apps (RC-02):** cuentan como fallo cancelar, que el código no coincida y abrir una sesión nueva con otra a medias.
* **Fechas del sobre (RC-05 y RC-06, aprobadas el 04-12):**
  * La app de él descarta un sobre si su vigencia no es exactamente la emisión más 30 días, o si la emisión va más de 24 horas por delante de su reloj. Así un reloj adelantado en el móvil de ella, o atrasado en el de él antes de recibir nada, alarga la cota como mucho 24 horas.
  * Un retroceso del reloj de él de hasta 5 minutos no deja la vista en neutro. La vigencia se compara con la fecha más alta vista, así que tampoco alarga nada.
  * Un reloj que no da un número válido no da ningún sobre por bueno, no muestra nada y no se guarda como fecha más alta vista (10-12).
  * La app de ella avisa en el indicador si su reloj marca una hora anterior a la de su último envío, pero sigue enviando: bloquearlo le impediría hacer llegar una retirada parcial.
* **Creación del buzón (RC-07 y RC-08):** el servidor intermediario exige que la clave de escritura y las de cierre sean las publicadas en la ranura, y una firma de la app de ella con su clave de escritura. Repetir la misma petición, por una respuesta perdida, responde «ok». Si dos copias llegan a la vez, el servidor intermediario vuelve a comprobar si el buzón existe después de verificar la firma, y nunca sobrescribe uno que ya existe: un buzón ya usado o cerrado no se reinicia ni se reabre (10-12). En el servidor real, además, la referencia del buzón lleva una restricción de unicidad en la base de datos.
* **Respuestas del servidor intermediario (RC-09, aceptado):** `put_envelope` y `close` distinguen «no existe» de «prueba no válida». Solo lo aprovecha quien ya conoce la referencia, que puede saberlo igualmente con `get_envelope`.
* **Indicador tras un cierre (RC-10):** cuando el servidor intermediario responde que el buzón está cerrado o no existe, la app de ella conserva solo la fecha de vigencia y muestra «pudo verlo como máximo hasta el {fecha}» hasta que pasa.
* **Doble cierre de él (RC-14):** si él pide cerrar y el cierre está pendiente, la app lo reintenta sin volver a pedir passkey.

## 6. Flujos

### 6.1. Envío diario (ella)

*Hasta el 17-12, un sobre en cada apertura (JUA-42 §4.5). Desde entonces, un sobre al día, para que él no sepa a qué hora ni cuántas veces abre ella la app (revisión del 08-12, US-02, US-08 y US-12; D2, parte 1). Sigue sin verse cuándo confirma ella una regla: el servidor intermediario ve los días con apertura, no los cambios.*

1. Ella abre su app. Si hay algo que confirmar, la sugerencia aparece dentro de la app (JUA-42 §3).
2. **Si hoy aún no ha salido ningún sobre**, la app calcula el resultado de cada alcance, construye el sobre con el estado completo, aunque no haya cambios, y lo envía con `put_envelope`. Si ya salió, no envía nada: **lo que ella cambie después ese día va en el sobre del día siguiente.** Así un segundo envío no delata un cambio, por ejemplo que acaba de apuntar una regla (AM-09). La app no puede enviar con la app cerrada (no hay tareas en segundo plano ni avisos push), así que el sobre sale mientras ella la tiene abierta.
3. **Dejar de compartir un alcance no espera:** sale al momento un sobre marcado como `immediate`, aunque ese día ya hubiera salido otro. Si no hay red, sale en la siguiente apertura. Es lo único que se envía fuera del sobre diario: el servidor intermediario sabe que ese día ella retiró algo, que habla de la relación, no de su ciclo. Ese sobre lleva el estado completo, así que, si ella amplió algo antes ese día, también llega al momento. Borrar o corregir una regla no es una retirada: va en el sobre del día siguiente (§6.3).
4. El servidor intermediario comprueba `write_proof` y el número, y anota el día de actividad (D-06). **No entrega el sobre enseguida:** lo guarda como pendiente y lo publica a las **01:01 peninsulares** siguientes (§10.1). Hasta entonces, él sigue viendo el anterior. Uno más nuevo sustituye al pendiente. Uno `immediate` se publica al momento y descarta el pendiente. Un cierre borra los dos (§6.4): si ella abre la app para dejar de compartir, el sobre de esa apertura no le llega a él (US-12).
5. Antes de enviarlo, la app de ella guarda la fecha de vigencia de ese sobre, si es posterior a la que tenía, y la muestra en el indicador (§2.2). Si no hay red o el envío falla, el indicador dice «No se ha podido actualizar» y la fecha es un máximo: el sobre pudo llegar aunque se perdiera la respuesta.
6. Sin red, no se reintenta en segundo plano. El sobre sale en la siguiente apertura, aunque sea el mismo día (CON-008 §8, punto 6).
7. **En pausa (V-08, «dejar que caduque», §2.2)** no sale nada, salvo una retirada pendiente.

**Retraso.** Un cambio hecho después del sobre del día le llega a él la madrugada siguiente al envío del día siguiente: hasta casi 48 horas, si ella abre la app al día siguiente (aceptado por producto el 17-12). Mientras, él ve la estimación, con su rótulo.

**Límites.** Él sigue viendo qué días abre ella la app, porque solo esos días cambia el sobre. Dos pestañas abiertas a la vez pueden enviar dos sobres el mismo día: no delata ningún cambio. Si él cierra el vínculo, la app de ella se entera en su siguiente envío, es decir, al día siguiente: hasta entonces, su indicador dice que comparte, aunque él ya no reciba nada.

### 6.2. Lectura (él)

1. Él abre su app, o vuelve a ella desde segundo plano, y se envía `get_envelope` (JUA-43, AM-37).
2. Si hay un sobre con un número mayor que el último aceptado, la app comprueba la firma, lo descifra, comprueba que su fecha de vigencia no ha pasado, sustituye el resultado anterior por el nuevo y lo guarda. Lo que ya no está en el sobre se borra (JUA-42 §1.1). Un sobre con un número igual o menor, o con la vigencia pasada, se descarta sin cambiar nada.
3. Si hay un marcador de cierre, o la respuesta es `not_available`, la app bloquea y borra los datos de ella y las claves del vínculo, como en una retirada (§6.4).
4. Si no hay red, la app sigue con lo último que tiene, mientras esté vigente, y lo dice (CON-007 §6). Una respuesta que no se puede leer (un portal cautivo, un proxy) cuenta como falta de red, en las dos apps y en todas las operaciones: no interrumpe la apertura y un cierre pendiente se sigue reintentando (10-12).
5. **Vigencia (D-11, sustituye a la caducidad sin conexión de D-D):** al llegar la fecha de vigencia del último sobre aceptado, la app borra el resultado de ella y pasa al **estado neutro**, haya red o no y responda el servidor intermediario o no. Es el mismo estado que tras una retirada: sin motivo y sin la fecha del último sobre. El vínculo sigue: en cuanto ella abre su app con conexión, sale un sobre nuevo y él vuelve a ver lo que ella comparte. Si el texto del estado neutro debe distinguir entre una retirada y una caducidad lo decide la persona experta, con V-08 (CON-013).
6. **Reloj (JUA-43, H-03):** la app guarda la fecha más alta que ha visto. Si el reloj del móvil marca una fecha anterior, da la vigencia por cumplida y borra, para que atrasar el reloj no la alargue. **Límite:** no detecta un reloj detenido a propósito, una restauración del almacenamiento ni una app modificada (X-15). **Reloj adelantado (10-12):** si el reloj de él va adelantado aunque sea en una sola apertura, la fecha más alta vista queda en el futuro, y al volver a la hora real su app se queda en el estado neutro, sin mostrar nada, hasta que la hora real alcanza esa fecha (un año adelantado: un año sin ver nada, o emparejar de nuevo). Falla en el sentido prudente: no muestra de más. La app de ella no puede saberlo, y su indicador sigue dando la fecha.
7. **Sesión de visualización (X-15):** la vista de los datos de ella se cierra sola tras unos minutos en primer plano, los mismos de D-C (§8). Para volver a verla hace falta desbloquear, y al desbloquear se consulta el buzón. Así, una app abierta sin parar no deja de enterarse de una retirada. Mientras la vista está abierta, la vigencia se comprueba con el reloj local, sin red. No hay consultas en segundo plano.

**Solo lo que hay (JUA-43, D-B).** La app de él muestra lo que ella comparte y nada más. No distingue entre un alcance que ella no comparte y uno sin datos.

**Su consulta no renueva nada.** Que él consulte el buzón cada día no alarga la vigencia: solo un sobre nuevo de ella la renueva (X-05).

**Por qué `not_available` también borra.** Tras una inactividad larga, el servidor intermediario borra el buzón (JUA-42 §4.3) y ya no puede decir que ha existido. Ante la duda, la app protege los datos de ella. El coste es de disponibilidad: si el servidor intermediario pierde un buzón por error, hay que emparejar de nuevo. Debe validarlo JUA-43.

### 6.3. Corrección y borrado (ella)

Ella cambia o borra un dato, tras desbloquear el móvil. En su móvil, lo borrado se borra al momento, y a él le llega con el sobre del día siguiente (§6.1): no hay papelera (11-12, revisión del 08-12, PD-01). Su móvil guarda solo los últimos 6 ciclos (7 inicios de regla), los que usan la estimación y el calendario: al apuntar una regla nueva, la más antigua se borra. El siguiente sobre ya no lo incluye y, al leerlo, la app de él lo borra (JUA-42 §1.1).

### 6.4. Cierre del vínculo (cualquiera de los dos)

Sigue JUA-42 §4.3.1:

1. Aviso de lo que va a pasar y confirmación. **Para ella, «Dejar de compartir» no pide passkey** (D-15): basta con tener el móvil desbloqueado y confirmar. Nada debe impedirle salir, tampoco haber perdido la passkey. Que alguien con su móvil corte la compartición solo causa una molestia: para volver, emparejar de nuevo. Él cierra con passkey. Lo valida la persona experta de JUA-44 (X-14).
2. **Cierre pendiente (X-01).** Antes de enviar nada, la app de quien cierra:
   1. bloquea la vista y deja de enviar o aceptar sobres;
   2. borra todo lo que sirve para leer, escribir o descifrar: claves de los sobres, de firma, de escritura y secreto de lectura. Si cierra él, borra también los datos de ella, los derivados y la caché;
   3. conserva solo la referencia del buzón y su clave de cierre, en un estado persistente de **cierre pendiente**. Con eso no se puede leer, ni compartir, ni reactivar el vínculo.
3. Envía `close` con su `close_proof`. La señal es la misma venga de quien venga.
4. El servidor intermediario borra el sobre y deja un **marcador de cierre** en el buzón durante un plazo limitado, para que la otra app lo vea al abrirse (CON-008 §7.1). El marcador dura **30 días** (EIPD, 01-12), contados desde el inicio del día del cierre: el servidor intermediario guarda el día, no la hora (G-18). Así dura como mucho 30 días; si la otra app se abre más tarde, el servidor intermediario responde `not_available` y también borra (§6.2).
5. Cuando el servidor intermediario acepta el cierre, o responde con el marcador o `not_available`, la app borra la referencia y la clave de cierre, y el cierre deja de estar pendiente. Si no hay red o no hay respuesta, lo reintenta en cada apertura; repetirlo no cambia nada.
6. La otra app, al abrirse, ve el marcador y borra lo mismo. Ella conserva sus datos y pierde solo las claves del vínculo.

**Si ella cierra sin conexión**, su app se lo dice (texto aprobado por producto el 03-12; lo revisan JUA-28 y JUA-44): «Se enviará cuando tengas conexión. Hasta entonces, tu pareja lo ve como máximo hasta el {fecha}», con la fecha de vigencia del último sobre aceptado (§2.2). Aunque la señal no llegue nunca, porque desinstala la app antes de reconectar, no sale ningún sobre nuevo y la app de él lo borra en esa fecha. Por eso la entrega del cierre no se promete, pero sí un límite (X-01, X-05).

### 6.5. Inactividad

Si el servidor intermediario no ve actividad en **90 días** (JUA-42 §4.3; EIPD, 01-12), borra el buzón entero, sin marcador. Las apps lo tratan como en §6.2, punto 3. Una pausa de ella (V-08) de más de 90 días acaba así: al reanudar, su app ve que el vínculo ya no existe y conserva sus datos.

**Qué cuenta como actividad (10-12):** solo los envíos de ella, es decir, crear el buzón y cada sobre nuevo. Las lecturas de él no: si contaran, mientras él consultara, los datos cifrados de ella no se borrarían nunca, aunque ella hubiera dejado de usar la app.

## 7. Sin copia de seguridad (D3b, decidido el 09-12)

**No hay copia de seguridad en ningún sitio:** ni en la app, ni en el servidor intermediario, ni en un archivo que la persona guarde. Si ella pierde el móvil, desinstala la app o pierde la passkey, empareja de nuevo desde el móvil nuevo (D-10) y vuelve a apuntar su última regla. Si él pierde el móvil, empareja de nuevo; no tiene nada que recuperar.

La app de ella lo dice al instalarla y en el «Más información» del indicador (texto pendiente de JUA-28 y de la persona experta de JUA-44):
> ES: Consona no guarda copias de tus datos. Si pierdes el móvil, tendrás que volver a apuntar la fecha de tu última regla.
> CA: Consona no guarda còpies de les teves dades. Si perds el mòbil, hauràs de tornar a apuntar la data de la teva última regla.

**Por qué.** Para el piloto, lo que se pierde es poco y se vuelve a apuntar en un minuto: la fecha de la última regla, y con el tiempo las anteriores, mientras tanto con una estimación más prudente. A cambio, desaparecen una superficie de ataque y lo que habría que explicar al consentir: la copia de ella contenía todos sus datos, él podía conseguirla junto con el código (AM-31), un archivo manipulado tardaba en rechazarse, su cabecera en claro delataba qué era, y una copia guardada fuera de la app no se podía borrar a distancia (revisión del 08-12: MV-20, US-10 y partes de MV-08, MV-17 y US-05). La app exige estar instalada en la pantalla de inicio (D-03), lo que reduce el riesgo de que el navegador borre los datos.

**Antes (hasta el 10-12):** la copia restauraba solo datos propios, nunca el vínculo (D-10, 01-12), con un código de recuperación aleatorio de 128 bits, PBKDF2 y AES-256-GCM con la cabecera autenticada. El código está en el historial del repositorio (`prototipo/protocolo/copia.js`).

## 8. Desbloqueo con passkey local

* En el alta, cada app crea una passkey con `userVerification: "required"` para su propio origen (H-06).
* Antes de cada acción sensible (§0), la app pide una aserción y la comprueba entera en local, sin servidor de autenticación (X-08): un desafío aleatorio nuevo en cada petición, el origen y el identificador del sitio (RP ID) de esa app, el identificador de la credencial registrada, la firma con la clave pública guardada y las marcas de presencia (UP) y verificación (UV) del usuario.
* **Dejar de compartir no pide passkey** (D-15, §6.4), en ninguna de sus dos formas (V-08); reanudar sí. Es la única acción de ella que solo reduce lo que se comparte y no da acceso a ningún dato.
* **«Borrar todo» sí pide passkey** (11-12, US-07, §2.2). Si no la pidiera, quien tenga su móvil desbloqueado podría borrar el registro de cambios, que es lo que le cuenta a ella qué se hizo con su móvil. Para salir sin passkey están dejar de compartir y la salida rápida.
* **También para ver (JUA-43, D-C):** al volver a la app tras unos minutos sin usarla, las dos apps piden desbloqueo antes de mostrar los datos de ella. Protege el móvil compartido o desbloqueado. Los minutos los fija el prototipo. En la app de ella, el prototipo lo aplica desde el 11-12, y la salida rápida cierra la vista al momento (US-07).
* **Por comprobar** (JUA-42 §5): que funciona en una PWA instalada en iOS y en Android, y qué pasa si ella cambia de móvil o borra la passkey.
* **Clave en reposo ligada al desbloqueo (JUA-43, H-04; D-14, decidido el 01-12):** sin PRF, el desbloqueo protege la pantalla, no los datos: la clave de cifrado en reposo se usa sin él. El prototipo evalúa la extensión PRF de WebAuthn para envolver la clave de los datos con una clave derivada del propio desbloqueo (§4.2). **Si el prototipo confirma que funciona en una PWA instalada en iOS y en Android, es obligatoria en el piloto:** quien no la tenga en su móvil no participa, en lugar de quedarse con una protección que solo tapa la pantalla. Si no funciona en alguna de las dos, se decide entonces, con las pruebas delante (X-08). **Límites de PRF:** no protege frente a código malicioso mientras la app está desbloqueada, frente a quien obliga a desbloquear ni en todos los casos de passkey sincronizada.
* **Límite:** en iOS y Android, las passkeys suelen sincronizarse con la cuenta de Apple o Google. Quien tenga otro dispositivo con esa cuenta y el código del móvil podría usarla. Va a JUA-43 y JUA-44.
* Si el móvil no tiene bloqueo de pantalla, la app pide activarlo antes de compartir nada (JUA-42 §5).

## 9. Integridad del código servido

Es el límite principal de «no podemos leerlos» (JUA-42 §4.4, punto 7): en una app web, quien sirve el código podría cambiarlo para sacar las claves.

### 9.1. Quién podría modificarlo

| Vía | Cómo | ¿Hace falta atacar nuestros servidores? |
|---|---|---|
| Dependencia comprometida | Código malicioso en un paquete que usamos (React, Vite, Workbox o cualquiera de los que arrastran). Lo compilamos y lo publicamos nosotros, sin saberlo. Es la vía más habitual. | No |
| Cuenta robada | Alojamiento (panel, FTP), GitHub o registro del dominio. Con el dominio, se puede apuntar consonaapp.com a otro servidor. | No: se entra con nuestras credenciales |
| Servidor atacado | Una vulnerabilidad en el servidor web, PHP o el panel. | Sí |
| El proveedor | Un empleado, o una orden judicial. | No: ya tiene acceso |
| Nosotros | Por error, o por una orden judicial. «No podemos leerlos» también es una promesa sobre nosotros mismos. | No |

No es una vía alguien en la misma red que ella: lo impide HTTPS.

### 9.2. Por qué la actualización manual no protege (D-04)

En una PWA, lo que decide si una versión nueva espera a que la persona acepte, o se activa sola, es el propio código nuevo (su Service Worker), no el antiguo. Un código malicioso puede activarse al momento y no mostrar ningún aviso. La actualización manual, y un aviso después de actualizar, solo los respeta el código honrado: ayudan con un fallo nuestro sin mala intención, no con un ataque. Frente a una dependencia comprometida tampoco sirve la huella, porque la versión maliciosa la habríamos publicado nosotros.

Por eso se mantiene la actualización automática (D-04): tiene el mismo riesgo que la manual y hace llegar antes las correcciones de seguridad.

**Consecuencia que se dice a ella (11-12, revisión del 08-12, CE-05).** Con la actualización automática, una versión nueva toma el control sin aviso. Una versión alterada servida solo a ella (AM-27) puede, además, sustituirse por la honrada en la visita siguiente, sin dejar rastro en su móvil: después no se puede saber qué código se ejecutó. Consta en la EIPD (RD-03) y se dice en el consentimiento. Ejemplo de texto, pendiente de JUA-28 y de la persona experta de JUA-44:
> ES: La app se actualiza sola, sin avisarte. Si alguien con acceso a nuestro servidor te sirviera una versión alterada, podrías no notarlo, y en la visita siguiente podría volver la normal sin dejar rastro.
> CA: L'app s'actualitza sola, sense avisar-te. Si algú amb accés al nostre servidor et servís una versió alterada, podries no notar-ho, i a la visita següent podria tornar la normal sense deixar rastre.

### 9.3. Medidas

| Medida | Qué cubre | Límite |
|---|---|---|
| Verificación en dos pasos en alojamiento, GitHub y registro del dominio; bloqueo del dominio en el registrador | Cuenta robada | No cubre al proveedor ni a nosotros. |
| Pocas dependencias, fijadas en `package-lock.json`, instaladas con `npm ci` y revisadas antes de cada actualización | Dependencia comprometida | La revisión es humana y puede fallar. |
| HSTS con precarga (por fases desde el 11-12: primero sin precarga, la precarga antes del piloto) | Desvío del dominio a otro servidor sin certificado válido | No cubre a quien obtenga un certificado tras robar el dominio. |
| Cabeceras estrictas: CSP `default-src 'self'`, `connect-src` con el servidor intermediario exacto, `frame-ancestors 'none'`, sin `unsafe-inline` (CON-008 §8) | Inyección de scripts ajenos | Las sirve el mismo servidor. |
| Código público y compilación reproducible | Que cualquiera pueda comprobar que lo publicado sale del código | Hay que fijar versiones y entorno de compilación. |
| Huella publicada de cada versión, en el repositorio y fuera del servidor de la app; la app la muestra en «Acerca de» | Comparación manual | Solo protege a quien la compruebe. |
| **Vigilancia externa:** un proceso automático, fuera de nuestro servidor, que descarga cada cierto tiempo los archivos que sirve la app y compara su huella con la publicada. Si no coinciden, avisa | Servidor atacado, cuenta robada, proveedor | No ve una versión distinta servida solo a una persona concreta. No cubre una dependencia comprometida. |

**Estado (11-12, revisión del 08-12, CE-01).** Hecho lo mínimo, en [`scripts/entrega/`](../../scripts/entrega/README.md):
* **Cabeceras versionadas:** una sola fuente (`cabeceras.js`) genera el `.htaccess`, las directivas de nginx de Plesk y la CSP dentro de `index.html`, que vale aunque nginx sirva los archivos sin pasar por Apache. CSP sin código en línea, con `connect-src 'self'` hasta que exista el servidor intermediario, cuyo origen exacto se añadirá entonces. La construcción se rechaza si la CSP falta, cambia o va después de un script, o si hay código en línea. Comprobado en Chrome: la app funciona con ella.
* **HSTS** del subdominio de la app, sin `includeSubDomains` ni precarga. La precarga es una decisión para todo el dominio: **por fases (decidido el 11-12, CE-02)**. La página de presentación envía ya HSTS de un año solo para consonaapp.com, con sus cabeceras versionadas en `landing-fuente/build.py` y comprobadas en el sitio real. Antes del piloto, comprobado que todos los subdominios tienen HTTPS, se pasa a `includeSubDomains; preload` y se apunta el dominio en la lista de precarga de los navegadores ([landing-servidor/README.md](../../landing-servidor/README.md)).
* **Compilación reproducible y huellas publicadas:** en cada PR y en main, CI construye dos veces desde cero con `npm ci`, exige los mismos archivos (PA-22, en el mismo entorno) y publica las huellas SHA-256 de `dist/` en el resumen de la ejecución y como artefacto, fuera del servidor de la app.
* **Comparación con lo servido:** `comprobar-servido.js` descarga lo que sirve el alojamiento y lo compara con las huellas y las cabeceras. Es la base de la vigilancia externa (PA-24), que falta programar fuera del servidor de la app.
* **Fuera del piloto:** atestaciones de GitHub o Sigstore, mostrar la huella en «Acerca de» y un verificador externo a la app. Sin este último, una versión servida solo a una persona (AM-27) no se puede detectar (pregunta 13 de JUA-64).
* **Auditoría de dependencias (11-12, CE-04):** vite pasa a la 8.4.2 y CI falla si hay algún aviso en lo que llega al móvil, o uno alto o crítico en las herramientas de desarrollo y construcción. Quedan cuatro moderados en `glob` y `minimatch`, que solo usa el plugin de la PWA al construir con patrones fijos del proyecto: se aceptan hasta que el plugin los actualice, porque arreglarlos exigiría bajarlo a una versión anterior e incompatible.
* **Sigue a mano:** la subida a Plesk. Lo que une el commit con lo servido es la comparación del paso anterior, no el despliegue.

**Lo honesto:** en la web, estas medidas reducen el riesgo, pero no lo eliminan. Una huella que muestra la propia app no es una verificación independiente: la comprobación vale si se hace fuera de ella. Una app nativa firmada por las tiendas reduce el riesgo de una versión distinta servida a una sola persona, pero **no** elimina el de una dependencia comprometida (X-19; antes este apartado decía que daba «la protección completa»). Se dice en el formulario de JUA-28 y en ADR-003.

## 10. Servidor intermediario

### 10.1. Requisitos (de CON-008 §5 y §7)

* Un origen exacto y una ruta: `POST /v1/coordination`. Sin parámetros de consulta.
* **Un solo dominio neutro (10-12, revisión del 08-12):** el servidor intermediario tiene un único dominio, el mismo para las dos apps, que no dice nada del papel. Los subdominios de las dos apps tampoco (nada de «ella» o «el»). **Límite:** él conoce el subdominio de su propia app, así que, cuando el móvil de ella pide archivos al suyo (al instalarla o al actualizarse), quien vea la red de casa puede saber que ella usa Consona.
* Esquema cerrado con `additionalProperties: false` y tamaño máximo estricto. El sobre debe tener exactamente el tamaño fijado. La operación tiene que ser un texto de la lista, y cada campo se busca solo entre los propios del esquema, nunca entre los heredados (10-12).
* Sin cookies, sin CORS abierto, `Cache-Control: no-store` y errores genéricos que no dicen si un buzón existe.
* **TLS 1.3 con intercambio híbrido (X25519MLKEM768) cuando el proveedor lo ofrezca (14-12, revisión del 08-12, G-07).** Es un criterio a favor, no eliminatorio: solo protege frente a quien grabe la red, no frente al operador ni al alojamiento (§5.1, «Postcuántico»). **Comprobado el 14-12 con dos conexiones:** el alojamiento actual negocia X25519 y rechaza una conexión que solo ofrece el híbrido.
* **Respuestas y peticiones de tamaño fijo (JUA-43, H-09; peticiones desde el 10-12):** un sobre, un marcador de cierre, `not_available` y la respuesta a un `put_envelope` tienen el mismo tamaño, con relleno. Las peticiones de las apps, también: un envío, una consulta, un cierre o un paso del emparejamiento miden lo mismo (12 288 caracteres, con un campo `relleno` que el servidor intermediario ignora). Así no se distinguen en el tráfico cifrado, tampoco desde el router de casa. **Límite:** no oculta cuándo ni con qué frecuencia se conecta cada uno, ni los códigos de estado.
* Sin logs de cuerpos, cabeceras, IP ni referencias. Sin analítica, APM ni informes de errores remotos. Las únicas métricas son los totales de §10.4. **Tampoco fuera del código (11-12, US-09):** ni el servidor web, ni el cortafuegos de aplicación (por ejemplo, Imunify o ModSecurity, que suelen guardar el cuerpo de lo que bloquean), ni el panel, ni los errores de PHP. El cuerpo lleva el secreto de lectura (§5.4). Lo confirma el proveedor (§10.3, pregunta 8) y se comprueba antes del piloto.
* Limitación de peticiones sin guardar IP: por ejemplo, contadores en memoria con un hash de la IP y una sal diaria, que se borran al día siguiente. Debe validarlo JUA-43.
* **Publicación a las 01:01 peninsulares (17-12, revisión del 08-12; `rele-simulado/publicacion.js`):** un sobre nuevo queda pendiente hasta las siguientes 01:01 en `Europe/Madrid`, y solo entonces lo entrega `get_envelope`. De la llegada guarda solo el día de publicación, no la hora (G-18). A esa hora no le afecta el cambio de hora, que va de 02:00 a 03:00. Uno marcado como `immediate` se publica al momento. **Frente a él, no frente al servidor intermediario:** quien lo opera ve a qué hora llega cada petición, y un servidor intermediario que colabore con él puede publicar antes.
* **Límites concretos (10-12, revisión del 08-12; el prototipo los aplica en `rele-simulado/rele.js`):**
  * Una petición de más de 12 KiB, el tamaño de las respuestas, en el que cabe un sobre, se rechaza antes de leerla.
  * Como mucho 1 000 ranuras de emparejamiento abiertas a la vez en todo el servidor intermediario, y 10 `pair_open` cada 10 minutos por origen (el hash de la IP con sal diaria, solo en memoria).
  * Lo caducado (ranuras, marcadores, buzones inactivos y contadores de origen) se limpia como mucho una vez por minuto, no en cada petición, para que el coste de cada petición no crezca con lo guardado.
  * **Límite:** quien abra muchas ranuras desde muchos orígenes puede impedir emparejar a todos durante 10 minutos. Es disponibilidad, no privacidad, y el servidor intermediario ya podía negarse a todo.

### 10.2. Modelo de datos

| Tabla | Campos | Vida |
|---|---|---|
| `pairing_slot` | referencia de la ranura, mensajes del emparejamiento | Minutos; se borra al terminar. |
| `mailbox` | referencia del buzón (fija), clave pública de escritura, hash de lectura, claves públicas de cierre, número del último sobre aceptado, sobre publicado o marcador de cierre (con solo el día del cierre), como mucho un sobre pendiente con su día de publicación (§10.1), día de última actividad (D-06), día de creación (para la duración agrupada; se borra al cerrar, D3a) | Hasta el cierre o la inactividad. |
| `dedup` | `event_ref` | Corta (CON-008 §4). |
| `pilot_totals` | nombre del contador, total acumulado de todo el piloto (§10.4) | Hasta el informe final del piloto, con un máximo de 24 meses (EIPD). |

No hay tabla de usuarios, dispositivos, parejas ni historial.

### 10.3. Proveedor (D-05)

Criterio eliminatorio de CON-008 §7.2: si el proveedor no permite desactivar o minimizar los logs de acceso, o elegir región europea, queda descartado.

| Opción | A favor | Por comprobar |
|---|---|---|
| El alojamiento actual de la landing (PHP y MySQL) | Ya está en marcha y en Europa. | Si se pueden desactivar los logs de acceso del servidor web y del panel; subencargados. |
| Un servidor propio pequeño en un proveedor europeo | Control total de logs y configuración. | Mantenimiento y parches de seguridad a cargo del proyecto. |
| Una plataforma gestionada con región europea | Menos mantenimiento. | Logs de plataforma, subencargados fuera del EEE. |

La elección depende del dictamen de JUA-22 (pregunta 1).

**Preguntas para el proveedor**, empezando por el alojamiento actual. Una sola respuesta negativa en las cuatro primeras lo descarta:

1. ¿Se pueden desactivar del todo los logs de acceso del servidor web (Apache o nginx) para un subdominio concreto? ¿Y los del panel de control y los del proxy o la protección frente a ataques que haya delante?
2. Si no se pueden desactivar, ¿se puede quitar la IP y la ruta, o fijar una retención de 48 horas como máximo, como la que ya se aplica en el alojamiento actual (EIPD; X-21)?
3. ¿En qué país están los servidores y las copias de seguridad? ¿Se puede garantizar que no salen del EEE?
4. ¿Qué subencargados tratan los datos del alojamiento (centros de datos, soporte, protección frente a ataques)? ¿Alguno está fuera del EEE?
5. ¿Las copias de seguridad automáticas de la base de datos se pueden desactivar o acortar? El buzón no debe sobrevivir en una copia al borrado.
6. ¿Ofrecen contrato de encargo del tratamiento (art. 28 del RGPD)?
7. ¿Se puede usar PHP con sesiones y cookies desactivadas, y fijar las cabeceras HTTP del subdominio?
8. **(11-12, revisión del 08-12, US-09)** ¿Algún componente guarda el cuerpo de las peticiones POST, aunque sea solo de algunas: el servidor web, el cortafuegos de aplicación (Imunify, ModSecurity), el proxy, el panel o el soporte al diagnosticar? Si es así, ¿se puede desactivar para el subdominio, o cuánto tiempo se guarda y quién puede verlo? Una respuesta negativa no descarta al proveedor por sí sola: obliga a decidir entre cambiar de proveedor y la lectura por desafío (§5.4).

9. **(14-12, revisión del 08-12, G-07)** ¿Tienen previsto ofrecer TLS con intercambio híbrido postcuántico (X25519MLKEM768)? Hoy el alojamiento compartido solo negocia X25519. No descarta al proveedor.

Las respuestas se adjuntan al expediente de JUA-22.

### 10.4. Métricas agregadas (D-09, decidido el 01-12; solo totales del piloto desde el 10-12, D3a)

**Para qué.** Saber cuánto se usa Consona en conjunto para el estudio de caso del piloto, sin saber de qué pareja. Las preguntas sobre cómo y para qué la usan se responden fuera de la app: cuestionarios y entrevistas del plan de evaluación (JUA-58).

**Qué se cuenta.** Solo totales de todo el piloto, acumulados desde el principio:

| Contador | Cómo se obtiene |
|---|---|
| Parejas emparejadas | +1 al crear un buzón. |
| Parejas activas | Recuento de buzones abiertos en el momento de consultarlo. |
| Vínculos cerrados | +1 en cada `close` aceptado. |
| Buzones borrados por inactividad | +1 en cada borrado de §6.5. |
| Duración de los vínculos terminados | Al cerrar o al borrarse por inactividad, +1 en su tramo: menos de 1 semana, de 1 a 4 semanas, de 1 a 3 meses o más de 3 meses. Un vínculo borrado por inactividad dura hasta su último envío. |
| Duración de los vínculos activos | Los mismos tramos, contados al consultarlo. |

Para la duración, cada buzón guarda el día de su creación (§10.2), que se borra al cerrarse. No se cuenta nada sobre aperturas: ni sobres enviados ni consultados (decidido el 09-12, D3a, a raíz de la revisión del 08-12). Las métricas semanales anteriores dejaban ver la actividad de la semana y, con un umbral que se miraba en el presente, liberaban semanas de una o dos parejas.

**Reglas:**

* **Solo totales del piloto.** Ningún contador lleva referencia del buzón, IP, hora, día ni semana. No se puede saber qué pareja sumó. Aun así, no se afirma que sean anónimas: con pocas parejas y conocimiento del contexto, siempre cabe alguna deducción (X-18).
* **Sin umbral.** El umbral de 10 buzones desaparece: lo sustituye el consentimiento explícito del estudio, que dice qué totales se calculan y que, con pocas parejas, alguien que conozca el contexto podría deducir algo de una de ellas.
* **Nunca por buzón.** No se guarda cuándo se consultó o se escribió cada buzón: ese historial seguiría el ciclo de ella (R-08, R-11).
* **Solo para quien opera el servidor intermediario.** No hay ninguna operación para consultarlas en la ruta pública.
* **Sin cruces.** No se combinan con los logs del alojamiento, la lista de aviso ni la lista de evaluación.
* **Declaradas.** El «Más información» de la promesa a ella (JUA-42 §4.2), el consentimiento del estudio y el expediente de JUA-22 lo dicen.

## 11. Borrado verificable (para JUA-18)

| Qué | Dónde | Cuándo se borra |
|---|---|---|
| Resultado de un alcance que ella deja de compartir (por ejemplo, el calendario) | IndexedDB de él | Al aceptar el primer sobre que ya no lo trae. |
| Resultado de todos los alcances | IndexedDB de él | Retirada, cierre, `not_available` o vigencia cumplida. |
| Número del último sobre aceptado y fecha más alta vista | IndexedDB de él | **No** al dejar de compartir un alcance: se conservan para que un sobre antiguo no reintroduzca lo retirado (X-13). Se borran con el cierre. |
| Claves de los sobres, de firma, de escritura y secreto de lectura | IndexedDB de los dos | Al empezar el cierre, antes de enviarlo (§6.4). |
| Referencia del buzón y clave de cierre | IndexedDB de los dos | Cuando el servidor intermediario acepta el cierre (§6.4). |
| ~~Papelera~~ | — | Desaparece (11-12, PD-01). |
| Inicios de regla de más de 6 ciclos | IndexedDB de ella | Al apuntar o cambiar sus reglas: solo quedan los 7 más recientes (PD-01). |
| Datos propios de ella | IndexedDB de ella | Cuando ella los borra. No se borran al cerrar el vínculo. |
| Estado de la interfaz | Memoria de la app | Al bloquear: la app vuelve a la pantalla neutra. |
| Caché del Service Worker | Cache Storage | Nunca tiene datos sensibles; se comprueba en JUA-17. |
| Sobre y buzón | Servidor intermediario | Sustitución, cierre o inactividad. |

**Dejar de compartir un alcance no es cerrar el vínculo (X-13).** Si ella deja de compartir, por ejemplo, el calendario, el sobre siguiente ya no lo trae y la app de él borra solo eso. El vínculo, las claves y el número siguen. Si ella deja de compartir todo, es un cierre (JUA-42 §4.3.1).

## 12. Decisiones

| # | Decisión | Opciones | Recomendación |
|---|---|---|---|
| D-01 | ¿Una app o dos? | Una PWA con dos papeles. Dos apps (dos compilaciones) del mismo repositorio, con el mismo motor. | **Decidido (26-11): dos.** La de ella es mínima: menos código, menos superficie de ataque, una huella propia y un nombre e icono que no tienen por qué decir «Consona» (JUA-44). Puede ver lo que ve él con una simulación local (§2.1). |
| D-02 | Primitivas criptográficas | Solo Web Crypto: X25519 y Ed25519 con versión mínima, P-256 para todos, o las dos. Web Crypto más una librería (libsodium). | **Decidido (26-11): X25519 y Ed25519 de Web Crypto, con versión mínima del navegador** (§5.1). Ya las tienen Chrome, Firefox (desde la 130) y Safari (Ed25519 desde la 17; X25519 desde principios de 2025). Sin librerías de terceros. Lo confirma el prototipo. |
| D-03 | Persistencia en iOS | Exigir instalarla. Recomendarla. Exigirla solo en iPhone. | **Decidido (26-11): se exige en iPhone y iPad y se recomienda en Android** (§4.2). **Ampliada el 03-12: se exige también en Android**, porque Chrome no garantiza la persistencia sin instalar (banco de dispositivos). Con botón de instalación visible. |
| D-04 | Actualización de la PWA | `autoUpdate` (hoy). Aviso y actualización al aceptar. Aviso solo en la app de ella. | **Decidido (26-11): automática**, como hoy. En una PWA, la manual no protege frente a un código malicioso, porque es el código nuevo el que decide si espera (§9.2). La protección está en §9.3. |
| D-05 | Proveedor del servidor intermediario | §10.3. | **Pendiente** del dictamen de JUA-22 y de las respuestas del proveedor (§10.3). |
| D-06 | Actividad en el servidor intermediario | Fecha y hora. Solo el día. Solo la semana. | **Decidido (26-11): solo el día, sobrescrito.** Basta para la inactividad de 90 días y no guarda historial. |
| D-07 | ¿Quién invita? | Él (es quien usa Consona primero). Ella. Cualquiera. | **Decidido (26-11): cualquiera de los dos.** El consentimiento y la confirmación del código siempre se hacen en la app de ella (§5.2). |
| D-08 | ¿Aviso a ella si el móvil de él cambia? | Sí, al abrir su app. No. | ~~Decidido (26-11): sí, como hecho neutro.~~ **Sustituida el 01-12 por D-10:** un móvil nuevo exige emparejar de nuevo, y ella lo confirma. Ya no hay marca en el servidor intermediario. |
| D-09 | ¿Cómo saber cuánto se usa? | Ninguna métrica. Historial por buzón. Totales semanales sin referencia al buzón. | **Decidido (01-12): totales semanales** (§10.4), con un umbral mínimo de 10 buzones (EIPD). Un historial por buzón seguiría el ciclo de ella. El uso cualitativo se mide fuera de la app (JUA-58). **Ajustada el mismo día:** cierres y borrados por inactividad, solo como total del piloto (X-18). **Sustituida el 09-12 (D3a, aplicada el 10-12):** solo totales de todo el piloto, con la duración de los vínculos por tramos, nada sobre aperturas y sin umbral; lo sustituye el consentimiento del estudio. |
| D-10 | ¿Se recupera el vínculo desde una copia? | Sí, con época en el contador. No: la copia restaura solo datos propios. | **Decidido (01-12): no** (§7). Móvil nuevo, emparejamiento nuevo, con el código y la confirmación de ella. Resuelve X-02, X-03, X-06 y X-16. Desaparecen la época, D-08 y casi toda la copia de él. **Desde el 10-12 no hay copia (D3b, §7).** |
| D-11 | ¿Cómo deja de valer un sobre si ella no envía otro? | Caducidad sin conexión en el móvil de él (D-D). Vigencia firmada en el sobre. | **Decidido (01-12): vigencia firmada de 30 días** (§5.3, §6.2). Él pasa al estado neutro sin explicación; ella ve hasta qué fecha lo ve él (§2.2). Resuelve X-05 y X-15. Sustituye a D-D. |
| D-12 | ¿Qué datos llegan al móvil de él? | Fechas y duraciones de 6 ciclos, y él calcula. Solo el resultado de cada alcance. | **Decidido (01-12): solo el resultado** (§5.3). Fechas, solo con el calendario o el historial. Resuelve X-10. |
| D-13 | ¿Rota la referencia del buzón? | Cada 30 días como máximo (H-01). Fija durante el vínculo. | **Decidido (01-12): fija** (§5.4). Secreto hacia delante con la clave encadenada en cada sobre. Resuelve X-07, X-17 y X-24. |
| D-14 | ¿Es obligatoria la clave ligada al desbloqueo (PRF)? | Evaluarla y, si no hay, quedarse con la puerta de interfaz. Exigirla en el piloto. | **Decidido (01-12): obligatoria en el piloto si el prototipo confirma soporte** (§4.2, §8). Resuelve X-08. |
| D-15 | ¿Pide passkey dejar de compartir? | Sí, como el resto de acciones sensibles. No: basta el móvil desbloqueado. | **Decidido (01-12): no** (§6.4). Que nada le impida salir. Lo valida la persona experta de JUA-44 (X-14). |

## 13. Riesgos para el modelo de amenazas (JUA-43) y la EIPD (JUA-44)

Las medidas de esta tabla son propuestas de diseño. Ninguna está validada ni probada: lo hacen JUA-43 y el prototipo de §14.

> **Desde el 01-12, el catálogo completo está en [CON-015](./CON-015_MODELO_DE_AMENAZAS.md) (JUA-43)**, que incorpora esta tabla con su número original y añade 26 amenazas más. Esta tabla se mantiene como resumen.

| # | Riesgo | Medida propuesta | Residual |
|---|---|---|---|
| R-01 | El servidor se hace pasar por uno de los dos al emparejar. | Código de 6 cifras con compromiso previo (§5.2). | Que no lo comparen de verdad. La app debe hacerlo obligatorio y claro. |
| R-02 | El servidor devuelve un sobre antiguo con datos ya borrados. | Número creciente dentro del sobre y vigencia de 30 días (§5.3). | Un servidor intermediario malicioso puede ocultar el sobre más reciente hasta que caduque el anterior. Sin recuperación del vínculo (D-10), ya no hace falta guardar el número en la copia (D-A). |
| R-03 | Él escribe sobres falsos en nombre de ella. | Firma de ella y `write_proof` (§5.4). | Ninguno relevante. |
| R-04 | Código servido o dependencia modificados para sacar claves. | Cuentas protegidas, dependencias revisadas y vigilancia externa (§9.3). | Una dependencia comprometida que pase la revisión; una versión distinta servida solo a una persona. Igual con actualización manual o automática (§9.2). |
| R-05 | Desbloqueo forzado o código del móvil conocido. | Ninguna técnica completa. | JUA-42 §5. |
| R-06 | Passkey sincronizada en otro dispositivo. | §8. | Por evaluar. |
| R-07 | Copia de él usada por otra persona. | Sin copia de seguridad (D3b, 10-12); antes ya no llevaba nada del vínculo (D-10). | Desaparece. |
| R-08 | Aperturas de ella correlacionadas con la regla. | Sobre de tamaño fijo en cada apertura (JUA-42 §4.5); desde el 17-12, como mucho uno al día, publicado a las 01:01 (§6.1). | El servidor intermediario ve qué días abre ella la app; él también, pero no la hora ni cuántas veces. Correlación débil; lo evalúa la EIPD. |
| R-09 | El navegador borra los datos de ella. | Persistencia e instalación (D-03). Sin copia (D3b): vuelve a apuntar su última regla. | Disponibilidad, no privacidad. |
| R-10 | `not_available` por error del servidor intermediario borra los datos de él. | Se acepta: ante la duda, se protegen los datos de ella (§6.2). | Hay que emparejar de nuevo. |
| R-11 | Con pocas parejas, los totales señalan a una pareja concreta. | Solo totales de todo el piloto, sin referencias ni semanas, y nada sobre aperturas (§10.4, D3a). | Consentimiento del estudio, que lo dice (D3a; sustituye al umbral de 10 buzones). |
| R-12 | El servidor intermediario ve en directo qué dos conexiones acceden al mismo buzón: qué dos IP forman una pareja (JUA-43, H-10), y cuál es la de ella (revisión del 08-12, US-11): solo la app de ella envía sobres (`put_envelope`), y en el emparejamiento sus claves públicas miden distinto que las de él (130 bytes frente a 66). | No se registra ninguna IP ni el cuerpo de las peticiones (§10.1). Quien observe la red no lo distingue (peticiones de tamaño fijo). Consta en la EIPD (RD-06). | Lo puede ver quien observe el servidor intermediario en directo. Para una versión posterior, un intermediario que oculte la IP (por ejemplo, Oblivious HTTP). |

## 14. Qué falta para cerrar JUA-47

* Revisión de este borrador por producto, seguridad e ingeniería, y revisión de seguridad humana (JUA-43): la del 08-12, actualizada, basta para el piloto (producto, 29-12). La [revisión externa](./CON-015_REVISION_EXTERNA_2026-12-01.md) del 01-12 la hizo otra IA y no la sustituye.
* Especificación formal de los mensajes del protocolo (emparejamiento, sobre, pruebas de posesión y cierre) en el esquema `consona-coordination-v1`, con una máquina de estados de cada app (X-07, X-09).
* Decidir D-05 con el dictamen de JUA-22 y las respuestas del proveedor (§10.3).
* Definir la vigilancia externa (§9.3): dónde se ejecuta, cada cuánto y a quién avisa.
* Prototipo técnico con datos ficticios: passkey en PWA en iOS y Android, X25519 y Ed25519 en Web Crypto y la versión mínima que exigen, instalación exigida y persistencia (D-02, D-03, §8), la extensión PRF de WebAuthn (§8, H-04, D-14), el tiempo de PBKDF2 con 600 000 iteraciones y los minutos de la sesión de visualización. *Hecho en buena parte el 04-12 ([prototipo](../../prototipo/README.md), JUA-65): el protocolo de §5 a §8 y §10 como código con 182 pruebas, y el banco de dispositivos probado en Android e iPhone. Quedan el esquema formal y las pruebas en dispositivo que faltan (prototipo/README.md, «Lo que el prototipo no hace»). El mismo día, la [revisión del código](./CON-015_REVISION_CODIGO_2026-12-04.md) corrigió RC-01 a RC-04 (189 pruebas); RC-05 a RC-10 se aprobaron y aplicaron después, con RC-14 (199 pruebas).*
* Incorporar las condiciones de JUA-22, JUA-43 y JUA-44.
* Esquema `consona-coordination-v1` ampliado con el sobre y las pruebas de posesión, con fixtures válidos e inválidos (CON-008 §9 y §12).
* Inventario para JUA-17 (endpoints, recursos, CSP y caché) y JUA-18 (§11).
* Diagramas de secuencia de los flujos de §6 y §7.
