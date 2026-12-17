# Modelo formal del emparejamiento (ProVerif)

Modelo simbólico del emparejamiento de CON-030 §5.2, para ejecutar con
[ProVerif](https://bblanche.gitlabpages.inria.fr/proverif/). Lo escribió una persona
revisora externa en diciembre de 2026. El proyecto le hizo dos ajustes, que se explican
más abajo. Describe la sesión de emparejamiento tal como está en el código desde el
10-12-2026 (PR #36).

| Archivo | Qué es |
|---|---|
| [`emparejamiento.pv`](./emparejamiento.pv) | El modelo, con comentarios en inglés. |
| [`salida.txt`](./salida.txt) | La salida completa de ProVerif 2.05, del 17-12-2026. |

## Qué comprueba

Hay tres consultas y las tres dan `true`:

1. Si la app de él termina el emparejamiento, las claves que tiene como de ella son de
   verdad las de la app de ella.
2. Si la app de ella termina el emparejamiento, las claves que tiene como de él son de
   verdad las de la app de él.
3. Lo que ella comparte después del emparejamiento (`datosElla`) sigue en secreto.

El atacante es el servidor intermediario: controla el canal público, puede provocar
errores y reintentos, y puede buscar por fuerza bruta un código de 6 cifras que coincida
(`forgeW` y `forgeN`), pero solo cuando conoce todas las demás entradas del registro.
El código de invitación y la comparación del código de 6 cifras viajan por canales
privados: las personas comparan el código en persona o por voz, fuera del servidor
intermediario.

## Ajustes respecto al original

1. **`set preciseActions = true.`** (primera línea). Sin esta opción, ProVerif pierde el
   orden entre el compromiso y la revelación, y encuentra un ataque imposible: usa el
   nonce de la app de él antes de que esa app lo revele.
2. **Orden en el canal privado.** En el original, las dos apps envían su código antes de
   leer el de la otra. En ProVerif, un envío por un canal privado espera a que alguien lo
   lea, así que ninguna ejecución llegaba al final. En `BFin`, la app de él lee ahora el
   código de la de ella antes de enviar el suyo. El resultado `true` no depende de este
   ajuste.

También se adaptó la cabecera de comentarios, que nombraba archivos que no están en el
repositorio.

## Cómo repetirlo

```
proverif emparejamiento.pv
```

Tarda menos de un segundo. El paquete de opam de ProVerif exige GTK2 para la interfaz
gráfica. Sin ella, basta compilar el código fuente que descarga `opam source proverif`
con `./build -nointeract`.

## Límites

- Es un modelo escrito a mano a partir del código, no el código mismo. Si el código del
  emparejamiento cambia, hay que revisar el modelo.
- La búsqueda del código de 6 cifras por fuerza bruta se modela con dos funciones y solo
  cuando el atacante conoce el resto de entradas. No modela la probabilidad de acertar
  (una entre un millón por intento, G-01) ni el límite de intentos (G-02).
- Cubre solo el emparejamiento, no el envío posterior de datos ni el cierre del vínculo.
- No sustituye la revisión independiente (JUA-64).
