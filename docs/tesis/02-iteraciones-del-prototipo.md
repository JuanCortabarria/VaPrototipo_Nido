# 02 · Iteraciones del prototipo

Este documento muestra que iteramos: cada versión parte de una hipótesis, se pone frente a personas, se mide y deja aprendizajes que cambian la siguiente versión. El ciclo es **construir → medir → aprender** (Ries, *The Lean Startup*), dentro de un ciclo de vida evolutivo (ver [Gestión del proyecto](07-gestion-del-proyecto.md)).

Fuentes: historial de git (cada fila tiene su commit o PR), `CONTEXT.md`, `REQUERIMIENTOS.md` y [`evidencia/`](../../evidencia/).

## Línea de tiempo

```mermaid
flowchart LR
    L["Landing<br/>oct"] --> P1["Prototipo 1<br/>28-29/10"]
    P1 --> R1["Ronda 1 iPhone<br/>08/11"]
    R1 --> R2["Ronda 2 UX<br/>08/11"]
    R2 --> S["Sesiones guiadas<br/>11/11"]
    S --> P2["Prototipo 2<br/>13/11"]
    P2 --> M["Medición PostHog<br/>18/11"]
    M --> T["Revisión tutor<br/>26/11"]
    T --> V["Identidad y Alertas<br/>28/11"]
    V --> E["Editar y reprogramar<br/>04/12"]
```

## Bitácora de iteraciones

| # | Fecha · autor | Hipótesis | Qué cambió | Evidencia que lo motivó | Cómo se validó | Aprendizaje | Requerimientos |
| --- | --- | --- | --- | --- | --- | --- | --- |
| I0 | Oct · equipo | Hay familias que quieren una herramienta que reúna la salud de todos | Landing con propuesta y planes | Entrevistas de octubre | Conteo de eventos | Hay interés: 227 visitantes, 61 correos, 14 de 15 aceptan USD 4,99 (nivel C) | Origen de PI7 y PI8 |
| I1 | 28-29/10 · Juan | Un calendario familiar con perfiles y permisos por categoría resuelve la coordinación | Prototipo 1 para iPhone: vistas por perfil, medicamentos por caja, permisos, documentos con vigencias, reasignación | Discovery inicial y experta | Ronda 1 en iPhone real | 7 hallazgos de uso (F1–F7): filtros, horizonte del asistente, cajas, compra | Antecedente de PER, MED, COO, DOC |
| I2 | 08/11 · Martín | Corregir los tropiezos de la ronda 1 mejora la comprensión | Filtros en vivo, horizonte de 7 días en el asistente, cajas identificadas, editar y eliminar con deshacer, «Para comprar», vigencias | Ronda 1 (FB1) | Un test automático por hallazgo | Deshacer e historial pasan a ser regla general | RNF-USA-03, RF-DOC-05 |
| I3 | 08/11 · Joaquín | Simplificar los flujos reduce la carga percibida | Calendario mensual, edición con alcance, arqueo de stock, conversaciones guardadas, árbol familiar | Ronda 2 (FB2): «editar resulta difícil», «pantallas muy cargadas», arqueo mencionado dos veces | Tests de calendario, stock y conversaciones | La simplificación no alcanzó: la pantalla inicial seguía siendo un calendario | RF-ACT-03, RF-MED-06, RF-ASI-05 |
| I4 | 11-13/11 · Juan (análisis), Martín (v2) | Arrancar por «qué toca hoy y para quién» es más claro que un calendario | **Prototipo 2**, rediseñado desde cero: Hoy, indicación → tomas → stock, permisos en 3 niveles con representante, vista simple de Antonio, asistente que organiza y no interpreta, conceptos C1–C4 | Sesiones guiadas del 11/11 (nivel A): no encontraron Permisos, el destinatario no se veía, la medicación era la brecha más grande | Exploración libre: 37 personas únicas en PostHog en las primeras horas | [10 aprendizajes del prototipo 1](#los-10-aprendizajes-del-prototipo-1); el inicio en Hoy se confirmó | Mayoría de los ✅ de HOY, MED, PER, SIM |
| I5 | 18/11 · Martín | Si medimos recorridos y misiones podemos comparar versiones con datos | PostHog anónimo, recorridos R1–R5, misiones M1–M4, encuesta de conceptos, 60 tests en iPhone y escritorio | Necesidad de medir sin depender de lo que la gente dice | Tests de resiliencia y de eventos | Base para tasa de éxito y tiempo por tarea | RNF-CAL-01 a 03, RNF-PRI-06 |
| I6 | 28/11 · Juan | Separar lo urgente de lo informativo baja la carga en Hoy | Alertas en la barra con contador, identidad visual azul noche, letra de 17 px, conceptos rediseñados | «Resumen del análisis del prototipo» (RES) | Tests y revisión visual | Lo urgente necesita un lugar propio | RF-ALE-01 a 05, RF-HOY-08 y 09 |
| I7 | 29/11 · Juan | — (decisión estética) | Prueba de la paleta cálida y vuelta a la azul noche | Preferencia del equipo | Comparación en el navegador | La paleta no es un requerimiento; se mantiene el contraste AA | RNF-ACC-01 |
| I8 | 04/12 · Juan | Poder corregir una actividad sin borrarla, y avisar al responsable, evita olvidos y confusiones | Editar y reprogramar: «Solo esta vez / Esta y las próximas», permisos por tipo, aviso y Novedades, deshacer | FB2: «editar resulta difícil» (pedido explícito) | 8 tests nuevos (68 en total); ronda de usabilidad pendiente | Al probarlo, «Deshacer» devolvía a la edición: se corrigió | RF-ACT-08, RF-ACT-09, RF-AVI-08 |

## Los 10 aprendizajes del prototipo 1

Armados el 07/12 a partir de la ronda 1 (FB1), la ronda 2 (FB2) y las sesiones guiadas del 11/11 (E1). A validar por el equipo. Cada uno remite a su fila del [registro de feedback](03-registro-de-feedback.md).

| # | Aprendizaje | Evidencia | Qué cambió en el prototipo 2 |
| --- | --- | --- | --- |
| 1 | La gente busca «qué tengo que hacer», no una grilla de calendario | E1-01 (A) | Inicio en Hoy |
| 2 | Para quién es cada tarea tiene que verse antes que nada | E1-02 (A) | «Para Antonio» con avatar, primero en la tarjeta |
| 3 | Lo hecho tiene que salir de pendientes, y poder deshacerse | E1-03 (A), FB1-05 (A) | Completar saca de Hoy y muestra «Deshacer» |
| 4 | Los permisos son críticos y tienen que encontrarse | E1-04 (A) | Tres niveles en la ficha de cada persona |
| 5 | La medicación es la brecha más grande; las cajas confunden | E1-08 (B), FB1-04 (A) | Indicación → tomas → stock con +/− |
| 6 | Editar tiene que ser fácil y respetar la repetición | FB2-01 (C) | «Editar» con «Solo esta vez / Esta y las próximas» (04/12) |
| 7 | El stock real se olvida: hace falta corregirlo | FB2-02 (C, dos menciones) | Stock con +/− (arqueo ◐) |
| 8 | Las pantallas cargadas cansan: una acción principal por pantalla | FB2-04 (C) | Lo avanzado va plegado |
| 9 | «No puedo» tiene que generar el siguiente paso | E1-06 (B) | Pedirle a otra persona o reprogramar |
| 10 | El asistente organiza y encuentra; no interpreta | E1-07 (C), FB1-03 (A) | Respuestas con fuente y sin interpretación |

## Qué cambió del prototipo 1 al 2

| Tema | Prototipo 1 | Prototipo 2 | Por qué |
| --- | --- | --- | --- |
| Pantalla inicial | Calendario familiar | **Hoy**: lo accionable, agrupado en Ahora, Más tarde y Esta semana | Sesiones del 11/11: la gente busca «qué tengo que hacer», no una grilla |
| Destinatario | Poco visible | «Para Antonio» con avatar, primero en cada tarjeta | Dar la medicación a la persona equivocada es el error más grave (RNF-CLI-01) |
| Medicación | Cajas con vencimiento, abiertas o no | Indicación → tomas programadas → «Tomada» descuenta stock, con +/− | Las cajas eran difíciles de entender; la brecha más grande según las sesiones |
| Permisos | Por categoría, difíciles de encontrar | 3 niveles por persona (agenda, salud, medicación), representante y «Solo yo» por documento | «Es crítico» y no lo encontraron |
| Documentos | Con vencimiento | Sin vencimiento; los vencimientos van aparte y solo si aplican | Mezclar documentos y vencimientos confundía |
| Asistente | Horizonte de tiempo y chips | Encuentra y cita la fuente; organiza gestiones; no interpreta | Experta y sesiones: organizar sí, interpretar no |
| Canal | Agente en WhatsApp previsto | Asistente en la app; WhatsApp solo para avisos | Desde el 15/01/2026 Meta restringe los asistentes de IA en WhatsApp Business ([ADR-0002](arquitectura/adr/0002-asistente-en-la-app-y-whatsapp-para-avisos.md)) |
| Medición | Feedback descargable a mano | PostHog anónimo con recorridos, misiones y encuesta | Medir comportamiento, no solo opinión |

## Indicadores de la iteración

| Indicador | Valor |
| --- | --- |
| Versiones del prototipo puestas frente a personas | 2 (más la landing) |
| Rondas de feedback registradas | 4 (FB1, FB2, sesiones del 11/11, prototipo 2 por WhatsApp) |
| Cambios integrados con PR y pruebas desde el 28/11 | 3 (PR #2, #3, #4) |
| Pruebas automáticas | 60 → 68 (04/12) |
| Requerimientos con fuente | 100 % en `REQUERIMIENTOS.md` |
| Tiempo de un pedido de feedback a su implementación | «Editar resulta difícil»: 08/11 → 04/12 |

## Próximas iteraciones

| # | Hipótesis | Cómo se valida | Depende de |
| --- | --- | --- | --- |
| I9 | Con los ajustes del feedback de WhatsApp, 4 de 5 personas completan el recorrido central sin ayuda | Ronda de usabilidad con guion y SUS ([plan](06-plan-de-usabilidad.md)) | Pasar el feedback al registro [PP-02] |
| I10 | El asistente con «¿Te ayudó?» deja medir su utilidad | Proporción de respuestas útiles y consultas reformuladas | RF-ASI-06 |
| POC | Extracción con IA, RAG con permisos y avisos funcionan con datos reales con la calidad exigida | Batería de pruebas de la IA ([seguridad](05-seguridad-ia-y-datos.md)) | Decisiones de tecnología ([arquitectura](arquitectura/README.md)) |
