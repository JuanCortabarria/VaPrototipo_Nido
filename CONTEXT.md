# Nido — contexto de trabajo

Actualizado: 8 de noviembre de 2026 (ronda 2 de feedback UX). Este archivo reúne estado, decisiones, evidencia y operación. IDEA.md explica el producto; README.md sirve de entrada. Evitar duplicar decisiones en documentos paralelos.

## Proyecto y equipo

Tesis/proyecto final de Ingeniería en Sistemas, Universidad ORT Uruguay, Laboratorio de Proyectos Aplicados. Propuesta emprendedora de desarrollo de producto. Equipo: Juan Cortabarria, Martín Obes y Joaquín Kalichman. Experta propuesta: Natalia Labat, doctora con más de 30 años de experiencia; confirmación formal y carta pendientes según el material recibido. Enrique participa en la validación de la idea; falta confirmar el aval docente del CIE.

Nido es el nombre de trabajo; no se ha verificado disponibilidad definitiva. Existió una demo de landing en `https://nido-poc.vercel.app/`; su propiedad, versión y conexión con este repositorio no se verificaron. No reemplazarla al publicar este prototipo.

## Decisiones confirmadas por el usuario

- Objetivo de las próximas dos semanas: prototipo navegable completo para probar con familiares/cuidadores y presentar en facultad.
- Diseñar para celulares iPhone y publicar en Vercel para abrir desde Safari. No hay una entrega adicional impuesta por el profesor.
- Se puede replantear desde cero si la investigación lo justifica.
- Representar todos los módulos; recorridos principales completos y secundarios más simples.
- Escenario: una persona organiza la salud de hijos y un adulto mayor, con ayuda ocasional.
- Calendario familiar como inicio, manteniendo esta orientación del HTML.
- Cada adulto decide qué comparte; organizador solicita acceso y ve su estado.
- Priorizar foto/documento → revisar datos → guardar → crear pendiente.
- Mejorar primero la app; decidir WhatsApp después.
- Ningún documento manda automáticamente ante contradicciones: distinguir evidencia, propuesta y decisión; resolver con el usuario.
- Próxima prioridad confirmada: medicamentos y recetas, enfocada en cajas, vencimientos y renovación; no desarrollar horarios ni registro de tomas en esta iteración.
- Antonio abre una agenda simplificada con letras grandes y pocas acciones.
- Permisos elegibles por categoría, con documentos individuales privados como excepción permanente.
- Tareas asignadas directamente; el responsable registra cumplimiento, sin etapa de aceptación.
- Evaluación mediante exploración libre y comentarios posteriores.
- Revisar juntos una matriz de necesidades, evidencia y funciones; no asumir que toda sugerencia es un requisito validado.
- Indicación futura → pendiente con inicio anticipado de gestión → fecha de turno confirmada por el usuario.
- Preparación de consulta: documentos, autorización, traslado e indicaciones ingresadas por el usuario.
- Inventario por persona, sin ubicaciones en esta etapa.
- Notas de cuidado: qué ocurrió, cuándo, qué se hizo, quién lo registró y foto opcional.
- Recuperación documental por persona, fecha y tipo, con acceso a la fuente original disponible.
- Preguntas al usuario en formato de selección. Idioma de trabajo: español rioplatense, claro y conciso.

## Base de investigación y sus límites

El discovery describe 17 archivos de transcripción: 10 entrevistas iniciales, cuatro revisitas probables, dos de segunda ronda sin inicial identificada y una reunión experta. Sugiere 12 identidades de usuarios, sujetas a confirmar. No son 17 usuarios independientes. Las transcripciones originales no estaban en esta carpeta; aquí se consolidan las conclusiones reportadas, no una nueva auditoría de entrevistas.

Hallazgos: indicaciones que quedan sin agendar; recetas vencidas detectadas al retirar medicación; recordatorios con anticipación insuficiente; reparto informal de compras y cuidados; pérdida de documentos externos; rechazo al esfuerzo de mantener datos. Contraejemplos: algunos usuarios gestionan bien con sus hábitos o portales de prestadores. El cuidado de otro adulto con gestiones recurrentes es un segmento candidato, no una conclusión universal.

La experta aporta necesidades de confidencialidad, permisos trazables, registro de cumplimiento, continuidad entre cuidadores y límites del asistente. Es orientación del dominio, no evidencia adicional de demanda. Plazos de recetas, esquemas de vacunas y obligaciones legales mencionados en los documentos requieren verificación específica antes de implementarlos como reglas reales.

### Referentes internacionales

El discovery reporta 38 casos iniciales y 12 análisis profundos, más una ampliación de 30 casos con superposiciones: no sumar como 68 productos únicos. Las matrices y fuentes completas no estaban en esta carpeta.

| Referentes reportados | Aprendizaje candidato | Límite |
| --- | --- | --- |
| Caring Village, Jointly, CareClinic | Tareas y responsabilidades compartidas | Colaboración también agrega esfuerzo |
| Guava, Paperless | Captura, clasificación y recuperación | Extracción no garantiza exactitud |
| Medisafe, Dosecast, MedAdvisor | Recordatorios, registro y reposición | Dependencias farmacéuticas y mantenimiento |
| MY LUZ, Mi Quirónsalud, SUMMUMApp | Conectar documentos con gestiones | Un prestador dispone de datos que Nido no tiene |
| Google Calendar | Recurrencias, filtros y permisos | Agenda compartida no equivale a responsabilidad |
| Google Health, HealthVault, CareZone | Continuidad y salida de información | No atribuir cierres a una causa sin evidencia |

Son mecanismos para explorar; no implican que se hayan probado estas apps directamente ni que haya APIs disponibles. No afirmar que ningún competidor integra estas funciones.

### Landing

Cifras reportadas por el formulario CIE: 227 visitantes, 96 clics en Probar Nido, 99 selecciones de plan y 61 correos. 17 registros asociados a Plus; 14 de 15 respuestas sobre USD 4,99 lo consideraron razonable. No hubo cobros. No interpretar estos eventos como un embudo secuencial ni como pago, retención o demanda representativa. Faltan exportaciones, fechas, unicidad y origen del tráfico.

### Hipótesis de negocio e impacto

Hay versiones incompatibles: gratuidad financiada por farmacias, freemium y suscripción. El contexto histórico modelaba una comisión del 7%, 1.000 gestores, 5.000 personas, USD 50.000 mensuales de ventas atribuibles y USD 3.500 de ingresos, con costos aproximados de USD 2.400 sin sueldos. Son supuestos de escenario, no acuerdos comprobados, ingresos reales ni rentabilidad validada. El formulario CIE mantiene el modelo abierto. No priorizar monetización en el trabajo actual.

La reducción del 25% del tiempo de coordinación es una meta preliminar mencionada en los formularios, no un resultado. Requiere línea de base y uso real.

## Contradicciones y resolución

| Tema | Material anterior | Estado actual |
| --- | --- | --- |
| Canal principal | Formularios/contexto priorizan WhatsApp; discovery lo deja abierto | Usuario eligió mejorar app primero |
| Priorización | Agente/calendario/stock MUST; tareas/permisos SHOULD; carpetas CAN | Representar todos; profundizar recorridos acordados. No usar SHOULD para justificar acceso excesivo |
| Evidencia | Formularios afirman potencial de mercado y exclusividad | Mantener límites del discovery; conclusiones comerciales no demostradas |
| Datos académicos | Contexto dice que faltan números de estudiantes | El formulario CIE ya los contiene; originales respaldados |
| Permisos | Administradora con acceso amplio en HTML | Cada adulto autoriza lo compartido |
| Modelo económico | Versiones gratuitas y pagas | Pendiente, fuera del foco actual |

## Estado real del prototipo — versión de varios perfiles

Rediseñado en español con HTML, CSS y JavaScript separados en `prototype/public/`. Calendario como inicio; cinco destinos: Calendario, Documentos, Asistente, Medicamentos y Familia. Fecha inicial relativa al día de apertura. Persistencia en localStorage (`nido-demo-v3`) y restablecimiento desde Familia. Sin dependencias de compilación.

### Perfiles de demostración

- Sofía: administradora. Accede a sus registros y a los de hijos y Antonio que estén compartidos. No obtiene acceso universal por su rol.
- Antonio: abuelo. Solo accede a sus propios registros. Controla autorizaciones generales y visibilidad de documentos.
- Rosa: cuidadora. Solo tareas y notas de cuidado autorizadas de Antonio; no documentos clínicos ni medicamentos.
- Lucía: hija. Solo su información. Puede ver quién es responsable de su turno, sin acceder a datos de salud de esa persona.

Escenario pedido por el usuario: Antonio tiene un resultado ficticio de anatomía patológica con un diagnóstico de cáncer. Es «Solo yo». Sofía no ve el contenido, el título ni la consulta vinculada en documentos, calendario, pendientes, búsqueda, asistente o avisos. Antonio puede compartirlo voluntariamente y volver a hacerlo privado. No usar datos reales de pacientes para representar este escenario.

### Recorridos implementados

- Cambio de perfil limpia modal, búsqueda y conversación anterior.
- Calendario semanal/mensual, filtros, agenda y pendientes. Crear, editar, reprogramar, completar, reabrir y cancelar con confirmación; historial conservado.
- Recordatorio con anticipación y destinatario; solo configuración de demo. Preguntas para la consulta y acceso a documento fuente.
- Carga de imagen/PDF ficticio de hasta 1 MB, revisión de datos manual o ejemplo preparado, confirmación y creación de pendiente vinculado.
- Visibilidad del documento propagada a las tareas vinculadas. Accesos reevaluados al abrir registros.
- Medicamentos con cantidades por caja, vencimientos de caja/receta separados, edición de cajas, lista de compras («Marcar para comprar»), «Agregar caja» y pendiente de renovación.
- Notas de cuidado con autor/fecha y registro manual de vacunas, sin recomendación sanitaria automática.
- Solicitud de acceso de Sofía, aceptación por Antonio, autorización de cuidadora y revocación; historial de permisos para el titular.
- Asistente de búsqueda sobre datos visibles. Sin interpretación médica ni respuestas que revelen registros privados.
- Estados vacíos, etiquetas de privacidad, formularios, corrección de acciones y conservación local de cambios.

### Ampliación de medicamentos, permisos y agenda simple

- Inventario por cajas ordenadas por fecha. Cantidades separadas: fecha vigente, vencida y sin registrar; no se presentan todas como disponibles para tratamiento.
- Eliminación de caja con confirmación, motivo opcional, «Deshacer» temporal y registro en el historial (reemplazó al retiro/restauración en la ronda 1 de feedback). La cantidad total activa excluye cajas eliminadas.
- Búsqueda y filtros Todos, Revisar, Recetas y Para comprar. Umbral de revisión de cantidad y días de aviso de receta configurables por medicamento.
- Flujo de renovación: pendiente de coordinar → consulta coordinada → nueva receta registrada. Reutiliza un único pendiente activo por medicamento; registrar una nueva receta cierra la gestión y conserva el vencimiento anterior en el historial. Iniciar la gestión no extiende su vigencia.
- Fecha desconocida explícita, sin inventar vencimientos; edición de datos sin alterar las cantidades de las cajas. No valida legalmente la receta ni calcula dosis o días de tratamiento.
- Antonio entra en Hoy/Mañana y próximas actividades con tipografía mayor, con opción de abrir calendario completo y volver a la vista simple.
- Categorías de acceso: agenda/gestiones, medicamentos/recetas, documentos, tareas/notas de cuidado, vacunas. Los permisos anteriores se interpretan conservando sus alcances; los nuevos se guardan como categorías. Los documentos «Solo yo» continúan excluidos.
- El filtro central evalúa la categoría del registro en cada vista y exige también autorización sobre fuentes vinculadas. Revocar medicamentos oculta las gestiones vinculadas; revocar documentos oculta sus actividades vinculadas. Cambiar perfil limpia resultados anteriores.
- Asignación directa de tareas, sin aceptación. Comentarios de exploración desde Familia: facilidad percibida, qué intentó y qué cambiaría; guardado local y descarga JSON del propio perfil, sin envío automático.
- Se conserva el almacenamiento anterior (`nido-demo-v3`), con una actualización compatible del vínculo de la renovación de ejemplo. Los ejemplos nuevos de cajas se ven en una demo nueva o al restablecerla; no se sobrescriben cambios existentes.

### Validación realizada

WebKit a 375, 390 y 430 px: carga y las cinco secciones sin desbordamiento horizontal ni errores JavaScript. Pruebas de recorridos: separación de perfiles; documento privado y consulta asociada; ausencia de resultado en asistente/avisos; compartir y volver a restringir; revocación/solicitud/aceptación; documento a pendiente; stock con cero unidades y compra; completar/reabrir con historial; crear/editar/cancelar actividad; destinatario de aviso; preguntas; vacunas; notas de cuidadora; persistencia al recargar. Se revisaron capturas de calendario, documento privado, agenda simplificada y medicamentos. También se probaron retiro/restauración de cajas, fechas desconocidas y vencidas, renovación sin duplicados, recepción de receta sin alterar inventario, permisos independientes de documentos/medicación, comentarios descargables y persistencia. Se verificó el ancho del área desplazable, además del ancho de la página. Pendientes pruebas con usuarios y en iPhone físico.

### Límites de esta versión

Los permisos se simulan en cliente con datos ficticios: todos los datos de demostración están en código/almacenamiento del navegador. No hay autenticación, autorización de servidor, cifrado clínico, sincronización entre dispositivos ni servicio de notificaciones. El selector de persona no es login. La persistencia local puede borrarse con los datos del navegador. Los archivos no se suben a un servidor.

La extracción del ejemplo es una simulación declarada; archivos arbitrarios requieren completar datos. El asistente usa búsqueda y reglas, no IA conectada. Reservas, compras y renovaciones se registran para organizar gestiones; no se ejecutan con terceros. Los esquemas de vacunas, representación jurídica de menores/adultos dependientes y autorización de datos reales requieren diseño y validación posteriores. Se representa la preparación del traslado como paso organizativo; transporte externo no está integrado. No prometer completitud de producto productivo ni seguridad clínica por pasar pruebas del prototipo.

## Respuestas, reasignación y carga mínima

Decisiones confirmadas: repetir el aviso al responsable hasta que responda; «No puedo» solicita reasignación a Sofía; medicamentos sigue limitado a stock, vencimientos y recetas; guardar documentos solo exige persona y archivo.

- Avisos reiterados representados en la demo: 60 minutos como valor inicial editable (30, 60, 120 minutos o un día), pendiente de validación con usuarios. «Simular siguiente repetición» permite probar el estado sin esperar ni emitir notificaciones reales.
- «Estoy al tanto» detiene la repetición y conserva la actividad pendiente. Completar o cancelar también la detiene. Reabrir, cambiar fecha/hora o responsable reinicia la respuesta pendiente. Los avisos de repetición corresponden al responsable y respetan su acceso.
- «No puedo» conserva la actividad y registra motivo opcional, autor y fecha. Sofía ve la solicitud solamente si ya tiene acceso; reasigna a otro perfil autorizado sin ampliar permisos, conservando fuente e historial. No se envían mensajes externos.
- Carga mínima: persona y JPG/PNG/WebP/PDF ficticio de hasta 1 MB. Nombre del archivo como título provisional, fecha desconocida y contenido vacío; no inventar datos extraídos. Privacidad opcional al guardar. «Completar datos» permite editar después conservando el archivo original.
- Decisión histórica de esa ronda: no agregar tomas. Quedó ampliada por el pedido posterior de actividades repetidas descrito abajo.

Validación de esta ampliación: `responses-and-quick-upload.cjs` comprueba solicitud, candidatos autorizados, reasignación, repetición simulada, respuesta sin cierre, reapertura, carga mínima, edición posterior y conservación del original. Pasaron además scenarios, privacy-and-care, discovery-flows y medication-and-categories. Revisión visual de avisos a 375 px; anchos de 375/390/430 px comprobados. iPhone físico y pruebas con usuarios pendientes.

## Documento médico a plan de acciones — análisis simulado

Decisiones confirmadas por Juan: usar un documento ficticio preparado; proponer y permitir corregir/seleccionar antes de crear; gestionar resonancia y control desde ahora manteniendo la secuencia clínica indicada; calcular un mes desde la fecha del documento y confirmar la propuesta; compra editable con stock registrado; dudas señaladas con fuente y revisión humana; responsable inicial igual a quien carga, modificable antes de confirmar.

Recorrido disponible desde Documentos → Agregar → Probar indicación de traumatología + IA:

1. Cargar el ejemplo con persona, fecha del documento y privacidad. Si falta fecha, pedirla; no contar desde la carga. La indicación incluye resonancia de rodilla, control posterior dentro de un mes y dos líneas de compra, una deliberadamente ilegible.
2. Abrir «Analizar y proponer tareas · demo». Se muestran texto fuente, fragmentos por propuesta, títulos, fechas y responsables editables. Ninguna tarea existe aún.
3. Confirmar tareas seleccionadas: gestionar resonancia, gestionar control, compra con lista editable. La fecha objetivo suma un mes calendario y ajusta al último día si el siguiente mes es más corto. Es una propuesta que la persona revisa, no una reserva.
4. El medicamento ilegible queda sin seleccionar. Para incluirlo hay que ingresar nombre/cantidad y confirmar verificación; se pueden crear las otras acciones. El plan señala lo no resuelto.
5. Stock: comparación por nombre/presentación exactos contra registros visibles de esa persona, separando vigentes, vencidos y sin fecha. No encontrar coincidencia no significa no tener existencias. No se calculan dosis, duración ni equivalencias y no se cambia el inventario.
6. Ambos turnos pueden gestionarse inmediatamente. El control enlaza a la tarea de resonancia y señala que debe realizarse antes, llevando el resultado. Fechas confirmadas incompatibles muestran aviso. Si no se seleccionó crear la resonancia, la condición sigue visible como pendiente de organización externa.
7. Responsables elegibles con acceso al documento y la agenda; quien carga queda propuesto si mantiene esos permisos. Fuente y privacidad se aplican a todas las acciones. Reabrir el análisis confirmado muestra el plan sin duplicarlo. Las tareas siguen siendo editables individualmente.

Límite explícito: `analysis-demo.js` usa un ejemplo preparado, no un modelo ni OCR. Los archivos arbitrarios siguen el recorrido de carga mínima manual; no se les atribuye análisis automático. El documento es ficticio, no receta válida. No se hacen reservas, compras ni recomendaciones terapéuticas.

Verificación: `medical-analysis-demo.cjs` cubre mes calendario (31 de enero → 28 de febrero), ausencia de tareas antes de confirmar, datos dudosos, stock, responsables, selección, tres acciones enlazadas, no duplicación, tipos de turno, aviso de secuencia, persistencia y propagación de privacidad. Regresiones anteriores aprobadas y vista revisada en tamaño móvil; validación con personas pendiente.

## Actividades claras, repeticiones y Fernando

Nueva decisión del usuario: incorporar actividades repetidas, incluyendo recordatorios de toma, y un padre llamado Fernando con datos inicialmente vacíos. Esto amplía la decisión anterior de limitar medicamentos a stock/recetas: ahora hay recordatorios de toma en Calendario; el módulo de inventario no calcula ni descuenta dosis.

- Tipos visibles explícitos: Consulta médica, Estudio médico, Tarea pendiente, Gestión de salud, Cuidado familiar, Tomar medicamento y Vacunación. Se conservan códigos internos anteriores para compatibilidad.
- Alta con ejemplos editables: sacar hora con el traumatólogo, consulta médica, tomar medicamento y vacunación. El ejemplo de medicamento muestra 09:00 y 22:00, como pidió el usuario, para revisar según su indicación; no es una pauta recomendada.
- Una vez, todos los días o días elegidos de cada semana, con hasta dos horarios y fecha final explícita. Cada ocurrencia se guarda por separado; completar/editar una no completa/modifica las demás. Detener la serie cancela pendientes desde hoy y conserva realizados y anteriores. La demo permite hasta un año por serie; no hay programación indefinida ni notificaciones reales.
- Vacunación permite ingresar repeticiones manuales, sin sugerir una frecuencia semanal ni validar pautas clínicas.
- Fernando es un perfil de padre sin eventos, documentos, medicamentos, notas ni vacunas iniciales. Se puede cargar desde cero, persiste localmente y dispone de controles de permisos. No recibe acceso a otros perfiles ni se comparte con Sofía automáticamente. El selector permite pasar a Fernando sin borrar otros ejemplos.
- Prueba `routines-and-fernando.cjs`: perfil vacío, aislamiento, horarios 09/22, lunes semanales, finalización/edición individual, detener serie y persistencia. Regresiones existentes probadas; anchos de 375/390/430 px verificados. Validación en iPhone físico pendiente.

## Matriz de cobertura para revisar juntos

Esta matriz distingue necesidades reportadas en la síntesis de entrevistas, orientación de la experta y decisiones de diseño del usuario. No contiene citas verificadas contra transcripciones originales. «Implementado» describe un recorrido del prototipo; su utilidad con usuarios sigue sin validarse. Las seis decisiones de esta ronda están confirmadas; la cobertura completa todavía debe revisarse juntos.

| Necesidad / evidencia disponible | Respuesta del prototipo | Estado y comprobación pendiente |
| --- | --- | --- |
| Indicaciones que quedan sin agendar — síntesis de entrevistas | Documento → pendiente → inicio de gestión anticipado → turno confirmado; misma fuente e historial | Navegable y probado. Ver si la familia distingue objetivo, inicio de gestión y fecha confirmada |
| Preparar consultas — propuesta de coordinación y decisión del usuario | Lista editable: documentos, autorización, traslado e indicaciones ingresadas; responsable de cada cambio | Navegable y probado. No genera preparación médica; confirmar utilidad con entrevistados |
| Papeles e información difíciles de recuperar — síntesis de entrevistas | Filtros por persona, fechas y tipo que se aplican al instante; tabla de vigencias por integrante; documento y fuente original | Navegable y probado. Ejemplos sin archivo se identifican como texto; medir recuperación sin ayuda |
| Recetas vencidas y falta de existencias — síntesis de entrevistas | Cajas identificadas por vencimiento, caja abierta, edición/eliminación, lista de compras y renovación separadas | Navegable y probado. Inventario manual por persona; sin ubicaciones por decisión del usuario |
| Continuidad entre cuidadores — síntesis y orientación experta | Observación, momento de lo ocurrido, acción realizada, autor, momento del registro y foto opcional | Navegable y probado. Comprobar que el siguiente cuidador entiende qué pasó y qué falta |
| Reparto informal de gestiones — síntesis de entrevistas | Asignación directa y registro de cumplimiento con historial | Navegable. Pendiente decidir cómo resolver una tarea que el responsable no puede hacer |
| Confidencialidad — orientación experta y decisión del usuario | Categorías, excepciones privadas y revocación en vistas relacionadas | Simulado con datos ficticios. Falta seguridad de servidor y definición de representantes |
| Carga y mantenimiento que exigen esfuerzo — síntesis de entrevistas | Captura mínima por persona/archivo, datos completables después y análisis simulado de indicación a plan | Parcial: OCR, voz y sincronización no implementados. Medir esfuerzo de carga y actualización |
| Olvidos y recordatorios insuficientes — síntesis y problema inicial del usuario | Configuración de avisos de gestiones y anticipación para recetas | Parcial: repetición hasta respuesta simulada; no hay entrega real ni escalamiento. Ahora incluye actividades de toma recurrentes por decisión posterior; entrega real de avisos pendiente |
| Facilidad para mayores — decisión del usuario | Agenda simplificada de Antonio, letras grandes y pocas acciones | Navegable. Pendiente observación en iPhone físico con usuarios |

### Recorridos añadidos en esta ronda

- Objetivo indicado y fecha de inicio de gestión separados. Si el usuario completa el objetivo y deja vacío el inicio, se calcula con la anticipación elegida (14 días como valor editable de demostración, no regla clínica). No se infieren plazos del texto médico.
- Registrar un turno confirmado actualiza la misma actividad, conserva el documento fuente y el historial. Fecha posterior al objetivo se señala sin impedir registrar lo acordado con el prestador.
- Lista de preparación con pasos generales editables mediante agregado y marcado; guarda quién marcó cada paso y cuándo. No interpreta indicaciones médicas.
- Documentos filtrables por persona, tipo e intervalo de fechas; clasificación al cargar. Acceso al archivo adjunto o al texto de ejemplo, claramente diferenciado.
- Notas con fecha/hora del episodio, acción realizada y fecha/autor del registro. Foto ficticia opcional JPG/PNG/WebP de hasta 1 MB, guardada localmente. Registros antiguos siguen visibles sin inventar datos faltantes.
- Prueba `prototype/tests/discovery-flows.cjs`: seguimiento sin duplicados, fuente conservada, preparación persistente, filtros, original, nota con foto y control de acceso. Regresión: mobile, scenarios, privacy-and-care y medication-and-categories. WebKit a 375/390/430 px; pruebas con personas e iPhone físico pendientes.

## Dirección del rediseño — propuesta

Navegación de cinco destinos: Calendario, Documentos, Asistente, Medicamentos y Familia. Tareas dentro de Calendario; notas y vacunas dentro del integrante. Esta agrupación es una propuesta, no una decisión del usuario. Mantener nombres además de colores y distinguir paciente, responsable y destinatario del aviso.

Documentos: elegir persona, mostrar fuente, revisar/corregir campos, confirmar visibilidad, guardar y ofrecer pendiente opcional. No presentar extracción simulada como lectura real de cualquier archivo. Fecha desconocida queda sin fecha.

Permisos: sin acceso, solicitado, concedido y revocado; mismo efecto en todos los módulos. Escenarios de menores y representación de adultos dependientes requieren definición propia. Una demo de cambio de personaje no autentica al titular.

Medicamentos: separar cantidad, cajas, vencimiento del envase y receta. Corregir inventario con fecha de actualización. Renovación y compra son gestiones distintas. Registrar toma no demuestra ingestión.

Calendario: crear/editar/reprogramar/cancelar; registrar responsable; preparar consulta con documentos y preguntas. No prometer reserva externa. Conservar historial al completar/reabrir. Notas de cuidado, vacunas y acompañamiento se representan de manera secundaria.

## Pruebas y prioridades

1. Mantener la coherencia implementada de permisos y trazabilidad ante nuevas funciones.
2. Evaluar con usuarios el calendario y el recorrido documento a pendiente implementados.
3. Evaluar mantenimiento del inventario y claridad de la coordinación familiar.
4. Revisar en iPhone físico teclado, scroll, legibilidad y accesibilidad táctil.
5. Dejar que familiares/cuidadores exploren libremente; después recoger qué intentaron, qué entendieron y dónde se trabaron. No guiar el recorrido salvo que pidan ayuda; registrar esas ayudas.
6. Registrar finalización sin ayuda, errores, retrocesos y comprensión del resultado; iterar.

Criterios de aceptación: sin desbordamiento horizontal en iPhone; eventos editables; recordatorios sin errores; fuente recuperable desde tarea; alta de medicamentos consistente; historial preservado; revocación efectiva en todos los módulos; simulaciones identificadas.

## Operación y publicación

Repositorio: `https://github.com/JuanCortabarria/VaPrototipo_Nido`, rama actual `main`.
Equipo Vercel: `juancortabarrias-projects` (`team_WohC5HtK35faU6BdNXiUqbpU`). Acceso del conector confirmado durante la publicación. Proyecto creado: `nido-prototipo-iphone` (`prj_vKnWajD3DFAU601YSOv74G9GRPqQ`), conectado a GitHub y separado de otros sitios.

Configuración: Root Directory `prototype`, Framework Other, Output Directory `public`, sin instalación ni compilación. Así se publica únicamente el contenido de `prototype/public`; los documentos de proyecto y pruebas quedan fuera del sitio.

Desarrollo local: desde raíz, `python3 -m http.server 8000 --directory prototype/public`. Test móvil: con Playwright disponible, `node prototype/tests/mobile.cjs` (variable opcional `PLAYWRIGHT_MODULE` para indicar ubicación del paquete). El test admite `NIDO_URL` para comprobar un deployment. Prueba de carga y tamaño: `prototype/tests/mobile.cjs`. Recorridos principales: `prototype/tests/scenarios.cjs`. Casos adicionales de privacidad y cuidado: `prototype/tests/privacy-and-care.cjs`. Ronda 1 de feedback: `prototype/tests/feedback-round-1.cjs` (variable opcional `SHOTS` para guardar capturas). Todos requieren Playwright con WebKit; `PLAYWRIGHT_MODULE` puede indicar el paquete. `scenarios.cjs` y `medication-and-categories.cjs` admiten `NIDO_URL` para verificar el enlace publicado. La prueba nueva cubre cajas, renovación, categorías, agenda simple y comentarios.

No publicar datos de pacientes reales ni credenciales en esta demostración. No cambiar otros proyectos Vercel ni asumir que la landing histórica es este prototipo. URL pública: https://nido-prototipo-iphone.vercel.app. Primer despliegue confirmado READY en producción desde el commit `76cfa7f`, por integración Git; sin autenticación Vercel para abrir la demo. Nuevos pushes a main actualizan el sitio.

## Procedencia y conservación

Consolidado de Contexto_Proyecto_Nido.md, Discovery de Nido.pdf, Formulario_SF.docx, Formulario_Emprendimineto_Cie.docx, HTML original y decisiones del usuario en este chat. El README original solo contenía el nombre del repositorio. Antes de reemplazar la estructura se guardó `respaldo-originales-2026-10-28.zip` en el espacio de trabajo de Tesis-Nido, bajo `outputs/nido-contexto-prototipo/`, con los seis archivos originales y verificación de igualdad de contenido. Los formularios firmables y sus datos académicos se recuperan del respaldo; estos Markdown no sustituyen sus formatos oficiales.

Pendientes académicos: confirmar experta y carta, aval CIE, consolidar identidad de entrevistados/revisitas, auditar landing si se obtienen originales y alinear formularios con decisiones vigentes. Contactos personales y números de estudiantes no se duplican en la documentación de trabajo.

## Antonio: colores y tres medicamentos de demostración

Solicitud del usuario: distinguir mejor los controles con colores y poblar a Antonio con tres medicamentos de ejemplo. Vista con botones azules de borde marcado, medicamentos violetas, cuidados amarillos y estudios verdes; cada tarjeta conserva texto, estado y «Ver actividad», sin depender solo del color.

Se conserva Losartán 50 mg del ejemplo anterior y se agregan Metformina y Atorvastatina como registros ficticios, sin pautas de dosis nuevas ni atribución de diagnósticos. Horarios de demostración 09:00, 13:00 y 22:00, durante 14 días desde la incorporación del ejemplo. No constituyen tratamiento recomendado. La actualización se aplica una vez, preserva datos existentes y mantiene Fernando vacío; restablecer la demo vuelve a generar sus ejemplos.

Pruebas: tres medicamentos/tres actividades diarias de Antonio, persistencia sin duplicados, finalización individual, anchos móviles y revisión visual; regresiones de perfiles, inventario y Fernando aprobadas. Se separaron las tomas de las gestiones de renovación: registrar nueva receta no completa tomas pendientes. Avisos y datos siguen simulados.

## Cómo usar la propuesta metodológica del 28 de octubre

Referencia incorporada el 3 de noviembre de 2026 a partir de *Metodologías para discovery final e ingeniería de requerimientos – Nido*. Es una propuesta de trabajo pendiente de acuerdo del equipo. El prototipo navegable ya tiene un alcance acordado para las pruebas. El alcance del MVP de desarrollo sigue siendo una decisión distinta.

**Qué decidir ahora.** Usar Double Diamond para situar la pregunta pendiente del primer diamante. ¿Para qué segmento y en qué situación se pierde el seguimiento de una indicación? El prototipo permite observar ese problema. Por ejemplo, pedir a un familiar que reciba una receta, revise los datos y deje organizada una renovación. Registrar dónde necesita ayuda y si entiende qué queda pendiente. Una visita a la landing aporta evidencia de interés. Completar la tarea aporta evidencia de usabilidad. El uso sostenido requiere seguimiento posterior.

**Cómo organizar la semana.** Tomar las preguntas P1–P20 del discovery como candidatas al tablero Kanban. Priorizar según la importancia del supuesto y la evidencia disponible (Assumption Mapping). Usar Pendiente, En progreso, Finalizado y Postergado, con una tarjeta activa por persona. En la revisión semanal, registrar por tarjeta pregunta, responsable, horas, evidencia y decisión. Una hipótesis descartada también puede cerrar una tarjeta.

**Cómo elegir qué probar.** En un Opportunity Solution Tree, partir del resultado buscado y vincular cada problema observado con posibles soluciones y pruebas. Si el problema es olvidar una renovación, comparar la carga manual con la captura desde una foto. Separar la prueba con cuidadores de la prueba técnica de extracción. Para esta última, acordar antes los campos, la muestra y el umbral de acierto, medir los errores y decidir si se mantiene, ajusta o descarta la alternativa.

**Cómo pasar de evidencia a requerimientos.** Cuando el equipo elija un recorrido, usar User Story Mapping para recortar la primera versión que lo cubra de punta a punta. En el recorrido de receta, la secuencia candidata es capturar, revisar, guardar, crear el pendiente y cerrarlo. Vincular cada historia con su evidencia y priorizar por valor, complejidad y riesgo, o con MoSCoW. Expresar las condiciones de calidad como comportamientos comprobables. Por ejemplo, si el adulto mantiene un documento privado, un familiar con permiso para esa categoría no puede abrirlo. La auditoría del intento sería un requisito a acordar.

**Al comenzar el desarrollo.** La propuesta sugiere mantener pruebas de discovery en paralelo con la implementación (Dual-Track Agile) y considerar Scrumban según la disponibilidad del equipo. Para la tesis, conservar el hilo entre observación, decisión de alcance, requisito y prueba.
## Ronda 1 de feedback en iPhone

Sesión sobre `main` @ `b337572` en iPhone/Safari (capturas IMG_4789–IMG_4794). La bitácora para el equipo, sin lenguaje técnico, se lleva fuera del repositorio (Drive). Siete hallazgos implementados:

- **F1 Documentos — filtros de fecha desalineados.** Campos de fecha con apariencia nativa reiniciada para que no desborden en iOS. Visibles solo buscador y chips de persona; tipo y «Fecha del documento» (Desde/Hasta) quedan en el botón «Filtros (n)».
- **F2 Documentos — volver a ver todo.** Los filtros se aplican al cambiarlos (sin «Buscar»); vaciar el buscador restaura la lista. Filtros activos como chips con ✕ y «Quitar filtros» sobre los resultados y en el estado vacío. Un `change` por pérdida de foco sin valor nuevo no redibuja resultados, para no perder el toque en «Quitar filtros».
- **F3 Asistente — horizonte de tiempo.** Preguntas sobre pendientes, avisos, turnos, hoy, mañana o semana muestran por defecto los próximos 7 días, agrupados en Hoy/Mañana/Resto y ordenados por fecha y hora. Chips: Próximos 2 días, Esta semana (7), Este mes (30) y Todo. Cada rutina aparece una vez por serie («todos los días 09:00, hasta…»). Atrasados y Sin fecha plegados al final; «Hay N actividades más · Ver más». La caja de texto queda al final del área desplazable, sin contenido debajo.
- **F4 Medicamentos — diferenciar cajas.** Resumen: total y cantidad de cajas, cuál vence primero, cuál está abierta y cajas con fecha vencida. Lista compacta identificada por vencimiento, sin número de caja. Estados: Vigente, Vence en N días, Vencida, Sin fecha. Campo nuevo `opened` por caja, con «Marcar como abierta» y casilla en la edición.
- **F5 Medicamentos — editar y eliminar.** Botón «Editar» con ícono y papelera con color destructivo (44 × 44 px, `aria-label`). Eliminar pide confirmación nombrando la caja por su vencimiento, motivo opcional, aviso con «Deshacer» durante 7 segundos y registro en el historial. Se quitó la sección «Cajas retiradas».
- **F6 Medicamentos — lenguaje de compra.** «Agregar caja», «Marcar para comprar» y «Quitar de la lista de compras»; etiqueta, filtro, contador y chip del asistente usan «Para comprar». Una línea explica el circuito. Agregar una caja quita el medicamento de la lista.
- **F7 Documentos — vigencias.** Sub-pestaña «Archivo | Vigencias»: fila por tipo, columna por integrante; celda con color, símbolo y fecha corta. Estados: vigente, vence pronto (3 meses, configurable 1–12), vencido, falta cargar, no aplica y sin acceso. Documentos con vencimiento opcional o «No vence» (`expires`). Tocar abre el documento o la carga con persona y tipo completos. Documento vencido o por vencer ofrece «Crear pendiente para renovar». Sofía configura tipos y a quién aplican. Ejemplos ficticios para Sofía, Antonio, Lucía y Mateo; Fernando sigue vacío. Privacidad: los documentos «Solo yo» de otra persona no cuentan, y sin permiso la celda muestra «Sin acceso». Nido no calcula vencimientos.

Decisiones pendientes aplicadas con la opción recomendada, a confirmar por el equipo: 7 días por defecto con chips (F3); «Abierta» marcada a mano (F4); eliminar con deshacer e historial, motivo opcional (F5); textos de F6 elegidos por Claude; vigencias dentro de Documentos con cuatro tipos iniciales (F7).

Validación: `feedback-round-1.cjs` cubre filtros en vivo y reinicio, alineación de fechas, primer resultado visible, tabla de vigencias y privacidad (Antonio, Sofía, Lucía), carga desde celda, renovación, rango del asistente sin rutinas repetidas, resumen y acciones de cajas, deshacer, lista de compras y anchos de 375/390/430 px. Regresiones aprobadas salvo `routines-and-fernando.cjs`, que ya fallaba antes de esta ronda al leer el texto de un `<select>` en WebKit. Pendiente: iPhone físico y segunda ronda con las tareas de la bitácora.


## Ronda 2 de feedback UX — 8 de noviembre de 2026

Feedback recibido sobre el prototipo, conservado aquí como fuente de trabajo. Los mensajes originales tienen errores de transcripción; se agruparon las dos menciones de arqueo sin agregar requisitos clínicos:

| Comentario recibido | Respuesta de diseño / alcance |
| --- | --- |
| Poder cambiar un evento, ver si se repite y con qué frecuencia, y elegir si actualizarlo siempre; editar resulta difícil. | Frecuencia visible y edición con alcance explícito: una ocurrencia o próximas repeticiones. Conservar historial de las realizadas. |
| Poder hacer un arqueo de medicamentos y corregir el número porque la gente se va a olvidar. Mencionado dos veces. | Acción visible para actualizar stock con lo que realmente queda; no exigir registrar todas las tomas. Identificar medicamento e integrante y conservar fecha e historial del recuento. |
| Un buen onboarding es fundamental. | **Pendiente para una etapa posterior. Fuera del alcance de este prototipo por decisión explícita del usuario.** Explorar una bienvenida breve por rol, elección de integrantes y primera tarea, con pruebas de comprensión sin explicación del equipo. No implementar ahora. |
| Pantallas muy cargadas; los flujos principales deberían ser más sencillos. | Un objetivo y acción principal con texto por pantalla. Información avanzada, historial y opciones de demo en secciones desplegables. |
| Calendario mensual tipo Google. | Mes como vista inicial, navegación entre meses, días con actividades y agenda del día seleccionado; mantener alternativa simple de Antonio. |
| Chat más parecido a una conversación, con acceso a conversaciones viejas. | Conversación activa, nueva conversación e historial persistido por perfil; recuperar contenido con los permisos vigentes. |
| Agregar un medicamento para alguien o actualizar stock debe entenderse sin guía. | Botones con texto y selección explícita de integrante, aprovechando el filtro de persona activo. |

Criterio de validación: pedir a una persona que agregue un medicamento para un familiar, corrija lo que queda después de varios días, cambie el horario de una rutina, encuentre una actividad del próximo mes y retome una conversación anterior, sin indicaciones verbales. Comprobar en iPhone físico; las pruebas automatizadas solo verifican comportamiento y distribución de la interfaz.

Trabajo en rama `ux/prototype-feedback-round-2`, para revisar mediante PR contra `main`. No publicar ni integrar automáticamente esta ronda.


Implementación de la ronda 2: botones principales con texto en Calendario, Documentos y Medicamentos; formulario de actividad con detalles secundarios plegados; mes completo con actividades y acceso a agenda del día; arqueo por caja con cero válido, fecha de revisión e historial sin alterar registros de tomas; conversaciones por perfil persistidas, respuestas reconstruidas con permisos actuales; opciones del prototipo plegadas en Familia. El asistente continúa siendo una simulación, sin IA conectada.

Validación automatizada: `stock-reconciliation.cjs` cubre agregar un medicamento para el integrante filtrado y corregir existencias sin modificar tomas; `calendar-ux.cjs` cubre mes, alcance de edición, frecuencias, historial y realizados; `assistant-conversations.cjs` y `conversation-ux.cjs` cubren guardar, abrir, recargar y aislar conversaciones por perfil, respetando permisos actuales. Los tests existentes usan los nuevos desplegables y selectores. Verificación en WebKit con anchos de 320–430 px y revisión de capturas. Pendiente validar comprensión sin guía con usuarios e iPhone físico.


### Árbol familiar en Familia

A pedido del usuario, Familia reemplaza la lista de nombres por un árbol visual de las generaciones ficticias de la demo: Antonio (abuelo), Sofía/Fernando (madre/padre), Lucía/Mateo (hijos). Cada tarjeta muestra avatar, nombre, parentesco y acceso al perfil. Solo se incluyen integrantes cuyo acceso ya está autorizado; Fernando conserva sus permisos independientes y Rosa no se representa como familiar. No se agregan permisos ni registros clínicos por parentesco. Los filtros por persona de Calendario, Documentos y Medicamentos conservan su presentación. El árbol es una representación de la familia de ejemplo; editar vínculos o incorporar integrantes queda fuera de esta iteración.

## Rediseño tras las entrevistas del 11/11/2026

Análisis completo, prioridades y referencias en `evidencia/analisis-entrevistas-2026-11-11.md`. Las capturas de línea de base están en `evidencia/capturas-prototipo-2026-11-12/`. Son dos sesiones guiadas con personas cercanas: sirven como evidencia de usabilidad y de modelo, no de demanda.

Decisiones confirmadas por Juan el 12/11. Reemplazan las anteriores que contradicen:

- Inicio en **Hoy**, no en Calendario.
- Medicación: indicación ingresada por la persona → tomas programadas → «Tomada» descuenta stock con deshacer. La cantidad se maneja con +/−, sin cajas. Sigue sin recomendar dosis y registrar la toma no prueba que la persona la ingirió.
- Permisos en tres niveles: agenda / información sensible / accionar medicación. Se mantiene «Solo yo» por documento. Un adulto puede designar un representante y queda registrado.
- Antonio, en la vista simple: ve, marca y pide ayuda. No edita.
- Avisos amplios por defecto con opción de apagarlos. Permisos restrictivos por defecto.
- Documentos sin vencimiento. Vencimientos aparte y solo cuando aplican.
- Asistente que organiza gestiones y encuentra documentos, sin interpretar.
- Nuevo prototipo en Claude Design: 4 o 5 recorridos profundos, más pantallas conceptuales de farmacia, acompañante, WhatsApp y gráfica de valores.

Prompt para el nuevo prototipo: `diseno/prompt-claude-design.md`. Para la demo, Fernando pasa a ser pareja de Sofía y papá de Lucía y Mateo, y deja de ser un perfil vacío.

Prototipo v2: el resultado de Claude Design (modelo Fable 5.2) está en `prototype/` desde el 13/11 (Martín lo adaptó, lo instrumentó con PostHog y le agregó tests en `tests/`); el prototipo anterior queda en el historial de git. La exportación cruda original está en `diseno/exportacion-claude-design-2026-11-12/`. Las mejoras se trabajan en ramas aparte con PR a `main`. Referencias de apps (recordatorios, medicamentos y turnos): `diseno/referencias-apps.md`.

Requerimientos: la lista vigente de funcionales y no funcionales, con su prioridad, estado y fuente, está en `REQUERIMIENTOS.md` (desde el 29/11). Cada pedido de cambio se evalúa con el filtro de ese documento y queda en su registro de decisiones. Paleta vigente: azul noche (decisión del 29/11).
