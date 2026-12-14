# Seguridad

Gracias por ayudar a que Consona sea segura. Esta página explica cómo avisar de un fallo de seguridad sin hacerlo público.

## Qué hay ahora

- **Este repositorio:** una app de demostración y un prototipo del protocolo (`prototipo/`) que solo usan datos sintéticos. Todavía no hay ninguna app en uso ni datos reales de nadie.
- **Las páginas de pruebas `pruebas-ella.consonaapp.com` y `pruebas-el.consonaapp.com`:** cuando están publicadas, sirven el [banco de dispositivos](./prototipo/banco-dispositivos/README.md), que solo usa datos sintéticos y no guarda nada en el servidor.
- **La web [consonaapp.com](https://consonaapp.com):** una página informativa con una lista de aviso que guarda correos electrónicos. Es lo único que hoy trata datos personales.

## Cómo avisar

1. **En privado, desde GitHub:** en la pestaña **Security** de este repositorio, pulsa **Report a vulnerability**. Solo lo ve quien mantiene el proyecto.
2. **Si no puedes usar GitHub:** escribe a hola@consonaapp.com solo para pedir un canal privado, **sin detalles del fallo**.

No abras un *issue* ni un *pull request* público con el fallo, ni lo publiques antes de que esté corregido o de que acordemos una fecha.

Puedes escribir en castellano, en catalán o en inglés. Ayuda que incluyas qué parte está afectada, cómo reproducirlo y qué consecuencia tiene.

## Qué puedes esperar

- Una respuesta de recibido en un plazo de **7 días**.
- Que te contemos qué hacemos con el aviso y cuándo queda corregido.
- Si quieres, tu nombre en el arreglo cuando se publique. No hay recompensas económicas.

Es un proyecto pequeño, mantenido por una sola persona.

## Al probar

- Prueba el protocolo en local, con el [laboratorio y las pruebas del prototipo](./prototipo/README.md). No hace falta tocar ningún servidor.
- Contra consonaapp.com, nada de ráfagas de peticiones, escaneos automáticos ni pruebas de denegación de servicio. No intentes leer, cambiar ni borrar datos que no sean tuyos. Si das con datos de otras personas, para y avísanos.

## Riesgos que ya conocemos

El diseño se publica con sus límites. El [modelo de amenazas](./docs/security/CON-015_MODELO_DE_AMENAZAS.md) y las [garantías declaradas](./docs/security/CON-030_GARANTIAS_DECLARADAS.md) recogen los riesgos aceptados y sus motivos. Si encuentras una forma de aprovecharlos peor de lo que se describe allí, o una garantía que no se cumple, sí nos interesa.
