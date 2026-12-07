# 01 · Discovery

Cómo investigamos el problema, con qué técnicas, cuánta evidencia tenemos y cómo cada hallazgo se convierte en un requerimiento. El discovery de Nido **no es una fase cerrada**: sigue en paralelo a la construcción (dual-track), y cada versión del prototipo es a la vez un producto y un instrumento de investigación.

## Objetivo y preguntas de investigación

**Objetivo:** entender cómo una familia uruguaya gestiona hoy la salud de varios integrantes, dónde se pierde información o se olvidan pasos, y qué tendría que hacer un producto para que valga el esfuerzo de usarlo.

| # | Pregunta de investigación | Tipo de riesgo que reduce | Cómo se responde |
| --- | --- | --- | --- |
| PI1 | ¿Quién coordina la salud de la familia y con qué herramientas lo hace hoy? | Deseabilidad | Entrevistas, landing |
| PI2 | ¿Qué pasos se olvidan (estudios, recetas, controles) y por qué? | Deseabilidad | Entrevistas, experta |
| PI3 | ¿Qué información cuesta encontrar cuando se la necesita? | Deseabilidad | Entrevistas, prototipo (asistente) |
| PI4 | ¿Cómo se reparte el cuidado entre familiares y cuidadores, y qué quiere ver cada uno? | Deseabilidad y privacidad | Entrevistas, prototipo (perfiles y permisos) |
| PI5 | ¿Qué esperan y qué no aceptan de una IA que maneja datos de salud? | Seguridad del paciente | Experta, entrevistas, asistente del prototipo |
| PI6 | ¿Pueden usarlo sin ayuda, incluidos adultos mayores y cuidadores? | Usabilidad | Pruebas con el prototipo, misiones medidas |
| PI7 | ¿Cargarían sus datos y volverían a usarlo? | Viabilidad | Piloto (pendiente) |
| PI8 | ¿Hay disposición a pagar o un canal de ingresos posible? | Viabilidad | Landing, encuesta de conceptos (C1 farmacia) |

## Marco de trabajo

- **Double Diamond** (Design Council): divergir para entender el problema, converger en hallazgos; divergir en soluciones, converger en requerimientos priorizados.
- **Discovery continuo y dual-track** (Torres, *Continuous Discovery Habits*; Cagan, *Inspired*): una pista investiga y valida, la otra construye; los aprendizajes entran al tablero como requerimientos, mejoras o cambios.
- **Mapa de supuestos:** cada supuesto se clasifica por tipo (deseabilidad, usabilidad, viabilidad, factibilidad) y por riesgo, y se prueba primero lo más riesgoso con menos evidencia.
- **Árbol de oportunidades y soluciones** (ver abajo) para que cada pantalla del prototipo se pueda rastrear hasta una oportunidad con evidencia.

## Fuentes y técnicas

| Fuente | Técnica | Cantidad | Fecha | Artefacto | Estado |
| --- | --- | --- | --- | --- | --- |
| Entrevistas a familias y profesionales | Entrevista semiestructurada | 16 transcripciones | Septiembre y octubre | Transcripciones en Drive (link [PP-05]) | Hecho |
| Experta del dominio (Dra. Natalia Labat, medicina general, hoy en gestión de servicios de salud) | Reunión abierta | 1 | Septiembre y octubre | Constancia de experta; notas | Hecho |
| Comparación de productos | Análisis documental: qué resuelven, cómo monetizan, por qué fallaron o funcionaron | 38 productos; foco en EE. UU. y Europa | Octubre | Matriz en Drive [PP-05]; síntesis de 8 apps en [`diseno/referencias-apps.md`](../../diseno/referencias-apps.md) | Hecho |
| Landing | Experimento de interés (conteo de eventos) | 227 visitantes · 96 clics en «Probar Nido» · 99 eligieron un plan · 61 dejaron su correo | Octubre | Formulario de emprendimiento (CIE) | Hecho |
| Disposición a pagar | Pregunta en la landing | 14 de 15 vieron razonable USD 4,99 al mes | Octubre | Landing; formulario CIE | Hecho |
| Prototipo 1 | Prueba en iPhone real (ronda 1) | 7 hallazgos (F1–F7) | 08/11 | `CONTEXT.md` § Ronda 1 | Hecho |
| Prototipo 1 | Feedback UX (ronda 2) | 7 comentarios | 08/11 | `CONTEXT.md` § Ronda 2 | Hecho |
| Sesiones guiadas con el prototipo 1 | Prueba de usabilidad con observación (Natalia y Felipe) | 2 | 11/11 | [`evidencia/analisis-entrevistas-2026-11-11.md`](../../evidencia/analisis-entrevistas-2026-11-11.md) | Hecho |
| Prototipo 2 | Exploración libre y misiones, medidas con PostHog | 37 personas únicas en PostHog en las primeras horas | Desde 18/11 | Dashboard «Nido · Insights»; [`docs/insights/`](../insights/) | En curso; números actualizados a cargo de Martín [PP-06] |
| Prototipo 2 | Feedback espontáneo por WhatsApp | Más de 15 personas | Desde 13/11 | Chat con todos los comentarios, que manda Juan, a pasar al [registro](03-registro-de-feedback.md) [PP-02] | En curso |
| Tutor | Revisión de avance | 1 | 26/11 | [`evidencia/reunion-tutor-2026-11-26.md`](../../evidencia/reunion-tutor-2026-11-26.md) | Hecho |
| Próxima ronda | Prueba de usabilidad con guion, SUS y tareas medidas | 4 a 6 personas | Después de la revisión formal (16/12) | [Plan de usabilidad](06-plan-de-usabilidad.md) | Próxima |

> Los números de la landing son **conteos de eventos distintos**, no un embudo: no se puede decir que 61 de 227 dejaron el correo después de probar.

### Comparación de productos (T11)

El tutor pidió mostrar más este análisis. Lo que se hizo con cada uno de los 38 productos:

1. **Qué parte del problema resuelve:** calendario, recordatorios de medicación, stock, documentos, coordinación de cuidadores, permisos.
2. **Cómo monetiza:** suscripción, comisión, venta a prestadores.
3. **Por qué falló o por qué funciona:** por ejemplo, CareZone y Google Health cerraron; la carga de datos fue la barrera.
4. **Qué tomamos:** los patrones concretos que entraron al prototipo 2 (Due, Things 3, Medisafe, Medicamentos de Apple, MyTherapy, Zocdoc, Doctolib, Doctoralia).

**Conclusión:** en mercados maduros hay soluciones **puntuales** (solo medicación, solo agenda, solo documentos). No apareció una que reúna a toda la familia con roles, permisos por persona y un registro de quién hizo qué. Esa es la oportunidad de Nido y, a la vez, su mayor riesgo: la carga de datos (ver [Riesgos](08-riesgos.md)).

La matriz de los 38 productos y las transcripciones quedan en Drive; desde acá se enlazan (link [PP-05]).

## Niveles de evidencia

Para no tratar igual una opinión que un comportamiento, cada hallazgo y cada fila del [registro de feedback](03-registro-de-feedback.md) lleva un nivel.

| Nivel | Qué es | Ejemplo |
| --- | --- | --- |
| **A · Comportamiento observado** | Lo hizo, medido u observado | Una misión completada sin ayuda; un clic muerto en PostHog; no encontró Permisos en la sesión del 11/11 |
| **B · Caso concreto pasado** | Contó algo que le pasó | «Fui a retirar la medicación y la receta estaba vencida» |
| **C · Opinión o intención** | Lo que cree o haría | «Lo usaría», «pagaría 4,99» |
| **D · Supuesto del equipo** | Todavía sin evidencia | «Las familias van a cargar sus documentos» |

Regla: un requerimiento **Must** necesita al menos un hallazgo de nivel A o B, o dos fuentes independientes de nivel C.

## Síntesis: de la evidencia a los hallazgos

Las transcripciones y el feedback se codifican por tema (análisis temático con diagrama de afinidad), y cada tema que se repite en varias fuentes se convierte en un hallazgo con su evidencia. Los ocho hallazgos actuales y los requerimientos que originan. Los IDs RF01–RF16 son las **épicas** del catálogo: cada RF detallado de `REQUERIMIENTOS.md` apunta a una (sección «Épicas», decisión del 07/12):

| Hallazgo | Requerimientos funcionales | No funcionales |
| --- | --- | --- |
| E01 · Indicaciones sin agendar | RF04, RF05, RF06, RF07 | RNF04, RNF08, RNF10 |
| E02 · Recetas y medicación | RF10, RF11, RF12, RF13, RF14, RF15 | RNF04, RNF09 |
| E03 · Documentos | RF02, RF03 | RNF06, RNF07 |
| E04 · Cuidado repartido | RF01, RF05, RF08, RF09, RF11, RF16 | RNF01, RNF02, RNF03, RNF04, RNF08 |
| E05 · Referentes | Ninguno: orienta la comparación | — |
| E06 · Landing | Ninguno: fuente de preguntas | — |
| E07 · Feedback del prototipo | RF01, RF07, RF08, RF10, RF16 | RNF05, RNF06, RNF07, RNF11 |
| E08 · Demo y pruebas | RF04, RF06, RF14 | RNF10, RNF11 |

Cadena de trazabilidad que usamos: **evidencia → hallazgo → requerimiento → prueba → decisión**. En el repositorio, cada requerimiento de `REQUERIMIENTOS.md` cita su fuente (DISC, EXP, FB1, FB2, E1, TUT…), cada cambio del prototipo tiene su PR y sus pruebas, y cada decisión queda en el registro de cambios.

## Árbol de oportunidades y soluciones

```mermaid
flowchart TD
    O["Resultado buscado: que nada de la salud de la familia se escape"]
    O --> A["Las indicaciones quedan sin agendar (E01)"]
    O --> B["La medicación se corta o la receta vence (E02)"]
    O --> C["Los documentos no aparecen cuando hacen falta (E03)"]
    O --> D["El cuidado se reparte sin registro (E04)"]
    A --> A1["Foto de la indicación → plan de tareas"]
    A --> A2["Pegar el mensaje del turno"]
    B --> B1["Tomas con stock que se descuenta"]
    B --> B2["Aviso de receta y reposición"]
    C --> C1["Asistente que encuentra y cita la fuente"]
    D --> D1["Responsable visible y «No puedo»"]
    D --> D2["Permisos por persona y nivel"]
    D --> D3["Editar con aviso al responsable"]
    A1 -. experimento .-> X1["R2 en el prototipo 2: plan_creado"]
    B1 -. experimento .-> X2["R1: toma_registrada sin ayuda"]
    C1 -. experimento .-> X3["Preguntas al asistente y «¿Te ayudó?»"]
    D2 -. experimento .-> X4["R4: permiso_cambiado; sesión 11/11"]
```

## Supuestos más riesgosos

| Supuesto | Tipo | Evidencia hoy | Cómo se prueba | Criterio para darlo por válido |
| --- | --- | --- | --- | --- |
| Las familias van a cargar sus datos en las primeras semanas | Viabilidad | D (es la causa de cierre de CareZone y Google Health) | Piloto: activación | ≥ 60 % de las familias con 5 o más ítems a los 14 días |
| Una persona sin guía entiende para quién es cada tarea | Usabilidad y seguridad del paciente | A parcial (sesiones del 11/11) | Prueba con guion | 0 errores de destinatario en la ronda |
| La gente confía en una IA que propone y no decide | Deseabilidad | B y C | Asistente del prototipo, «¿Te ayudó?» | ≥ 70 % de respuestas votadas «Sí, me ayudó» |
| Los permisos por persona se entienden | Usabilidad y privacidad | A negativo en v1 («no lo encontró»), corregido en v2 | Misión R4 | 4 de 5 completan sin ayuda |
| Una farmacia aceptaría pedidos desde Nido | Viabilidad | C (buena recepción del concepto C1) | Entrevista con farmacias | Una farmacia dispuesta a probar |

## Protocolo para las próximas rondas

1. **Cadencia:** al menos un contacto con usuarios por semana entre los tres (entrevista, prueba o seguimiento del piloto). Se registra en el [registro de feedback](03-registro-de-feedback.md) en un plazo de 48 horas.
2. **Guion:** preguntar por hechos pasados y concretos («¿Cuándo fue la última vez que…?»), no por intenciones; mostrar el prototipo recién al final, con tareas y sin explicar.
3. **Consentimiento:** se pide permiso para grabar o anotar, se anonimiza a la persona (perfil, no nombre) y no se guardan datos de salud reales ([modelo de consentimiento](10-consentimiento.md)).
4. **Síntesis quincenal:** el equipo agrupa lo nuevo por tema, actualiza hallazgos y supuestos, y lleva los cambios a `REQUERIMIENTOS.md` con el filtro «Cómo evaluamos un pedido de cambio».
5. **Saturación:** una pregunta de investigación se da por respondida cuando dos rondas seguidas no agregan temas nuevos.

## Métricas del discovery

| Métrica | Para qué | Valor actual |
| --- | --- | --- |
| Contactos con usuarios por semana | Mostrar que el discovery es continuo | Sin registro sistemático hasta ahora; desde el 07/12 se cuenta en el [registro](03-registro-de-feedback.md) |
| % de requerimientos Must con evidencia A o B | Calidad de la evidencia | A calcular sobre las épicas (`REQUERIMIENTOS.md` § Épicas) |
| % de requerimientos con fuente | Trazabilidad | 100 % en `REQUERIMIENTOS.md` |
| Tiempo de feedback a decisión | Velocidad de aprendizaje | Ejemplo: «editar resulta difícil» (08/11) → implementado el 04/12 |

## Límites y sesgos

- **Muestra por conveniencia:** la mayoría son personas cercanas, con sesgo de cortesía. Mitigación: preguntar por hechos, medir comportamiento con PostHog y sumar familias que no conocemos en el piloto.
- **El prototipo dirige la conversación:** se muestra al final y con tareas, no con una explicación.
- **Feedback por WhatsApp sin estructura:** hoy no tiene fecha, perfil ni nivel de evidencia. Mitigación: pasarlo al registro con el chat que junta todos los comentarios [PP-02].
- **Dos sesiones guiadas no son evidencia de demanda:** sirven para usabilidad y para el modelo del producto, no para estimar mercado.
