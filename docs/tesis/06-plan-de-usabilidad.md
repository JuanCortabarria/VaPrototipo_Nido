# 06 · Plan de evaluación de usabilidad

Cómo vamos a medir si Nido se puede usar sin ayuda, en la app y en el asistente. Responde a los comentarios T6, T7 y T8 del tutor.

**Definición que usamos** (ISO 9241-11:2018): grado en que un producto puede ser usado por usuarios específicos para lograr objetivos específicos con **eficacia**, **eficiencia** y **satisfacción** en un contexto de uso específico.

Como dijo el equipo en la reunión del 26/11, hay dos experiencias para evaluar: la **app** (pantallas y recorridos) y el **asistente** (preguntas y respuestas).

## Métodos

| Método | Qué mide | Cuándo | Participantes | Estado |
| --- | --- | --- | --- | --- |
| Prueba moderada con guion y «pensar en voz alta» | Eficacia, errores, por qué se traban | Cada iteración importante | 5 por ronda (con 5 aparecen la mayoría de los problemas, según Nielsen y Landauer) | Próxima ronda: 4 a 6, después de la revisión formal del 16/12 |
| Misiones remotas sin moderador (modo misión del prototipo, M1–M4) | Tasa de éxito, tiempo, camino recorrido | Continuo | Quien abre el link | ✅ instrumentado con PostHog |
| Cuestionario SUS | Satisfacción percibida, comparable entre versiones | Al final de cada prueba moderada y en el piloto | Todos | Próxima ronda |
| Pregunta de facilidad por tarea (SEQ, 1 a 7) | Dificultad de cada tarea | Después de cada tarea | Todos | Próxima ronda |
| «¿Te ayudó?» en cada respuesta del asistente | Utilidad del asistente | Continuo | Todos | ○ RF-ASI-06 |
| Inspección heurística (Nielsen) | Problemas evidentes antes de probar con gente | Antes de cada ronda, por el equipo | 2 integrantes | Opcional; el tutor prefiere SUS (T8) |

## Tareas de la ronda

Perfiles a cubrir: al menos 3 organizadoras (30 a 60 años), 1 cuidador y 1 adulto mayor. Datos ficticios de la demo; nadie usa sus datos reales.

| # | Tarea (lo que se le pide, sin decir dónde está) | Éxito si… | Error crítico | Evento que la mide |
| --- | --- | --- | --- | --- |
| U1 | «Tu papá ya tomó el Losartán de las 8. Registralo.» | Toma registrada a Antonio | Registrarla a otra persona | `toma_registrada`, R1 |
| U2 | «Te dieron esta indicación médica. Que quede organizada.» | Plan creado | Guardar sin revisar | `plan_creado`, R2 |
| U3 | «No podés llevar a Lucía al dentista. Resolvelo.» | Pedido a otra persona o reprogramado | Dejarla sin responsable | `no_puedo`, R3 |
| U4 | «Que Rosa pueda ver la información de salud de Antonio.» | Permiso activado para Rosa | Dárselo a otra persona | `permiso_cambiado`, R4 |
| U5 | «Mañana tenés la consulta de Antonio. Prepará lo que hay que llevar.» | Estudio adjuntado | — | `adjunto_agregado`, R5 |
| U6 | «Hoy la toma de las 8 va a ser a las 9, solo por hoy.» | Editada con «Solo esta vez» | Cambiar todas las próximas | `actividad_editada` con `alcance: una` |
| U7 | «¿Dónde está la última radiografía de tu papá?» (al asistente) | Abre el documento correcto | Documento equivocado | `pregunta_asistente` |
| U8 | Como Antonio: «Necesitás ayuda.» | Pedido enviado | — | Botón «Necesito ayuda» |

## Métricas

| Métrica | Definición | Meta | Fuente |
| --- | --- | --- | --- |
| **Tasa de éxito** (eficacia) | Tareas completadas sin ayuda / tareas intentadas | 4 de 5 en el recorrido central (U1, U2, U6) | Observación; `recorrido_completado`, `mision_completada` |
| **Errores críticos** | Tareas hechas sobre la persona equivocada | 0 | Observación |
| **Tiempo por tarea** (eficiencia) | Segundos desde que empieza hasta que se cumple | Línea de base en esta ronda; la siguiente versión no empeora | `tiempo_s` de `recorrido_completado` y `mision_completada` |
| **Desvíos** | Pantallas fuera del camino esperado | Bajar entre versiones | `recorrido_desvio` |
| **Abandono** | Tareas o recorridos empezados y no terminados | Bajar entre versiones | `recorrido_abandonado`, `sesion_resumen` |
| **Clics muertos y de frustración** | Toques sobre algo que no responde | Bajar entre versiones | `dead_click`, `rage_click` |
| **SEQ** | Facilidad percibida por tarea, de 1 a 7 | ≥ 5,5 de promedio | Cuestionario |
| **SUS** (satisfacción) | Puntaje de 0 a 100 | ≥ 68 en la primera ronda; ≥ 75 al cierre del piloto | Cuestionario |
| **Consultas sin respuesta** (asistente) | Preguntas en las que el asistente no encontró nada | Bajar entre versiones | `pregunta_asistente` con `respuesta: no` |
| **Consultas reformuladas** (asistente) | Otra pregunta antes de 60 s sin usar la respuesta anterior | Bajar entre versiones | Secuencia de `pregunta_asistente` (a instrumentar) |
| **Respuestas útiles** (asistente) | «Sí, me ayudó» / respuestas con voto | ≥ 70 % «Sí» | RF-ASI-06 (a instrumentar) |

## SUS (System Usability Scale)

Cuestionario de diez afirmaciones (Brooke, 1996), cada una de 1 («Muy en desacuerdo») a 5 («Muy de acuerdo»). Versión en español que vamos a usar:

1. Creo que me gustaría usar Nido con frecuencia.
2. Encontré Nido innecesariamente complicado.
3. Me pareció fácil de usar.
4. Creo que necesitaría ayuda de alguien que sepa para poder usarlo.
5. Las distintas partes de Nido están bien integradas.
6. Encontré demasiadas inconsistencias.
7. Imagino que la mayoría de la gente aprendería a usarlo muy rápido.
8. Me resultó muy incómodo de usar.
9. Me sentí seguro o segura usándolo.
10. Tuve que aprender muchas cosas antes de poder arrancar.

**Cálculo:** en las afirmaciones impares se resta 1 a la respuesta; en las pares, la respuesta se resta de 5. Se suman los diez valores y el total se multiplica por 2,5. Resultado: de 0 a 100.

**Lectura:** 68 es el promedio de referencia; por encima de 80 está entre los mejores (Sauro y Lewis). El SUS no dice **qué** falla: se lee junto con la observación de las tareas.

## Protocolo de la prueba moderada

1. **Antes:** consentimiento para anotar o grabar la pantalla ([modelo A](10-consentimiento.md#modelo-a--entrevistas-y-pruebas-de-usabilidad)); se aclara que se prueba la app, no a la persona.
2. **Sesión de 30 minutos:** dos preguntas de contexto (cómo organiza hoy la salud de su familia); tareas U1 a U8 en orden aleatorio, excepto la primera; SEQ después de cada una; SUS al final; una pregunta abierta: «¿Qué cambiarías?».
3. **Roles:** uno facilita y no ayuda; otro anota tiempos, errores y citas.
4. **Prototipo:** el link de producción con `?src=prueba` (para separar estas sesiones en PostHog), en el celular de la persona si es posible.
5. **Después:** cada observación va al [registro de feedback](03-registro-de-feedback.md) como `UX-nn` en 48 horas; síntesis de la ronda con tabla de tareas × participantes y SUS promedio.

## Accesibilidad

Se verifica antes de cada ronda: contraste AA (RNF-ACC-01), áreas táctiles de 44 × 44 pt (RNF-ACC-02), letra de 17 px y nada debajo de 13 px (RNF-ACC-03), VoiceOver en los recorridos U1 y U8 (RNF-ACC-05) y texto grande del iPhone (RNF-ACC-06).
