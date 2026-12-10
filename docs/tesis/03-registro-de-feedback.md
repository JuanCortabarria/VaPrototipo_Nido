# 03 · Registro de feedback

Un solo lugar para cada comentario u observación de usuarios, expertos o docentes: qué se dijo o se vio, de quién (por perfil, nunca por nombre), con qué nivel de evidencia y qué decidimos. Es la prueba de que el discovery es continuo y de que el feedback cambia el producto.

## Cómo se carga

- **Una fila por comentario**, aunque venga en el mismo mensaje que otros.
- **En 48 horas** desde que llega. Si vino por WhatsApp, se copia la idea con palabras propias; una cita textual corta solo si aporta.
- **Perfil, no nombre:** organizadora, cuidador, adulto mayor, adolescente, profesional de la salud, docente. Edad aproximada y prestador solo si importan.
- **Nivel de evidencia:** A comportamiento observado, B caso concreto pasado, C opinión o intención, D supuesto (ver [Discovery](01-discovery.md#niveles-de-evidencia)).
- **Decisión:** se evalúa con el filtro «Cómo evaluamos un pedido de cambio» de `REQUERIMIENTOS.md`. Valores: *Nuevo RF/RNF*, *Modifica RF/RNF*, *Ya cubierto*, *Decisión de diseño*, *Descartado (motivo)*, *A investigar*.
- **IDs:** `FB1-nn`, `FB2-nn`, `E1-nn`, `WA-nn` (WhatsApp del prototipo 2), `UX-nn` (próxima ronda de usabilidad), `PIL-nn` (piloto), `TUT-nn` (tutor).

## Resumen por fuente

| Fuente | Fecha | Personas | Filas | Estado |
| --- | --- | --- | --- | --- |
| FB1 · Ronda 1 en iPhone | 08/11 | Organizadora | 7 | Cargado |
| FB2 · Ronda 2 de UX | 08/11 | Organizadora | 7 | Cargado |
| E1 · Sesiones guiadas (Natalia, Felipe) | 11/11 | 2 | 8 (principales) | Cargado; detalle en [`evidencia/analisis-entrevistas-2026-11-11.md`](../../evidencia/analisis-entrevistas-2026-11-11.md) |
| TUT · Revisión con el tutor | 26/11 | 1 | 11 | Cargado en [`evidencia/reunion-tutor-2026-11-26.md`](../../evidencia/reunion-tutor-2026-11-26.md) |
| WA · Prototipo 2 por WhatsApp | Desde 13/11 | Más de 15 (organizadoras) | 0 | **Pendiente: Juan manda un chat con todos los comentarios [PP-02]** |

## Registro

| ID | Fecha | Perfil | Qué dijo o qué se observó | Nivel | Tema | Decisión | Requerimiento | Estado en el prototipo |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FB1-01 | 08/11 | Organizadora | Los filtros de fecha de Documentos se desalineaban en iPhone | A | Documentos | Corregido | RF-DOC-02 | Reemplazado en v2 |
| FB1-02 | 08/11 | Organizadora | Después de filtrar, costaba volver a ver todo | A | Documentos | Corregido: filtros en vivo y «Quitar filtros» | RF-DOC-02 | Reemplazado en v2 |
| FB1-03 | 08/11 | Organizadora | El asistente mostraba pendientes sin un horizonte de tiempo | A | Asistente | Corregido: 7 días por defecto | RF-ASI-01 | Reemplazado en v2 |
| FB1-04 | 08/11 | Organizadora | No se distinguían las cajas de un mismo medicamento | A | Medicación | Corregido; en v2 se eliminan las cajas | RF-MED-05 | ✅ (sin cajas) |
| FB1-05 | 08/11 | Organizadora | Editar y eliminar no eran claros | A | Medicación | Corregido con deshacer e historial | RNF-USA-03 | ✅ |
| FB1-06 | 08/11 | Organizadora | El lenguaje de compra confundía | C | Medicación | Corregido: «Para comprar» | RF-MED-09 | ◐ |
| FB1-07 | 08/11 | Organizadora | Faltaba ver las vigencias de todos juntos | C | Documentos | Corregido: vigencias aparte | RF-DOC-05 | ✅ |
| FB2-01 | 08/11 | Organizadora | Poder cambiar un evento, ver si se repite y elegir si cambia siempre; «editar resulta difícil» | C | Actividades | Nuevo y modificado | RF-ACT-03, 04, 08, 09 | ✅ / ◐ (04/12) |
| FB2-02 | 08/11 | Organizadora | Poder hacer un arqueo del stock porque la gente se olvida de registrar (mencionado dos veces) | C | Medicación | Nuevo | RF-MED-06 | ◐ |
| FB2-03 | 08/11 | Organizadora | Un buen onboarding es fundamental | C | General | Descartado por ahora: fuera de alcance por decisión del 08/11 | — | — |
| FB2-04 | 08/11 | Organizadora | Pantallas muy cargadas; los flujos principales deberían ser más sencillos | C | General | Modifica: una acción principal por pantalla | RNF-USA-01 | ✅ |
| FB2-05 | 08/11 | Organizadora | Calendario mensual tipo Google | C | Calendario | Nuevo | RF-ACT-05 | ✅ |
| FB2-06 | 08/11 | Organizadora | Chat más parecido a una conversación, con conversaciones viejas | C | Asistente | A investigar en v2 | RF-ASI-05 | 🔍 |
| FB2-07 | 08/11 | Organizadora | Agregar un medicamento para alguien tiene que entenderse sin guía | C | Medicación | Modifica | RF-MED-01 | ✅ |
| E1-01 | 11/11 | Organizadora | Esperaba ver «lo que tengo que hacer», no un calendario | A | Hoy | Nuevo: inicio en Hoy | RF-HOY-01 | ✅ |
| E1-02 | 11/11 | Organizadora | No se veía de inmediato para quién era cada tarea | A | Hoy | Nuevo | RF-HOY-02, RNF-CLI-01 | ✅ |
| E1-03 | 11/11 | Organizadora | Lo realizado tiene que salir de la lista de pendientes | A | Hoy | Nuevo | RF-HOY-05 | ✅ |
| E1-04 | 11/11 | Organizadora | Permisos «es crítico», y no lo encontró | A | Permisos | Modifica: 3 niveles visibles en la ficha | RF-PER-01, 02 | ✅ |
| E1-05 | 11/11 | Organizadora | Para una consulta, lo crítico son los estudios para llevar | B | Consultas | Nuevo | RF-CON-01 | ✅ |
| E1-06 | 11/11 | Organizadora | «No puedo» tiene que generar el siguiente paso | B | Coordinación | Nuevo | RF-COO-02 | ✅ |
| E1-07 | 11/11 | Organizadora | El asistente puede organizar, pero no interpretar resultados | C | Asistente | Nuevo | RF-ASI-03, RNF-CLI-02 | ✅ |
| E1-08 | 11/11 | Organizadora | La medicación es la brecha más grande: indicación, tomas y stock | B | Medicación | Rediseño | RF-MED-01 a 05 | ✅ |
| TUT-07 | 26/11 | Docente | Un botón para saber si la respuesta del asistente ayudó | C | Asistente | Nuevo | RF-ASI-06 | ○ |
| WA-01 | | | *Ejemplo de formato:* «No entendí qué era “Novedades”» | | | | | |

> Las filas FB1 y FB2 resumen `CONTEXT.md`; las E1, el análisis del 11/11. Según el equipo, quienes dieron feedback en FB1, FB2 y por WhatsApp son organizadoras: falta escuchar a cuidadores, adultos mayores y profesionales (ver [plan de piloto](09-plan-de-piloto.md)).

## Cómo pasar el feedback de WhatsApp

1. Juan junta todos los comentarios en un chat y lo comparte [PP-02].
2. Por cada mensaje con contenido, una fila `WA-nn` con fecha, perfil, idea, nivel y tema.
3. Agrupar por tema. Si un tema aparece en tres o más personas, pasa a ser un hallazgo y se evalúa como pedido de cambio en `REQUERIMIENTOS.md`.
4. Contar: personas únicas, comentarios, temas nuevos. Esos números van a la sección de métricas del [discovery](01-discovery.md#métricas-del-discovery).
