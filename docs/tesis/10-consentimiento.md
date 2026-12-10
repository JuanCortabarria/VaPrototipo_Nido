# 10 · Modelos de consentimiento

Tres modelos, uno por tipo de participación. Responden a la pregunta PP-20 («Armalo vos», 07/12) y se usan desde el [plan de usabilidad](06-plan-de-usabilidad.md) y el [plan de piloto](09-plan-de-piloto.md).

**Marco:** Ley 18.331 de Protección de Datos Personales y su decreto reglamentario 414/009. Los datos de salud son **datos sensibles**: solo se tratan con consentimiento expreso y por escrito (art. 18). La persona puede pedir acceso, rectificación, actualización y supresión de sus datos (arts. 14 y 15).

| Modelo | Para | Datos que se recogen | Estado |
| --- | --- | --- | --- |
| A | Entrevistas y pruebas de usabilidad | Opiniones, notas, tiempos, grabación de pantalla (opcional) | Listo para usar |
| B | Piloto, etapa 0 (panel con el prototipo) | Uso anónimo del prototipo con datos ficticios, respuestas a encuestas | Listo para usar |
| C | Piloto, etapa 1 (uso real) | **Datos de salud reales** de la familia | **Borrador:** lo tiene que revisar un asesor legal antes de usarse |

Cada consentimiento firmado se guarda en la carpeta del proyecto en Drive, con el código de la persona o familia (`P01`, `F01`…). En el repositorio nunca se guardan nombres ni datos de contacto.

---

## Modelo A · Entrevistas y pruebas de usabilidad

**Proyecto:** Nido, proyecto final de Ingeniería en Sistemas, Universidad ORT Uruguay.
**Equipo:** Juan Cortabarria, Martín Obes, Joaquín Kalichman. **Contacto:** [correo del equipo].

**Para qué te invitamos.** Estamos diseñando una app para organizar la salud de una familia. Queremos entender cómo lo hacés hoy y ver si el prototipo se entiende. **Probamos la app, no a vos:** si algo cuesta, es un problema del diseño.

**Qué vas a hacer.** Una conversación o una prueba de unos 30 minutos. En la prueba usás un prototipo con **datos inventados**; no tenés que cargar nada tuyo.

**Qué registramos.**

- Notas de lo que decís y hacés, y el tiempo que lleva cada tarea.
- Un registro anónimo de uso del prototipo (qué pantallas se abren, sin nombre ni datos personales).
- Solo si marcás la casilla: grabación de la pantalla y del audio.

**Cómo lo usamos.** Para mejorar el producto y para la documentación del proyecto. En los informes aparecés con un código (por ejemplo, `P03`), nunca con tu nombre. Si citamos una frase tuya, va sin datos que te identifiquen.

**Cuánto tiempo lo guardamos.** Hasta la aprobación del proyecto; después se borran las grabaciones y las notas con datos personales.

**Tus derechos.** Participar es voluntario. Podés no responder una pregunta, cortar en cualquier momento y pedir que borremos lo que registramos, sin dar explicaciones.

- [ ] Acepto participar.
- [ ] Acepto que se grabe la pantalla y el audio (opcional).

Nombre: ______________________  Fecha: ____/____/______  Firma: ______________________

---

## Modelo B · Piloto, etapa 0 (panel de seguimiento con el prototipo)

**Qué es.** Un grupo de familias que acompaña al proyecto mientras lo construimos. Cada dos semanas aproximadamente te mandamos una versión nueva del prototipo con una misión corta (unos 5 minutos) y una encuesta de 3 a 5 preguntas. Una vez por mes, si podés, una charla de 20 minutos.

**Con qué datos.** Con **datos inventados** de una familia de ejemplo. En esta etapa no se carga ningún dato real de tu familia.

**Qué registramos.**

- Uso anónimo del prototipo: pantallas, tareas completadas y tiempos (PostHog, sin nombre, correo ni datos de salud).
- Tus respuestas a las encuestas, incluido el cuestionario SUS.
- Notas de las charlas.

**Cómo te identificamos.** Tu familia tiene un código (`F01`, `F02`…). La relación entre el código y tu contacto la guarda solo el integrante del equipo que te acompaña, fuera del repositorio.

**Tus derechos.** Podés dejar el panel cuando quieras, avisando por el mismo canal. Si lo pedís, borramos tus respuestas. Te vamos a contar qué cambió gracias a tu feedback.

**Lo que sigue.** Cuando haya una versión que use datos reales (etapa 1), te vamos a pedir un consentimiento nuevo (modelo C). Aceptar este no te compromete a la etapa 1.

- [ ] Acepto participar en el panel con datos inventados.
- [ ] Acepto que me contacten para la charla mensual (opcional).

Nombre de quien organiza la familia: ______________________  Código: F____
Fecha: ____/____/______  Firma: ______________________

---

## Modelo C · Piloto, etapa 1 (uso real) · BORRADOR

> **No usar sin revisión legal.** Este modelo trata datos sensibles (art. 18 de la Ley 18.331). Antes de usarlo hay que: (1) definir el proveedor de nube y de IA y dónde se alojan los datos ([ADR-0005](arquitectura/adr/0005-criterios-para-elegir-tecnologias.md)); (2) verificar la transferencia internacional si están fuera de Uruguay; (3) evaluar la inscripción de la base de datos ante la URCDP; (4) pasar la [batería de seguridad de la IA](05-seguridad-ia-y-datos.md#batería-de-pruebas-de-la-ia).

**Qué es.** Usar Nido con la información de salud real de tu familia durante el piloto (unas [N] semanas).

**Responsable de los datos.** [Nombre o entidad responsable], [domicilio], [correo]. Durante el proyecto, el equipo de Nido.

**Qué datos se guardan.**

| Dato | Para qué | Quién lo ve |
| --- | --- | --- |
| Nombre, edad y vínculo de cada integrante | Armar la familia y asignar tareas | Los integrantes de la familia según los permisos que definas |
| Medicación, tomas y stock | Recordatorios y registro de tomas | Quien tenga permiso de medicación |
| Consultas, estudios y documentos que subas | Encontrarlos cuando hagan falta | Quien tenga permiso de salud; los marcados «Solo yo», solo vos |
| Teléfono | Avisos por WhatsApp | Nadie más; lo usa el sistema de avisos |
| Uso de la app | Medir si Nido ayuda (activación, retención) | El equipo, de forma agregada |

**Qué hace la IA.** Lee recetas e indicaciones para **proponer** tareas; nada se guarda sin que una persona lo confirme. Responde preguntas buscando en tus documentos y cita de dónde sacó la respuesta. **No da consejos médicos ni interpreta resultados.** El proveedor de IA es [proveedor], que [no usa / usa] los datos para entrenar sus modelos y los procesa en [país].

**Dónde se guardan.** En [proveedor de nube], en [país/región], cifrados en tránsito y en reposo.

**Consentimiento por cada integrante.** Cada adulto de la familia acepta por sí mismo. Para menores, acepta su madre, padre o tutor. Para un adulto mayor que no pueda hacerlo, su representante legal.

**Tus derechos (Ley 18.331).** Acceder a tus datos, corregirlos, actualizarlos y pedir que se borren, escribiendo a [correo]; respondemos en los plazos de la ley. Si no respondemos, podés reclamar ante la Unidad Reguladora y de Control de Datos Personales (URCDP).

**Cuánto tiempo.** Hasta el fin del piloto. Después se exportan si lo pedís y se borran en un plazo de [N] días.

**Salir.** Podés dejar el piloto cuando quieras; tus datos se borran en el mismo plazo.

- [ ] Acepto que Nido trate los datos de salud descritos, para las finalidades indicadas.
- [ ] Acepto recibir avisos por WhatsApp (opcional).
- [ ] Acepto que me contacten para encuestas y entrevistas del piloto (opcional).

Nombre: ______________________  Integrante de la familia F____  Vínculo: ______________
Fecha: ____/____/______  Firma: ______________________
