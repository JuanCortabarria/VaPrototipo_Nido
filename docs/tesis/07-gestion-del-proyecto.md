# 07 · Gestión del proyecto

Cómo nos organizamos, cómo medimos los objetivos y cómo controlamos tiempo, esfuerzo, alcance y cambios. Fuentes: presentación y guion de la revisión del 26/11, reunión con el tutor y el historial del repositorio.

## Ciclo de vida: evolutivo

Cada versión que ponemos en uso cambia lo que hay que construir. Por eso usamos un **ciclo de vida evolutivo**: cada versión reemplaza a la anterior, mejorada con lo que se aprendió (McConnell, *Rapid Development*: prototipado evolutivo y entrega evolutiva). El tutor confirmó que se pueden seguir sumando requerimientos durante el proyecto (T10).

**Por qué no en cascada ni con alcance fijo:** al empezar no sabíamos si la pantalla inicial tenía que ser un calendario (no: es Hoy), ni cómo se entendían los permisos, ni si las familias cargarían datos. Esas respuestas salen de usar cada versión ([iteraciones](02-iteraciones-del-prototipo.md)).

| Fase | Productos | Estado |
| --- | --- | --- |
| Discovery | Hallazgos con evidencia, catálogo de requerimientos, prototipos 1 y 2, modelo de negocio | Hecha la etapa inicial; **sigue en paralelo** |
| Arquitectura y POC | Vistas y ADR, POC sobre los puntos de riesgo (extracción con IA, RAG con permisos, avisos), planes de calidad y riesgos | Lo que sigue |
| Versiones | Must, después Should y Could, con pruebas y notas de versión | Después |
| Piloto y cierre | Piloto con familias, informe con métricas, documento final | Al final |

## Forma de trabajo

| Hoy (discovery y prototipo) | Al construir (desde el POC) |
| --- | --- |
| **Kanban**: una tarjeta activa por persona, reunión semanal | **Dual-track agile con Scrumban**: una pista de discovery y otra de entrega; tablero revisado cada semana, planificación y retrospectiva cada dos semanas |

**Herramienta del tablero:** todavía no está resuelta (07/12) [PP-14]. Propuesta: **GitHub Projects**, porque las tarjetas se enlazan con las ramas, los PR y las pruebas que ya usamos, y el burnup sale de los datos del tablero sin cargar nada a mano.

**Dual-track en la práctica:** el feedback del prototipo entra al [registro](03-registro-de-feedback.md), se evalúa con el filtro de `REQUERIMIENTOS.md` y, si se aprueba, pasa al tablero como requerimiento, mejora o cambio. Ejemplo real: «editar resulta difícil» (FB2, 08/11) → decisión con cuatro opciones (29/11) → implementación con pruebas (04/12).

## Roles

Todos desarrollan; cada uno coordina un frente.

| Integrante | Coordina | Responsable de |
| --- | --- | --- |
| Juan Cortabarria | Producto, requerimientos y gestión | Catálogo de requerimientos, discovery, hoja de ruta, piloto |
| Martín Obes | Arquitectura y configuración | Vistas y ADR, ambientes, CI, medición con PostHog |
| Joaquín Kalichman | Calidad, métricas y riesgos | Plan de calidad, batería de la IA, registro de riesgos |

Dedicación prevista: unas 15 horas por semana por persona.

## Hitos

| Hito | Fecha | Estado |
| --- | --- | --- |
| Revisión de avance con el tutor | 26/11/2026 | Hecho |
| Revisión formal | 16/12/2026 | Confirmada (07/12) |
| Revisión de arquitectura | Sin fecha todavía [PP-11] | A agendar |
| POC técnico | [PP-11] | — |
| Inicio del piloto | Etapa 0 (panel con el prototipo): ya, decidido el 07/12. Etapa 1 (datos reales): después del POC | En curso |
| Entrega final | [PP-11] | — |

## Objetivos y cómo se miden

El tutor marcó que «% de tareas de salud cumplidas a tiempo» es muy difícil de medir en el proyecto, y propuso evaluarlo en forma cualitativa con quienes usaron el producto el tiempo suficiente (T1). El equipo lo aceptó el 07/12; queda así:

| Objetivo | Indicador principal | Indicadores de apoyo | Cómo y cuándo |
| --- | --- | --- | --- |
| **Emprendimiento:** captar familias y lograr uso recurrente | Retención: familias activas a la semana 4 | Activación: familias con 5 o más ítems a los 14 días; integrantes activos por familia | Desde la app, durante el piloto |
| **Producto:** simplificar y optimizar la gestión de la salud familiar | Encuesta periódica a las familias piloto: «¿Nido te simplificó…?», con preguntas cerradas y SUS | Familias activas por semana; % de tareas que confirma alguien que no es la organizadora; % de tareas hechas antes de su fecha (secundario, solo de lo que se cargó) | Encuesta al mes 1 y al cierre del piloto, a personas identificadas ([plan de piloto](09-plan-de-piloto.md)) |
| **Académico:** aplicar un proceso de ingeniería justificado y medible | Requerimientos con evidencia y prueba: 100 % | Decisiones en ADR; escenarios de calidad verificados; riesgos revisados cada dos semanas | Revisión en cada hito |

**Metas iniciales (propuestas el 07/12, se ajustan con la línea de base del piloto):** activación ≥ 60 %, retención a la semana 4 ≥ 50 %, abandono ≤ 3 de 10 familias, SUS ≥ 68 en la primera ronda y ≥ 75 al cierre, y ≥ 70 % de respuestas del asistente marcadas «Sí, me ayudó».

## Control de tiempo, esfuerzo y alcance

| Variable | Cómo se controla | Datos |
| --- | --- | --- |
| Tiempo | Hitos con fecha; desvíos revisados cada dos semanas | Hoja de ruta |
| Esfuerzo | Horas por persona y categoría (discovery, desarrollo, documentación, gestión), contra ~15 h por semana | Todavía no hay registro (07/12). Propuesta: una planilla compartida con columnas fecha, persona, categoría, horas y tarea, cargada al cerrar cada día de trabajo |
| Alcance | MoSCoW por versión: si no entra, se recorta Should y Could, nunca la calidad | `REQUERIMIENTOS.md` |
| Avance | Tareas cerradas por semana, tiempo de ciclo y burnup | Tablero (propuesta: GitHub Projects) [PP-14] |
| Cambios | Se registran y se deciden según su tipo (abajo) | Registro de cambios de `REQUERIMIENTOS.md` |

## Gestión de la configuración

**Elementos de configuración:** código, infraestructura, prompts del asistente, documentos, prototipos, sets de prueba de la IA.

| Ambiente | Uso | Datos |
| --- | --- | --- |
| Local | Cada integrante | Ficticios |
| Preview | Uno por pull request (como hoy en Vercel) | Ficticios |
| Staging | Pruebas y regresión de cada versión | Ficticios |
| Producción | Piloto con familias | **Los únicos reales** |

- **Ramas:** una por tarea, con nombre por tipo (`mejoras/…`, `docs/…`, `fix/…`); `main` protegida. Se usa así desde el prototipo 2 (PR #2 a #4).
- **Pull request:** revisión de otro integrante, pruebas en verde y CI con linter cuando haya código de producto.
- **Versiones:** semánticas, v0.x hasta el piloto. En el prototipo, cada evento lleva `version_prototipo` para comparar versiones (hoy `2026-12-04`).
- **Release:** al cerrar cada versión del plan, con regresión en staging, notas ligadas a las tareas y posibilidad de volver a la versión anterior.

**Cambios de requerimientos**

| Tipo | Ejemplo | Cómo se decide |
| --- | --- | --- |
| Correctivo | Un error | Va directo al tablero con su severidad ([calidad](04-plan-de-calidad.md#gestión-de-defectos)) |
| Mejora | «Deshacer» vuelve a la pantalla equivocada | La acuerda el equipo y entra en la próxima versión |
| Cambio de producto | Inicio en Hoy en lugar de Calendario | Análisis de impacto, decisión registrada con fecha y nueva priorización |

## Uso de IA en el proceso

Regla: **la IA propone; el equipo decide y verifica.** Es la misma regla que el producto aplica a sus usuarios.

| Dónde | Herramienta | Cómo se verifica |
| --- | --- | --- |
| Prototipo 2 | Claude Design (modelo Fable 5.2), a partir de un brief escrito por el equipo (`diseno/prompt-claude-design.md`) | El equipo lo adaptó, lo probó con usuarios y le agregó pruebas |
| Implementación de cambios y documentación | Claude Code | Cada cambio va en una rama con PR, pruebas automáticas y revisión del equipo; los commits llevan la marca `Co-Authored-By` |
| Notas de reuniones | Transcripción automática de reuniones | Las valida quien estuvo |
| Investigación, redacción y análisis | ChatGPT | Se contrasta con las fuentes y lo revisa otro integrante antes de usarlo en un documento |

**Un caso en que la IA se equivocó:** al implementar «Editar y reprogramar» (04/12), la primera versión hacía que «Deshacer» volviera a la pantalla de edición en lugar de quedarse en el detalle, y el historial repetía los dos puntos («Cambió «…»: hora: 08:00 → 08:15»). Lo detectaron las pruebas automáticas antes del PR y se corrigió.
