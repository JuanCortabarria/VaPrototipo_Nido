# Preguntas pendientes

Lo que el equipo tiene que responder para cerrar los huecos de la documentación. Cada pregunta dice qué documentos completa. Cuando se responde, se completa el documento, se borra la marca **[PP-nn]** y la pregunta pasa a «Respondidas».

## Abiertas

| # | Pregunta | Qué falta | Completa |
| --- | --- | --- | --- |
| PP-02 | Feedback de más de 15 personas por WhatsApp sobre el prototipo 2 | Juan manda un chat con todos los comentarios; se pasan al registro como `WA-nn` | [Registro de feedback](03-registro-de-feedback.md), [Discovery](01-discovery.md) |
| PP-05 | Transcripciones y matriz de los 38 productos | El link de la carpeta de Drive | [Discovery](01-discovery.md) |
| PP-06 | Números actuales del dashboard «Nido · Insights» (sesiones, recorridos completados, misiones, encuesta de conceptos) | Los saca Martín | [Discovery](01-discovery.md), [Iteraciones](02-iteraciones-del-prototipo.md) |
| PP-11 | Fechas sin confirmar | Revisión de arquitectura (con Gastón Mousqués), POC y entrega final. La revisión formal ya está: 16/12 | [Gestión](07-gestion-del-proyecto.md#hitos), [Calidad](04-plan-de-calidad.md), [Piloto](09-plan-de-piloto.md) |
| PP-12 | Nombres que faltan | ¿Quién es «Diego» («discovery con Diego», diapositiva de calidad)? En los capítulos de referencia aparece Diego Asadurian, de la tesis anterior: ¿es él? | Presentación, [Índice](README.md) |
| PP-14 | Herramienta del tablero Kanban | No está resuelta. Propuesta: GitHub Projects | [Gestión](07-gestion-del-proyecto.md#forma-de-trabajo) |
| PP-25 | Responsable legal de los datos | No hay empresa constituida (11/12). Hace falta para inscribir la base en la URCDP, firmar los contratos con los proveedores y verificar el negocio en Meta. Propuesta: constituir una SAS antes de la etapa 1 del piloto (en 3 o 4 meses) | [ADR-0008](arquitectura/adr/0008-region-de-datos-y-ley-18331.md), [Piloto](09-plan-de-piloto.md) |
| PP-24 | Los 11 RNF de la presentación (RNF01–RNF11) | Pasar la lista para mapearlos a los RNF de `REQUERIMIENTOS.md`, como se hizo con las épicas | `REQUERIMIENTOS.md` |

## Respondidas el 11/12/2026

| # | Pregunta | Respuesta | Dónde quedó |
| --- | --- | --- | --- |
| PP-19 | Tecnologías: nube y región, proveedor del modelo, índice vectorial, app | Propuesta después de investigar: TypeScript, Expo y Supabase en EE. UU. este; Claude por la API de Anthropic; sin índice vectorial en el POC. Contexto del equipo: solo Uruguay, piloto en 3 o 4 meses, adultos mayores por WhatsApp, el recordatorio lleva el nombre del medicamento. Del OWASP Top 10 para LLM salió la edición 2026: la batería se revisa contra ella antes del POC | [Arquitectura](arquitectura/README.md), ADR-0007 a ADR-0013 |

## Respondidas el 07/12/2026

| # | Pregunta | Respuesta | Dónde quedó |
| --- | --- | --- | --- |
| PP-01 | ¿Cómo unificamos los 16 RF de la presentación con `REQUERIMIENTOS.md`? | Los 16 como épicas; cada requerimiento detallado apunta a una | [`REQUERIMIENTOS.md` § Épicas](../../REQUERIMIENTOS.md#épicas-rf01rf16) (mapa a validar) |
| PP-03 | Perfil de quienes dieron feedback | Organizadoras | [Registro de feedback](03-registro-de-feedback.md) |
| PP-04 | Fechas de las entrevistas | Septiembre y octubre | [Discovery](01-discovery.md) |
| PP-07 | ¿De dónde salen las 37 personas del prototipo 2? | Personas únicas en PostHog | [Iteraciones](02-iteraciones-del-prototipo.md) |
| PP-08 | Los 10 aprendizajes del prototipo 1 | Armarlos con las rondas 1 y 2 y las sesiones del 11/11 | [Iteraciones](02-iteraciones-del-prototipo.md#los-10-aprendizajes-del-prototipo-1) (a validar) |
| PP-09 | ¿Cuándo arranca el piloto? | Ya, con el prototipo (etapa 0), invitando a 8–10 familias | [Piloto](09-plan-de-piloto.md) |
| PP-10 | Metas numéricas | Proponerlas ya y ajustarlas con la línea de base | [Calidad](04-plan-de-calidad.md), [Usabilidad](06-plan-de-usabilidad.md), [Gestión](07-gestion-del-proyecto.md), [Piloto](09-plan-de-piloto.md) |
| PP-13 | ¿Llevan registro de horas? | Todavía no; se propone una planilla | [Gestión](07-gestion-del-proyecto.md#control-de-tiempo-esfuerzo-y-alcance) |
| PP-15 | Otras herramientas de IA | ChatGPT y transcripción de reuniones | [Gestión § Uso de IA](07-gestion-del-proyecto.md#uso-de-ia-en-el-proceso) |
| PP-16 | Otros casos en que la IA se equivocó | Usar solo el de «Editar» | [Gestión § Uso de IA](07-gestion-del-proyecto.md#uso-de-ia-en-el-proceso) |
| PP-18 | ¿Aceptan cómo quedó medido el objetivo de producto? | Sí | [Gestión § Objetivos](07-gestion-del-proyecto.md#objetivos-y-cómo-se-miden) |
| PP-20 | Modelo de consentimiento | Lo arma Claude a partir del plan | [Consentimiento](10-consentimiento.md) |
| PP-21 | ¿De dónde sale «14 de 15 aceptan USD 4,99»? | De la landing | [Discovery](01-discovery.md) |
| PP-22 | Especialidad de la experta | Medicina general, hoy en gestión de servicios de salud | [Discovery](01-discovery.md) |
| PP-23 | Canal principal | Asistente en la app y WhatsApp para avisos (ADR-0002). La presentación ya lo refleja desde la v2 del 10/12 | [ADR-0002](arquitectura/adr/0002-asistente-en-la-app-y-whatsapp-para-avisos.md) |
| PP-12 (parte) | Nombres de los docentes | Leonardo Coffrelly y Amalia Álvarez están bien. El capítulo de referencia escribe «Gastón Mousques»: se corrigió a «Mousqués» (antes decía «Mosqués») | [Calidad](04-plan-de-calidad.md) |
| PP-12 (parte) | Apellido del tutor | Marcelo Cagnani (respondido el 10/12) | Presentación, [Índice](README.md) |
| PP-17 | PDF «Gestión de proyecto» y «Gestión de calidad» | Recibidos el 07/12. Son capítulos de una tesis anterior que sirven de modelo; las brechas frente a ellos quedan en el [índice](README.md#brechas-frente-a-los-capítulos-de-referencia) | [Gestión](07-gestion-del-proyecto.md), [Calidad](04-plan-de-calidad.md) |
