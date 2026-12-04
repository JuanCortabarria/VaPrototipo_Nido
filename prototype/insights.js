/*
 * Nido · insights
 *
 * Lo que medimos de Nido, encima de analytics.js. Todo lo manda con NidoAnalytics.track().
 *   - Pantallas virtuales ($pageview con #/app/…), navegación (nav) y propiedades de contexto.
 *   - Recorridos R1–R5: inicio, pasos, desvíos, abandono y final.
 *   - Conceptos C1–C4: orden aleatorio en la portada, impresiones, clics, uso real, tiempo adentro
 *     y la encuesta «¿Esto te serviría en tu familia?» al salir (una vez por concepto y por sesión).
 *   - Pregunta de rol la primera vez que alguien entra a la app.
 *   - Modo misión (?mision=1 o el botón de la portada).
 *   - Hallabilidad de Medicación y el resumen de la sesión (sesion_resumen).
 *
 * Component (index.html) lo llama en tres lugares: update() después de cada render, vals() en renderVals()
 * y antesDeSalir() en «Guía». Si este archivo no carga, el prototipo funciona como antes.
 */
(function () {
  'use strict';
  var A = window.NidoAnalytics;
  if (!A) return;

  var LS = A.storage.local, SS = A.storage.session, Q = (A.config && A.config.PARAMS) || {}, DEBUG = !!(A.config && A.config.DEBUG);
  function now() { return Date.now(); }
  function secs(t0) { return Math.round((now() - t0) / 100) / 10; }
  function assign(t) { for (var i = 1; i < arguments.length; i++) { var s = arguments[i]; if (s) for (var k in s) if (Object.prototype.hasOwnProperty.call(s, k)) t[k] = s[k]; } return t; }
  function keys(o) { return Object.keys(o || {}); }
  function track(n, p, o) { A.track(n, p, o); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }

  // ---------- Definiciones ----------
  var LABELS = { intro: 'Portada', sistema: 'Sistema visual', hoy: 'Hoy', cal: 'Calendario', alertas: 'Alertas', personas: 'Personas', asistente: 'Asistente',
    act: 'Detalle de actividad', cap: 'R2 Foto', rev: 'R2 Revisión', plan: 'R2 Plan', meds: 'Medicación', farm: 'C1 Farmacia',
    persona: 'Ficha de persona', perms: 'Permisos', cons: 'Consultas', venc: 'Vencimientos', docs: 'Documentos', doc: 'Detalle de documento',
    hist: 'Historial', notas: 'Notas de cuidado', vals: 'C4 Valores', tras: 'C2 Ubicación', wa: 'C3 WhatsApp', nueva: 'Nueva actividad', edit: 'Editar actividad',
    bloqueo: 'Pantalla bloqueada', simple: 'Vista simple de Antonio', 'simple-meds': 'Mis medicamentos (Antonio)' };
  var CONCEPT_OF_SCREEN = { farm: 'C1', tras: 'C2', wa: 'C3', vals: 'C4' };
  var CONCEPTS = ['C1', 'C2', 'C3', 'C4'];
  var CONCEPT_NAME = { C1: 'Comprar medicamentos', C2: 'Ubicación en tiempo real', C3: 'WhatsApp con formulario', C4: 'Dispositivos de salud' };
  // Hito de «uso real» de cada concepto (eventos que manda Component).
  var CONCEPT_HITO = { pedido_enviado: 'C1', ubicacion_configurada: 'C2', whatsapp_respuesta: 'C3', valor_consultado: 'C4' };
  // Pasos de cada recorrido. «camino» son las pantallas que no cuentan como desvío.
  var TOURS = {
    R1: { nombre: 'Sofía revisa su día', pasos: ['abrir_tarjeta', 'tomada', 'deshacer'], final: 'deshacer', camino: ['hoy', 'act', 'hist'] },
    R2: { nombre: 'De la indicación a las tomas', pasos: ['opcion_foto', 'foto', 'revision', 'plan', 'plan_creado', 'reponer'], final: 'reponer', camino: ['hoy', 'cap', 'rev', 'plan', 'persona', 'meds', 'farm'] },
    R3: { nombre: '«No puedo» y reasignación', pasos: ['no_puedo', 'motivo', 'resolver', 'tarjeta_lucia'], final: 'tarjeta_lucia', camino: ['bloqueo', 'hoy', 'act'] },
    R4: { nombre: 'Permisos y representante', pasos: ['permiso_rosa', 'ver_como_rosa'], final: 'ver_como_rosa', camino: ['perms', 'persona', 'personas', 'hoy', 'meds', 'docs', 'doc', 'hist', 'cons', 'act', 'simple'] },
    R5: { nombre: 'Preparar una consulta', pasos: ['adjuntar', 'adjuntado', 'resumen', 'compartido'], final: 'compartido', camino: ['act'] }
  };
  var MISSIONS = {
    M1: { txt: '¿Cuántos comprimidos de Atorvastatina le quedan a Antonio?', donde: 'Hoy → «Medicación de Antonio», o Personas → Antonio → Medicación.' },
    M2: { txt: 'Avisá que hoy no podés llevar a Lucía al odontólogo.', donde: 'Hoy → tarjeta «Control odontológico» → No puedo.' },
    M3: { txt: 'Encontrá el último hemograma de Antonio.', donde: 'Personas → Antonio → Documentos → Hemograma.' },
    M4: { txt: '¿Quién puede ver la información de salud de Antonio?', donde: 'Personas → Antonio → «Quién ve la información de Antonio».' }
  };
  var ROLES = [['organizo', 'Organizo la salud de mi familia', 'ph ph-users-three'], ['cuido', 'Cuido a alguien', 'ph ph-hand-heart'], ['me_cuidan', 'Me cuidan a mí', 'ph ph-heart'], ['mirando', 'Solo estoy mirando', 'ph ph-eye']];
  var RESPUESTAS = [['si_mucho', 'Sí, mucho'], ['puede_ser', 'Puede ser'], ['no', 'No']];
  var SURVEY_MIN_MS = 4000; // una visita más corta y sin tocar nada no alcanza para opinar

  // ---------- Estado de la sesión ----------
  var orden = (function () {
    var o = (SS.get('nido_orden_conceptos') || '').split(',');
    if (o.length === 4 && CONCEPTS.every(function (k) { return o.indexOf(k) >= 0; })) return o;
    o = shuffle(CONCEPTS); SS.set('nido_orden_conceptos', o.join(','));
    return o;
  })();
  var rolGuardado = LS.get('nido_rol');
  var S = {
    t0: now(), lastAct: now(), active: 0, visible: 0, visibleSince: document.visibilityState === 'hidden' ? null : now(),
    screens: {}, sections: {}, viewers: {}, tabs: {}, plusOpts: {}, portadaN: 0, entradas: 0, viaEntrada: null, enteredAt: null, clicksAtEntry: 0,
    dead: 0, rage: 0, swipes: 0, cardVia: { swipe: 0, boton: 0, detalle: 0 }, verComo: false, med: null, seq: 0, dirty: true,
    tours: {}, concepts: {}, open: {}, surveyShown: {}, missions: {},
    rol: rolGuardado && rolGuardado !== 'saltado' && rolGuardado !== 'preguntado' ? rolGuardado : null
  };
  CONCEPTS.forEach(function (k) { S.concepts[k] = { imp: false, pos: orden.indexOf(k) + 1, click: false, inicios: 0, uso: false, encuesta: null, tiempo: 0, origen: null }; });
  var comp = null, prev = null, prevSig = '', run = null, io = null;
  var surveyCtx = null, rolCtx = null, msiCtx = null, mctx = null, pendingSurvey = null, missionBoot = false, npOrigen = null;

  // ---------- Pantalla actual ----------
  function screenKey(s) {
    if (s.page !== 'app') return s.page || 'intro';
    if (s.lock) return 'bloqueo';
    if (s.viewer === 'antonio') return s.simple && s.simple.meds ? 'simple-meds' : 'simple';
    var st = s.stack || [], top = st[st.length - 1];
    return top ? top.s : (s.tab || 'hoy');
  }
  function snap(s) {
    var st = s.stack || [], top = st[st.length - 1] || {}, sh = s.sheet || null;
    return { page: s.page, viewer: s.viewer, tab: s.tab, lock: !!s.lock, key: screenKey(s),
      param: s.page === 'app' && !s.lock && s.viewer !== 'antonio' ? (top.id || top.pid || top.did || null) : null,
      sheet: sh ? sh.k : null, sheetId: sh ? sh.id || sh.c || null : null, npStep: sh && sh.k === 'np' ? sh.step : null,
      hint: s.hint ? s.hint.k : null, stackS: st.map(function (x) { return x.s + ':' + (x.id || x.pid || ''); }).join(','),
      r2shot: !!(s.r2 && s.r2.shot), ms: s.ms ? s.ms.st + ':' + s.ms.i : null };
  }
  function sig(x) { return [x.page, x.viewer, x.tab, x.lock, x.key, x.param, x.sheet, x.sheetId, x.npStep, x.hint, x.stackS, x.r2shot, x.ms].join('|'); }
  function path(c) { return c.page === 'app' ? 'app/' + c.key : c.page; }
  function full(c) { return c.page === 'app' ? c.key : c.page; }
  function tourActivo() { return run && !run.done ? run.k : null; }
  function missionOn(s) { var x = s || (comp && comp.state) || {}; return !!(x.ms && x.ms.on); }

  function ctx(c, s) {
    var ta = tourActivo();
    A.setContext({ viewer: c.viewer, page: c.page, tab: c.page === 'app' ? c.tab : null, screen: c.key, screen_label: LABELS[c.key] || c.key,
      sheet: c.sheet, tour_activo: ta, modo: missionOn(s) ? 'mision' : ta ? 'guiado' : 'libre',
      viewport: s.mobile == null ? ((window.innerWidth || 0) <= 520 ? 'mobile' : 'desktop') : (s.mobile ? 'mobile' : 'desktop'),
      orden_conceptos: orden.join(','), mision_activa: mctx ? mctx.k : null, rol_declarado: S.rol });
  }

  function refreshCtx() { if (comp) ctx(snap(comp.state), comp.state); }

  function viaOf(li) {
    if (!li) return 'programatico';
    var t = li.track || '';
    if (t === 'back') return 'back-button';
    if (li.kind === 'pointer' && t === 'edge') return 'edge-swipe';
    if (li.kind === 'pointer' && t === 'card') return 'swipe';
    if (li.zone === 'tab-bar') return 'tab-bar';
    if (t === 'aviso') return 'notice';
    if (t === 'recorrido' || t === 'concepto') return 'tour';
    if (t === 'card' || t === 'card-cta') return 'card';
    if (t === 'med-card') return 'med-card';
    if (t === 'perfil' || t === 'entrar' || t === 'mision' || li.screen_label === 'Portada') return 'portada';
    if (li.zone === 'demo-bar') return 'demo-bar';
    if (li.zone === 'sheet') return 'sheet';
    if (li.zone === 'lock') return 'notificacion';
    if (li.zone === 'mision') return 'mision';
    return li.role || 'boton';
  }
  function caminoMeds(p, c, li) {
    var t = li && li.track;
    if (c.key === 'simple-meds') return 'vista_antonio';
    if (t === 'med-card') return 'tarjeta_hoy';
    if (t === 'aviso') return 'aviso';
    if (p.key === 'act') return 'detalle_toma';
    if (p.key === 'persona') return 'personas';
    if (p.key === 'plan') return 'plan_creado';
    return 'otro';
  }

  // ---------- Recorridos ----------
  function startRun(k) {
    endRun('otro_recorrido');
    run = { k: k, t0: now(), c0: A.clicks(), pasos: {}, n: 0, ultimo: null, done: false, desvios: {} };
    var T = S.tours[k] = S.tours[k] || { iniciado: 0, completado: false, ultimo_paso: null };
    T.iniciado++;
    refreshCtx();
    if (TOURS[k]) track('recorrido_iniciado', { recorrido: k, nombre: TOURS[k].nombre, visita: T.iniciado, total_pasos: TOURS[k].pasos.length });
  }
  function endRun(motivo) {
    if (run && !run.done && TOURS[run.k]) track('recorrido_abandonado', { recorrido: run.k, motivo: motivo, ultimo_paso: run.ultimo || 'inicio', pasos_hechos: run.n, tiempo_s: secs(run.t0), clics: A.clicks() - run.c0 });
    var had = !!run; run = null;
    if (had) refreshCtx();
  }
  function step(k, paso) {
    var def = TOURS[k];
    if (!run || run.k !== k || run.done || run.pasos[paso] || !def) return;
    run.pasos[paso] = now(); run.n++; run.ultimo = paso; S.tours[k].ultimo_paso = paso;
    track('recorrido_paso', { recorrido: k, paso: paso, paso_n: def.pasos.indexOf(paso) + 1, total_pasos: def.pasos.length, tiempo_s: secs(run.t0), clics: A.clicks() - run.c0 });
    if (paso === def.final) {
      run.done = true; S.tours[k].completado = true;
      track('recorrido_completado', { recorrido: k, tiempo_s: secs(run.t0), clics: A.clicks() - run.c0, pasos_hechos: run.n, total_pasos: def.pasos.length, desvios: keys(run.desvios).length });
      refreshCtx();
    }
  }
  function stateSteps(p, c) {
    if (!run || run.done) return;
    var k = run.k, nueva = p.key !== c.key || p.param !== c.param;
    if (k === 'R1' && c.key === 'act' && c.param === 'a1') step(k, 'abrir_tarjeta');
    if (k === 'R2') {
      if (c.key === 'cap') step(k, 'opcion_foto');
      if (c.r2shot && !p.r2shot) step(k, 'foto');
      if (c.key === 'rev') step(k, 'revision');
      if (c.key === 'plan') step(k, 'plan');
      if (c.key === 'farm' && run.pasos.plan_creado) step(k, 'reponer');
    }
    if (k === 'R3') {
      if (c.sheet === 'np' && c.sheetId === 'a3') step(k, 'no_puedo');
      if (c.npStep === 2 && c.sheetId === 'a3') step(k, 'motivo');
      if (nueva && c.key === 'act' && c.param === 'a3' && run.pasos.resolver) step(k, 'tarjeta_lucia');
    }
    if (k === 'R5') {
      if (c.sheet === 'adj' && c.sheetId === 'a2') step(k, 'adjuntar');
      if (c.sheet === 'resumen') step(k, 'resumen');
    }
    var def = TOURS[k];
    if (def && nueva && c.page === 'app' && def.camino.indexOf(c.key) < 0 && !run.desvios[c.key]) {
      run.desvios[c.key] = 1;
      track('recorrido_desvio', { recorrido: k, a: c.key, paso_actual: run.ultimo || 'inicio' });
    }
  }
  function eventSteps(name, p) {
    if (!run || run.done) return;
    var k = run.k;
    if (k === 'R1' && name === 'toma_registrada' && p.act_id === 'a1' && p.resultado === 'tomada') step(k, 'tomada');
    if (k === 'R1' && name === 'toma_deshecha' && p.act_id === 'a1' && run.pasos.tomada) step(k, 'deshacer');
    if (k === 'R2' && name === 'plan_creado') step(k, 'plan_creado');
    if (k === 'R3' && name === 'no_puedo' && p.act_id === 'a3') step(k, 'resolver');
    if (k === 'R4' && name === 'permiso_cambiado' && p.de === 'antonio' && p.para === 'rosa') step(k, 'permiso_rosa');
    if (k === 'R4' && name === 'viewer_cambiado' && p.to === 'rosa' && run.pasos.permiso_rosa) step(k, 'ver_como_rosa');
    if (k === 'R5' && name === 'adjunto_agregado' && p.act_id === 'a2') step(k, 'adjuntado');
    if (k === 'R5' && name === 'resumen_compartido') step(k, 'compartido');
  }

  // ---------- Conceptos ----------
  function conceptsIn(s) {
    var out = {};
    if (s.page !== 'app' || s.viewer === 'antonio') return out;
    (s.stack || []).forEach(function (x) { var k = CONCEPT_OF_SCREEN[x.s]; if (k && !out[k]) out[k] = x.pid || null; });
    return out;
  }
  function syncConcepts(p, c, s, li) {
    var open = conceptsIn(s), k;
    for (k in S.open) if (!(k in open)) exitConcept(k, p, c, s);
    for (k in open) if (!S.open[k]) enterConcept(k, open[k], p, li);
  }
  function enterConcept(k, param, p, li) {
    var origen = li && li.track === 'concepto' ? 'portada' : run && !run.done && run.k.charAt(0) === 'R' ? 'recorrido' : 'app';
    var Sc = S.concepts[k];
    Sc.inicios++; Sc.origen = Sc.origen || origen;
    S.open[k] = { t0: now(), origen: origen, inter: 0, completo: false, param: param, endT: null };
    track('concepto_iniciado', { concepto: k, nombre: CONCEPT_NAME[k], origen: origen, desde: full(p), visita: Sc.inicios, posicion_portada: Sc.pos, recorrido: origen === 'recorrido' ? run.k : undefined, persona_de: param || undefined });
  }
  function exitConcept(k, p, c, s) {
    var v = S.open[k]; delete S.open[k];
    var ms = (v.endT || now()) - v.t0;
    S.concepts[k].tiempo += ms;
    var motivo = c.page !== 'app' ? 'portada' : c.viewer !== p.viewer ? 'ver_como' : c.tab !== p.tab ? 'pestana' : !(c.stackS) ? 'reinicio_o_pestana' : 'atras';
    track('concepto_salida', { concepto: k, motivo: motivo, tiempo_s: Math.round(ms / 100) / 10, completo: v.completo, interacciones: v.inter, origen: v.origen });
    if (!canSurvey(k, v, ms, s)) return;
    if (c.page === 'app' && !c.lock && !c.sheet) showSurvey(k);
    else if (c.page === 'app') pendingSurvey = k;
  }
  function canSurvey(k, v, ms, s) {
    return !A.isOptedOut() && !S.surveyShown[k] && SS.get('nido_enc_' + k) !== '1' && !missionOn(s) && (ms >= SURVEY_MIN_MS || v.inter > 0);
  }
  function completeConcept(k, hito) {
    var v = S.open[k], Sc = S.concepts[k];
    if (v) v.completo = true;
    if (run && run.k === k && !run.done) { run.done = true; refreshCtx(); }
    if (Sc.uso) return;
    Sc.uso = true;
    track('concepto_completado', { concepto: k, hito: hito, tiempo_s: v ? secs(v.t0) : null, origen: v ? v.origen : Sc.origen, interacciones: v ? v.inter : 0 });
  }

  // Encuesta de concepto (hoja «sv»)
  function showSurvey(k, after) {
    S.surveyShown[k] = true; SS.set('nido_enc_' + k, '1'); pendingSurvey = null;
    var Sc = S.concepts[k];
    surveyCtx = { k: k, after: after || null, answered: false, t: now() };
    comp.setState({ sheet: { k: 'sv', c: k, step: 1, resp: null, txt: '' } });
    track('concepto_encuesta_vista', { concepto: k, completo_concepto: Sc.uso, origen: Sc.origen, tiempo_adentro_s: Math.round(Sc.tiempo / 100) / 10 });
  }
  function answerSurvey(r) {
    var sh = comp.state.sheet || {}, k = sh.c, Sc = S.concepts[k];
    if (!k || !surveyCtx) return;
    surveyCtx.answered = true; Sc.encuesta = r;
    track('concepto_encuesta', { concepto: k, respuesta: r, completo_concepto: Sc.uso, origen: Sc.origen, tiempo_adentro_s: Math.round(Sc.tiempo / 100) / 10, visitas: Sc.inicios, segundos_para_responder: secs(surveyCtx.t) });
    comp.setState({ sheet: assign({}, sh, { step: 2, resp: r }) });
  }
  function scrub(t) {
    return String(t || '').replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, '[email]').replace(/\+?\d[\d\s.-]{6,}\d/g, '[número]').replace(/\s+/g, ' ').trim().slice(0, 500);
  }
  function finishSurvey(comentar) {
    var sh = comp.state.sheet || {}, k = sh.c, ctxS = surveyCtx;
    if (comentar) {
      var txt = scrub(sh.txt);
      if (txt) track('concepto_encuesta_comentario', { concepto: k, respuesta: sh.resp, comentario: txt, largo: txt.length });
    }
    surveyCtx = null;
    comp.setState({ sheet: null });
    if (ctxS && ctxS.after) ctxS.after();
    else if (comentar && sh.txt && sh.txt.trim()) comp.toast('¡Gracias! Nos ayuda mucho');
  }

  // ---------- Pregunta de rol (hoja «rol») ----------
  function needsRol() { var r = LS.get('nido_rol'); return !r && !A.isOptedOut(); }
  function showRol(onDone) {
    LS.set('nido_rol', 'preguntado');
    rolCtx = { onDone: onDone };
    comp.setState({ sheet: { k: 'rol' }, lock: false });
    track('rol_pregunta_vista', {});
  }
  function endRol() { var d = rolCtx && rolCtx.onDone; rolCtx = null; if (d) d(); else comp.setState({ sheet: null }); }
  function answerRol(v) {
    LS.set('nido_rol', v); S.rol = v;
    A.setContext({ rol_declarado: v });
    A.setPerson({ rol_declarado: v });
    track('rol_declarado', { rol: v });
    endRol();
  }
  function skipRol(via) {
    LS.set('nido_rol', 'saltado');
    track('rol_salteado', { via: via });
    endRol();
  }

  // ---------- Modo misión ----------
  function startMissionMode(desde) {
    missionBoot = true;
    endRun('mision');
    var o = shuffle(keys(MISSIONS));
    comp.go({ viewer: 'sofia', hint: null });
    comp.setState({ ms: { on: true, orden: o, i: 0, st: 'intro', k: null }, sheet: { k: 'msi' } });
    msiCtx = { t: now() };
    track('mision_modo', { desde: desde, orden: o.join(',') });
  }
  function startMission(i) {
    var ms = comp.state.ms; if (!ms) return;
    var k = ms.orden[i];
    comp.vShell().reset();
    comp.setState({ hint: null, viewer: 'sofia', tab: 'hoy', stack: [], sheet: null, lock: false, ms: assign({}, ms, { i: i, k: k, st: 'activa', secs: null }) });
    mctx = { k: k, i: i, t0: now(), c0: A.clicks(), path: ['hoy'] };
    track('mision_iniciada', { mision: k, n_orden: i + 1, orden: ms.orden.join(',') });
  }
  function missionProps() { return { mision: mctx.k, n_orden: mctx.i + 1, tiempo_s: secs(mctx.t0), clics: A.clicks() - mctx.c0, pantallas: mctx.path.join('>') }; }
  function completeMission(camino) {
    var ms = comp.state.ms; if (!mctx || !ms || ms.st !== 'activa') return;
    var p = assign(missionProps(), { camino: camino });
    S.missions[mctx.k] = { r: 'ok', s: p.tiempo_s, camino: camino };
    track('mision_completada', p);
    mctx = null;
    comp.setState({ ms: assign({}, ms, { st: 'ok', secs: Math.round(p.tiempo_s) }) });
  }
  function missionNoLo() {
    var ms = comp.state.ms; if (!mctx || !ms) return;
    var p = assign(missionProps(), { motivo: 'no_lo_encuentro' });
    S.missions[mctx.k] = { r: 'no_lo_encuentro', s: p.tiempo_s };
    track('mision_abandonada', p);
    mctx = null;
    comp.setState({ ms: assign({}, ms, { st: 'nolo' }) });
  }
  function missionNext() {
    var ms = comp.state.ms; if (!ms) return;
    if (ms.i + 1 < ms.orden.length) return startMission(ms.i + 1);
    var ok = keys(S.missions).filter(function (k) { return S.missions[k].r === 'ok'; }).length;
    track('misiones_terminadas', { completadas: ok, no_encontradas: keys(S.missions).length - ok });
    comp.setState({ ms: assign({}, ms, { st: 'fin' }) });
  }
  function abandonMission(motivo) {
    if (!mctx) return;
    var p = assign(missionProps(), { motivo: motivo });
    S.missions[mctx.k] = { r: motivo, s: p.tiempo_s };
    track('mision_abandonada', p);
    mctx = null;
  }
  function exitMissions(motivo) { abandonMission(motivo); missionBoot = false; comp.setState({ ms: null }); }
  function checkMission(p, c, s, li, name, ev) {
    if (!mctx || !s.ms || s.ms.st !== 'activa') return;
    var k = mctx.k, ok = null;
    if (k === 'M1' && ((c.key === 'meds' && (c.param || 'antonio') === 'antonio') || c.key === 'simple-meds')) ok = caminoMeds(p, c, li);
    if (k === 'M1' && c.key === 'act' && c.param === 'a4') ok = 'detalle_toma_stock';
    if (k === 'M2' && name === 'no_puedo' && ev.act_id === 'a3') ok = ev.origen || 'detalle';
    if (k === 'M3' && c.key === 'doc' && c.param === 'd1') {
      var st = c.stackS;
      ok = st.indexOf('cons:') >= 0 ? 'consultas_pasadas' : /docs:antonio/.test(st) ? 'ficha_documentos' : st.indexOf('docs:') >= 0 ? 'buscar_documentos' : 'otro';
    }
    if (k === 'M4' && c.key === 'perms' && c.param === 'antonio') ok = 'ficha';
    if (ok) completeMission(ok);
  }

  // ---------- Portada ----------
  function attachObservers() {
    detachObservers();
    if (!('IntersectionObserver' in window)) return;
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target, sec = el.getAttribute('data-section'), t = el.getAttribute('data-track');
        if (sec && !S.sections[sec]) { S.sections[sec] = now(); track('portada_scroll', { seccion: sec, n_seccion: keys(S.sections).length, segundos_en_portada: secs(S.portadaT || S.t0) }); }
        if (t === 'concepto') {
          var k = el.getAttribute('data-id'), Sc = S.concepts[k];
          if (Sc && !Sc.imp) { Sc.imp = true; track('concepto_impresion', { concepto: k, posicion: Sc.pos, orden: orden.join(',') }); }
        }
        io.unobserve(el);
      });
    }, { threshold: 0.5 });
    var els = document.querySelectorAll('[data-section],[data-track="concepto"]');
    for (var i = 0; i < els.length; i++) io.observe(els[i]);
  }
  function detachObservers() { if (io) { try { io.disconnect(); } catch (_) {} io = null; } }
  function onPortada(desde) {
    S.portadaN++; S.portadaT = now();
    track('portada_vista', { n: S.portadaN, desde: desde });
    attachObservers();
  }
  function onEnterApp(c, li) {
    S.entradas++;
    var t = li && li.track, via = missionBoot ? 'mision' : t === 'perfil' ? 'ver_como' : t === 'recorrido' ? 'recorrido' : t === 'concepto' ? 'concepto' : t === 'entrar' ? 'entrar' : 'otro';
    var id = via === 'ver_como' ? c.viewer : via === 'recorrido' || via === 'concepto' ? c.hint : null;
    track('entrada_app', { via: via, id: id, n: S.entradas, segundos_en_portada: S.portadaT ? secs(S.portadaT) : null });
    if (!S.viaEntrada) S.viaEntrada = via;
    if (!S.enteredAt) { S.enteredAt = now(); S.clicksAtEntry = A.clicks(); }
    if (!missionBoot && needsRol()) {
      var s = comp.state, stash = { sheet: s.sheet, lock: s.lock };
      showRol(function () { comp.setState({ sheet: stash.sheet || null, lock: !!stash.lock }); });
    }
  }

  // ---------- Transiciones de estado ----------
  function transition(p, c, s) {
    var li = A.lastInteraction(800), via = viaOf(li);
    ctx(c, s);

    if (p.page !== c.page) {
      if (p.page === 'intro') detachObservers();
      if (c.page !== 'app') {
        endRun('volvio_a_guia');
        if (mctx || s.ms) { abandonMission('volvio_a_guia'); missionBoot = false; comp.setState({ ms: null }); }
        if (rolCtx) { rolCtx = null; LS.set('nido_rol', 'saltado'); track('rol_salteado', { via: 'salio' }); comp.setState({ sheet: null }); }
        if (msiCtx) { msiCtx = null; comp.setState({ sheet: null }); }
      }
    }
    if (c.hint !== p.hint && c.hint && (p.page === 'intro' || (li && (li.track === 'recorrido' || li.track === 'concepto')))) startRun(c.hint);
    if (!c.hint && p.hint && c.page === 'app' && p.page === 'app') track('pasos_ocultados', { recorrido: p.hint });
    if (p.page !== c.page && c.page === 'app') onEnterApp(c, li);
    if (p.viewer !== c.viewer) {
      var donde = li && (li.track === 'recorrido' || li.track === 'concepto') ? 'recorrido' : p.page === 'intro' ? 'portada' : li && li.track === 'reiniciar' ? 'reiniciar' : li && li.zone === 'demo-bar' ? 'barra_demo' : missionOn(s) ? 'mision' : 'otro';
      S.viewers[c.viewer] = 1; if (donde === 'barra_demo') S.verComo = true;
      track('viewer_cambiado', { from: p.viewer, to: c.viewer, donde: donde });
    }

    var screenChanged = p.key !== c.key || p.param !== c.param || p.page !== c.page;
    if (screenChanged) {
      A.pageview(path(c), { pantalla: c.key, pantalla_param: c.param || undefined, screen_label: LABELS[c.key] || c.key });
      track('nav', { tipo: 'pantalla', from: full(p), to: full(c), via: via, to_param: c.param || undefined });
      S.screens[c.key] = (S.screens[c.key] || 0) + 1;
      if (via === 'tab-bar' && c.page === 'app') S.tabs[c.tab] = 1;
      if (mctx && mctx.path[mctx.path.length - 1] !== c.key && mctx.path.length < 30) mctx.path.push(c.key);
      if (!S.med && c.page === 'app' && ((c.key === 'meds' && (c.param || 'antonio') === 'antonio') || c.key === 'simple-meds')) {
        S.med = { camino: caminoMeds(p, c, li), s: S.enteredAt ? secs(S.enteredAt) : null };
        track('medicacion_alcanzada', { camino: S.med.camino, desde: full(p), segundos_desde_entrada: S.med.s, clics_desde_entrada: A.clicks() - S.clicksAtEntry });
      }
      if (c.page === 'intro') onPortada(p.page === 'app' ? 'app' : p.page);
    }
    if (p.sheet !== c.sheet || (c.sheet && p.sheetId !== c.sheetId)) {
      if (c.sheet || !screenChanged) track('nav', { tipo: 'hoja', from: p.sheet ? 'hoja:' + p.sheet : full(c), to: c.sheet ? 'hoja:' + c.sheet : full(c), via: via });
      if (c.sheet === 'np') npOrigen = p.sheet === 'mas' ? 'posponer' : c.key === 'bloqueo' || p.key === 'bloqueo' ? 'bloqueo' : 'detalle';
      // Hojas propias que se cerraron con la X o tocando afuera
      if (p.sheet === 'sv' && c.sheet !== 'sv' && surveyCtx) {
        var sc = surveyCtx; surveyCtx = null;
        if (!sc.answered) track('concepto_encuesta_cerrada', { concepto: sc.k, paso: 1 });
        if (sc.after) sc.after();
      }
      if (p.sheet === 'rol' && c.sheet !== 'rol' && rolCtx) skipRol('cerrar');
      if (p.sheet === 'msi' && c.sheet !== 'msi' && msiCtx) { msiCtx = null; exitMissions('ahora_no'); if (needsRol()) showRol(null); }
    }

    syncConcepts(p, c, s, li); // antes que los pasos: si el último paso abre un concepto (R2 → C1), el origen es el recorrido
    stateSteps(p, c);
    checkMission(p, c, s, li);
    var now2 = comp.state;
    if (pendingSurvey && now2.page === 'app' && !now2.lock && !now2.sheet && !rolCtx && !msiCtx) showSurvey(pendingSurvey);
  }

  // ---------- Eventos que mandan los demás ----------
  A.on(function (name, p) {
    if (name !== 'sesion_resumen') S.dirty = true;
    if (name === 'ui_click' || name === 'ui_input' || name === 'dead_click') activity();
    if (name === 'dead_click') S.dead++;
    if (name === 'rage_click') S.rage++;
    if (name === 'card_swipe') S.swipes++;
    if (name === 'card_action' && p.accion === 'completar' && S.cardVia[p.via] != null) S.cardVia[p.via]++;
    if (name === 'ui_click') {
      if (p.track === 'concepto' && S.concepts[p.track_id]) { var Sc = S.concepts[p.track_id]; Sc.click = true; track('concepto_click', { concepto: p.track_id, posicion: Sc.pos, orden: orden.join(','), impresion_previa: Sc.imp }); }
      if (p.zone === 'sheet' && p.sheet === 'plus' && p.role === 'sheet-option') {
        var l = p.label || '', op = /^Sacar foto/.test(l) ? 'foto' : /^Nueva actividad/.test(l) ? 'nueva_actividad' : /^Nueva indicaci/.test(l) ? 'nueva_indicacion' : /^Nota de cuidado/.test(l) ? 'nota' : null;
        if (op) { S.plusOpts[op] = 1; track('plus_opcion', { opcion: op }); }
      }
    }
    // Interacciones dentro de un concepto (todo lo que se toca en su pantalla)
    if ((name === 'ui_click' || name === 'dead_click') && p.screen_label) {
      for (var k in S.open) {
        if (LABELS[keys(CONCEPT_OF_SCREEN).filter(function (x) { return CONCEPT_OF_SCREEN[x] === k; })[0]] !== p.screen_label) continue;
        if (name === 'ui_click' && /^(tab-bar|demo-bar|nav|sheet|mision)$/.test(p.zone || '')) continue;
        if (name === 'dead_click' && p.track !== 'c4-registro') continue;
        var v = S.open[k]; v.inter++;
        track('concepto_interaccion', { concepto: k, accion: String(p.el_id || '').replace(/^[^>]*>/, ''), tocable: name === 'ui_click', interaccion_n: v.inter });
        if (name === 'dead_click' && k === 'C4') completeConcept('C4', 'tocar_registro');
      }
    }
    if (CONCEPT_HITO[name]) completeConcept(CONCEPT_HITO[name], name);
    eventSteps(name, p);
    if (comp && prev && (name === 'no_puedo')) checkMission(prev, prev, comp.state, null, name, p);
  });

  // ---------- Tiempo activo y resumen de la sesión ----------
  var lastPing = 0;
  function activity() {
    var n = now(); if (n - lastPing < 500) return; lastPing = n;
    var gap = n - S.lastAct; S.active += Math.min(gap, 30000); S.lastAct = n;
  }
  ['pointerdown', 'keydown', 'wheel', 'touchmove'].forEach(function (t) { window.addEventListener(t, activity, { passive: true, capture: true }); });
  window.addEventListener('scroll', activity, { passive: true, capture: true });

  function resumen(final) {
    var o = {
      seq: ++S.seq, final: !!final,
      duracion_total_s: secs(S.t0), duracion_activa_s: Math.round(S.active / 1000), duracion_visible_s: Math.round((S.visible + (S.visibleSince ? now() - S.visibleSince : 0)) / 1000),
      pantallas_unicas: keys(S.screens).length, pantallas: keys(S.screens).join(','), clics: A.clicks(), clics_muertos: S.dead, rage_clicks: S.rage,
      entro_app: S.entradas > 0, via_entrada: S.viaEntrada, portada_vistas: S.portadaN, secciones_vistas: keys(S.sections).join(','),
      viewers: keys(S.viewers).join(','), ver_como_usado: S.verComo, tabs_usados: keys(S.tabs).join(','), plus_opciones: keys(S.plusOpts).join(','),
      swipes: S.swipes, completar_swipe: S.cardVia.swipe, completar_boton: S.cardVia.boton, completar_detalle: S.cardVia.detalle,
      medicacion_camino: S.med ? S.med.camino : null, medicacion_s: S.med ? S.med.s : null,
      rol_declarado: S.rol, orden_conceptos: orden.join(','),
      recorridos_iniciados: keys(S.tours).filter(function (k) { return TOURS[k]; }).join(','), recorridos_completados: keys(S.tours).filter(function (k) { return TOURS[k] && S.tours[k].completado; }).join(','),
      conceptos_iniciados: CONCEPTS.filter(function (k) { return S.concepts[k].inicios; }).join(','), conceptos_completados: CONCEPTS.filter(function (k) { return S.concepts[k].uso; }).join(','),
      rebote: !S.entradas && A.clicks() < 2
    };
    keys(TOURS).forEach(function (k) { var T = S.tours[k], l = k.toLowerCase(); o[l + '_iniciado'] = !!T; o[l + '_completado'] = !!(T && T.completado); o[l + '_ultimo_paso'] = T ? T.ultimo_paso || 'inicio' : null; });
    CONCEPTS.forEach(function (k) {
      var c = S.concepts[k], l = k.toLowerCase(), v = S.open[k];
      o[l + '_impresion'] = c.imp; o[l + '_posicion'] = c.pos; o[l + '_click'] = c.click; o[l + '_inicios'] = c.inicios; o[l + '_uso'] = c.uso;
      o[l + '_encuesta'] = c.encuesta; o[l + '_tiempo_s'] = Math.round((c.tiempo + (v ? now() - v.t0 : 0)) / 1000); o[l + '_origen'] = c.origen;
    });
    keys(MISSIONS).forEach(function (k) { var m = S.missions[k], l = k.toLowerCase(); o[l + '_resultado'] = m ? m.r : null; o[l + '_s'] = m ? m.s : null; o[l + '_camino'] = m ? m.camino || null : null; });
    if (mctx) o.mision_en_curso = mctx.k;
    if (run && !run.done && TOURS[run.k]) o.recorrido_en_curso = run.k;
    return o;
  }
  function sendResumen(final) {
    if (!S.dirty && !final) return;
    S.dirty = false;
    track('sesion_resumen', resumen(final), { transport: 'sendBeacon', send_instantly: true });
  }
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') { if (S.visibleSince) { S.visible += now() - S.visibleSince; S.visibleSince = null; } sendResumen(false); }
    else S.visibleSince = now();
  });
  window.addEventListener('pagehide', function () { sendResumen(true); });

  // ---------- Lo que usa Component ----------
  function update(c) {
    comp = c;
    var s = c.state, cur = snap(s), sg = sig(cur);
    if (!prev) {
      prev = cur; prevSig = sg;
      ctx(cur, s);
      // Con ?mision=1 se entra directo a la app: no hubo portada.
      if (Q.mision === '1') return startMissionMode('url');
      A.pageview(path(cur), { pantalla: cur.key, screen_label: LABELS[cur.key] });
      S.screens[cur.key] = 1;
      if (cur.page === 'intro') onPortada('inicio');
      return;
    }
    if (sg === prevSig) return;
    var p = prev; prev = cur; prevSig = sg;
    try { transition(p, cur, s); } catch (e) { if (DEBUG) console.warn('[nido] insights', e); }
  }

  function antesDeSalir(c, leave) {
    comp = c;
    var s = c.state;
    if (s.page !== 'app' || s.sheet || surveyCtx) return false;
    var open = conceptsIn(s);
    for (var k in open) {
      var v = S.open[k];
      if (v && canSurvey(k, v, now() - v.t0, s)) { v.endT = now(); showSurvey(k, leave); return true; }
    }
    return false;
  }

  function ordenConceptos(c, list) {
    var out = orden.map(function (k) { for (var i = 0; i < list.length; i++) if (list[i].k === k) return list[i]; return null; }).filter(Boolean);
    return out.length === list.length ? out : list;
  }

  function vals(c) {
    comp = c;
    var s = c.state, sh = s.sheet || {}, opted = A.isOptedOut(), out = {};
    var ia = { on: true,
      priv: { on: !opted, off: opted, salir: function () { A.optOut(); c.setState({}); }, volver: function () { A.optIn(); c.setState({}); } },
      entrarMision: function () { startMissionMode('portada'); },
      ms: { on: false }, sv: {}, rol: {}, msi: {} };
    var ms = s.ms;
    if (ms && ms.on && s.page === 'app') {
      var n = (ms.i || 0) + 1, tot = (ms.orden || []).length, M = ms.k ? MISSIONS[ms.k] : null;
      var m = { on: true, k: n + '/' + tot, kc: '#B5482A', hasBtn: true, btnBg: '#F7E6DE', btnFg: '#9A3A1E', track: 'mision-boton' };
      if (ms.st === 'intro') assign(m, { k: 'Misiones', txt: 'Encontrá cosas en la app, sin ayuda.', hasBtn: false });
      if (ms.st === 'activa') assign(m, { txt: M.txt, btn: 'No lo encuentro', onBtn: missionNoLo, track: 'no-lo-encuentro' });
      if (ms.st === 'ok') assign(m, { k: '✓', kc: '#2F7D4F', txt: '¡Lo encontraste!' + (ms.secs != null ? ' · ' + ms.secs + ' s' : ''), btn: n < tot ? 'Siguiente' : 'Terminar', onBtn: missionNext, btnBg: '#B5482A', btnFg: '#fff', track: 'mision-siguiente' });
      if (ms.st === 'nolo') assign(m, { txt: 'Estaba en: ' + M.donde, btn: n < tot ? 'Siguiente' : 'Terminar', onBtn: missionNext, btnBg: '#B5482A', btnFg: '#fff', track: 'mision-siguiente' });
      if (ms.st === 'fin') assign(m, { k: '✓', kc: '#2F7D4F', txt: 'Terminaste las misiones. ¡Gracias!', btn: 'Seguir explorando', onBtn: function () { exitMissions('fin'); }, track: 'mision-salir' });
      ia.ms = m;
    }
    if (sh.k === 'sv') {
      var rl = RESPUESTAS.filter(function (r) { return r[0] === sh.resp; })[0];
      ia.sv = { nombre: CONCEPT_NAME[sh.c], step1: sh.step === 1, step2: sh.step === 2, respLbl: rl ? rl[1] : '',
        opts: RESPUESTAS.map(function (r) { return { v: r[0], l: r[1], on: function () { answerSurvey(r[0]); } }; }),
        txt: sh.txt || '', onTxt: function (e) { c.setState({ sheet: assign({}, c.state.sheet, { txt: String(e.target.value).slice(0, 500) }) }); },
        noTxt: !(sh.txt || '').trim(), op: (sh.txt || '').trim() ? 1 : 0.4,
        enviar: function () { finishSurvey(true); }, saltear: function () { finishSurvey(false); } };
      out.sheetTitle = '¿Esto te serviría en tu familia?';
    }
    if (sh.k === 'rol') {
      ia.rol = { opts: ROLES.map(function (r, i) { return { v: r[0], l: r[1], ic: r[2], bt: i ? '.5px solid rgba(60,50,40,.14)' : 'none', on: function () { answerRol(r[0]); } }; }), saltear: function () { skipRol('saltear'); } };
      out.sheetTitle = 'Antes de empezar';
    }
    if (sh.k === 'msi') {
      ia.msi = { priv: !opted && S.portadaN === 0, off: opted,
        empezar: function () { msiCtx = null; track('mision_modo_empezar', {}); if (needsRol()) showRol(function () { startMission(0); }); else startMission(0); },
        ahoraNo: function () { msiCtx = null; exitMissions('ahora_no'); if (needsRol()) showRol(null); else c.setState({ sheet: null }); },
        salir: function () { A.optOut(); c.setState({}); } };
      out.sheetTitle = 'Misiones sin ayuda';
    }
    out.ia = ia;
    return out;
  }

  window.NidoInsights = { update: update, vals: vals, antesDeSalir: antesDeSalir, ordenConceptos: ordenConceptos, _estado: function () { return { S: S, run: run, orden: orden, mctx: mctx }; } };
})();
