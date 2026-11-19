# 01 · Plan de medición (diccionario de eventos)

Todo evento sale de una sola función, `NidoAnalytics.track(nombre, props)`, en `prototype/analytics.js`. Nadie más habla con PostHog.

| Archivo | Qué mide |
|---|---|
| `prototype/analytics.js` | Carga de PostHog, propiedades globales, `ui_click`, `ui_input`, `dead_click`, `rage_click`, opt-out y modo debug |
| `prototype/insights.js` | Pantallas virtuales, `nav`, portada, recorridos, conceptos, encuesta, pregunta de rol, misiones, Medicación y `sesion_resumen` |
| `prototype/index.html` (`Component`) | Eventos de negocio: una línea `this.ev(...)` en cada acción |
| `prototype/support.js` | Solo expone un gancho genérico (`window.__dcInstrument`) que envuelve los handlers. No sabe nada de Nido |

**Privacidad.** No se manda ningún dato personal: ni lo que se escribe en los campos (`ui_input` solo avisa que se usó el campo), ni el texto libre del Asistente (se cuenta el largo), ni nombres reales. Los nombres que aparecen (Sofía, Antonio…) son los perfiles ficticios de la demo. La única excepción es el comentario opcional de la encuesta, al que se le borran emails y números largos antes de mandarlo.

## Propiedades globales (van en todos los eventos)

| Propiedad | Valores | De dónde sale |
|---|---|---|
| `viewer` | `sofia`, `antonio`, `rosa`, `lucia` | Perfil activo |
| `page` | `intro`, `app`, `sistema` | |
| `tab` | `hoy`, `cal`, `personas`, `asistente` (`null` fuera de la app) | |
| `screen` · `screen_label` | Clave y nombre de la pantalla (ver [00 · 1.3](00-analisis.md#13-pantallas)) | Tope de la pila o pestaña |
| `sheet` | Hoja abierta o `null` | |
| `tour_activo` | `R1`…`R5`, `C1`…`C4` o `null` | El recorrido o concepto elegido en la portada, **mientras no esté completo** |
| `modo` | `guiado`, `libre`, `mision` | `guiado` si hay `tour_activo` |
| `viewport` | `mobile` (≤ 520 px), `desktop` | |
| `orden_conceptos` | p. ej. `C3,C1,C4,C2` | Orden sorteado de la sesión |
| `rol_declarado` | `organizo`, `cuido`, `me_cuidan`, `mirando` o `null` | Pregunta de rol (también queda como propiedad de la persona) |
| `mision_activa` | `M1`…`M4` o `null` | |
| `src` · `src_inicial` | `whatsapp`, `instagram`, `ort`… o `directo` | `?src=` de esta visita y de la primera |
| `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term` | | Si vienen en la URL |
| `sesion_n` | 1, 2, 3… | Número de visita de este navegador (nueva visita tras 30 min sin actividad) |
| `entorno` | `produccion`, `preview`, `local` | Dominio |
| `interno` | `true` / `false` | `?interno=1` marca el navegador del equipo |
| `version_prototipo` | `2026-11-18` | `analytics.config.js` |

## Pantallas y navegación

| Evento | Cuándo | Propiedades | Responde |
|---|---|---|---|
| `$pageview` | Cada cambio de pantalla. Cambia solo el `#hash` de la URL (`#/app/meds`), sin entradas nuevas en el historial | `$current_url`, `$pathname` (`/app/meds`), `pantalla`, `pantalla_param` (id de actividad, persona o documento) | P4 Paths, mapas de calor y grabaciones por pantalla |
| `nav` | Cambio de pantalla o de hoja | `tipo` (`pantalla`/`hoja`), `from`, `to`, `via` (`tab-bar`, `card`, `med-card`, `back-button`, `edge-swipe`, `swipe`, `notice`, `tour`, `portada`, `demo-bar`, `sheet`, `notificacion`, `mision`, `programatico`, o el rol del botón) | P3, P4 |

## Captura automática de interacción (`analytics.js`)

| Evento | Cuándo | Propiedades | Responde |
|---|---|---|---|
| `ui_click` | Cualquier `onClick` | `screen_label`, `label` (texto visible o `aria-label`, 60 car.), `el_id` (estable: `Barra>Personas`, `Hoy>card:a1`, `Personas>{persona} Papá de {persona} · {n} años`), `role` (`tab-bar`, `card`, `primary-cta`, `secondary-cta`, `list-row`, `chip`, `toggle`, `sheet-option`, `back`, `demo`, `viewer`…), `zone`, `track`/`track_id` (si el elemento tiene `data-track`), `persona` (si el texto nombra a un perfil), `posicion` (tarjetas de Hoy), `valor` (interruptores: `on`/`off` después del toque), `tras_deslizar` | P3, P5, P8 |
| `ui_input` | Primera vez que se escribe en un campo (de nuevo si pasan 20 s) | `screen_label`, `campo` (placeholder), `el_id`. **Nunca el texto** | P8 |
| `dead_click` | Clic dentro de la app o la portada sobre algo sin handler | `screen_label`, `label`, `el_id`, `tipo` (`texto`, `icono`, `fondo`, `deshabilitado`), `track` | P8: qué esperan poder tocar |
| `rage_click` | 3 clics en menos de 1 s y a menos de 40 px | `screen_label`, `label`, `el_id`, `manejado`, `clics` | P8 |

Los `$dead_click` y `$rageclick` de PostHog están apagados (`capture_dead_clicks: false`, `rageclick: false`) para no contar dos veces. Los nuestros saben exactamente qué elemento tiene handler; los de PostHog lo infieren por si cambia la página.

## Portada

| Evento | Cuándo | Propiedades | Responde |
|---|---|---|---|
| `portada_vista` | Cada vez que se muestra la portada | `n`, `desde` (`inicio`, `app`, `sistema`) | |
| `portada_scroll` | Una vez por sesión, cuando cada sección queda visible a la mitad | `seccion` (`perfiles`, `recorridos`, `conceptos`), `n_seccion`, `segundos_en_portada` | Cuánta gente llega a ver los conceptos (denominador real) |
| `concepto_impresion` | Una vez por sesión y concepto, con la tarjeta visible a la mitad | `concepto`, `posicion` (1–4), `orden` | P1, denominador del CTR |
| `concepto_click` | Toque en la tarjeta | `concepto`, `posicion`, `orden`, `impresion_previa` | P1 |
| `entrada_app` | De la portada a la app | `via` (`entrar`, `ver_como`, `recorrido`, `concepto`, `mision`), `id` (`R2`, `C3`, `rosa`…), `n`, `segundos_en_portada` | P4, P7 |
| `viewer_cambiado` | Cambio de perfil | `from`, `to`, `donde` (`portada`, `barra_demo`, `recorrido`, `reiniciar`, `mision`) | P5 |
| `rol_pregunta_vista` · `rol_declarado` · `rol_salteado` | Pregunta de rol (una vez por navegador) | `rol` · `via` (`saltear`, `cerrar`, `salio`) | P7 |

## Recorridos

Pasos definidos leyendo el código (los nombres van en `recorrido_paso.paso`):

| Recorrido | Pasos (en orden) | Se completa con | Pantallas que no son desvío |
|---|---|---|---|
| **R1** Sofía revisa su día | `abrir_tarjeta` (opcional: la tarjeta tiene el botón a la vista) → `tomada` (Losartán, por cualquier vía) → `deshacer` | `deshacer` | hoy, act, hist |
| **R2** De la indicación a las tomas | `opcion_foto` (＋ → Sacar foto) → `foto` (disparador o archivo nítido) → `revision` → `plan` → `plan_creado` → `reponer` | `reponer` | hoy, cap, rev, plan, persona, meds, farm |
| **R3** «No puedo» y reasignación | `no_puedo` (hoja abierta para el odontólogo) → `motivo` → `resolver` (pedirle a alguien o reprogramar) → `tarjeta_lucia` | `tarjeta_lucia` | bloqueo, hoy, act |
| **R4** Permisos y representante | `permiso_rosa` (cualquier interruptor de Rosa en Antonio) → `ver_como_rosa` | `ver_como_rosa` | perms, persona, personas, hoy, meds, docs, doc, hist, cons, act, simple |
| **R5** Preparar una consulta | `adjuntar` (hoja abierta) → `adjuntado` → `resumen` (hoja abierta) → `compartido` | `compartido` | act |

| Evento | Cuándo | Propiedades |
|---|---|---|
| `recorrido_iniciado` | Toque en un recorrido de la portada | `recorrido`, `nombre`, `visita`, `total_pasos` |
| `recorrido_paso` | Primera vez que se cumple cada paso | `recorrido`, `paso`, `paso_n`, `total_pasos`, `tiempo_s`, `clics` (desde el inicio) |
| `recorrido_completado` | Último paso | `recorrido`, `tiempo_s`, `clics`, `pasos_hechos`, `total_pasos`, `desvios` |
| `recorrido_desvio` | Con un recorrido en curso, una pantalla fuera de su camino (una vez por pantalla) | `recorrido`, `a`, `paso_actual` |
| `recorrido_abandonado` | Vuelve a la Guía, empieza otro recorrido o entra a misiones sin haber terminado | `recorrido`, `motivo` (`volvio_a_guia`, `otro_recorrido`, `mision`), `ultimo_paso`, `pasos_hechos`, `tiempo_s`, `clics` |
| `pasos_ocultados` | Cierra la pista (solo escritorio) | `recorrido` |

Quien cierra la pestaña a mitad de un recorrido no manda `recorrido_abandonado`. Eso queda en `sesion_resumen` (`recorrido_en_curso`, `rN_ultimo_paso`).

## Conceptos

Un concepto empieza cuando su pantalla entra a la pila (`farm` → C1, `tras` → C2, `wa` → C3, `vals` → C4), venga de donde venga, y termina cuando sale.

| Evento | Cuándo | Propiedades | Responde |
|---|---|---|---|
| `concepto_iniciado` | Entra a la pantalla del concepto | `concepto`, `nombre`, `origen` (`portada`, `app`, `recorrido`), `desde`, `visita`, `posicion_portada`, `recorrido`, `persona_de` (C4: antonio o mateo) | P1 (entrada orgánica = interés sin ayuda) |
| `concepto_interaccion` | Cada toque dentro de la pantalla del concepto (sin contar barras ni hojas) | `concepto`, `accion` (el `el_id` sin la pantalla), `tocable`, `interaccion_n` | P1 profundidad |
| `concepto_completado` | Primer hito de uso real de la sesión | `concepto`, `hito`, `tiempo_s`, `origen`, `interacciones` | P1 uso |
| `concepto_salida` | La pantalla sale de la pila | `concepto`, `motivo` (`atras`, `pestana`, `ver_como`, `portada`, `reinicio_o_pestana`), `tiempo_s`, `completo`, `interacciones`, `origen` | P1 tiempo adentro |

**Hitos de uso real:** C1 `pedido_enviado` (`medicamentos`, `cajas`, `lista_editada`) · C2 `acompanante_solicitado` (`hora`, `notas_editadas`) · C3 `whatsapp_respuesta` (`respuesta`: `si` / `todavia_no`) · C4 `valor_consultado` (`indice`, `es_ultimo`) o tocar un registro (`dead_click` con `track = c4-registro`).

### Encuesta de valor

Aparece al salir del concepto, **una vez por concepto y por sesión** (pestaña), si la visita duró 4 s o más o hubo algún toque. No aparece en modo misión ni con opt-out. Si la salida es a la portada, aparece antes de irse; contestarla o cerrarla sigue el camino.

| Evento | Cuándo | Propiedades |
|---|---|---|
| `concepto_encuesta_vista` | Se muestra | `concepto`, `completo_concepto`, `origen`, `tiempo_adentro_s` |
| `concepto_encuesta` | Responde | `concepto`, `respuesta` (`si_mucho`, `puede_ser`, `no`), `completo_concepto`, `origen`, `tiempo_adentro_s`, `visitas`, `segundos_para_responder` |
| `concepto_encuesta_comentario` | Escribe por qué y toca Enviar | `concepto`, `respuesta`, `comentario` (máx. 500, sin emails ni números largos), `largo` |
| `concepto_encuesta_cerrada` | La cierra sin responder | `concepto`, `paso` |

## Negocio (`Component`)

| Evento | Cuándo | Propiedades | Responde |
|---|---|---|---|
| `toma_registrada` | Tomada u omitida | `act_id`, `med`, `resultado` (`tomada`/`omitida`), `motivo` (solo opciones predefinidas), `via` (`swipe`, `boton`, `detalle`, `vista_simple`, `whatsapp`, `medicacion_si_hace_falta`) | P5, R1 |
| `actividad_completada` | «Hecho» en algo que no es una toma | `act_id`, `tipo`, `via` | |
| `card_action` | Completar desde una tarjeta o su detalle, o abrir «Posponer» deslizando | `accion` (`completar`, `omitir`, `menu_posponer`), `via` (`swipe`, `boton`, `detalle`), `act_id`, `tipo` | P5 descubribilidad del gesto |
| `card_swipe` | Al soltar un deslizamiento | `act_id`, `tipo`, `direccion`, `resultado` (`completar`, `posponer_o_no_puedo`, `cancelado`), `dx` | P5 |
| `deshacer` · `toma_deshecha` | Deshacer en el aviso o en el historial | `accion`, `act_id`, `via` (`toast`, `historial`) | R1 |
| `posponer` | 10 min, 30 min o 1 h | `act_id`, `tipo`, `minutos` | |
| `no_puedo` | Confirma «No puedo» | `act_id`, `tipo`, `modo` (`pedir`/`reprogramar`), `a_quien`, `motivo` (`superpone`, `lejos`, `no_me_siento_bien`, `otro`: el texto libre no se manda), `origen` (`bloqueo`, `detalle`, `posponer`, `swipe`) | R3, M2 |
| `notificacion_respondida` | Botones de la pantalla bloqueada | `accion` | R3 |
| `pedido_respuesta_simulada` | «Simular que aceptó» o «Cancelar el pedido» | `act_id`, `acepto` | |
| `plus_opcion` | Opción elegida en el ＋ | `opcion` (`foto`, `nueva_actividad`, `nueva_indicacion`, `nota`) | P3 |
| `plan_creado` | Crear plan (R2) | `para`, `items`, `tomas`, `compra`, `receta`, `a_mano`, `desde_consulta`, `sin_fecha_fin`, `datos_editados` | R2 |
| `permiso_cambiado` | Interruptor, quitar acceso, invitar, aceptar invitación | `accion`, `de`, `para`, `permiso`, `valor`, `en_nombre_de` | R4 |
| `aviso_cambiado` | Avisos por tipo en Privacidad | `de`, `para`, `tipo`, `valor` | |
| `resumen_compartido` | Compartir resumen de medicación | `desde` (`consulta`, `medicacion`) | R5 |
| `adjunto_agregado` | Adjuntar un estudio a la consulta | `act_id`, `doc_id`, `sugerido` | R5 |
| `pregunta_medico_agregada` | Agregar una pregunta para el médico | `act_id`, `desde`. **Sin el texto** | |
| `pregunta_asistente` | Pregunta al Asistente | `tipo` (`sugerencia`/`libre`), `texto` (**solo** si es sugerencia), `largo` (si es libre), `respuesta` (qué entendió: `plan`, `rx`, `no`, `hoy`, `fb`), `n_pregunta` | P3, P8 |
| `asistente_item_agregado` | «Agregar a mi día» | `item` | |
| `ayuda_pedida` | «Sí, avisar» en la vista de Antonio | | |
| `medicacion_alcanzada` | Primera vez en la sesión que se llega a la Medicación de Antonio (o a «Mis medicamentos») | `camino` (`tarjeta_hoy`, `detalle_toma`, `personas`, `aviso`, `plan_creado`, `vista_antonio`, `otro`), `desde`, `segundos_desde_entrada`, `clics_desde_entrada` | P6 |
| `stock_ajustado` · `aviso_reposicion_cambiado` · `documento_privado_cambiado` · `actividad_creada` · `turno_pegado` · `nota_guardada` · `whatsapp_reiniciado` | Acciones secundarias | Sin texto de los campos | P8 |

## Misiones

| Misión | Consigna | Se cumple con | `camino` |
|---|---|---|---|
| M1 | ¿Cuántos comprimidos de Atorvastatina le quedan a Antonio? | Medicación de Antonio, «Mis medicamentos», o el detalle de la toma de Atorvastatina (muestra el stock) | `tarjeta_hoy`, `detalle_toma`, `personas`, `aviso`, `vista_antonio`, `detalle_toma_stock` |
| M2 | Avisá que hoy no podés llevar a Lucía al odontólogo. | `no_puedo` sobre esa actividad (pedir o reprogramar) | `detalle`, `posponer`, `swipe` |
| M3 | Encontrá el último hemograma de Antonio. | Abrir el documento Hemograma | `ficha_documentos`, `buscar_documentos`, `consultas_pasadas` |
| M4 | ¿Quién puede ver la información de salud de Antonio? | Llegar a Privacidad de Antonio | `ficha` |

El orden se sortea por sesión (las misiones se enseñan entre sí) y los datos vuelven al inicio antes de cada una.

| Evento | Cuándo | Propiedades |
|---|---|---|
| `mision_modo` · `mision_modo_empezar` | Entra al modo (portada o `?mision=1`) y toca Empezar | `desde`, `orden` |
| `mision_iniciada` | Empieza cada misión | `mision`, `n_orden`, `orden` |
| `mision_completada` | Se cumple | `mision`, `n_orden`, `tiempo_s`, `clics`, `pantallas` (`hoy>personas>persona>meds`), `camino` |
| `mision_abandonada` | «No lo encuentro» o vuelve a la Guía | Lo mismo, con `motivo` (`no_lo_encuentro`, `volvio_a_guia`) |
| `misiones_terminadas` | Al terminar las 4 | `completadas`, `no_encontradas` |

## Resumen de la sesión

`sesion_resumen` se manda al ocultar la página (`visibilitychange`) y al cerrarla (`pagehide`), por `sendBeacon` y sin esperar la cola. Es acumulativo: puede llegar varias veces por sesión (`seq` 1, 2, 3…); el último manda.

| Propiedades | |
|---|---|
| Tiempo | `duracion_total_s`, `duracion_activa_s` (huecos de más de 30 s no cuentan), `duracion_visible_s` |
| Uso | `clics`, `clics_muertos`, `rage_clicks`, `pantallas_unicas`, `pantallas`, `tabs_usados`, `plus_opciones`, `swipes`, `completar_swipe`, `completar_boton`, `completar_detalle`, `viewers`, `ver_como_usado` |
| Entrada | `entro_app`, `via_entrada`, `portada_vistas`, `secciones_vistas`, `rebote` (no entró y menos de 2 clics) |
| Medicación | `medicacion_camino`, `medicacion_s` |
| Recorridos | `recorridos_iniciados`, `recorridos_completados`, y por cada uno `r1_iniciado`, `r1_completado`, `r1_ultimo_paso`… · `recorrido_en_curso` |
| Conceptos | `orden_conceptos`, `conceptos_iniciados`, `conceptos_completados`, y por cada uno `c1_impresion`, `c1_posicion`, `c1_click`, `c1_inicios`, `c1_uso`, `c1_encuesta`, `c1_tiempo_s`, `c1_origen`… |
| Misiones | `m1_resultado`, `m1_s`, `m1_camino`… · `mision_en_curso` |
| Segmento | `rol_declarado` (además de las globales) |

Sirve para filtrar rebotes y bots, y para cruzar por rol lo que pasó antes de la pregunta (por ejemplo, los clics en la portada).

## Eventos propios de PostHog que quedan prendidos

`$pageleave`, `$opt_in`, los datos de mapas de calor (`capture_heatmaps`) y las grabaciones (según `REPLAY_SAMPLE` y la configuración del proyecto). Autocapture está apagado.
