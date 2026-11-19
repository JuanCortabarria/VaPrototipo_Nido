# 00 · Análisis del prototipo para medir con datos

> Fase 0 del plan de insights. Está hecho leyendo `prototype/index.html` (plantilla y clase `Component`) y `prototype/support.js` completos, en el commit `151880e`. Las rutas de este documento son relativas a la raíz del repo.

## 1. Mapa del prototipo

### 1.1 Cómo está armado (verificado)

- Sitio estático. Vercel publica la carpeta `prototype/` (tiene su `vercel.json`); no hay build ni `package.json`.
- `index.html` tiene la plantilla dentro de `<x-dc>` y la clase `Component` al final. `support.js` compila la plantilla y la dibuja con React 18. Todos los `onClick`, `onChange` y `onPointer*` pasan por `renderNode`: es el único punto por donde pasan todos los handlers.
- El estado vive en `Component.state`. Lo que mueve la navegación:

| Campo | Valores | Quién lo cambia |
|---|---|---|
| `page` | `intro`, `app`, `sistema` | `go()`, `setV()`, `toIntro`, `toSistema` |
| `viewer` | `sofia`, `antonio`, `rosa`, `lucia` | `setV()` (portada y barra «ver como»); los recorridos fuerzan `sofia` |
| `tab` | `hoy`, `cal`, `personas`, `asistente` | `toTab.*` (barra de abajo) |
| `stack` | pila de `{s, id/pid/did}` | `push()`, `back()`, `go()`, `edge` (deslizar desde el borde) |
| `sheet` | `{k, ...}` | `sheet(k)`, `closeSheet` |
| `lock` | `true` solo en R3 | `go({lock:true})`, botones de la notificación |
| `hint` | `{k:'R1'…'C4', d}` | `tour()` en `vShell()`; `hintOff` y `toIntro` lo borran |

- No hay rutas ni persistencia: la URL nunca cambia y al recargar todo vuelve a la portada. El código no lee `location` en ningún lado, así que cambiar el `#hash` con `history.replaceState` no interfiere (lo usamos para las pantallas virtuales).

### 1.2 Puntos de entrada

| Desde | Elemento | Qué hace |
|---|---|---|
| Portada | «Entrar a la app» | `go({hint:null})`: abre Hoy **con el perfil que estuviera elegido** (Sofía al principio) |
| Portada | 4 tarjetas «Ver como…» | `setV(v)`: abre Hoy como esa persona; Antonio abre la vista simple |
| Portada | 5 recorridos R1–R5 | `go()` con `viewer:'sofia'`, la pista y el punto de partida |
| Portada | 4 conceptos C1–C4 | Igual, pero abren directo en la pantalla del concepto |
| Portada | «Sistema visual y notificaciones» | `page:'sistema'`: una página de muestra, sin nada tocable salvo «Volver» |
| App | «Guía» (barra de demo) | Vuelve a la portada y borra la pista |
| App | «Reiniciar» | Vuelve los datos al inicio. **No borra la pista activa** |

### 1.3 Pantallas

| Clave (`#/app/…`) | `data-screen-label` | Cómo se llega |
|---|---|---|
| `hoy` | Hoy | Pestaña Hoy (inicio) |
| `cal` | Calendario | Pestaña; Hoy → «Ver todo en el calendario» |
| `personas` | Personas | Pestaña |
| `asistente` | Asistente | Pestaña |
| `act` | Detalle de actividad | Tarjetas de Hoy, Esta semana, Calendario, Ficha, Consultas, avisos |
| `cap`, `rev`, `plan` | R2 Foto · R2 Revisión · R2 Plan | ＋ → Sacar foto; Consulta → «Cargar lo que indicó el médico» |
| `meds` | Medicación | Tarjeta «Medicación de Antonio» en Hoy · «Ver en Medicación» en el detalle de una toma · Personas → Antonio → Medicación · aviso «Atorvastatina: quedan ~6 días» · al crear un plan (R2) |
| `farm` | C1 Farmacia | Medicación → Reponer (también es el último paso de R2) |
| `persona` | Ficha de persona | Personas → una persona |
| `perms` | Permisos (título «Privacidad») | Ficha → «Quién ve la información de…» |
| `cons` | Consultas | Ficha → Consultas |
| `venc` | Vencimientos | Ficha → Vencimientos; avisos |
| `docs`, `doc` | Documentos · Detalle de documento | Personas → Buscar documentos; Ficha → Documentos; Consultas pasadas |
| `hist` | Historial | Ficha → Historial; C3 → «Ver el historial» |
| `notas` | Notas de cuidado | Ficha de Antonio |
| `vals` | C4 Valores | Ficha de Antonio o Mateo → «Valores registrados» (badge Concepto) |
| `tras` | C2 Traslado | Detalle de una consulta → «Solicitar acompañante» (badge Concepto) |
| `wa` | C3 WhatsApp | Ficha de Antonio → «Avisos por WhatsApp» (**solo si mira Sofía**) |
| `nueva` | Nueva actividad | ＋ → Nueva actividad; Calendario → día → «Nueva actividad este día» |
| `bloqueo` | Pantalla bloqueada | Solo R3 |
| `simple`, `simple-meds` | Vista simple de Antonio | Ver como Antonio |

### 1.4 Hojas inferiores (`state.sheet.k`)

`plus` (Agregar: foto, nueva actividad, nueva indicación, nota de cuidado) · `mas` (posponer 10 min / 30 min / 1 h, o «No puedo») · `np` (motivo → pedirle a alguien o reprogramar) · `omit` · `resumen` (compartir medicación) · `adj` (adjuntar estudio) · `addp` (agregar persona) · `nota` · `day` (día del calendario mensual) · `files` · `paste` (pegar el mensaje del turno) · `ayuda` (vista de Antonio).

### 1.5 Elementos interactivos por pantalla

| Pantalla | Qué se puede tocar |
|---|---|
| Barra de demo | Guía · avatares «ver como» (4) · Reiniciar · cerrar la pista (solo escritorio) |
| Barra de abajo | Hoy · Calendario · ＋ · Personas · Asistente |
| Hoy | Filtros por persona · tarjeta «Medicación de Antonio» · tarjetas (tocar, **deslizar** a la derecha o a la izquierda, botón «Tomada/Hecho/Ver preparación» solo en la primera) · «Esta semana» · «Ver todo en el calendario» · «Para tener en cuenta» (avisos) |
| Detalle de actividad | Toma: Ver en Medicación · Tomada · Omitida · Posponer · No puedo. Consulta: adjuntar estudio · preguntas (agregar/quitar, campo de texto) · resumen de medicación · autorización · Solicitar acompañante (C2) · Hecho · Posponer · No puedo · Cargar lo que indicó el médico |
| Calendario | Semana/Mes · semana anterior/siguiente · días · actividades del día |
| Personas | Personas · Buscar documentos |
| Ficha | Próximo · Consultas · Medicación · Documentos · Vencimientos · Valores (C4) · Notas · Historial · WhatsApp (C3) · Quién ve la información |
| Permisos | Interruptores por persona y nivel · Quitar acceso · Agregar persona · avisos por tipo · Simular que aceptó |
| Medicación | −/＋ stock · Registrar toma (Paracetamol) · días de aviso · Reponer · Compartir resumen |
| C1 Farmacia | Incluir/excluir · −/＋ cajas · Enviar pedido · Volver |
| C2 Traslado | Hora (3 opciones) · notas (texto) · Solicitar acompañante · Volver |
| C3 WhatsApp | Todavía no · Sí · Ver el historial · Reiniciar la conversación |
| C4 Valores | 5 puntos del gráfico. **Los registros de abajo no son tocables** |
| R2 | Disparador de la foto · Subir desde archivos · ¿Para quién? · campos editables · Sin fecha de fin · interruptores del plan · Crear plan |
| Asistente | 3–4 sugerencias · texto libre · «Agregar a mi día» · fuentes |
| Vista simple | Hoy/Mañana · Tomada/Hecho · Mis medicamentos · Necesito ayuda |

### 1.6 Hallazgos del código que cambian cómo medir

1. **En el celular no se ve la pista del recorrido.** La pista (`hint`) solo se dibuja en la barra de escritorio (`m.off`). En el celular la persona elige R2 y entra sin instrucciones a la vista. Hay que cortar todos los funnels por `viewport`, y es probable que el móvil complete menos por esto, no por el diseño de la app.
2. **R4 y los cuatro conceptos abren directo en la pantalla final.** R4 dice «Personas → Antonio → Quién ve su información», pero abre ya en Privacidad. Los conceptos abren en Farmacia, Traslado, WhatsApp o Valores. Entrar por la portada no mide si alguien los encuentra. Por eso medimos también la entrada «orgánica» a cada concepto (desde la app, sin la portada).
3. **Los conceptos también aparecen dentro de los recorridos.** El último paso de R2 («Reponer») abre C1, y R5 pasa por la consulta que tiene «Solicitar acompañante» (C2). Cada inicio de concepto registra de dónde vino (`portada`, `app` o `recorrido`).
4. **Medicación tiene 5 caminos, no 3:** la tarjeta de Hoy, el detalle de la toma, Personas → Antonio → Medicación, el aviso «Atorvastatina: quedan ~6 días» de «Para tener en cuenta» y, mirando como Antonio, «Mis medicamentos». Además, el detalle de la toma de Atorvastatina ya muestra el stock.
5. **R1 se puede hacer sin abrir la tarjeta.** La primera tarjeta de Hoy (Losartán, «Ahora») tiene el botón «Tomada» a la vista. El paso «abrir la tarjeta» queda como opcional.
6. **C3 (WhatsApp) solo aparece si mira Sofía,** y C4 también existe para Mateo (peso y talla). Los contamos como el mismo concepto, con la persona como propiedad.
7. **«Entrar a la app» conserva el perfil anterior** y «Reiniciar» no borra la pista. Por eso `viewer` y `tour_activo` van en todos los eventos.
8. **El hito de C4 «tocar un registro» no existe:** los registros son `div` sin handler. Ese toque se cuenta como clic muerto en un elemento marcado (`c4-registro`) y como interacción con el concepto: muestra que esperaban poder tocarlo.
9. **Antonio tiene su propia navegación** (sin barra de abajo ni pila), así que sus pantallas virtuales son `simple` y `simple-meds`.

## 2. Preguntas de investigación priorizadas

| # | Pregunta | Hipótesis | Métrica que la responde | Decisión que habilita |
|---|---|---|---|---|
| **P1** | ¿Qué concepto despierta interés real? | C1 (farmacia) y C3 (WhatsApp) atraen más que C2 y C4 | CTR en la portada corregido por posición · tasa de «uso real» (hito) · % *Sí, mucho* entre quienes organizan o cuidan | Si cumple los criterios de [03-playbook](03-playbook-analisis.md#criterios-de-decisión) → entra al producto. Mucho clic con poco uso o poco valor → curiosidad: se baja de prioridad |
| **P2** | ¿Se completan los recorridos? ¿Dónde se cae la gente? | R1 y R5 > 70 %. R2 (6 pasos) pierde más en Revisión → Plan. R3 pierde en la pantalla bloqueada | Funnel `recorrido_iniciado → recorrido_paso → recorrido_completado` por recorrido y `viewport` · `recorrido_desvio` | Un paso que pierde > 30 % se rediseña en el producto, no solo en la demo |
| **P3** | ¿Cómo se usa la barra de abajo y el ＋? | Hoy domina. Asistente recibe toques de curiosidad. «Sacar foto» es la opción más elegida del ＋ | `nav` con `via = tab-bar` por destino · `ui_click` en la hoja `plus` por opción | Si casi nadie abre el ＋, la carga de documentos tiene que estar más a la vista. Si el Asistente se abandona tras la primera pregunta, no es prioridad |
| **P4** | ¿Qué hace la gente sin guía? | En modo libre: Hoy → detalle → Personas. Pocos llegan a Calendario | Paths de `$pageview` desde `entrada_app` con `modo = libre` · pantallas únicas por sesión | Qué va en la navegación principal y qué puede quedar a dos toques |
| **P5** | ¿Se descubren el deslizamiento y «Ver como»? | Menos del 15 % de las acciones de tarjeta son por deslizamiento. Menos del 40 % usa «Ver como» | `card_action` por `via` · `card_swipe` · `viewer_cambiado` con `donde = barra_demo` | Si el deslizamiento no se descubre, no puede ser la forma principal de completar. Si nadie usa «Ver como», la historia de los perfiles se cuenta en la portada |
| **P6** | ¿Encuentran la medicación? ¿Por dónde? | La mayoría llega por la tarjeta de Hoy en menos de 30 s. El camino por Personas es lento | `medicacion_alcanzada` (camino y segundos) · misión M1 | Se mantiene el atajo de Hoy. Si M1 falla mucho, se revisa la arquitectura |
| **P7** | ¿Cambian los resultados por perfil y por canal? | Quienes cuidan u organizan valoran más los conceptos que «Solo estoy mirando». El tráfico de la facultad es mayormente «mirando» | Todo lo anterior cortado por `rol_declarado`, `src` y el perfil elegido | Se ponderan las conclusiones por el segmento objetivo y se priorizan los canales que traen ese público |
| **P8** | ¿Qué les interesa fuera de los recorridos? | Los clics muertos muestran lo que esperan poder tocar (registros de C4, vista previa del documento, avatares). Los comentarios traen ideas | `dead_click` y `rage_click` por pantalla · `concepto_encuesta_comentario` · pantallas visitadas con `modo = libre` | Lista de funciones candidatas y arreglos de affordance |

## 3. Riesgos de interpretación

| Riesgo | Por qué pasa acá | Qué hacemos |
|---|---|---|
| **Sesgo de posición** | En el celular las 4 tarjetas de conceptos van una debajo de la otra. En Hoy, la primera tarjeta es la única con botón | El orden de los conceptos se sortea por sesión y queda en `orden_conceptos` y `posicion`. El CTR se corrige por posición. Las tarjetas de Hoy registran su posición |
| **Autoselección** | Llegan amigos, familia y estudiantes, no necesariamente quienes cuidan | `rol_declarado` es el corte principal. Los resultados son direccionales, no representativos |
| **Curiosidad ≠ interés** | El badge «Concepto» y la novedad invitan a tocar | Tres capas: clic (interés), hito (uso) y valor declarado. Solo cuentan las tres juntas |
| **Complacencia en la encuesta** | Se tiende a responder «sí» para quedar bien | La señal es *Sí, mucho*, no *Puede ser*. El comentario sirve para validar |
| **Quién responde la encuesta** | Aparece al salir del concepto dentro de la app. Quien cierra la pestaña no responde | Se compara la tasa de uso real de quienes respondieron con la de quienes no (`sesion_resumen`) |
| **Comportamiento guiado** | La portada explica los recorridos: seguirlos no es uso natural | Se separa `modo` guiado, libre y misión. Las preguntas de navegación (P4, P6) usan solo libre y misión |
| **Diferencias de dispositivo** | En el celular no hay pista. En escritorio la app está dentro de un marco | Todo se corta por `viewport` |
| **Bots y rebotes** | Vistas previas de links, aperturas sin uso | `sesion_resumen` con duración activa y clics. Se filtran las sesiones con menos de 15 s activos o menos de 3 clics |
| **Tráfico propio** | El equipo prueba el link de producción | `?interno=1` marca el navegador como interno. Los deploys de preview quedan como `entorno = preview` |
| **Datos ficticios** | La gente evalúa la idea, no su propia familia | Las preguntas son de valor («¿te serviría?»), no de usabilidad fina |
| **Muestras chicas** | 4 conceptos × 4 roles × 2 viewports | Mínimo n ≥ 30 por celda antes de comparar. Se reportan intervalos, no solo porcentajes |
| **Cambios en el prototipo durante la campaña** | Un ajuste a mitad de camino mezcla versiones | `version_prototipo` va en todos los eventos |

## 4. Plan de implementación (ajustado a lo que encontré)

| Fase | Qué | Ajustes respecto del brief |
|---|---|---|
| 1 · Infraestructura | `analytics.config.js` + `analytics.js` con `track()`. PostHog cargado solo si corresponde (no en localhost, no con opt-out, no sin key). Proxy en `vercel.json` para que los bloqueadores no corten los datos. `persistence: 'localStorage'` (sin cookies) | El snippet oficial va dentro de `analytics.js`, para cargarlo solo cuando hace falta. Sumamos `entorno`, `interno` y `version_prototipo` a las propiedades globales |
| 2 · Captura automática | `support.js` expone un gancho genérico (`window.__dcInstrument`) que envuelve los handlers. `analytics.js` lo usa para `ui_click`, `ui_input`, `dead_click` y `rage_click` | El texto de los campos nunca se manda: `ui_input` avisa una vez por campo, sin valor. Apagamos los clics muertos y los rage clicks de PostHog para no contar doble (ver [01](01-tracking-plan.md)) |
| 3 · Negocio y recorridos | Eventos de negocio con una línea en cada acción de `Component`. Un archivo nuevo, `insights.js`, deriva pantallas, `nav`, pasos, desvíos y `sesion_resumen` del estado | `insights.js` concentra todo lo propio de Nido. Si se lo saca, el prototipo vuelve a funcionar como antes |
| 4 · Conceptos | Orden aleatorio, impresiones, hitos, tiempo adentro, encuesta al salir, pregunta de rol | El concepto se detecta por pantalla, no por la portada: cuenta también la entrada orgánica. Si la salida es a la portada, la encuesta aparece antes de irse y cerrarla sigue el camino |
| 5 · Misiones | `?mision=1` o el botón de la portada. 4 misiones en orden aleatorio, datos reiniciados en cada una | M1 también se da por cumplida en el detalle de la toma de Atorvastatina, que muestra el stock. En el celular la consigna reemplaza la barra de demo |
| 6 · Difusión | [02-difusion.md](02-difusion.md) | — |
| 7 · Lectura | [03-playbook-analisis.md](03-playbook-analisis.md) | Para los cruces por rol y por concepto usamos SQL (HogQL) sobre `sesion_resumen`, porque la pregunta de rol llega después de los clics en la portada |
