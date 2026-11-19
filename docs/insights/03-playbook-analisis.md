# 03 · Playbook: cómo leer los resultados en PostHog

Para cada pregunta de [00-analisis](00-analisis.md#2-preguntas-de-investigación-priorizadas): qué insight crear, con qué evento, filtros y desgloses, y qué mirar. Al final, los criterios de decisión y el armado del dashboard «Nido · Insights».

> **Los resultados son direccionales.** La muestra se autoselecciona (llega quien recibe el link y tiene ganas de tocar). Sirven para decidir qué probar después, no para afirmar qué piensa la población.

## 0 · Una sola vez, en el proyecto de PostHog

1. **Settings → Project → IP data capture:** activá *Discard client IP data*. No necesitamos la IP para nada.
2. **Replay → Settings:** activá la grabación. En el grupo «Record all sessions», poné *Minimum duration* en 5 s, así no se gastan grabaciones en rebotes. Si te acercás a las 5.000 grabaciones del mes, bajá el *Sample rate* acá o `REPLAY_SAMPLE` en `analytics.config.js`.
3. **Settings → Heatmaps:** activalo si querés usar los mapas de calor de la barra de herramientas.
4. **Data management → Path cleaning rules:** agregá la regla regex `.*#/` con alias `/`. Así los caminos muestran `/app/hoy` en vez de la URL completa con `?src=…`.
5. **Filtro base para todo:** creá en *Data management → Filters* (o guardá como filtro de prueba) estas dos condiciones y aplicalas en cada insight:
   - `entorno` = `produccion`
   - `interno` ≠ `true`

**Sesión válida** (para sacar rebotes y bots): la que tiene un `sesion_resumen` con `duracion_activa_s` ≥ 15 **o** `clics` ≥ 3. En las consultas SQL está como subconsulta; en los insights de la interfaz, sumá ese filtro con una cohorte o mirá la diferencia con y sin él.

En SQL (*Product analytics → New insight → SQL*) usamos siempre esta condición base. Reemplazá `<BASE>` por:

```sql
timestamp > now() - INTERVAL 60 DAY
AND properties.entorno = 'produccion'
AND toString(properties.interno) != 'true'
```

Las propiedades booleanas se comparan como texto (`toString(...) = 'true'`) para no depender del tipo que PostHog les asigne. **Las consultas SQL no se probaron contra un proyecto real** (no había key): si alguna falla, el editor marca la línea, y casi siempre se resuelve con un ajuste de tipo (`toString`, `toFloat`).

## P1 · Ranking de conceptos

### a) Panorama por concepto (SQL)

```sql
SELECT
  properties.concepto AS concepto,
  uniqIf($session_id, event = 'concepto_impresion') AS vieron,
  uniqIf($session_id, event = 'concepto_click') AS tocaron,
  round(uniqIf($session_id, event = 'concepto_click') / nullIf(uniqIf($session_id, event = 'concepto_impresion'), 0), 3) AS ctr_portada,
  uniqIf($session_id, event = 'concepto_iniciado') AS entraron,
  uniqIf($session_id, event = 'concepto_iniciado' AND properties.origen = 'app') AS entraron_solos,
  uniqIf($session_id, event = 'concepto_completado') AS usaron,
  round(uniqIf($session_id, event = 'concepto_completado') / nullIf(uniqIf($session_id, event = 'concepto_iniciado'), 0), 3) AS tasa_uso,
  countIf(event = 'concepto_encuesta') AS respuestas,
  round(countIf(event = 'concepto_encuesta' AND properties.respuesta = 'si_mucho') / nullIf(countIf(event = 'concepto_encuesta'), 0), 3) AS si_mucho,
  round(countIf(event = 'concepto_encuesta' AND properties.respuesta = 'no') / nullIf(countIf(event = 'concepto_encuesta'), 0), 3) AS no
FROM events
WHERE event IN ('concepto_impresion', 'concepto_click', 'concepto_iniciado', 'concepto_completado', 'concepto_encuesta')
  AND <BASE>
GROUP BY concepto
ORDER BY concepto
```

**Qué mirar:** el que tiene CTR alto pero `tasa_uso` o `si_mucho` bajos es curiosidad. `entraron_solos` (llegaron desde la app, sin la portada) es la señal de interés más fuerte, pero chica: no la uses sola.

### b) CTR corregido por posición (SQL)

El orden de las tarjetas se sortea por sesión. El CTR corregido es el promedio del CTR de cada concepto en cada posición, así ninguno gana por haber caído más veces arriba.

```sql
SELECT concepto, round(avg(ctr), 3) AS ctr_corregido, min(vieron) AS n_minimo_por_posicion
FROM (
  SELECT
    properties.concepto AS concepto,
    properties.posicion AS posicion,
    uniqIf($session_id, event = 'concepto_impresion') AS vieron,
    uniqIf($session_id, event = 'concepto_click') / nullIf(uniqIf($session_id, event = 'concepto_impresion'), 0) AS ctr
  FROM events
  WHERE event IN ('concepto_impresion', 'concepto_click') AND <BASE>
  GROUP BY concepto, posicion
)
GROUP BY concepto
ORDER BY ctr_corregido DESC
```

Para ver **cuánto pesa la posición**, sacá `concepto` del `GROUP BY` interno y agrupá solo por `posicion`. Si la posición 1 duplica a la 4, el sesgo es fuerte y el CTR sin corregir no sirve.

### c) Valor declarado por rol (SQL)

```sql
SELECT
  properties.concepto AS concepto,
  coalesce(toString(properties.rol_declarado), 'sin_dato') AS rol,
  count() AS respuestas,
  round(countIf(properties.respuesta = 'si_mucho') / count(), 3) AS si_mucho,
  round(countIf(properties.respuesta = 'puede_ser') / count(), 3) AS puede_ser,
  round(countIf(properties.respuesta = 'no') / count(), 3) AS no,
  round(countIf(toString(properties.completo_concepto) = 'true') / count(), 3) AS habian_usado
FROM events
WHERE event = 'concepto_encuesta' AND <BASE>
GROUP BY concepto, rol
ORDER BY concepto, rol
```

La encuesta siempre llega después de la pregunta de rol, así que el rol ya viene en el evento. Para el **CTR de la portada por rol** hay que cruzar con la sesión, porque en la primera visita la portada se ve antes de la pregunta:

```sql
SELECT
  e.properties.concepto AS concepto,
  coalesce(r.rol, 'sin_dato') AS rol,
  uniqIf(e.$session_id, e.event = 'concepto_impresion') AS vieron,
  uniqIf(e.$session_id, e.event = 'concepto_click') AS tocaron,
  round(uniqIf(e.$session_id, e.event = 'concepto_click') / nullIf(uniqIf(e.$session_id, e.event = 'concepto_impresion'), 0), 3) AS ctr
FROM events e
LEFT JOIN (
  SELECT $session_id AS sid, argMax(toString(properties.rol_declarado), timestamp) AS rol
  FROM events
  WHERE event = 'sesion_resumen' AND timestamp > now() - INTERVAL 60 DAY
  GROUP BY sid
) r ON e.$session_id = r.sid
WHERE e.event IN ('concepto_impresion', 'concepto_click')
  AND e.timestamp > now() - INTERVAL 60 DAY
  AND e.properties.entorno = 'produccion'
  AND toString(e.properties.interno) != 'true'
GROUP BY concepto, rol
ORDER BY concepto, rol
```

### d) En la interfaz (sin SQL)

- **Trends** · `concepto_encuesta` · Total count · desglose `concepto` y `respuesta` · gráfico de barras apiladas. Filtro opcional `rol_declarado` en `organizo`, `cuido`.
- **Funnel** por concepto · `concepto_iniciado` → `concepto_completado` → `concepto_encuesta` · filtro `concepto = C1` (uno por concepto) · desglose `origen`.
- **Trends** · `concepto_salida` · *Property value · median* de `tiempo_s` · desglose `concepto`. Es el tiempo adentro.
- Comentarios: **Activity → Events** · `concepto_encuesta_comentario` · columnas `concepto`, `respuesta`, `comentario`. Leelos todos: son pocos y valen mucho.

## P2 · Funnel por recorrido

**Funnel** (uno por recorrido), con *Conversion window* de 30 minutos y *Step order: sequential*:

| Paso | Evento | Filtro |
|---|---|---|
| 1 | `recorrido_iniciado` | `recorrido = R2` |
| 2…n | `recorrido_paso` | `recorrido = R2` y `paso = opcion_foto` (después `foto`, `revision`, `plan`, `plan_creado`, `reponer`) |
| último | `recorrido_completado` | `recorrido = R2` |

Los pasos de cada recorrido están en [01-tracking-plan](01-tracking-plan.md#recorridos). **Desglose: `viewport`.** En el celular no se ve la pista con los pasos, así que una caída mayor en `mobile` es esperable y no es un problema del diseño de la app.

**Qué mirar:** el paso con mayor caída. Abrí *View recordings* en ese paso del funnel para ver qué hicieron en lugar de seguir.

Complementos:
- **Trends** · `recorrido_desvio` · desglose `recorrido` y `a`: adónde se van.
- **Trends** · `recorrido_abandonado` · desglose `recorrido` y `ultimo_paso`.
- **Trends** · `recorrido_completado` · *median* de `tiempo_s` y de `clics` · desglose `recorrido`.

## P3 · Barra de abajo y ＋

- **Trends** · `nav` · filtro `via = tab-bar` · desglose `to` · *Unique sessions*. Cuántas sesiones usan cada pestaña.
- **Trends** · `nav` · filtro `to = hoja:plus` · *Unique sessions*: cuántos abren el ＋. Comparalo con las sesiones que entraron a la app (`entrada_app`).
- **Trends** · `plus_opcion` · desglose `opcion` · gráfico de torta.
- **Trends** · `pregunta_asistente` · desglose `tipo` y `respuesta`. Si muchas libres caen en `fb` (no entendió), la gente espera otra cosa del Asistente.

## P4 · Exploración libre: las 10 secuencias más comunes

**Paths** · *Page views* · *Starting at* `/app/hoy` (con la regla de limpieza del paso 0) · filtro `modo = libre` · 6 pasos.

O en SQL, las secuencias exactas de las primeras 6 pantallas:

```sql
SELECT camino, count() AS sesiones
FROM (
  SELECT
    $session_id AS sid,
    arrayStringConcat(arraySlice(arraySort((p, t) -> t, groupArray(toString(properties.pantalla)), groupArray(timestamp)), 1, 6), ' → ') AS camino
  FROM events
  WHERE event = '$pageview' AND properties.page = 'app' AND properties.modo = 'libre' AND <BASE>
  GROUP BY sid
)
GROUP BY camino
ORDER BY sesiones DESC
LIMIT 10
```

**Qué mirar:** qué pantallas aparecen en las primeras 3 posiciones y cuáles nunca. Una pantalla que nadie visita en modo libre no se descubre.

## P5 · Descubribilidad

- **Trends** · `card_action` · filtro `accion = completar` · desglose `via`. ¿Qué parte se completa deslizando?
- **Trends** · `card_swipe` · desglose `resultado`. Muchos `cancelado` = lo intentan pero no les sale.
- **Trends** · `viewer_cambiado` · filtro `donde = barra_demo` · *Unique sessions*, contra `entrada_app`. ¿Cuántos usan «Ver como»?
- En `sesion_resumen`: `ver_como_usado`, `swipes`, `completar_swipe`, `completar_boton`, `completar_detalle`.

## P6 · Hallabilidad de Medicación

```sql
SELECT
  properties.camino AS camino,
  count() AS sesiones,
  round(median(toFloat(properties.segundos_desde_entrada)), 1) AS mediana_s,
  round(median(toFloat(properties.clics_desde_entrada)), 1) AS mediana_clics
FROM events
WHERE event = 'medicacion_alcanzada' AND properties.modo = 'libre' AND <BASE>
GROUP BY camino
ORDER BY sesiones DESC
```

En la interfaz: **Trends** · `medicacion_alcanzada` · desglose `camino` · torta; y otro con *median* de `segundos_desde_entrada`. Para la proporción que **nunca** llega: **Funnel** `entrada_app` → `medicacion_alcanzada`, filtro `modo = libre`.

Con misiones (prueba más limpia, sin guía):

```sql
SELECT
  properties.mision AS mision,
  countIf(event = 'mision_iniciada') AS iniciadas,
  countIf(event = 'mision_completada') AS completadas,
  countIf(event = 'mision_abandonada' AND properties.motivo = 'no_lo_encuentro') AS no_lo_encuentro,
  round(countIf(event = 'mision_completada') / nullIf(countIf(event = 'mision_iniciada'), 0), 3) AS exito,
  round(medianIf(toFloat(properties.tiempo_s), event = 'mision_completada'), 1) AS mediana_s
FROM events
WHERE event IN ('mision_iniciada', 'mision_completada', 'mision_abandonada') AND <BASE>
GROUP BY mision
ORDER BY mision
```

Y **Trends** · `mision_completada` · desglose `mision` y `camino`. Como el orden se sortea, compará el éxito por `n_orden`: si la cuarta misión siempre sale mejor, la gente aprende con las anteriores.

## P7 · Perfil y canal

Repetí cualquier insight con desglose `rol_declarado`, `src` o `viewer`. Para ver qué trae cada canal:

```sql
SELECT
  toString(properties.src) AS canal,
  count() AS sesiones,
  round(avg(toString(properties.entro_app) = 'true'), 3) AS entraron,
  round(median(toFloat(properties.duracion_activa_s)), 0) AS mediana_activa_s,
  round(avg(toString(properties.rol_declarado) IN ('organizo', 'cuido')), 3) AS publico_objetivo
FROM events
WHERE event = 'sesion_resumen' AND toString(properties.final) = 'true' AND <BASE>
GROUP BY canal
ORDER BY sesiones DESC
```

(Usa solo el resumen final de cada sesión. En el celular a veces el `pagehide` no llega; si faltan muchas, sacá la condición `final` y quedate con el `seq` más alto por `$session_id`.)

## P8 · Lo inesperado: top de clics y de clics muertos por pantalla

```sql
SELECT
  properties.screen_label AS pantalla,
  properties.el_id AS elemento,
  count() AS clics,
  uniq($session_id) AS sesiones
FROM events
WHERE event = 'ui_click' AND <BASE>
GROUP BY pantalla, elemento
ORDER BY pantalla, sesiones DESC
LIMIT 10 BY pantalla
```

Para los clics muertos, cambiá `ui_click` por `dead_click` y sumá `AND properties.tipo != 'fondo'`. Un texto con muchos clics muertos es algo que la gente espera poder tocar.

En la interfaz: **Trends** · `ui_click` · desglose `el_id` · filtro `screen_label = Hoy` · tabla. Igual con `dead_click` y `rage_click`.

Mapas de calor: con la barra de herramientas de PostHog (*Toolbar*) abierta sobre el sitio publicado, cada pantalla tiene su propia URL (`#/app/meds`). Filtrá por ancho de pantalla, porque en escritorio el teléfono está escalado.

## Grabaciones a mirar (las 10 más reveladoras)

En **Replay**, filtrá por estos eventos (*Filter → Events*) y ordená por duración o actividad:

| # | Filtro | Para ver |
|---|---|---|
| 1 | `sesion_resumen` con `clics_muertos` ≥ 5 | Qué esperaban poder tocar |
| 2 | `rage_click` | Frustración |
| 3 | `mision_abandonada` con `motivo = no_lo_encuentro` | Por dónde buscaron |
| 4 | `concepto_encuesta` con `respuesta = no` y `completo_concepto = true` | Lo usaron y no les sirvió: ¿por qué? |
| 5 | `concepto_encuesta` con `respuesta = si_mucho` y `rol_declarado` en `cuido`, `organizo` | El público objetivo entusiasmado |
| 6 | `concepto_encuesta_comentario` con `largo` > 60 | Comentario largo: ver qué hicieron antes |
| 7 | `recorrido_abandonado` con `recorrido = R2` | El recorrido más largo |
| 8 | `recorrido_desvio` con `viewport = mobile` | Sin pista, ¿qué hicieron? |
| 9 | `sesion_resumen` con `pantallas_unicas` ≥ 8 y `recorridos_iniciados` vacío | Exploradores libres |
| 10 | `concepto_iniciado` con `origen = app` | Encontraron un concepto solos |

## Criterios de decisión

Valores iniciales: hay que calibrarlos con los primeros datos.

Un concepto **vale la pena** si cumple los tres:

1. n ≥ 30 respuestas a la encuesta.
2. *Sí, mucho* ≥ 40 % entre quienes declararon cuidar u organizar (`rol_declarado` en `cuido`, `organizo`).
3. Su tasa de uso real (`concepto_completado` / `concepto_iniciado`) supera la mediana de los cuatro conceptos.

Un concepto con **mucho clic y poco uso, o poco valor declarado, es curiosidad, no demanda.**

Con 30 respuestas, un 40 % tiene un margen de ±18 puntos (intervalo del 95 %: p ± 1,96·√(p(1−p)/n)). Dos conceptos con 45 % y 38 % y n = 30 cada uno **no son distintos**. Antes de declarar un ganador, mirá si los intervalos se superponen.

| n | Margen aproximado sobre un 40 % |
|---|---|
| 30 | ±18 pts |
| 60 | ±12 pts |
| 100 | ±10 pts |
| 200 | ±7 pts |

Otros umbrales para empezar:

| Señal | Umbral | Lectura |
|---|---|---|
| Paso de un recorrido que pierde > 30 % | Funnel P2 | Rediseñar ese paso en el producto |
| Completar por deslizamiento < 15 % de las completadas | P5 | El gesto no se descubre: el botón tiene que seguir visible |
| Misión con éxito < 60 % o mediana > 60 s | P6 | Problema de arquitectura de información |
| Clics muertos sobre el mismo texto en > 10 % de las sesiones que ven esa pantalla | P8 | Hacerlo tocable o cambiar el diseño |

## Dashboard «Nido · Insights»

Sin una *personal API key* no se puede crear por API, así que va a mano (unos 30 minutos). En **Dashboards → New dashboard → Blank**, nombre «Nido · Insights», y agregá estos insights. En cada uno aplicá el filtro base del paso 0.

| # | Insight | Tipo | Configuración |
|---|---|---|---|
| 1 | Sesiones y entrada a la app | Trends | `$pageview` *Unique sessions* + `entrada_app` *Unique sessions*, por día |
| 2 | Canales | Trends | `entrada_app` *Unique sessions*, desglose `src`, barras |
| 3 | Rol declarado | Trends | `rol_declarado` desglose `rol` + `rol_salteado`, torta |
| 4 | Panorama de conceptos | SQL | Consulta P1 a |
| 5 | CTR corregido por posición | SQL | Consulta P1 b |
| 6 | Valor declarado por rol | SQL | Consulta P1 c (primera) |
| 7 | Respuestas por concepto | Trends | `concepto_encuesta` desglose `concepto` y `respuesta`, barras apiladas |
| 8–12 | Funnel R1 … R5 | Funnel | Pasos de P2, desglose `viewport` |
| 13 | Pestañas usadas | Trends | `nav` con `via = tab-bar`, desglose `to` |
| 14 | Opciones del ＋ | Trends | `plus_opcion` desglose `opcion`, torta |
| 15 | Caminos en modo libre | Paths | P4 |
| 16 | Medicación: camino y tiempo | SQL | Consulta P6 |
| 17 | Misiones | SQL | Consulta de misiones (P6) |
| 18 | Deslizar vs. botón | Trends | `card_action` con `accion = completar`, desglose `via` |
| 19 | Top de clics muertos | SQL | Consulta P8 con `dead_click` |
| 20 | Calidad de las sesiones | Trends | `sesion_resumen` con `final = true`, *median* de `duracion_activa_s`, y `rebote = true` *Unique sessions* |

Si después me pasás una *personal API key* (Settings → Personal API keys, con permiso de escritura en insights y dashboards), lo armo por API y dejo el script en `scripts/`.
