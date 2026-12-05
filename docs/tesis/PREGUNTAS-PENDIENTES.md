# Preguntas pendientes

Lo que el equipo tiene que responder para cerrar los huecos de la documentación. Cada pregunta dice qué documentos completa. Las opciones están listas para responder; la primera es la recomendada. Cuando se responde, se completa el documento y se borra la marca **[PP-nn]**.

## Prioridad alta: hacen falta para la revisión formal

| # | Pregunta | Opciones | Completa |
| --- | --- | --- | --- |
| PP-02 | ¿Cómo pasamos el feedback de más de 15 personas por WhatsApp al registro? | a) Exportar cada chat como .txt sin archivos y pasármelo · b) Mandarme capturas · c) Lo resume cada integrante en la planilla | [Registro de feedback](03-registro-de-feedback.md), [Discovery](01-discovery.md) |
| PP-01 | La presentación tiene 16 RF y 11 RNF (RF01–RF16); `REQUERIMIENTOS.md` tiene unos 75 RF con otros IDs. ¿Cómo los unificamos? (Respondiste «otra cosa» sin detalle.) | a) Los 16 como épicas y cada RF del repo apunta a una · b) Solo el del repo · c) Solo los 16 · d) Otra forma: ¿cuál? | [Discovery § Síntesis](01-discovery.md#síntesis-de-la-evidencia-a-los-hallazgos), `REQUERIMIENTOS.md` |
| PP-09 | ¿Cuándo arranca el grupo piloto y con cuántas familias? | a) Etapa 0 ya, con 8 a 10 familias invitadas · b) Recién con el POC · c) Otra fecha | [Plan de piloto](09-plan-de-piloto.md), [Riesgos](08-riesgos.md) |
| PP-11 | ¿Qué fechas están confirmadas? Revisión formal (¿7 o 16/12?), revisión de arquitectura (¿antes del 21/12?), POC, entrega final | Fechas | [Gestión](07-gestion-del-proyecto.md#hitos), [Estado](README.md) |
| PP-23 | Canal principal: el guion dice «asistente en la app y WhatsApp para avisos», pero las diapositivas 10 y 12 dicen «Agente de WhatsApp» (Must) y «WhatsApp, el canal principal». ¿Cuál vale? | a) Asistente en la app, WhatsApp para avisos (ADR-0002) · b) Agente completo en WhatsApp · c) Ambos | [ADR-0002](arquitectura/adr/0002-asistente-en-la-app-y-whatsapp-para-avisos.md), presentación |
| PP-17 | Los PDF «Gestión de proyecto» y «Gestión de calidad» que mandó Marcelo no estaban en Descargas cuando los busqué. ¿Me los volvés a adjuntar para alinear la estructura de los capítulos? | Adjuntarlos | [Gestión](07-gestion-del-proyecto.md), [Calidad](04-plan-de-calidad.md) |

## Evidencia y discovery

| # | Pregunta | Opciones | Completa |
| --- | --- | --- | --- |
| PP-03 | ¿Qué perfil tenían quienes dieron feedback en FB1, FB2 y por WhatsApp? | Organizadoras · cuidadores · adultos mayores · adolescentes · profesionales de la salud (cantidades aproximadas) | [Registro de feedback](03-registro-de-feedback.md) |
| PP-04 | ¿En qué fechas fueron las 16 entrevistas y la reunión con la experta? ¿Qué perfiles (rol, edad aproximada, prestador)? | Rango de fechas y tabla de perfiles | [Discovery](01-discovery.md#fuentes-y-técnicas) |
| PP-05 | ¿Subimos al repositorio las transcripciones (anonimizadas) y la matriz de los 38 productos que están en Drive? | a) Sí, anonimizadas · b) Solo la matriz · c) Quedan en Drive con un link | [Discovery](01-discovery.md) |
| PP-06 | ¿Sacamos los números actuales del dashboard «Nido · Insights» de PostHog (sesiones, recorridos completados, misiones, encuesta de conceptos)? | a) Me pasás un export o capturas · b) Me das acceso de lectura · c) Lo hace Martín | [Discovery](01-discovery.md), [Iteraciones](02-iteraciones-del-prototipo.md) |
| PP-07 | «37 personas usaron el prototipo 2 en las primeras horas»: ¿de dónde sale y en qué fecha? | a) Personas únicas de PostHog · b) Mensajes de respuesta · c) Otra fuente | [Iteraciones](02-iteraciones-del-prototipo.md) |
| PP-08 | La presentación dice «10 aprendizajes del prototipo 1». ¿Cuáles son? | Lista | [Iteraciones](02-iteraciones-del-prototipo.md) |
| PP-21 | «14 de 15 vieron razonable USD 4,99»: ¿de qué muestra sale (encuesta, entrevistas)? | Fuente y fecha | [Discovery](01-discovery.md) |
| PP-22 | Confirmar la especialidad de la experta: ¿medicina general, hoy en gestión de servicios de salud? | Sí / corregir | [Discovery](01-discovery.md), presentación |

## Calidad, métricas y seguridad

| # | Pregunta | Opciones | Completa |
| --- | --- | --- | --- |
| PP-10 | Metas numéricas: SUS (¿≥ 68 u ≥ 75?), acierto por campo de la extracción, respuestas útiles del asistente, alucinaciones, demora de avisos, activación y retención | a) Fijarlas con la línea de base del piloto · b) Proponer metas ya y ajustarlas | [Calidad](04-plan-de-calidad.md), [Usabilidad](06-plan-de-usabilidad.md), [Seguridad](05-seguridad-ia-y-datos.md) |
| PP-12 | ¿Cómo se escriben los nombres de los docentes de calidad (Leonardo Coffrelly, Amalia Álvarez) y de arquitectura (Gastón Mosqués)? ¿Quién es «Diego», que aparece en la diapositiva de calidad («discovery con Diego»)? ¿Apellido de Marcelo? | Nombres | [Calidad](04-plan-de-calidad.md), presentación |
| PP-19 | Decisiones de tecnología: nube y región, proveedor del modelo, índice vectorial, tecnología de la app. ¿Ya hay candidatos? | Lista de candidatos por decisión | [ADR-0005](arquitectura/adr/0005-criterios-para-elegir-tecnologias.md), [Seguridad](05-seguridad-ia-y-datos.md) |
| PP-20 | ¿Tienen un modelo de consentimiento para entrevistas y para el piloto? | a) Lo armo yo a partir del plan · b) Ya hay uno · c) Lo pide la facultad en un formato propio | [Discovery](01-discovery.md), [Piloto](09-plan-de-piloto.md), [Usabilidad](06-plan-de-usabilidad.md) |

## Gestión

| # | Pregunta | Opciones | Completa |
| --- | --- | --- | --- |
| PP-13 | ¿Llevan registro de horas? ¿Dónde? | a) Planilla compartida · b) En el tablero · c) Todavía no | [Gestión](07-gestion-del-proyecto.md#control-de-tiempo-esfuerzo-y-alcance) |
| PP-14 | ¿Qué herramienta usan para el tablero Kanban? | Trello · Jira · GitHub Projects · Notion · Otra | [Gestión](07-gestion-del-proyecto.md#forma-de-trabajo) |
| PP-15 | ¿Qué otras herramientas de IA usó el equipo (ChatGPT, NotebookLM, transcripción de reuniones…)? | Lista | [Gestión § Uso de IA](07-gestion-del-proyecto.md#uso-de-ia-en-el-proceso) |
| PP-16 | ¿Otros casos en que la IA se equivocó y cómo lo detectaron? | Casos | [Gestión § Uso de IA](07-gestion-del-proyecto.md#uso-de-ia-en-el-proceso) |
| PP-18 | ¿Aceptan cómo quedó medido el objetivo de producto (encuesta periódica al piloto + familias activas, con «% a tiempo» como secundario)? | a) Sí · b) Cambiar el indicador principal | [Gestión § Objetivos](07-gestion-del-proyecto.md#objetivos-y-cómo-se-miden) |
