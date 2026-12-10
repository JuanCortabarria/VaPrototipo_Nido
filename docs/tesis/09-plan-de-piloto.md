# 09 · Plan de piloto con familias

Responde al riesgo que marcó el tutor como el más importante (T2): sin familias que usen Nido en forma continua no hay evolución, no se puede justificar el proceso y no se puede evaluar el objetivo de producto (T1). **Estado al 07/12: el grupo piloto no empezó. Decisión del equipo (07/12): la etapa 0 arranca ya, con el prototipo.**

## Objetivo

Tener un grupo estable de familias identificadas que acompañe al proyecto hasta el final, usando cada versión y respondiendo un seguimiento periódico. Así medimos la evolución versión a versión, y no con muestras sueltas.

## Dos etapas

| Etapa | Con qué | Datos | Qué mide | Cuándo |
| --- | --- | --- | --- | --- |
| **0 · Panel de seguimiento** | Prototipo 2 y siguientes | Ficticios (los de la demo) | Usabilidad por versión (misiones, SEQ, SUS), comprensión, temas nuevos; arma el compromiso del grupo | **Ya** (decidido el 07/12), sin esperar al POC |
| **1 · Piloto de uso real** | Primera versión con los Must | Reales, con consentimiento | Activación, uso semanal, retención, encuesta de valor | Después del POC y de pasar la batería de seguridad ([seguridad](05-seguridad-ia-y-datos.md)) |

La etapa 0 baja el riesgo R0 ahora: cuando llegue la versión real, las familias ya conocen el producto y al equipo.

## Reclutamiento

| Fuente | Por qué sirve |
| --- | --- |
| Personas que pidieron probarlo (incluido el cuidador que preguntó dónde anotarse por un mensaje reenviado) | Interés espontáneo, nivel B |
| 61 correos que dejaron en la landing | Interés declarado, gente que no conocemos |
| Quienes dieron feedback del prototipo 2 por WhatsApp (más de 15) | Ya usaron el prototipo |
| Contactos de la experta | Familias con adultos mayores y cuidadores |

**Criterios de inclusión:** una persona que organiza la salud de al menos otro integrante (hijos o un adulto mayor); al menos un integrante más dispuesto a sumarse; uso de celular a diario. Buscamos variedad de prestador y de rol (organizadora, cuidador, adulto mayor).

**Tamaño:** invitar entre 8 y 10 familias para sostener al menos 5 activas hasta el final (el tutor habló de 4 o 5, o más).

## Seguimiento

| Instrumento | Frecuencia | Qué registra |
| --- | --- | --- |
| Misión de la versión nueva (link con `?src=piloto`) | Cada versión, más o menos cada dos semanas | Éxito y tiempo por tarea (PostHog, anónimo) |
| Encuesta corta (3 a 5 preguntas, incluida «¿Qué te costó?») | Cada dos semanas | Comprensión, temas nuevos |
| SUS | Al entrar, a mitad y al cierre | Evolución de la satisfacción |
| Entrevista de 20 minutos | Una vez por mes | Casos concretos y por qué |
| Encuesta de valor (etapa 1) | Mes 1 y cierre | «¿Nido te simplificó la gestión de la salud de tu familia?», con ejemplos |

Cada respuesta va al [registro de feedback](03-registro-de-feedback.md) como `PIL-nn`, con la familia identificada por un código (`F01`, `F02`…), nunca por nombre.

## Métricas

| Métrica | Definición | Etapa |
| --- | --- | --- |
| Familias activas | Familias con al menos una acción en la semana | 0 y 1 |
| Abandono | Familias sin actividad ni respuesta durante 3 semanas | 0 y 1 |
| Activación | Familias con 5 o más ítems a los 14 días | 1 |
| Retención | Familias activas a la semana 4 | 1 |
| Participación de la familia | % de tareas que confirma alguien que no es la organizadora | 1 |
| SUS por versión | Promedio y evolución | 0 y 1 |

La línea de base se toma en la primera medición de cada etapa; las metas iniciales son: activación ≥ 60 %, retención a la semana 4 ≥ 50 %, abandono ≤ 3 de 10 familias y SUS ≥ 68, y se ajustan con esa línea de base.

## Cómo cuidamos que no abandonen

- Un integrante del equipo es el contacto de cada familia.
- Si una familia pasa 7 días sin actividad, se le escribe para saber por qué (y eso también es un hallazgo).
- Pedir poco: una misión de 5 minutos y una encuesta de 3 preguntas.
- Mostrar qué cambió gracias a su feedback en cada versión («Agregamos “Editar” porque nos dijeron que era difícil»).

## Consentimiento y ética

Antes de empezar, cada familia acepta por escrito: qué se mide, que es anónimo, que puede salir cuando quiera y, en la etapa 1, qué datos de salud se guardan, dónde y quién los ve (Ley 18.331). Modelos de consentimiento B (etapa 0) y C (etapa 1) en [10 · Consentimiento](10-consentimiento.md).

## Cronograma tentativo

| Semana | Actividad |
| --- | --- |
| 1 | Lista de candidatos e invitación |
| 2 | Consentimiento, SUS de entrada y primera misión |
| Cada 2 semanas | Versión nueva, misión y encuesta corta |
| Mensual | Entrevista |
| Al llegar a los Must | Etapa 1, con batería de seguridad aprobada |

La semana 1 empieza después de la revisión formal del 16/12; las demás fechas dependen del POC [PP-11].
