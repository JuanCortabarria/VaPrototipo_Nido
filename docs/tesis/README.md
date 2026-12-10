# Documentación del proyecto · Nido

Proyecto final de Ingeniería en Sistemas, Universidad ORT Uruguay. Equipo: Juan Cortabarria, Martín Obes y Joaquín Kalichman. Tutor: Marcelo Cagnani. Experta del dominio: Dra. Natalia Labat.

Esta carpeta reúne el proceso, el discovery, la calidad y la gestión del proyecto. Lo que todavía no sabemos queda marcado como **[PP-nn]** y se responde en [PREGUNTAS-PENDIENTES.md](PREGUNTAS-PENDIENTES.md).

## Índice

| Documento | Qué responde |
| --- | --- |
| [01 · Discovery](01-discovery.md) | Cómo investigamos el problema, con qué técnicas, cuánta evidencia hay y cómo se convierte en requerimientos. |
| [02 · Iteraciones del prototipo](02-iteraciones-del-prototipo.md) | Qué cambió en cada versión, qué evidencia lo motivó y qué aprendimos. |
| [03 · Registro de feedback](03-registro-de-feedback.md) | Cada comentario recibido, con su fuente, el hallazgo y la decisión. |
| [04 · Plan de calidad](04-plan-de-calidad.md) | Atributos de calidad, escenarios, métricas, actividades y gestión de defectos. |
| [05 · Seguridad de la IA y de los datos](05-seguridad-ia-y-datos.md) | Modelo de amenazas con OWASP Top 10 para LLM, NIST AI RMF y Ley 18.331; batería de pruebas. |
| [06 · Plan de usabilidad](06-plan-de-usabilidad.md) | Pruebas con usuarios, SUS, tasa de éxito, tiempo por tarea y métricas del asistente. |
| [07 · Gestión del proyecto](07-gestion-del-proyecto.md) | Ciclo de vida, roles, cadencia, objetivos y cómo se miden, configuración, cambios y uso de IA. |
| [08 · Riesgos](08-riesgos.md) | Registro de riesgos con magnitud, mitigación, contingencia y señal. |
| [09 · Plan de piloto](09-plan-de-piloto.md) | Cómo conseguimos familias que usen Nido en forma continua y cómo las seguimos. |
| [10 · Consentimiento](10-consentimiento.md) | Modelos de consentimiento para entrevistas, pruebas de usabilidad y las dos etapas del piloto. |
| [Arquitectura](arquitectura/README.md) | Vistas de contexto, contenedores y despliegue, y decisiones en ADR. |
| [Preguntas pendientes](PREGUNTAS-PENDIENTES.md) | Lo que el equipo tiene que responder para cerrar los huecos. |

Fuentes vivas que estos documentos citan: [`REQUERIMIENTOS.md`](../../REQUERIMIENTOS.md), [`CONTEXT.md`](../../CONTEXT.md), [`evidencia/`](../../evidencia/), [`docs/insights/`](../insights/) y el historial de git.

## Estado actual de la tesis · 07/12/2026

```mermaid
timeline
    title Ciclo evolutivo de Nido
    Octubre : Discovery inicial (16 entrevistas, 38 productos, landing)
            : Prototipo 1 (28-29/10)
    Noviembre : Ronda 1 y ronda 2 de feedback (08/11)
              : Sesiones con Natalia y Felipe (11/11)
              : Prototipo 2 en uso (13/11) y medición con PostHog (18/11)
              : Revisión de avance con el tutor (26/11)
              : Catálogo de requerimientos vivo (29/11)
    Diciembre : Edición de actividades (04/12)
              : Inicio de la etapa 0 del piloto (07/12)
              : Revisión formal (16/12)
              : Revisión de arquitectura (fecha a definir)
    Después : POC técnico (asistente, calendario, tareas)
            : Piloto con familias
            : Documento final
```

| Fase | Estado | Evidencia que la respalda | Lo que falta para cerrarla |
| --- | --- | --- | --- |
| Discovery | **En curso, continuo.** Se dio por cerrada la etapa inicial, pero el feedback sobre el prototipo 2 sigue llegando. | 17 transcripciones, 38 productos, landing con 227 visitantes, 2 prototipos, más de 15 personas con feedback sobre el prototipo 2. | Pasar el feedback de WhatsApp al [registro](03-registro-de-feedback.md) [PP-02]; hacer la ronda de usabilidad con guion. |
| Requerimientos | Catálogo vivo con prioridad, estado y fuente. | `REQUERIMIENTOS.md` y la presentación del 26/11. | Resuelto el 07/12: los 16 RF de la presentación quedan como **épicas** que agrupan los requerimientos detallados ([mapa](../../REQUERIMIENTOS.md#épicas-rf01rf16)); falta validar el mapa en equipo. |
| Prototipo | Versión 2 publicada, con 68 pruebas automáticas y medición. | Historial de git, PR #2 a #4. | Ronda de usabilidad (SUS y tasa de éxito). |
| Arquitectura | Bosquejo y criterios; sin tecnologías elegidas. | Presentación del 26/11. | Vistas y ADR (borradores en [arquitectura/](arquitectura/README.md)); revisión con el docente de arquitectura. |
| Calidad y seguridad | Plan propuesto. | Este directorio. | Validar con los docentes de calidad (Leonardo Coffrelly y Amalia Álvarez); metas iniciales propuestas el 07/12, a ajustar con la línea de base. |
| Piloto | **Etapa 0 decidida el 07/12**: arranca ya, con el prototipo. Es el riesgo más alto según el tutor. | [Plan de piloto](09-plan-de-piloto.md) y [consentimiento](10-consentimiento.md). | Invitar a 8–10 familias y tomar la línea de base. |

## Brechas frente a los capítulos de referencia

El 07/12 recibimos los capítulos «Gestión de proyecto» y «Gestión de calidad» de una tesis anterior, como modelo de lo que se espera. Lo que ellos muestran con datos y nosotros todavía no:

| Tema del modelo | Qué muestran | Estado en Nido |
| --- | --- | --- |
| Estimación y replanificación | Planning poker, story points, velocidad, replanificación al sprint 3 con negociación de alcance | No hay estimación todavía; se empieza con el POC |
| Seguimiento | Tablero con épicas, estados (To Do, In Progress, Blocked, Review, Done) y PR enlazado a cada tarea | Épicas definidas (07/12); falta el tablero [PP-14] |
| Métricas de gestión | Planificado vs. logrado, desvío por sprint, velocidad, burnup | Definidas en [Gestión](07-gestion-del-proyecto.md); sin datos todavía |
| Horas y esfuerzo | Planilla diaria por persona y tema, total y horas vs. story points por sprint | No hay registro; planilla propuesta |
| Gestión del cambio | Tabla de solicitudes con origen, estado y horas | Registro de cambios en `REQUERIMIENTOS.md`; faltan las horas |
| Riesgos | Magnitud = probabilidad × impacto, revisión cada dos sprints y evolución en un gráfico | [Registro](08-riesgos.md) hecho; falta la evolución en el tiempo |
| Comunicaciones | Canales con el cliente, el tutor y el equipo | No documentado |
| Validación del plan de calidad y de la arquitectura | Reunión con Amalia Álvarez y con Gastón Mousqués, y qué cambió por eso | Planes listos; reuniones sin fecha [PP-11] |
| Verificación | Revisión de PR por otro integrante, CI con linter y pruebas, cobertura, pruebas de carga | 68 pruebas Playwright locales; falta CI y revisión cruzada |
| Usabilidad | Tasa de éxito y tiempo contra una meta, dos rondas con cambios entre ellas | [Plan](06-plan-de-usabilidad.md) listo; ronda pendiente |
| Defectos | Severidad en 3 niveles y evolución de bugs por sprint | Severidad definida en [Calidad](04-plan-de-calidad.md); sin registro todavía |

## Qué cambió por la reunión con el tutor del 26/11

Resumen completo en [`evidencia/reunion-tutor-2026-11-26.md`](../../evidencia/reunion-tutor-2026-11-26.md).

1. El objetivo de producto se mide con un grupo piloto y encuestas periódicas, no solo con «% de tareas a tiempo» (T1).
2. Nuevo riesgo principal: no tener familias que usen Nido en forma continua (T2).
3. Plan de seguridad de la IA con OWASP Top 10 para LLM, NIST AI RMF y una batería de pruebas antes de manejar datos reales (T3, T4).
4. Usabilidad medida con SUS, tasa de éxito, tiempo por tarea, abandono y métricas del asistente (T6, T8).
5. Botón «¿Te ayudó?» en el asistente (T7, nuevo RF-ASI-06).
