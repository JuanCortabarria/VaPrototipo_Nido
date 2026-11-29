# Nido · prototipo

> Que nadie en casa se olvide del próximo paso de salud: qué hay que hacer, para quién, cuándo y quién lo hace.

Prototipo navegable de **Nido**, una app que organiza las indicaciones, estudios, recetas y tomas de medicación de una familia. Complementa al prestador de salud: los documentos los sube la familia y la IA solo ordena y propone tareas. No interpreta resultados ni recomienda tratamientos.

**Demo con datos ficticios · Proyecto final ORT Uruguay**

**Demo en vivo:** `https://<tu-proyecto>.vercel.app` *(completar después del primer deploy)*

---

## Cómo probarlo

1. Abrí la demo. La portada muestra los perfiles, los recorridos y los conceptos.
2. Tocá un **recorrido** (R1–R5) o un **concepto** (C1–C4). La app abre en el punto de partida y arriba aparece una pista con los pasos.
3. Usá **«ver como»** (arriba de la app) para cambiar entre Sofía, Antonio, Rosa y Lucía y ver qué le muestra la app a cada una.
4. **Reiniciar** vuelve todo al estado inicial. Recargar la página hace lo mismo.

En escritorio, la app se ve dentro de un marco de iPhone. En el celular (pantallas de hasta 520 px de ancho) ocupa toda la pantalla, como una app real.

### Perfiles

| Perfil | Qué ve |
|---|---|
| **Sofía** · organizadora, mamá | Todo. Lo de los demás, solo en la medida en que se lo permitieron. |
| **Antonio** · papá de Sofía, 79 años | Vista simple, con letra grande y una sola acción por tarjeta. |
| **Rosa** · cuidadora de Antonio | La agenda de Antonio y el registro de tomas. No ve la información de salud. |
| **Lucía** · hija, 16 años | Solo lo suyo. |

También aparecen Fernando (pareja de Sofía) y Mateo (hijo, 8 años, lo gestiona Sofía).

### Recorridos

| # | Recorrido | Pasos |
|---|---|---|
| **R1** | Sofía revisa su día | Tocá la tarjeta «Para Antonio · Tomar Losartán» → **Tomada** → **Deshacer**. Queda en el historial de Antonio. |
| **R2** | De la indicación a las tomas | **＋** → Sacar foto → Leer la indicación → Revisá lo que encontramos → Crear plan → Reponer. |
| **R3** | «No puedo» y reasignación | En el aviso de las 15:30 tocá **No puedo** → elegí el motivo → Pedirle a Fernando. Después abrí la tarjeta de Lucía. |
| **R4** | Permisos y representante | Personas → Antonio → Quién ve su información. Cambiá un permiso de Rosa y después tocá «Rosa» en «ver como». |
| **R5** | Preparar una consulta | Consulta de Antonio · Hoy 10:30 → en «Antes de ir» falta un estudio: adjuntalo → compartí el resumen de medicación. |

### Conceptos

Muestran la idea. No hay ningún servicio real detrás.

| # | Concepto | Qué muestra |
|---|---|---|
| **C1** | Comprar medicamentos | Precio de referencia de la misma presentación, farmacias cercanas en un mapa y el pedido a la elegida. Se entra desde «Reponer y comparar precios» o desde una alerta de poco stock. |
| **C2** | Ubicación en tiempo real | Antonio elige con quién comparte dónde está (Rosa solo en su horario) y lo puede pausar o detener. |
| **C3** | WhatsApp con formulario | Rosa registra la toma con un formulario dentro de WhatsApp (WhatsApp Flows): un envío en lugar de cuatro mensajes. |
| **C4** | Dispositivos de salud | La presión de Antonio desde un tensiómetro conectado, con la hora de la toma de Losartán. Se puede conectar otro dispositivo y elegir qué comparte. |

### Alertas

- La barra inferior tiene **Alertas** con un número: cuenta solo lo que necesita que hagas algo (poco stock, una receta o un carné por vencer, una reasignación sin respuesta, un pedido de ayuda de Antonio).
- Cada alerta dice para quién es, tiene su acción directa y se puede descartar (con «Deshacer»). Abajo quedan las **Novedades**: lo que registraron otros.
- En **Hoy**, si hay algo pendiente, aparece una franja «N cosas requieren atención» que lleva a Alertas.
- El **＋** para agregar está arriba a la derecha en Hoy, Calendario y Personas.

### Acceso rápido a la medicación

- En **Hoy**, la tarjeta «Medicación de Antonio» muestra las tomas del día y avisa si queda poco stock. Con un toque abre Medicación.
- En el **detalle de cada toma**, el botón «Ver en Medicación» lleva directo al medicamento: stock, receta y reposición.
- Las dos respetan los permisos: Sofía y Rosa las ven; Lucía no.

### Sistema visual

El botón **«Sistema visual y notificaciones»** de la portada muestra los colores por persona, los tipos de actividad, las tarjetas, los botones, los estados y los avisos en la pantalla bloqueada.

La paleta es cálida: fondo crema (`#F3F0EA`) con tarjetas blancas, un solo acento terracota (`#B5482A`) para lo que se puede tocar, y color para las personas y para lo urgente (rojo `#A8321A`, ámbar para atención). El 28/11 se probó una base blanca con tinta azul noche y el 29/11 se volvió a esta paleta. Títulos y números grandes en SF Pro Rounded; texto en SF Pro, con cuerpo de 17 px y nada por debajo de 13 px.

---

## Estructura del repo

```
nido-prototipo/
├── index.html          # Portada + app + sistema visual: plantilla y lógica (clase Component)
├── support.js          # Runtime: interpreta la plantilla de index.html y la dibuja con React
├── analytics.config.js # Analytics: key de PostHog, región y opciones (ver «Analytics»)
├── analytics.js        # Analytics: track(), carga de PostHog, clics automáticos y opt-out
├── insights.js         # Analytics: pantallas, recorridos, conceptos, encuestas y misiones de Nido
├── vendor/
│   ├── react.production.min.js       # React 18.3.1 (UMD)
│   ├── react-dom.production.min.js   # ReactDOM 18.3.1 (UMD)
│   └── phosphor/                     # Íconos Phosphor 2.1.2 (regular y fill) con sus fuentes
├── vercel.json         # URLs limpias, caché larga para vendor/ y proxy /nx de PostHog
├── .gitignore
└── README.md
```

El sitio es **100 % estático**: no tiene backend, build, dependencias que instalar ni base de datos. Los datos de la demo viven en el navegador y no se guardan. Lo único que sale del navegador son métricas anónimas de uso (ver [Analytics](#analytics)).

### Cómo funciona por dentro

- `index.html` tiene la plantilla dentro de `<x-dc>`, con valores `{{ ... }}`, condiciones `<sc-if>` y listas `<sc-for>`. Cada pantalla está marcada con `data-screen-label` (Hoy, Calendario, Personas, Medicación, etc.).
- La lógica está en la clase `Component`, en el `<script>` del final de `index.html`. Guarda el estado de la demo (`state`), lo cambia con `setState()` y arma los valores de cada pantalla en `renderVals()`.
- `support.js` lee la plantilla, la convierte en elementos de React y vuelve a dibujar la pantalla cada vez que cambia el estado.

Para cambiar textos o pantallas, editá `index.html`. `support.js` no hace falta tocarlo.

---

## Probarlo en local

No abras `index.html` con doble clic: los navegadores bloquean parte de los archivos cuando se abren desde `file://`. Levantá un servidor estático en la carpeta del repo:

```bash
npx serve .
# o
python3 -m http.server 8080
```

Abrí `http://localhost:3000` (o `http://localhost:8080`).

---

## Analytics

El prototipo mide de forma anónima cómo se usa, con **PostHog Cloud** (plan gratuito: 1 M de eventos, 5.000 grabaciones y 1.500 respuestas de encuestas por mes, sin tarjeta). Qué se mide y por qué: [`docs/insights/`](../docs/insights/).

### Activarlo

1. Creá una cuenta en [posthog.com](https://posthog.com) y elegí la región (US o EU).
2. Copiá la *Project API key* (empieza con `phc_`) desde **Settings → Project → General**. Es pública: puede ir en el navegador.
3. Pegala en `analytics.config.js`, en `POSTHOG_KEY`. Si tu proyecto es EU, cambiá `POSTHOG_HOST` a `https://eu.i.posthog.com` y, en `vercel.json`, los tres destinos de `/nx` de `us` a `eu`.
4. Hacé el deploy. Los eventos pasan por `/nx` (un proxy de Vercel hacia PostHog), así los bloqueadores de anuncios no cortan los datos.
5. En PostHog: prendé *Session replay*, *Discard client IP data* y el filtro de tráfico interno. En el proyecto actual ya está hecho, junto con el dashboard «Nido · Insights»: ver [`03-playbook-analisis.md`](../docs/insights/03-playbook-analisis.md#0--configuración-del-proyecto-ya-hecha-el-18112026).

Mientras `POSTHOG_KEY` tenga el texto de ejemplo, no se manda nada.

### Parámetros de la URL

| Parámetro | Qué hace |
|---|---|
| `?debug=1` | Loguea cada evento en la consola (`[nido] …`) y lo guarda en `window.__nidoEvents` |
| `?analytics=1` | Activa el envío también en `localhost` (por defecto, en local no se manda nada) |
| `?src=whatsapp&utm_campaign=tanda1` | Canal y tanda de difusión ([`02-difusion.md`](../docs/insights/02-difusion.md)) |
| `?mision=1` | Entra directo al modo misión |
| `?interno=1` · `?interno=0` | Marca o desmarca este navegador como del equipo, para filtrarlo |

### Privacidad (Ley 18.331)

- No se recolectan datos personales: ni lo que se escribe en los campos, ni el texto libre del Asistente, ni la IP (con *Discard client IP data*). La única excepción es el comentario opcional de la encuesta, al que se le borran emails y números de teléfono.
- No se usan cookies: PostHog guarda un identificador anónimo en `localStorage`.
- La portada lo avisa en una línea, con el enlace **«No quiero participar»**. Se recuerda en ese navegador, corta todo envío y apaga la grabación. Desde ahí mismo se puede volver a participar.
- Las grabaciones enmascaran todos los campos de texto.

### Qué cambia a la vista

Solo esto: la línea de privacidad y el botón «Probá encontrar cosas sin ayuda» en la portada, el orden de los conceptos (se sortea en cada sesión), la pregunta «¿Cuál se parece más a vos?» al entrar por primera vez, la encuesta «¿Esto te serviría en tu familia?» al salir de un concepto y la consigna del modo misión. El resto del diseño quedó igual píxel por píxel ([capturas](../evidencia/analytics-2026-11-18/)).

### Cómo está armado

- `analytics.js` tiene la única función para medir, `NidoAnalytics.track(nombre, props)`. Si PostHog no carga, sigue funcionando sin errores.
- `support.js` solo expone un gancho genérico (`window.__dcInstrument`) que envuelve los handlers. Con él, `analytics.js` mide los clics sin tocar la plantilla.
- `insights.js` sigue el estado de `Component` para las pantallas, los recorridos, los conceptos y las misiones. Si no carga, el prototipo funciona como antes.
- Los eventos de negocio son una línea `this.ev(...)` en cada acción de `Component`.

### Tests

Están en [`tests/`](../tests/), fuera de la carpeta que publica Vercel. Usan Playwright con el WebKit de un iPhone y con Google Chrome de escritorio:

```bash
cd tests
npm install            # sin descargar navegadores: PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 npm install
npx playwright test    # 60 tests: recorridos, conceptos, encuesta, rol, misiones, navegación y PostHog bloqueado
```

Si hace falta un navegador: `npx playwright install webkit` (Chrome tiene que estar instalado). Las capturas antes/después se generan con `visual.spec.js`; los pasos están al principio del archivo.

---

## Subirlo a GitHub

```bash
cd nido-prototipo
git init
git add .
git commit -m "Prototipo de Nido"
git branch -M main
git remote add origin https://github.com/<tu-usuario>/nido-prototipo.git
git push -u origin main
```

---

## Deploy en Vercel

### Desde la web (recomendado)

1. Entrá a <https://vercel.com/new> e importá el repo `nido-prototipo`.
2. **Framework Preset**: `Other`.
3. Dejá vacíos **Build Command**, **Output Directory** e **Install Command**.
4. Tocá **Deploy**.

Cada `git push` a `main` vuelve a publicar el sitio, y cada Pull Request genera su propia URL de preview, útil para mostrar un cambio antes de mergearlo.

### Desde la terminal

```bash
npm i -g vercel
vercel          # primer deploy (preview)
vercel --prod   # producción
```

### Checklist después del deploy

- [ ] La portada muestra los 4 perfiles, los 5 recorridos y los 4 conceptos (sin `{{ }}` a la vista).
- [ ] Se ven los íconos (si aparecen cuadraditos vacíos, falta `vendor/phosphor/`).
- [ ] «Entrar a la app» abre Hoy como Sofía, con la tarjeta «Medicación de Antonio».
- [ ] R1 a R5 y C1 a C4 abren en su punto de partida.
- [ ] «Ver como» cambia entre Sofía, Antonio, Rosa y Lucía.
- [ ] Desde el celular, la app ocupa toda la pantalla.
- [ ] Con `?debug=1`, la consola muestra los eventos `[nido]` y en PostHog → Activity llegan con `entorno = produccion`.

Si la página queda en blanco o se ven las `{{ }}`, abrí la consola del navegador (F12): casi siempre es un 404 de `support.js` o de un archivo de `vendor/`. Revisá que las rutas y las mayúsculas coincidan, porque Vercel distingue mayúsculas de minúsculas.

---

## Para la presentación

- Empezá por la **portada**: explica el problema, los perfiles y los recorridos sin que tengas que contarlo.
- Orden sugerido: **R1 → R2 → R3 → R4 → R5**, y al final un concepto (C1 o C3 suelen ser los más llamativos).
- Para mostrar los permisos, alterná **«ver como»** entre Sofía, Rosa y Lucía en la misma pantalla.
- Si algo queda en un estado raro, tocá **Reiniciar** o recargá la página.

---

## Notas

- Todos los datos son ficticios. No se envía nada a ninguna farmacia, prestador ni WhatsApp.
- Librerías de terceros incluidas en `vendor/`: [React](https://react.dev) (MIT) y [Phosphor Icons](https://phosphoricons.com) (MIT).
