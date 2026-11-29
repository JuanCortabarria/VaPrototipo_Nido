/*
 * Nido · configuración de analytics (PostHog)
 *
 * Dónde va la key:
 *   1. Creá una cuenta y un proyecto en PostHog Cloud (https://posthog.com, plan gratuito, sin tarjeta).
 *      Elegí la región al crear la cuenta: US (us.posthog.com) o EU (eu.posthog.com).
 *   2. Copiá la «Project API key» (empieza con phc_) desde Settings → Project → General.
 *      Es una key pública: está pensada para ir en el navegador y solo sirve para mandar eventos.
 *   3. Pegala en POSTHOG_KEY y poné en POSTHOG_HOST el host de tu región:
 *        US → https://us.i.posthog.com
 *        EU → https://eu.i.posthog.com
 *   4. Si elegiste EU, cambiá también los tres destinos del proxy en vercel.json (us → eu).
 *
 * Mientras POSTHOG_KEY tenga el texto de ejemplo, no se manda nada a ningún lado.
 */
window.NIDO_ANALYTICS_CONFIG = (function () {
  var POSTHOG_KEY = 'phc_AS8P5xhTXBWMdHKHksz3GndrwXBjWvz9EoUBVeZCufhP';
  var POSTHOG_HOST = 'https://us.i.posthog.com';

  // Versión del prototipo: cambiala cada vez que publiques un cambio visible, para separar los datos de cada versión.
  var VERSION_PROTOTIPO = '2026-11-29b';

  // Proxy propio (vercel.json reenvía /nx/* a PostHog). Evita que los bloqueadores de anuncios corten los datos.
  // Solo se usa en el sitio publicado: en localhost se habla directo con PostHog.
  var PROXY_PATH = '/nx';

  // Porcentaje de sesiones grabadas (0 a 1). El plan gratuito incluye 5.000 grabaciones por mes:
  // si te acercás al límite, bajalo (por ejemplo a 0.3). PostHog también tiene su propio muestreo en Replay → Settings.
  var REPLAY_SAMPLE = 1;

  // Mapas de calor de PostHog (barra de herramientas): clics y scroll por pantalla.
  var HEATMAPS = true;

  // Dominios de producción. Cualquier otro dominio de Vercel queda marcado como entorno «preview».
  var PROD_HOSTS = ['nido-prototipo-iphone.vercel.app'];

  var q = {};
  try { new URLSearchParams(location.search).forEach(function (v, k) { q[k] = v; }); } catch (_) {}
  var host = location.hostname || '';
  var isLocal = location.protocol === 'file:' || host === 'localhost' || host === '127.0.0.1' || host === '[::1]' || /\.local$/.test(host);
  var keyOk = /^phc_/.test(POSTHOG_KEY) && POSTHOG_KEY !== 'phc_PEGAR_TU_KEY_ACA';

  return {
    POSTHOG_KEY: POSTHOG_KEY,
    POSTHOG_HOST: POSTHOG_HOST,
    UI_HOST: POSTHOG_HOST.indexOf('eu.') >= 0 ? 'https://eu.posthog.com' : 'https://us.posthog.com',
    API_HOST: isLocal ? POSTHOG_HOST : PROXY_PATH,
    KEY_OK: keyOk,
    // ENABLED: falso en localhost, salvo con ?analytics=1.
    ENABLED: !isLocal || q.analytics === '1',
    // DEBUG: con ?debug=1 cada evento se loguea en la consola y se guarda en window.__nidoEvents.
    DEBUG: q.debug === '1',
    ENTORNO: isLocal ? 'local' : (PROD_HOSTS.indexOf(host) >= 0 ? 'produccion' : 'preview'),
    VERSION_PROTOTIPO: VERSION_PROTOTIPO,
    REPLAY_SAMPLE: REPLAY_SAMPLE,
    HEATMAPS: HEATMAPS,
    PARAMS: q
  };
})();
