/*
 * Nido · analytics
 *
 * Única puerta para medir: NidoAnalytics.track(nombre, props).
 * Ningún otro archivo habla con PostHog. Si PostHog no carga (bloqueador, red, sin key),
 * track() sigue funcionando sin errores y el prototipo no se entera.
 *
 * Qué hace este archivo:
 *   - Carga PostHog con el snippet oficial, solo si corresponde (ver analytics.config.js).
 *   - Agrega a cada evento las propiedades globales: las fijas (src, utm_*, sesion_n, entorno…)
 *     y las de contexto que manda insights.js (viewer, screen, tour_activo, modo…).
 *   - Mide clics de forma automática con el gancho de support.js (window.__dcInstrument):
 *     ui_click, ui_input (sin el texto), dead_click y rage_click.
 *   - Modo debug (?debug=1): loguea cada evento y lo guarda en window.__nidoEvents.
 *   - Opt-out: no participar se recuerda en este navegador y corta todo envío.
 *
 * Lo específico de Nido (pantallas, recorridos, conceptos, encuestas) está en insights.js.
 */
(function () {
  'use strict';

  var C = window.NIDO_ANALYTICS_CONFIG || {};
  var Q = C.PARAMS || {};
  var DEBUG = !!C.DEBUG;

  // ---------- Almacenamiento que nunca tira error (modo privado, bloqueos) ----------
  function store(kind) {
    return {
      get: function (k) { try { return window[kind].getItem(k); } catch (_) { return null; } },
      set: function (k, v) { try { window[kind].setItem(k, v); } catch (_) {} },
      del: function (k) { try { window[kind].removeItem(k); } catch (_) {} }
    };
  }
  var LS = store('localStorage'), SS = store('sessionStorage');
  function assign(t) { for (var i = 1; i < arguments.length; i++) { var s = arguments[i]; if (s) for (var k in s) if (Object.prototype.hasOwnProperty.call(s, k)) t[k] = s[k]; } return t; }
  function now() { return Date.now(); }

  // ---------- Marcas de este navegador ----------
  if (Q.interno === '1') LS.set('nido_interno', '1'); else if (Q.interno === '0') LS.del('nido_interno');
  var optedOut = LS.get('nido_optout') === '1';

  // Número de visita: una visita nueva si pasaron más de 30 minutos desde la última actividad.
  var visita = (function () {
    var v = { n: 0, t: 0 };
    try { v = JSON.parse(LS.get('nido_visitas') || '') || v; } catch (_) {}
    if (!v.n || now() - (v.t || 0) > 30 * 60 * 1000) v.n = (v.n || 0) + 1;
    v.t = now(); LS.set('nido_visitas', JSON.stringify(v));
    return v;
  })();
  var lastSeenWrite = now();
  function touchVisit() { if (now() - lastSeenWrite > 60000) { lastSeenWrite = now(); visita.t = lastSeenWrite; LS.set('nido_visitas', JSON.stringify(visita)); } }

  function clean(v, max) { return String(v || '').toLowerCase().replace(/[^a-z0-9_.-]+/g, '_').slice(0, max || 40); }
  var src = Q.src ? clean(Q.src) : 'directo';
  if (!LS.get('nido_src_inicial')) LS.set('nido_src_inicial', src);

  // Propiedades fijas de toda la visita.
  var STATIC = {
    src: src,
    src_inicial: LS.get('nido_src_inicial') || src,
    sesion_n: visita.n,
    entorno: C.ENTORNO || 'local',
    interno: LS.get('nido_interno') === '1',
    version_prototipo: C.VERSION_PROTOTIPO || null
  };
  ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].forEach(function (k) { if (Q[k]) STATIC[k] = clean(Q[k], 80); });

  // Propiedades de contexto: las actualiza insights.js con cada cambio de pantalla.
  var ctx = { viewport: (window.innerWidth || 0) <= 520 ? 'mobile' : 'desktop' };
  var subs = [], lastSwipeT = 0;

  if (DEBUG) window.__nidoEvents = window.__nidoEvents || [];

  // ---------- PostHog ----------
  var phStarted = false;
  function ph() { return phStarted && !optedOut && window.posthog && typeof window.posthog.capture === 'function' ? window.posthog : null; }

  function loadPostHog() {
    if (phStarted || optedOut || !C.ENABLED || !C.KEY_OK) return;
    phStarted = true;
    try {
      // Snippet oficial de PostHog (posthog.com/docs/libraries/js, noviembre 2026), sin modificar.
      !function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],Object.defineProperty(u,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e}}),Object.defineProperty(u.people,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(){return u.toString(1)+".people (stub)"}}),o="init capture register register_once register_for_session unregister unregister_for_session getFeatureFlag getFeatureFlagResult isFeatureEnabled reloadFeatureFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSessionId getSurveys getActiveMatchingSurveys renderSurvey canRenderSurvey getNextSurveyStep identify setPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException loadToolbar get_property getSessionProperty createPersonProfile opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing clear_opt_in_out_capturing debug".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);

      // Grabación: se decide una vez por pestaña, según REPLAY_SAMPLE.
      var rec = SS.get('nido_replay');
      if (rec !== '1' && rec !== '0') { rec = Math.random() < Number(C.REPLAY_SAMPLE == null ? 1 : C.REPLAY_SAMPLE) ? '1' : '0'; SS.set('nido_replay', rec); }

      window.posthog.init(C.POSTHOG_KEY, {
        api_host: C.API_HOST,
        ui_host: C.UI_HOST,
        defaults: '2026-08-30',
        persistence: 'localStorage',        // sin cookies
        person_profiles: 'identified_only', // nunca identificamos a nadie: solo hay perfil si responde la pregunta de rol
        autocapture: false,                 // los clics los mide ui_click (más preciso y sin duplicar)
        rageclick: false,                   // los mide rage_click
        capture_dead_clicks: false,         // los mide dead_click
        capture_pageview: false,            // las pantallas las manda insights.js como $pageview virtuales
        capture_pageleave: true,
        capture_heatmaps: !!C.HEATMAPS,
        disable_surveys: true,              // las encuestas son propias, con el estilo de Nido
        disable_session_recording: rec !== '1',
        session_recording: { maskAllInputs: true }
      });
      window.posthog.register(assign({}, STATIC, ctx));
    } catch (_) { /* si algo falla, el prototipo sigue igual */ }
  }

  // ---------- track: la única función para medir ----------
  function track(name, props, opts) {
    if (!name) return;
    var p = assign({}, STATIC, ctx, props || {});
    for (var k in p) if (p[k] === undefined) delete p[k];
    touchVisit();
    if (name === 'card_swipe') lastSwipeT = now();
    for (var i = 0; i < subs.length; i++) { try { subs[i](name, p); } catch (_) {} }
    if (optedOut) return;
    if (DEBUG) {
      try { window.__nidoEvents.push({ event: name, properties: p, t: now() }); console.log('[nido]', name, p); } catch (_) {}
    }
    var P = ph();
    if (P) { try { P.capture(name, p, opts); } catch (_) {} }
  }

  // Pantalla virtual: cambia solo el #hash (el prototipo no lee la URL) y manda $pageview.
  // $current_url va sin ?src=…&utm_… (ya viajan como propiedades): así los caminos de PostHog salen limpios
  // sin reglas de limpieza, que en el plan gratuito no están disponibles.
  function pageview(path, props) {
    var hash = '#/' + path;
    try { if (location.hash !== hash && window.history && history.replaceState) history.replaceState(history.state, '', location.pathname + location.search + hash); } catch (_) {}
    track('$pageview', assign({ $current_url: location.origin + location.pathname + hash, $pathname: '/' + path }, props || {}));
  }

  function setContext(patch) {
    var changed = false;
    for (var k in patch) if (ctx[k] !== patch[k]) { ctx[k] = patch[k]; changed = true; }
    var P = ph();
    if (changed && P) { try { P.register(patch); } catch (_) {} }
  }
  function register(props) { assign(STATIC, props); var P = ph(); if (P) { try { P.register(props); } catch (_) {} } }
  function setPerson(props) { var P = ph(); if (P) { try { P.setPersonProperties(props); } catch (_) {} } }

  function optOut() {
    var P = ph();
    if (P) { try { P.stopSessionRecording(); P.opt_out_capturing(); } catch (_) {} }
    optedOut = true; LS.set('nido_optout', '1');
  }
  function optIn() {
    optedOut = false; LS.del('nido_optout');
    if (phStarted && window.posthog) { try { window.posthog.opt_in_capturing(); } catch (_) {} }
    else loadPostHog();
  }

  // ---------- Captura automática de interacción ----------
  var NAMES = /\b(Sof[ií]a|Antonio|Rosa|Fernando|Luc[ií]a|Mateo)\b/g;
  var MESES = /\b\d{1,2}\s+(de\s+)?(ene|feb|mar|abr|may|jun|jul|ago|sep|set|oct|nov|dic)[a-z]*\b/gi;
  // Texto visible: innerText respeta los saltos entre bloques. Se saca la inicial del avatar («A Antonio» → «Antonio»).
  function text(el) { return String(el && (el.innerText || el.textContent) || '').replace(/\s+/g, ' ').trim().replace(/^([A-ZÁÉÍÓÚ]) (?=\1)/, ''); }
  function normalize(s) {
    return String(s || '').replace(NAMES, '{persona}').replace(MESES, '{fecha}').replace(/\b\d{1,2}[:.]\d{2}\b/g, '{hora}')
      .replace(/~?\d+([.,]\d+)?/g, '{n}').replace(/\s+/g, ' ').trim().slice(0, 50);
  }
  function persona(s) { var m = String(s || '').match(/\b(Sof[ií]a|Antonio|Rosa|Fernando|Luc[ií]a|Mateo)\b/); return m ? m[1].normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase() : undefined; }
  function attr(el, a) { var x = el && el.closest ? el.closest('[' + a + ']') : null; return x ? x.getAttribute(a) : null; }

  var ZONE_ID = { 'tab-bar': 'Barra', 'demo-bar': 'Demo', nav: 'Nav', toast: 'Toast', lock: 'Bloqueo', mision: 'Misión' };
  var TRACK_ROLE = { back: 'back', edge: 'edge-swipe', card: 'card', 'card-cta': 'primary-cta', 'med-card': 'card', aviso: 'notice',
    'sheet-close': 'sheet-close', 'sheet-overlay': 'sheet-close', recorrido: 'tour-card', concepto: 'concept-card', perfil: 'profile-card',
    'ver-como': 'viewer', entrar: 'primary-cta', plus: 'header-action', guia: 'demo', reiniciar: 'demo', 'ocultar-pasos': 'demo', mision: 'mission',
    sistema: 'secondary-cta', 'c4-punto': 'chart-point', 'c4-registro': 'list-row', 'no-participar': 'privacy', deshacer: 'toast' };

  function role(el, zone, t) {
    if (t && TRACK_ROLE[t]) return TRACK_ROLE[t];
    if (zone === 'tab-bar') return 'tab-bar';
    if (zone === 'demo-bar') return 'demo';
    if (zone === 'mision') return 'mission';
    if (el.getAttribute('role') === 'switch') return 'toggle';
    if (el.hasAttribute('aria-pressed')) return 'chip';
    var st = el.style || {}, bg = String(st.background || st.backgroundColor || '').replace(/\s/g, '').toLowerCase(), br = String(st.borderRadius || '');
    if (zone === 'sheet' && st.width === '100%' && st.textAlign === 'left') return 'sheet-option';
    if (/181,72,42|b5482a/.test(bg)) return 'primary-cta';
    if (/247,230,222|f7e6de|231,225,215|e7e1d7/.test(bg)) return 'secondary-cta';
    if (/^(2[2-4]|999)px/.test(br) || br === '50%') return 'chip';
    if (st.width === '100%' && st.textAlign === 'left') return 'list-row';
    if (zone === 'sheet') return 'sheet-option';
    if (!bg || bg === 'none' || bg === 'transparent') return 'text-button';
    return 'button';
  }

  function describe(el) {
    var zone = attr(el, 'data-zone');
    var t = el.getAttribute('data-track'), id = el.getAttribute('data-id');
    var sl = attr(el, 'data-screen-label');
    if (!sl || sl === 'iPhone') sl = ctx.screen_label || sl || 'Portada';
    var label = (el.getAttribute('aria-label') || text(el)).slice(0, 60);
    var prefix = zone === 'sheet' ? 'Hoja:' + (ctx.sheet || '') : (ZONE_ID[zone] || sl);
    // Los data-id fijos (a1, d1, C3, Rosa) quedan como están; los generados en el momento (n1731…) se normalizan.
    var elId = prefix + '>' + (t ? t + (id ? ':' + String(id).replace(/\d{5,}/g, '{n}').toLowerCase() : '') : (normalize(label) || el.tagName.toLowerCase()));
    var d = { screen_label: sl, label: label, el_id: elId, role: role(el, zone, t), zone: zone || undefined, track: t || undefined, track_id: id || undefined, persona: persona(label) };
    if (t === 'card') {
      var scope = el.closest('[data-screen-label]') || document, cards = scope.querySelectorAll('[data-track="card"]');
      for (var i = 0; i < cards.length; i++) if (cards[i] === el) { d.posicion = i + 1; break; }
    }
    if (el.getAttribute('role') === 'switch') d.valor = el.getAttribute('aria-checked') === 'true' ? 'off' : 'on'; // valor después del toque
    return d;
  }

  var last = null, clicks = 0, inputSeen = {};
  window.__dcInstrument = {
    events: { onClick: true, onChange: true, onPointerUp: true },
    before: function (ev, e) {
      var el = e && e.currentTarget;
      if (!el || !el.getAttribute) return;
      if (ev === 'onClick') {
        if (e.nativeEvent) e.nativeEvent.__nidoHandled = true;
        var d = describe(el);
        if (d.track === 'card' && now() - lastSwipeT < 450) d.tras_deslizar = true; // el clic que el navegador manda al soltar un deslizamiento
        last = assign({ kind: 'click', t: now() }, d);
        clicks++;
        track('ui_click', d);
        return d;
      }
      if (ev === 'onPointerUp') { last = assign({ kind: 'pointer', t: now() }, describe(el)); return; }
      if (ev === 'onChange' && /^(INPUT|TEXTAREA)$/.test(el.tagName)) {
        var f = describe(el), key = f.screen_label + '>' + (el.getAttribute('placeholder') || el.getAttribute('aria-label') || el.tagName);
        if (!inputSeen[key] || now() - inputSeen[key] > 20000) {
          inputSeen[key] = now();
          // Nunca se manda lo que se escribe: solo que se usó el campo.
          track('ui_input', { screen_label: f.screen_label, campo: normalize(el.getAttribute('placeholder') || el.getAttribute('aria-label') || ''), el_id: f.screen_label + '>' + normalize(el.getAttribute('placeholder') || el.tagName), zone: f.zone });
        }
      }
    },
    after: function () {}
  };

  // Clics muertos y rage clicks: escucha en document, después de que React repartió el clic.
  var burst = [], rageCool = 0;
  document.addEventListener('click', function (e) {
    try {
      var t = e.target, root = document.getElementById('dc-root');
      if (!t || !t.closest || !root || !root.contains(t)) return;
      var handled = !!e.__nidoHandled;
      var base = t.closest('button,[data-track]') || t, d = null;
      // rage: 3 clics en menos de 1 s y a menos de 40 px
      var n = now(); burst = burst.filter(function (b) { return n - b.t < 1000 && Math.abs(b.x - e.clientX) < 40 && Math.abs(b.y - e.clientY) < 40; });
      burst.push({ t: n, x: e.clientX, y: e.clientY });
      if (burst.length >= 3 && n > rageCool) { rageCool = n + 1500; d = describe(base); track('rage_click', { screen_label: d.screen_label, label: d.label || text(t).slice(0, 60), el_id: d.el_id, manejado: handled, clics: burst.length }); }
      if (handled || t.closest('input,textarea,select,label,a')) return;
      // Texto del elemento más cercano que tenga algo escrito (hasta 4 niveles).
      var x = t, lbl = '';
      for (var i = 0; i < 4 && x && x !== root; i++, x = x.parentElement) { var s = text(x); if (s) { lbl = s.slice(0, 60); break; } }
      var btn = t.closest('button');
      d = d || describe(base);
      track('dead_click', {
        screen_label: d.screen_label, label: lbl, el_id: d.screen_label + '>' + (base.getAttribute && base.getAttribute('data-track') ? base.getAttribute('data-track') : (normalize(lbl) || t.tagName.toLowerCase())),
        tipo: btn && btn.disabled ? 'deshabilitado' : t.tagName === 'I' ? 'icono' : lbl ? 'texto' : 'fondo',
        track: base.getAttribute ? base.getAttribute('data-track') || undefined : undefined, zone: d.zone
      });
    } catch (_) {}
  }, false);

  window.NidoAnalytics = {
    track: track,
    pageview: pageview,
    setContext: setContext,
    register: register,
    setPerson: setPerson,
    optOut: optOut,
    optIn: optIn,
    isOptedOut: function () { return optedOut; },
    on: function (fn) { subs.push(fn); },
    lastInteraction: function (ms) { return last && now() - last.t < (ms || 600) ? last : null; },
    clicks: function () { return clicks; },
    storage: { local: LS, session: SS },
    config: C
  };

  loadPostHog();
})();
