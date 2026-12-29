# Documentación de seguridad y control local

Este directorio conserva artefactos de diseño y evidencia para los controles previos a cualquier función de datos reales de Consona.

| Documento | Propósito | Estado |
|---|---|---|
| [CON-007 — Protocolo de autorización, retirada, borrado local y modo sin conexión](./CON-007_AUTORIZACION_REVOCACION_Y_OFFLINE.md) | Define estados, invariantes, límites de conectividad y borrado. | Propuesta de diseño; no implementa datos. |
| [CON-007 — Matriz de pruebas](./CON-007_MATRIZ_DE_PRUEBAS.md) | Define escenarios reproducibles con fixtures sintéticos para P2/P5. | Plan de evidencia; no ejecuta flujos de producto. |
| [Diagrama editable de estados](./con-007-estados.mmd) | Fuente Mermaid del modelo de estados por alcance. | Propuesta de diseño. |
| [CON-007 — Revisión interna de producto, privacidad/seguridad e ingeniería](./CON-007_REVISION_INTERNA_2026-10-01.md) | Registra la revisión de diseño, el hallazgo F-01 y las condiciones antes del cierre. | Revisión interna asistida; no sustituye aprobación formal, revisión jurídica ni EIPD. |
| [CON-008 — Requerimientos técnicos y de API](./CON-008_REQUERIMIENTOS_TECNICOS_Y_API.md) | Delimita contrato remoto mínimo, referencias opacas, API lógica, retención, logs, PWA y evidencia de no exfiltración. | Análisis de diseño; no habilita ni despliega un servicio. |
| [JUA-42 — Revisión arquitectónica del modelo E](./JUA-42_REVISION_ARQUITECTONICA_MODELO_E.md) | Datos en el dispositivo de ella, paso de datos al de él por un servidor intermediario con cifrado de extremo a extremo, metadatos, avisos y quién confirma. | Borrador de decisión; no modifica ADR-001 ni CON-008. |
| [CON-030 — Arquitectura de la primera versión del modelo E](./CON-030_ARQUITECTURA_PRIMERA_VERSION.md) | Componentes, datos locales, claves, emparejamiento verificado, servidor intermediario, integridad del código y borrado (JUA-47). | Primer borrador; no habilita implementación ni despliegue. |
| [CON-030 — Garantías declaradas](./CON-030_GARANTIAS_DECLARADAS.md) | Lo que el diseño afirma (G-01 a G-31): frente a quién, mecanismo, código, pruebas y supuestos. | Actualizado el 29-12-2026; para la revisión técnica. |
| [CON-030 — Plan del prototipo](./CON-030_PLAN_PROTOTIPO.md) | Plan y fases del prototipo técnico del protocolo (JUA-65). | Aprobado; las cinco fases, hechas. |
| [Modelo formal del emparejamiento](./proverif/README.md) | Modelo ProVerif de CON-030 §5.2: autenticación de las claves en los dos sentidos y secreto de lo compartido. | 17-12-2026; las tres consultas, `true`. Modelo simbólico, no el código. |
| [CON-015 — Modelo de amenazas](./CON-015_MODELO_DE_AMENAZAS.md) | Actores, amenazas AM-01 a AM-63 y pruebas PA-01 a PA-54 (JUA-43). | Borrador; pruebas ejecutadas en el [prototipo](../../prototipo/README.md). |
| [CON-015 — Revisión interna](./CON-015_REVISION_INTERNA_2026-12-01.md) y [revisión externa](./CON-015_REVISION_EXTERNA_2026-12-01.md) | Hallazgos H-01 a H-11 y X-01 a X-25 del 01-12, y cómo se resolvieron. | Revisiones asistidas por IA; no independientes. |
| [Revisión de seguridad y privacidad del 08-12](./CON-015_REVISION_SEGURIDAD_2026-12-08.md) | Recuento de sus 62 hallazgos y recomendaciones (MV, US, CE, PD, G) y de las decisiones D1 a D5: qué se hizo con cada uno y lo que queda fuera. | 17-12-2026, al día el 29-12. Humana, no independiente. |
| [Actualización del 29-12](./CON-015_ACTUALIZACION_REVISION_2026-12-29.md) | Qué ha cambiado desde la revisión del 08-12, lo que no vio y lo que se le pide para actualizarla. | 29-12-2026. |
| [CON-015 — Revisión del código del prototipo](./CON-015_REVISION_CODIGO_2026-12-04.md) | Hallazgos RC-01 a RC-14; cobertura y CodeQL. | 04-12-2026; RC-01 a RC-10 y RC-14 corregidos o aplicados. No independiente. |
| [JUA-44 — Encargo de la revisión de violencia de género y tecnológica](./JUA-44_ENCARGO_REVISION_EXPERTA.md) | Qué se pide a la persona experta: preguntas (V-08, V-10, lo que él puede deducir, textos para ella), material, entregable y condiciones. | Borrador del 17-12-2026; condiciones por acordar. |
| [JUA-64 — Encargo de la revisión independiente](./JUA-64_ENCARGO_REVISION_INDEPENDIENTE.md) | Qué se pide a la persona revisora: alcance, preguntas, material, entregable y condiciones. | En reserva desde el 29-12-2026: para el piloto basta la revisión del 08-12, actualizada. |

> **Fuera del repositorio desde el 17-12-2026:** la EIPD (CON-013) y el expediente de revisión jurídica (JUA-22) son documentos de cumplimiento. Se guardan aparte y se entregan, en Word o PDF, a quien los revisa. Aquí sigue la [evaluación de violencia tecnológica](./CON-013_VIOLENCIA_TECNOLOGICA.md) (CON-013), que es análisis de diseño.

> Los documentos no habilitan calendario, historial, aprendizaje, inferencias, emparejamiento ni piloto. Las condiciones de ADR-001 y ADR-002 son acumulativas.
