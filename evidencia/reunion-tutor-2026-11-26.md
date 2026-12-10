# Reunión con el tutor · 26/11/2026

Revisión del bosquejo de la presentación de avance, con Marcelo Cagnani (tutor). Estuvieron Juan y Martín; Joaquín no pudo por trabajo. Fuente: transcripción automática de la reunión (con errores de transcripción) y la presentación «Nido · Presentación de revisión v2». Este resumen es la fuente **TUT** de `REQUERIMIENTOS.md` y de `docs/tesis/`.

## Qué pidió reforzar

Lo que más le preocupa es que el equipo pueda **explicar con solidez** ante un tercero tres partes: el discovery, el proceso y la calidad. Ahí ve la debilidad cuando exponemos.

## Comentarios y qué hacemos con cada uno

| # | Comentario del tutor | Qué implica | Dónde se responde |
| --- | --- | --- | --- |
| T1 | El indicador «% de tareas de salud cumplidas a tiempo» es muy difícil de medir en el proyecto. Se puede evaluar en forma cualitativa con encuestas a quienes usaron el producto un tiempo suficiente. | El objetivo de producto necesita una medición viable: encuesta periódica a un grupo piloto más métricas de uso. | [Gestión del proyecto § Objetivos](../docs/tesis/07-gestion-del-proyecto.md#objetivos-y-cómo-se-miden), [Plan de piloto](../docs/tesis/09-plan-de-piloto.md) |
| T2 | Falta un riesgo: **no tener gente que use el producto en forma continua** durante el proyecto (que te abandonen). Sin eso no hay evolución y es difícil justificar el proceso. Muestras puntuales no alcanzan. | Riesgo nuevo, el de mayor peso, con un grupo piloto (beta) que use Nido periódicamente y una encuesta cada cierto tiempo a personas identificadas. | [Riesgos](../docs/tesis/08-riesgos.md), [Plan de piloto](../docs/tesis/09-plan-de-piloto.md) |
| T3 | Para la calidad y la seguridad tienen que usar **OWASP Top 10 para LLM**, el **NIST AI RMF** y controles específicos para el RAG: seguridad móvil, de API, del modelo, del RAG y del agente; aseguramiento de la IA y de los datos clínicos. | Plan de seguridad de la IA con un marco de referencia reconocido. | [Seguridad de la IA y de los datos](../docs/tesis/05-seguridad-ia-y-datos.md) |
| T4 | Antes de dejar subir información sensible hace falta una **batería de pruebas y de evaluación**: inyección de prompt directa e indirecta, fuga entre usuarios en el RAG, bypass de permisos, envenenamiento del RAG, alucinaciones, jailbreak. | Pruebas de seguridad de la IA como condición para liberar cada versión con datos reales. | [Seguridad § Batería de pruebas](../docs/tesis/05-seguridad-ia-y-datos.md#batería-de-pruebas-de-la-ia) |
| T5 | Los atributos de calidad principales son seguridad y usabilidad. Hay que mostrar qué se piensa hacer para cada uno, no solo las métricas. | Escenarios de calidad y actividades por atributo. | [Plan de calidad](../docs/tesis/04-plan-de-calidad.md) |
| T6 | Usabilidad: tasa de tareas completadas, tiempo por tarea, índice de abandono, consultas que hubo que reformular y consultas que el asistente no pudo responder. | Métricas de usabilidad de la app y del asistente. | [Plan de usabilidad](../docs/tesis/06-plan-de-usabilidad.md) |
| T7 | Un botón para saber si la respuesta del asistente ayudó o no, para tenerlo medible. | Requerimiento nuevo del asistente. | `REQUERIMIENTOS.md` (RF-ASI-06) |
| T8 | Evaluar el **System Usability Scale (SUS)**: diez preguntas que dan un puntaje de 0 a 100. Le parece más útil que las heurísticas de Nielsen, aunque se pueden usar. | SUS como métrica de satisfacción. | [Plan de usabilidad § SUS](../docs/tesis/06-plan-de-usabilidad.md#sus-system-usability-scale) |
| T9 | El asistente nunca deriva a un humano: responde o dice que no puede, y no reemplaza al médico. | Confirma RNF-CLI-02 y RF-ASI-03. | `REQUERIMIENTOS.md` |
| T10 | Se pueden seguir agregando requerimientos durante el proyecto, porque el ciclo es evolutivo (también valdría con uno incremental iterativo). | Valida el registro vivo de requerimientos. | `REQUERIMIENTOS.md` |
| T11 | Preguntó la especialidad de la experta y qué tipo de comparación se hizo con los 38 productos; dijo que el análisis de productos se puede mostrar mucho más. | Documentar el método de la comparación de productos. | [Discovery § Comparación de productos](../docs/tesis/01-discovery.md#fuentes-y-técnicas) |

## Lo que contamos nosotros

- El prototipo 2 se mostró a mucha gente y ya hay más feedback de mejoras.
- Hay interés espontáneo en probarlo: un mensaje reenviado entre una conocida, su madre y el cuidador del abuelo preguntando dónde anotarse.
- Prioridad de bugs de 1 a 3 en el tablero; la prioridad 1 pasa antes que cualquier función nueva.
- Ambientes: preview por pull request, staging y producción (solo producción con datos reales).
