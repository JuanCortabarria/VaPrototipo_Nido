# Nido — Requerimientos funcionales y no funcionales

Documento vivo. Se actualiza cada vez que el discovery o un cambio en el prototipo agrega, modifica o descarta un requerimiento. Última actualización: **07/12/2026** (versión 1.2).

- **Requerimiento funcional (RF):** qué tiene que poder hacer una persona con Nido.
- **Requerimiento no funcional (RNF):** cómo tiene que comportarse Nido mientras lo hace (usabilidad, accesibilidad, privacidad, seguridad del paciente, plataforma, calidad).
- Lo que es solo estético o de la demo no es un requerimiento: va al [registro de decisiones](#registro-de-cambios-y-decisiones).

---

## Cómo leer este documento

**ID.** `RF-<módulo>-<número>` o `RNF-<área>-<número>`. Un ID no se reutiliza: si un requerimiento se descarta, queda tachado con el motivo.

**Prioridad para el MVP del producto** (MoSCoW). Es una propuesta basada en la evidencia; el equipo la confirma.

| Prioridad | Significado |
| --- | --- |
| **Must** | Sin esto, Nido no resuelve el problema o es inseguro. |
| **Should** | Importante; puede llegar en la segunda iteración. |
| **Could** | Suma valor; se hace si sobra tiempo. |
| **Validar** | Concepto exploratorio: primero hay que probar que alguien lo quiere. |

**Estado en el prototipo.** Todo lo del prototipo está simulado con datos ficticios: «implementado» quiere decir que el recorrido se puede probar, no que funcione con datos reales.

| Estado | Significado |
| --- | --- |
| ✅ | Se puede probar en el prototipo. |
| ◐ | Parcial: falta una parte o solo se muestra la configuración. |
| ○ | Pendiente: todavía no está. |
| 💡 | Concepto: pantalla que muestra la idea, sin servicio real. |
| 🔍 | A revisar: estaba en el prototipo anterior; hay que confirmar si sigue en la v2. |

**Fuentes.**

| Código | Fuente |
| --- | --- |
| DISC | Discovery inicial (entrevistas, referentes, landing) — `CONTEXT.md` |
| EXP | Orientación de la experta en salud — `CONTEXT.md` |
| FB1 | Ronda 1 de feedback en iPhone — `CONTEXT.md` |
| FB2 | Ronda 2 de feedback UX, 08/11 — `CONTEXT.md` |
| E1 | Sesiones con Natalia y Felipe, 11/11 — `evidencia/analisis-entrevistas-2026-11-11.md` |
| DEC | Decisión del equipo (con fecha) |
| REF | Investigación de apps — `diseno/referencias-apps.md` |
| RES | «Resumen del análisis del prototipo», 28/11 |
| TUT | Reunión con el tutor, 26/11 — `evidencia/reunion-tutor-2026-11-26.md` |

---

## Actores

| Actor | En la demo | Qué hace |
| --- | --- | --- |
| Organizadora | Sofía | Coordina la salud de la familia. Ve lo de otros adultos solo si se lo permiten. |
| Persona cuidada | Antonio | Adulto mayor. Vista simple: ve, marca y pide ayuda. Decide qué comparte. |
| Representante | Sofía para Antonio | Gestiona los permisos de un adulto en su nombre, con registro. |
| Cuidadora | Rosa | Ve la agenda y registra tomas y cuidados, según lo que le permitan. |
| Familiar colaborador | Fernando | Recibe tareas reasignadas y ve lo que le compartieron. |
| Adolescente | Lucía | Ve y gestiona solo lo suyo. |
| Menor sin cuenta | Mateo | Lo gestiona un adulto responsable. |

---

## Cómo evaluamos un pedido de cambio

Cada cambio que se pide para el prototipo pasa por este filtro antes de tocar el código. El resultado se anota en el [registro](#registro-de-cambios-y-decisiones).

1. **Problema y evidencia** (Product Manager). ¿Qué problema resuelve y para quién? ¿Hay evidencia de una entrevista, de la analítica o de un feedback, o es una opinión? ¿Se repite en más de una persona?
2. **Naturaleza** (Tech Lead). ¿Cambia *qué* hace el sistema (RF), *cómo* lo hace (RNF) o solo *cómo se ve* (decisión de diseño)?
3. **Riesgo** (los tres roles). ¿Afecta la seguridad del paciente (equivocarse de persona o de medicamento), la privacidad o la confianza?
4. **Usabilidad** (Product Designer). ¿Reduce pasos, errores o carga mental? ¿Rompe algún patrón que la persona ya aprendió?
5. **Costo en el producto real** (Tech Lead). ¿Qué haría falta para construirlo de verdad: backend, integraciones, notificaciones push, acuerdos con terceros?

**Resultado posible:**

- **RF o RNF nuevo**, con su prioridad y su fuente.
- **Modificación** de uno existente; el cambio queda en el registro.
- **Decisión de diseño**: no es requerimiento, se anota.
- **Concepto a validar**: se prueba antes de comprometerlo.
- **Descartado**, con el motivo.

---

## Épicas (RF01–RF16)

Decisión del 07/12: los 16 requerimientos funcionales de la presentación del 26/11 quedan como **épicas**, y cada una agrupa los requerimientos detallados de este documento. Así hay un solo catálogo: la presentación muestra el «qué» y este documento el detalle, el estado y la prueba. **Mapa propuesto, a validar por el equipo.**

| Épica | Nombre | Requerimientos que la componen |
| --- | --- | --- |
| RF01 | Acceso por permiso y tarjeta clara | RF-HOY-01, 02, 03, 04, 08, 09 · RF-SIM-01, 03 |
| RF02 | Guardar un archivo | RF-DOC-01 |
| RF03 | Buscar el original | RF-DOC-02, 03 · RF-ASI-01, 03, 04, 05, 06 |
| RF04 | Proponer tareas a partir de una indicación | RF-DOC-04 · RF-MED-01, 02 |
| RF05 | Crear una tarea | RF-ACT-01, 02, 08, 09 · RF-COO-01 |
| RF06 | Turno y gestión | RF-ACT-06, 07 · RF-ASI-02 |
| RF07 | Hoy, historial y deshacer | RF-HOY-05, 06, 07 · RF-ACT-04, 05 · RF-REG-01 |
| RF08 | «No puedo» | RF-COO-02, 03, 04, 05 · RF-SIM-02 |
| RF09 | Permisos y documentos privados | RF-PER-01 a 09 |
| RF10 | Series (tareas que se repiten) | RF-ACT-03 |
| RF11 | Registrar una toma | RF-MED-03, 04, 07, 11 |
| RF12 | Stock | RF-MED-05, 06 |
| RF13 | Renovar la receta | RF-MED-08 · RF-DOC-05 |
| RF14 | Lista de compra | RF-MED-09 (y el concepto RF-C1) |
| RF15 | Avisos | RF-AVI-01 a 08 · RF-ALE-01 a 05 (y el concepto RF-C3) |
| RF16 | Consultas y notas de cuidado | RF-CON-01, 02, 03 · RF-REG-02, 03 · RF-MED-10 |

Todos los requerimientos detallados quedan dentro de una épica. Los conceptos RF-C2 (ubicación) y RF-C4 (dispositivos) siguen como exploratorios, fuera de las épicas, hasta que el discovery los confirme. Los 11 RNF de la presentación todavía no están mapeados a los RNF de este documento [PP-24].

## Requerimientos funcionales

### 1. Hoy (pantalla de inicio)

| ID | Requerimiento | Prioridad | Estado | Fuente |
| --- | --- | --- | --- | --- |
| RF-HOY-01 | La app abre en **Hoy**, que muestra lo accionable agrupado en Ahora, Más tarde hoy y Esta semana, y no un calendario. | Must | ✅ | E1, DEC 12/11 |
| RF-HOY-02 | Cada tarjeta muestra, en este orden de peso: destinatario («Para Antonio», con avatar), qué hay que hacer, tipo, **día y hora**, y responsable si es otra persona («Lo hace Rosa»). | Must | ✅ | E1 |
| RF-HOY-03 | Una actividad atrasada se señala con cuánto hace que venció («hace 5 min»). | Should | ✅ | RES |
| RF-HOY-04 | Hoy se puede filtrar por persona (Todos, Antonio, Lucía…). | Should | ✅ | E1 |
| RF-HOY-05 | Completar una actividad la saca de Hoy y la pasa al historial de la persona, con opción de deshacer. | Must | ✅ | E1 |
| RF-HOY-06 | Las acciones dependen del tipo: una toma ofrece Tomada, Omitida y Posponer; una consulta, Ver preparación; un cuidado, agregar una observación. | Must | ✅ | E1 |
| RF-HOY-07 | Las tarjetas aceptan gestos: deslizar para completar o posponer. | Could | ✅ | DEC 12/11 |
| RF-HOY-08 | Si hay algo que requiere atención, Hoy muestra una franja «N cosas requieren atención» que lleva a Alertas. | Should | ✅ | RES |
| RF-HOY-09 | Hoy muestra un resumen de la medicación del día por persona y avisa si queda poco stock. | Should | ✅ | DEC 13/11 |

### 2. Actividades y calendario

| ID | Requerimiento | Prioridad | Estado | Fuente |
| --- | --- | --- | --- | --- |
| RF-ACT-01 | Crear una actividad con: para quién, tipo, cuándo (o «para cuándo» sin hora), quién lo hace, repetición y avisos. | Must | ✅ | DISC, REF |
| RF-ACT-02 | Tipos de actividad: consulta, estudio, tomar medicamento, cuidado, gestión (sacar hora, renovar receta, comprar) y vacuna. Cada tipo tiene su detalle y sus acciones. | Must | ✅ | E1 |
| RF-ACT-03 | Las actividades se pueden repetir (todos los días, ciertos días de la semana, hasta una fecha). Al editar una que se repite, se elige **«Solo esta vez»** o **«Esta y las próximas»**. Lo ya registrado nunca cambia. | Must | ◐ | FB2, DEC 29/11 |
| RF-ACT-04 | Editar, reprogramar, cancelar y reabrir una actividad conserva su historial: qué cambió, de qué valor a cuál, quién y cuándo. | Must | ◐ | DISC, DEC 29/11 |
| RF-ACT-05 | Calendario con vista de semana y de mes, puntos de color por persona y agenda del día elegido. | Should | ✅ | FB2 |
| RF-ACT-06 | Registrar un turno **pegando el mensaje** (SMS o WhatsApp) de la mutualista: la IA propone fecha, hora, lugar, especialidad y persona, y alguien lo confirma antes de crearlo. | Should | ✅ | REF |
| RF-ACT-08 | Una actividad se edita desde el botón **Editar** de su detalle (qué, dónde, día, hora, responsable, avisos y repetición). En una toma, el medicamento y la dosis se cambian desde Medicación. Falta poder cambiar la repetición. | Must | ◐ | FB2, DEC 29/11 |
| RF-ACT-09 | Quién puede editar depende del tipo: una toma, quien tiene «Registrar y administrar medicación»; una consulta, estudio o gestión, quien tiene «Ver agenda». La vista simple no edita. | Must | ✅ | DEC 29/11 |
| RF-ACT-07 | Seguimiento de una indicación futura: fecha objetivo, fecha para empezar la gestión y turno confirmado, todo en la misma actividad. | Should | 🔍 | DEC 28/10 |

### 3. Medicación

| ID | Requerimiento | Prioridad | Estado | Fuente |
| --- | --- | --- | --- | --- |
| RF-MED-01 | Cargar una indicación con medicamento, dosis tal como figura, frecuencia u horarios, duración y vencimiento de la receta. Se carga a mano o desde una foto. | Must | ✅ | E1, DEC 12/11 |
| RF-MED-02 | A partir de la indicación, Nido propone un plan con tomas programadas, compra o retiro y renovación de receta. Cada ítem se puede editar o quitar, y nada se crea hasta confirmar. | Must | ✅ | E1 |
| RF-MED-03 | Cada toma tiene uno de tres estados: **Tomada**, **Omitida** (con motivo opcional) o **Sin registrar**. | Must | ✅ | REF |
| RF-MED-04 | Marcar «Tomada» descuenta una unidad del stock; deshacer la devuelve. | Must | ✅ | E1, DEC 12/11 |
| RF-MED-05 | El stock se ajusta con − / + y muestra cuántos días alcanza («faltan ~6 días»). | Must | ✅ | E1 |
| RF-MED-06 | Corregir el stock con lo que realmente queda (arqueo), guardando fecha e historial del recuento. | Should | ◐ | FB2 |
| RF-MED-07 | La medicación «si hace falta» no tiene horarios; se registra con «Registrar toma». | Should | ✅ | REF |
| RF-MED-08 | El vencimiento del medicamento y la vigencia de la receta son dos datos separados. | Must | ✅ | E1 |
| RF-MED-09 | Aviso de reposición configurable en días («avisame cuando queden 7 días»). | Should | ◐ | REF |
| RF-MED-10 | Compartir un resumen de medicación para el médico con el plan actual, las tomas de las últimas 2 semanas y las omitidas con su motivo, sin conclusiones. | Should | ✅ | REF |
| RF-MED-11 | Desde el detalle de una toma se llega al medicamento (stock, receta, reposición). | Should | ✅ | DEC 13/11 |

### 4. Avisos y notificaciones

| ID | Requerimiento | Prioridad | Estado | Fuente |
| --- | --- | --- | --- | --- |
| RF-AVI-01 | Los avisos se definen respecto de la actividad (a la hora, 15 min, 1 h, 2 h o 1 día antes), vienen sugeridos según el tipo y se pueden editar. Si la actividad se reprograma, el aviso se mueve con ella. | Must | ◐ | E1, REF |
| RF-AVI-02 | La notificación trae botones según el tipo: Tomada, Posponer o No puedo en una toma; Ver preparación o No puedo en una consulta. | Must | ◐ | REF |
| RF-AVI-03 | Si nadie responde, el aviso se repite a los 15 y a los 30 minutos y se corta apenas alguien marca la actividad. | Should | ◐ | DEC, REF |
| RF-AVI-04 | Posponer ofrece opciones rápidas: 10 min, 30 min y 1 h. | Should | ✅ | REF |
| RF-AVI-05 | Si una toma queda 60 minutos sin registrar, la organizadora recibe «Una toma de Antonio está sin registrar». | Should | ◐ | REF |
| RF-AVI-06 | Cada persona elige qué avisos recibe por tipo. Por defecto los reciben todos los que tienen acceso. | Must | ✅ | E1, DEC 12/11 |
| RF-AVI-08 | Si alguien cambia la hora o el responsable de una actividad, el responsable recibe un aviso («Sofía cambió la toma a las 09:00») y el cambio queda en Novedades. | Should | ✅ | DEC 29/11 |
| RF-AVI-07 | Un resumen de la mañana con el día, en lugar de muchos avisos sueltos. | Could | ◐ | REF |

> ◐ en avisos: el prototipo muestra la configuración y maquetas de la pantalla bloqueada, pero no envía notificaciones reales.

### 5. Alertas

| ID | Requerimiento | Prioridad | Estado | Fuente |
| --- | --- | --- | --- | --- |
| RF-ALE-01 | Una sección Alertas reúne lo que requiere que alguien haga algo: poco stock, receta o carné por vencer, reasignación sin respuesta, pedido de ayuda. Lo urgente va primero. | Should | ✅ | RES |
| RF-ALE-02 | Cada alerta dice para quién es y tiene su acción directa. | Should | ✅ | RES |
| RF-ALE-03 | El número de la pestaña cuenta solo lo que requiere acción, no las novedades. | Should | ✅ | RES |
| RF-ALE-04 | Una alerta se puede descartar, con opción de deshacer. | Should | ✅ | RES |
| RF-ALE-05 | Debajo de las alertas, «Novedades» muestra lo que registraron otros. | Could | ✅ | RES |

### 6. Coordinación y reasignación

| ID | Requerimiento | Prioridad | Estado | Fuente |
| --- | --- | --- | --- | --- |
| RF-COO-01 | El responsable de una tarea se asigna directamente, sin paso de aceptación. | Must | ✅ | DEC |
| RF-COO-02 | «No puedo» pide el motivo y ofrece dos caminos: pedirle a otra persona (solo aparecen las que tienen permiso) o reprogramar, que crea la gestión siguiente («Llamar al odontólogo para cambiar la hora»). | Must | ✅ | E1 |
| RF-COO-03 | Después de reasignar, el estado se ve en Hoy («Le pediste a Fernando · esperando respuesta»). | Must | ✅ | E1 |
| RF-COO-04 | «Estoy al tanto» frena la repetición del aviso sin dar la tarea por hecha. | Should | ✅ | DEC |
| RF-COO-05 | La persona cuidada puede pedir ayuda con un botón, que avisa a la organizadora y a la cuidadora. | Must | ✅ | DEC 12/11 |

### 7. Personas, permisos y representante

| ID | Requerimiento | Prioridad | Estado | Fuente |
| --- | --- | --- | --- | --- |
| RF-PER-01 | Cada persona tiene una ficha con lo próximo, medicación, documentos, vencimientos (si aplican), valores, notas de cuidado, historial y «Quién ve mi información». | Must | ✅ | E1 |
| RF-PER-02 | Permisos en tres niveles por persona: **ver agenda**, **ver información de salud** y **registrar y administrar medicación**. | Must | ✅ | E1, DEC 12/11 |
| RF-PER-03 | Cada adulto decide qué comparte, y por defecto no se comparte nada. Organizar la familia no da acceso a la salud de otros adultos. | Must | ✅ | EXP, DEC |
| RF-PER-04 | Un documento puede ser «Solo yo» aunque el nivel de salud esté activo. | Must | ✅ | DEC |
| RF-PER-05 | Un adulto puede designar un representante que gestione sus permisos en su nombre; queda registrado. | Must | ✅ | DEC 12/11 |
| RF-PER-06 | Historial de cambios de permisos con quién, qué y cuándo. | Must | ✅ | EXP |
| RF-PER-07 | Quitar un permiso tiene efecto inmediato en todas las pantallas, avisos y respuestas del asistente. | Must | ✅ | DISC |
| RF-PER-08 | Agregar una persona e invitarla eligiendo sus niveles. | Should | ◐ | DEC 12/11 |
| RF-PER-09 | Un adulto responsable gestiona a un menor que no tiene cuenta. | Should | ✅ | DEC |

### 8. Documentos y vencimientos

| ID | Requerimiento | Prioridad | Estado | Fuente |
| --- | --- | --- | --- | --- |
| RF-DOC-01 | Cargar un documento con foto o archivo. Basta con elegir la persona y el archivo; los demás datos se completan después. | Must | ✅ | DEC |
| RF-DOC-02 | Los documentos forman un archivo cronológico, filtrable por persona, tipo y fecha, con buscador global. Los documentos no vencen. | Must | ✅ | E1 |
| RF-DOC-03 | Cada documento muestra el original, sus datos y las tareas vinculadas. | Must | ✅ | DISC |
| RF-DOC-04 | A partir de una indicación o receta, la IA propone tareas; la persona revisa y confirma. | Must | ✅ | E1 |
| RF-DOC-05 | Los vencimientos van aparte y solo aparecen los que aplican a esa persona (carné de salud, de vacunas, de deportista, receta), con aviso anticipado. | Should | ✅ | E1, DEC 12/11 |

### 9. Preparar una consulta

| ID | Requerimiento | Prioridad | Estado | Fuente |
| --- | --- | --- | --- | --- |
| RF-CON-01 | Una consulta tiene «Antes de ir», en este orden: estudios para llevar (listo o falta, con «Adjuntar desde documentos»), preguntas para el médico, resumen de medicación y logística (autorización, traslado, acompañante). | Must | ✅ | E1 |
| RF-CON-02 | Después de la consulta, «Cargar lo que indicó el médico» lleva a la carga de indicación (RF-MED-01). | Should | ✅ | DEC |
| RF-CON-03 | La ficha separa consultas próximas y pasadas; cada pasada guarda lo que se cargó después. | Should | ✅ | REF |

### 10. Asistente

| ID | Requerimiento | Prioridad | Estado | Fuente |
| --- | --- | --- | --- | --- |
| RF-ASI-01 | Encontrar documentos y datos objetivos («¿dónde está la última radiografía de papá?») devolviendo la fuente con fecha. | Must | ✅ | E1 |
| RF-ASI-02 | Armar un «plan de salida»: agrupar gestiones alrededor de una salida ya planificada, cada una con «Agregar a mi día». | Should | ✅ | E1 |
| RF-ASI-03 | Si le piden interpretar un resultado, responde que eso lo explica el médico y ofrece el documento. | Must | ✅ | E1, EXP |
| RF-ASI-04 | Las respuestas respetan los permisos vigentes de quien pregunta. | Must | ✅ | DISC |
| RF-ASI-05 | Conversaciones guardadas por persona, con posibilidad de retomar una anterior. | Could | 🔍 | FB2 |
| RF-ASI-06 | Cada respuesta del asistente tiene un «¿Te ayudó?» (Sí / No) para medir su utilidad y las consultas que no pudo resolver. | Should | ○ | TUT 26/11 |

### 11. Vista simple (persona mayor)

| ID | Requerimiento | Prioridad | Estado | Fuente |
| --- | --- | --- | --- | --- |
| RF-SIM-01 | Vista con Hoy y Mañana, letra extragrande y una sola acción por tarjeta («Tomada» o «Hecho»). | Must | ✅ | DEC 12/11 |
| RF-SIM-02 | Botón fijo «Necesito ayuda» (ver RF-COO-05). | Must | ✅ | DEC 12/11 |
| RF-SIM-03 | No puede editar ni borrar; puede ver sus medicamentos en modo lectura. | Must | ✅ | DEC 12/11 |

### 12. Registros: historial, notas y valores

| ID | Requerimiento | Prioridad | Estado | Fuente |
| --- | --- | --- | --- | --- |
| RF-REG-01 | Historial de la persona con lo realizado, agrupado por día y con autor. | Must | ✅ | E1 |
| RF-REG-02 | Notas de cuidado con qué pasó, cuándo, qué se hizo, quién lo registró y foto opcional. | Should | ✅ | EXP, DEC |
| RF-REG-03 | Gráfico de un valor objetivo que se repite (presión, glucemia, peso, talla), con la fuente de cada punto y sin rangos ni interpretación. | Could | ✅ | E1 |

### 13. Conceptos exploratorios

Se muestran para medir interés: cada uno tiene un hito de uso real y la encuesta «¿Esto te serviría en tu familia?». Pasan a Must, Should o Could solo si la evidencia lo justifica.

| ID | Concepto | Hipótesis a validar | Estado | Fuente |
| --- | --- | --- | --- | --- |
| RF-C1 | **Comprar medicamentos:** precio de referencia, farmacias cercanas en un mapa y pedido a la elegida. | Comparar precios y pedir sin salir de casa ahorra tiempo y plata. Es la vía de ingresos más mencionada. | 💡 | E1, RES |
| RF-C2 | **Ubicación en tiempo real:** la persona elige con quién comparte su ubicación, y puede pausar o detenerla. | Da tranquilidad en traslados sin quitarle control a la persona mayor. | 💡 | RES |
| RF-C3 | **WhatsApp con formulario:** registrar una toma desde WhatsApp con un formulario. | Quien no usa la app (cuidadora, adulto mayor) registra igual, con un solo envío. | 💡 | E1, RES |
| RF-C4 | **Dispositivos de salud:** valores desde un tensiómetro u otro dispositivo, con la hora de la toma. | Los valores llegan solos y con contexto, sin cargarlos a mano. | 💡 | E1, RES |

---

## Requerimientos no funcionales

### Usabilidad (USA)

| ID | Requerimiento | Cómo se comprueba | Prioridad | Fuente |
| --- | --- | --- | --- | --- |
| RNF-USA-01 | Cada pantalla tiene un objetivo y una acción principal; la información avanzada va plegada. | Revisión de diseño de cada pantalla. | Must | FB2 |
| RNF-USA-02 | Navegación de iOS: botón Atrás siempre visible, gesto de deslizar y hojas que se cierran. | Desde cualquier pantalla se vuelve atrás sin buscar. | Must | E1 |
| RNF-USA-03 | Toda acción importante se puede deshacer o corregir. | Completar, borrar, descartar y reasignar muestran «Deshacer». | Must | DEC |
| RNF-USA-04 | Español rioplatense claro; cada botón dice lo que hace; sin jerga técnica. | Revisión de textos. | Must | DEC |
| RNF-USA-05 | Una persona que nunca vio Nido completa los recorridos clave sin ayuda. | Modo misión y PostHog: % de misiones completadas sin ayuda. La meta se define con el primer lote de datos. | Must | DEC, FB2 |
| RNF-USA-06 | Cargar información exige el mínimo esfuerzo: los campos obligatorios son los imprescindibles. | Contar campos obligatorios por formulario. | Should | DISC |
| RNF-USA-07 | La satisfacción se mide con el SUS en cada ronda de usabilidad y en el piloto, y no baja entre versiones. | SUS de 0 a 100 (ver `docs/tesis/06-plan-de-usabilidad.md`). Meta inicial ≥ 68, a acordar. | Should | TUT 26/11 |

### Accesibilidad (ACC)

| ID | Requerimiento | Cómo se comprueba | Prioridad | Fuente |
| --- | --- | --- | --- | --- |
| RNF-ACC-01 | Contraste WCAG AA: 4,5:1 para texto y 3:1 para texto grande e íconos. | Verificador de contraste sobre la paleta. | Must | DEC |
| RNF-ACC-02 | Áreas táctiles de al menos 44 × 44 pt. | Medición en el prototipo. | Must | DEC |
| RNF-ACC-03 | Texto de cuerpo de 17 px, nada por debajo de 13 px; la vista simple usa letra extragrande. | Búsqueda de tamaños en el código. | Must | RES |
| RNF-ACC-04 | El color nunca es el único indicador: siempre va con texto o ícono. | Revisión de diseño. | Must | DEC |
| RNF-ACC-05 | Botones de solo ícono con nombre accesible; foco visible; se respeta «reducir movimiento». | Revisión con lector de pantalla. | Should | RES |
| RNF-ACC-06 | Compatible con Dynamic Type: el texto crece con el ajuste del iPhone sin romper la pantalla. | Prueba en iPhone con texto grande. | Should | DEC |

### Seguridad del paciente y límites clínicos (CLI)

| ID | Requerimiento | Cómo se comprueba | Prioridad | Fuente |
| --- | --- | --- | --- | --- |
| RNF-CLI-01 | El destinatario de cada actividad es inequívoco. Dar la medicación a la persona equivocada es el error más grave. | Prueba con usuarios: nadie confunde para quién es ni quién lo hace. | Must | E1 |
| RNF-CLI-02 | Nunca interpreta estudios, diagnostica ni sugiere dosis o tratamientos. Los datos de medicación los ingresa o confirma la persona. | Revisión de textos y respuestas del asistente. | Must | EXP, E1 |
| RNF-CLI-03 | Todo lo que propone la IA muestra su fuente y se confirma antes de crearse. | No hay creación sin el paso de revisión. | Must | DEC |
| RNF-CLI-04 | Lo que la IA no puede leer se marca como ilegible; nunca se inventa. | Prueba con un documento con datos ilegibles. | Must | DEC |
| RNF-CLI-05 | Honestidad: registrar un turno no es reservarlo; marcar «Tomada» no prueba que la persona la tomó. Se dice una vez, con poco texto. | Revisión de textos. | Must | DEC |
| RNF-CLI-06 | Antes de usar datos reales, cada versión que toque el asistente pasa la batería de pruebas de la IA (OWASP Top 10 para LLM): inyección de prompt directa e indirecta, fuga entre usuarios, alucinaciones, consejo clínico, agencia excesiva. | 100 % de los casos críticos (ver `docs/tesis/05-seguridad-ia-y-datos.md`). | Must | TUT 26/11 |

### Privacidad y seguridad de la información (PRI)

| ID | Requerimiento | Cómo se comprueba | Prioridad | Fuente |
| --- | --- | --- | --- | --- |
| RNF-PRI-01 | Lo que una persona no puede ver no aparece: ni el título, ni un candado, ni contadores que lo delaten. | «Ver como» cada perfil en todas las pantallas. | Must | DEC |
| RNF-PRI-02 | Las notificaciones en la pantalla bloqueada no muestran datos sensibles, como el nombre del medicamento. | Revisión de los textos de aviso. | Must | REF |
| RNF-PRI-03 | En el producto real, los permisos se aplican en el servidor, con autenticación de cada persona. | Pendiente: el prototipo los simula en el navegador. | Must | DISC |
| RNF-PRI-04 | Datos de salud cifrados en tránsito y en reposo. | Pendiente para el producto real. | Must | EXP |
| RNF-PRI-05 | Cumplir la Ley 18.331 de protección de datos personales: los de salud son datos sensibles. El alcance (consentimiento, finalidad, registro) hay que confirmarlo con asesoría. | Pendiente de revisión legal. | Must | DEC |
| RNF-PRI-06 | La analítica del prototipo es anónima: no guarda lo que se escribe ni la IP, y permite no participar. | Ver `docs/insights/`. | Must | DEC 18/11 |
| RNF-PRI-07 | El asistente solo recupera fragmentos que quien pregunta puede ver: el filtro de permisos se aplica antes de buscar en el índice, con la identidad de la sesión y no la del texto. | 0 fragmentos no autorizados en el contexto del modelo (pruebas SEC-03 y SEC-10); ADR-0003. | Must | TUT 26/11 |

### Trazabilidad (TRA)

| ID | Requerimiento | Cómo se comprueba | Prioridad | Fuente |
| --- | --- | --- | --- | --- |
| RNF-TRA-01 | Las acciones importantes (tomas, reasignaciones, cambios de permisos, correcciones de stock) guardan quién, qué y cuándo. | El historial muestra autor y hora. | Must | EXP |
| RNF-TRA-02 | Corregir o reabrir no borra el registro anterior. | Reabrir una tarea y ver su historial completo. | Must | DISC |

### Plataforma y rendimiento (PLA)

| ID | Requerimiento | Cómo se comprueba | Prioridad | Fuente |
| --- | --- | --- | --- | --- |
| RNF-PLA-01 | Pensado para iPhone en Safari, de 375 a 430 px de ancho, sin scroll horizontal y respetando las áreas seguras. | Tests de Playwright con WebKit. | Must | DEC |
| RNF-PLA-02 | El prototipo es un sitio estático publicado en Vercel; cada push a `main` lo actualiza. | Deploy de Vercel en verde. | Must | DEC |
| RNF-PLA-03 | En el producto real, los avisos de toma llegan a tiempo. | Meta a definir (por ejemplo, menos de 1 minuto de demora). | Must | DISC |
| RNF-PLA-04 | La primera pantalla carga rápido en un celular con 4G. | Meta a definir; medir con Lighthouse. | Should | DEC |

### Calidad y medición (CAL)

| ID | Requerimiento | Cómo se comprueba | Prioridad | Fuente |
| --- | --- | --- | --- | --- |
| RNF-CAL-01 | Los recorridos y conceptos tienen tests automáticos en iPhone (WebKit) y escritorio (Chrome), y deben pasar antes de cada merge. | `npx playwright test` en `tests/`. | Must | DEC |
| RNF-CAL-02 | Sin errores en la consola del navegador. | Los tests fallan si hay errores. | Must | DEC |
| RNF-CAL-03 | Cada recorrido y concepto registra su hito de uso, con la versión del prototipo, para comparar versiones. | Eventos en PostHog con `version_prototipo`. | Should | DEC 18/11 |
| RNF-CAL-04 | Cada cambio se trabaja en una rama con PR a `main`. | Historial de GitHub. | Must | DEC |

### Consistencia visual (VIS)

| ID | Requerimiento | Cómo se comprueba | Prioridad | Fuente |
| --- | --- | --- | --- | --- |
| RNF-VIS-01 | Cada persona tiene siempre el mismo color de avatar, y cada tipo de actividad, el mismo ícono. | Página «Sistema visual». | Must | DEC |
| RNF-VIS-02 | Un solo color de acción para lo que se puede tocar. El rojo y el ámbar se reservan para lo que requiere atención. | Página «Sistema visual». | Must | RES |

---

## Fuera de alcance

- Interpretar resultados, diagnosticar o recomendar tratamientos.
- Integrarse con mutualistas o reservar turnos reales.
- Compras, pedidos o servicios reales con terceros (los conceptos son simulados).
- Suscripción paga y modelo de negocio: no orientan esta etapa.
- Onboarding: postergado por decisión del 08/11 (FB2).

## Preguntas abiertas

| # | Pregunta | Afecta |
| --- | --- | --- |
| P1 | ¿Quién otorga los permisos de un adulto mayor que no usa la app? Hoy: un representante designado. | RF-PER-05 |
| P2 | ¿Las tomas se pueden registrar desde la notificación, sin abrir la app? | RF-AVI-02 |
| P3 | ¿Cuál es el canal para quien no usa la app: WhatsApp, SMS o ninguno? | RF-C3 |
| P4 | ¿Qué metas numéricas usamos para usabilidad y rendimiento? | RNF-USA-05, RNF-PLA-03/04 |
| P5 | ¿Qué conceptos (C1–C4) pasan al MVP según la encuesta y los hitos? | RF-C1 a RF-C4 |
| P6 | ¿Siguen en la v2 el seguimiento de indicaciones y las conversaciones guardadas del asistente? | RF-ACT-07, RF-ASI-05 |

---

## Registro de cambios y decisiones

Cada pedido evaluado queda acá, sea o no requerimiento.

| Fecha | Pedido o hallazgo | Evaluación | Resultado |
| --- | --- | --- | --- |
| 28/11 | Aplicar el «Resumen del análisis del prototipo» (identidad, Alertas, conceptos). | Alertas resuelve un problema real (lo urgente quedaba mezclado en Hoy). Los conceptos se rediseñan para validarlos. | RF-ALE-01 a 05, RF-HOY-03, RF-HOY-08 y RF-C1 a C4 nuevos. RNF-ACC-03 y RNF-VIS-02. |
| 29/11 | Volver a la paleta cálida y, el mismo día, volver a la azul noche. | Solo estética: no cambia qué hace Nido ni cómo. Se exige igual el contraste AA (RNF-ACC-01) y el color reservado para lo urgente (RNF-VIS-02). | **Decisión de diseño:** queda la paleta azul noche (base blanca, acción `#16243A`, urgente `#C8322B`). No es requerimiento. |
| 29/11 | Crear este documento. | — | Versión 1, armada a partir de `CONTEXT.md`, `IDEA.md`, las entrevistas del 11/11, la investigación de apps y el prototipo v2. |
| 29/11 | Editar y reprogramar actividades (siguiente prioridad elegida). | Pedido explícito del FB2 («editar resulta difícil»). Es un hueco Must: hoy no se puede editar una actividad creada. Riesgo: cambiar la hora de una toma sin que el responsable se entere, por eso el aviso y los permisos según el tipo. Mismo patrón que Calendario de iOS, que la gente ya conoce. | RF-ACT-03 y 04 modificados. RF-ACT-08, RF-ACT-09 y RF-AVI-08 nuevos. Pendiente de implementar. |
| 04/12 | Implementar «Editar y reprogramar». | Al probarlo, «Deshacer» volvía a la pantalla de edición en lugar de quedarse en el detalle: se corrigió. El texto de «¿A qué aplica el cambio?» se reescribió para que se entienda sin pensar («Cambia solo la de hoy. Las próximas quedan como estaban.»). Una excepción de «solo esta vez» queda marcada en el detalle («normalmente a las 08:00») para que nadie crea que cambió el plan. | RF-ACT-09 y RF-AVI-08 ✅. RF-ACT-08 ◐: falta cambiar la repetición desde Editar. RF-ACT-03 y 04 siguen ◐ (falta «hasta una fecha» y el historial de cancelar y reabrir). 8 tests nuevos en `tests/editar.spec.js`. |
| 04/12 | Comentarios del tutor en la revisión del 26/11 (T1 a T11). | Ninguno cambia lo que hace el prototipo hoy, pero cuatro son requerimientos del producto: medir la utilidad del asistente (RF), medir la satisfacción (RNF), probar la seguridad de la IA antes de usar datos reales y filtrar el RAG por permisos (RNF, Must por el riesgo de fuga de datos de salud). El indicador «% de tareas a tiempo» pasa a ser secundario y el riesgo «no tener familias que usen Nido» se suma como el principal. | RF-ASI-06, RNF-USA-07, RNF-CLI-06 y RNF-PRI-07 nuevos. Detalle en `docs/tesis/`. |
| 07/12 | Respuestas del equipo a las preguntas pendientes de la documentación. | Hay un solo catálogo: los 16 RF de la presentación pasan a ser épicas que agrupan los requerimientos detallados. Se ratifica el canal: asistente en la app y WhatsApp solo para avisos (ADR-0002); hay que actualizar las diapositivas 10 y 12. El piloto arranca ya, en su etapa 0, con el prototipo y datos ficticios. Se proponen metas iniciales que se ajustan con la línea de base. | Sección «Épicas» nueva (mapa a validar). Metas iniciales en `docs/tesis/04` y `07`. Modelos de consentimiento en `docs/tesis/10-consentimiento.md`. Ningún requerimiento cambia de estado. |
