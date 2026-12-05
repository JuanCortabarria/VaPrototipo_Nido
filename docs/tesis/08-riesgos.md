# 08 · Registro de riesgos

**Magnitud** = probabilidad (0 a 1) × impacto (1 a 5). Valores propuestos, a acordar en equipo. Se revisan cada dos semanas, en la planificación. Cada riesgo tiene una **señal**: el dato que muestra si se está materializando.

| # | Riesgo | P | I | Magnitud | Mitigación | Contingencia | Señal | Dueño | Origen |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **R0** | **No tener familias que usen Nido en forma continua durante el proyecto**, o que abandonen. Sin uso sostenido no hay evolución ni forma de evaluar el objetivo de producto | 0,7 | 5 | **3,5** | Armar el grupo piloto ya, con los interesados que escribieron; bajo costo de entrada; seguimiento con fecha; encuesta periódica a personas identificadas ([plan](09-plan-de-piloto.md)) | Sostener el discovery con rondas de usabilidad puntuales y declarar el límite en el documento final | Familias piloto activas por semana; familias que dejan de usarlo | Juan | Tutor, 26/11 (T2) |
| R1 | Las familias no cargan sus datos (causa del cierre de CareZone y Google Health) | 0,6 | 5 | 3,0 | Carga por foto o mensaje; que el primer dato ya devuelva valor; medir la activación | Reducir la carga inicial a un solo recorrido | Familias con 5 o más ítems a los 14 días | Juan | Comparación de productos |
| R2 | La IA extrae un dato incorrecto (por ejemplo, una dosis) | 0,5 | 5 | 2,5 | Confirmación humana de los campos críticos; POC con recetas reales y umbral antes de habilitar la función | Seguir con carga manual | Acierto por campo en el set de evaluación | Joaquín | Experta, E1 |
| R3 | El alcance supera la capacidad del equipo | 0,5 | 4 | 2,0 | MoSCoW y revisión de alcance en cada versión | Recortar Should y Could, no la calidad | Burnup contra el plan | Juan | Presentación 26/11 |
| R4 | Costo o políticas de WhatsApp Business (desde el 15/01/2026 Meta restringe los asistentes de IA) | 0,4 | 4 | 1,6 | Spike temprano; canal desacoplado del núcleo; asistente en la app ([ADR-0002](arquitectura/adr/0002-asistente-en-la-app-y-whatsapp-para-avisos.md)) | La app como canal principal | Costo por aviso; cambios de política | Martín | Presentación 26/11 |
| R5 | Fuga de datos por el asistente: inyección de prompt, fuga entre usuarios en el RAG | 0,3 | 5 | 1,5 | Controles del RAG y batería de pruebas como condición para usar datos reales ([seguridad](05-seguridad-ia-y-datos.md)) | Apagar el asistente y seguir con búsqueda simple | Casos críticos de la batería que fallan | Joaquín | Tutor, 26/11 (T3, T4) |
| R6 | Menos dedicación del equipo (exámenes, trabajo, fiestas) | 0,5 | 3 | 1,5 | Registro de horas; holgura en cada versión | Renegociar hitos con el tutor | Horas reales contra ~15 h por semana | Juan | Presentación 26/11 |
| R7 | La familia no se suma: solo la organizadora usa Nido | 0,5 | 3 | 1,5 | Avisos por WhatsApp para quien no usa la app; vista simple para adultos mayores | Enfocar el valor en la organizadora | % de tareas que confirma alguien que no es la organizadora | Juan | Guion 26/11 |
| R8 | Incumplir la Ley 18.331 (consentimiento, registro, transferencia internacional) | 0,3 | 4 | 1,2 | Revisión legal antes del piloto; consentimiento registrado y revocable | Postergar el piloto con datos reales | Checklist legal completo | Martín | RNF-PRI-05 |
| R9 | Acceso indebido a datos de salud dentro de la familia | 0,2 | 5 | 1,0 | Autorización en el servidor; pruebas de permisos (QS1, SEC-03, SEC-04) | Revocar accesos y revisar la auditoría | Accesos sin permiso en las pruebas | Joaquín | Presentación 26/11 |
| R10 | Los ingresos no se validan (suscripción o comisión de farmacias) | 0,5 | 2 | 1,0 | Concepto C1 y conversación con farmacias | El foco del proyecto es uso, no ingresos | Interés de una farmacia | Juan | Landing, C1 |

## Mapa de calor

```mermaid
quadrantChart
    title Riesgos por probabilidad e impacto
    x-axis Baja probabilidad --> Alta probabilidad
    y-axis Bajo impacto --> Alto impacto
    quadrant-1 Atender ya
    quadrant-2 Vigilar de cerca
    quadrant-3 Aceptar
    quadrant-4 Reducir probabilidad
    R0 piloto: [0.7, 0.95]
    R1 carga: [0.6, 0.95]
    R2 extracción: [0.5, 0.9]
    R3 alcance: [0.5, 0.75]
    R4 WhatsApp: [0.4, 0.75]
    R5 fuga IA: [0.3, 0.92]
    R6 dedicación: [0.52, 0.5]
    R7 familia: [0.48, 0.55]
    R8 ley: [0.3, 0.72]
    R9 acceso: [0.2, 0.9]
    R10 ingresos: [0.5, 0.3]
```

## Historial de revisiones

| Fecha | Cambio |
| --- | --- |
| 26/11 | Registro inicial de seis riesgos en la presentación de revisión |
| 04/12 | Se suma R0 (pedido del tutor), R5, R7, R8 y R10; se agregan señal y dueño |
