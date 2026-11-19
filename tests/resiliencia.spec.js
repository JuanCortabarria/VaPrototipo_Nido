// PostHog: bloqueado (adblock o red), simulado (para ver qué recibe) y apagado en localhost.
const { test } = require('@playwright/test');
const fs = require('fs');
const path = require('path');
const { vigilarErrores, abrir, eventos, esperarEvento, tk, pantalla, expect } = require('./helpers');

// Sirve analytics.config.js con una key de prueba, para que el prototipo intente cargar PostHog.
async function conKeyDePrueba(page) {
  const src = fs.readFileSync(path.join(__dirname, '../prototype/analytics.config.js'), 'utf8').replace(/var POSTHOG_KEY = '[^']*';/, "var POSTHOG_KEY = 'phc_test_nido';");
  await page.route('**/analytics.config.js', r => r.fulfill({ contentType: 'text/javascript', body: src }));
}

// Reemplazo mínimo de array.js: registra lo que el prototipo le pide a PostHog.
const FAKE_ARRAY = `(function(){var q=window.posthog||[];var calls=window.__phCalls=[];var api={__fake:true};
['init','capture','register','register_once','setPersonProperties','opt_out_capturing','opt_in_capturing','stopSessionRecording','startSessionRecording'].forEach(function(m){api[m]=function(){calls.push([m].concat([].slice.call(arguments)));};});
(q._i||[]).forEach(function(a){calls.push(['init'].concat(a));});
for(var i=0;i<q.length;i++){var c=q[i];if(api[c[0]])api[c[0]].apply(null,c.slice(1));}
window.posthog=api;})();`;

test('con PostHog bloqueado el prototipo funciona igual y sin errores', async ({ page }) => {
  const errores = vigilarErrores(page);
  const pedidos = [];
  await conKeyDePrueba(page);
  await page.route(/posthog\.com/, r => { pedidos.push(r.request().url()); return r.abort(); });
  await abrir(page, { posthogPropio: true });
  await tk(page, 'recorrido', 'R1').click();
  await tk(page, 'card', 'a1').click();
  await pantalla(page, 'Detalle de actividad').getByRole('button', { name: /Tomada$/ }).click();
  await tk(page, 'deshacer').click();
  await esperarEvento(page, 'recorrido_completado', { recorrido: 'R1' });
  expect(pedidos.some(u => /array\.js/.test(u))).toBe(true); // intentó cargar PostHog
  expect(await page.evaluate(() => Array.isArray(window.posthog))).toBe(true); // quedó el stub, sin romper nada
  expect(errores).toEqual([]);
});

test('PostHog recibe la configuración, los eventos con propiedades globales y el resumen por sendBeacon', async ({ page }) => {
  const errores = vigilarErrores(page);
  await conKeyDePrueba(page);
  await page.route('**/static/array.js', r => r.fulfill({ contentType: 'text/javascript', body: FAKE_ARRAY }));
  await page.route(/posthog\.com/, r => r.request().url().endsWith('/static/array.js') ? r.fallback() : r.abort());
  await abrir(page, { extra: 'src=whatsapp&utm_campaign=tanda1', posthogPropio: true });
  await page.waitForFunction(() => window.posthog && window.posthog.__fake);
  await tk(page, 'entrar').click();
  await page.evaluate(() => window.dispatchEvent(new Event('pagehide')));
  const calls = await page.evaluate(() => window.__phCalls);
  const init = calls.find(c => c[0] === 'init');
  expect(init[1]).toBe('phc_test_nido');
  expect(init[2]).toMatchObject({ api_host: 'https://us.i.posthog.com', persistence: 'localStorage', autocapture: false, capture_pageview: false, rageclick: false, capture_dead_clicks: false, disable_surveys: true, session_recording: { maskAllInputs: true } });
  const pv = calls.filter(c => c[0] === 'capture' && c[1] === '$pageview').map(c => c[2]);
  expect(pv.some(p => /#\/app\/hoy$/.test(p.$current_url) && p.src === 'whatsapp' && p.utm_campaign === 'tanda1')).toBe(true);
  const click = calls.find(c => c[0] === 'capture' && c[1] === 'ui_click');
  expect(click[2]).toMatchObject({ el_id: 'Portada>entrar', src: 'whatsapp', viewer: 'sofia' });
  const res = calls.filter(c => c[0] === 'capture' && c[1] === 'sesion_resumen').pop();
  expect(res[3]).toEqual({ transport: 'sendBeacon', send_instantly: true });
  expect(calls.some(c => c[0] === 'register' && c[1].screen === 'hoy')).toBe(true);
  // No participar llama a opt_out_capturing y corta el envío
  await tk(page, 'guia').click();
  await tk(page, 'no-participar').click();
  const n = (await page.evaluate(() => window.__phCalls)).length;
  expect((await page.evaluate(() => window.__phCalls)).some(c => c[0] === 'opt_out_capturing')).toBe(true);
  await tk(page, 'entrar').click();
  expect((await page.evaluate(() => window.__phCalls)).length).toBe(n);
  expect(errores).toEqual([]);
});

test('en localhost sin ?analytics=1 no se habla con PostHog (pero ?debug=1 sigue registrando)', async ({ page }) => {
  const errores = vigilarErrores(page);
  const pedidos = [];
  await conKeyDePrueba(page);
  await page.route(/posthog\.com/, r => { pedidos.push(r.request().url()); return r.abort(); });
  await abrir(page, { query: 'debug=1', posthogPropio: true });
  await tk(page, 'entrar').click();
  await esperarEvento(page, 'entrada_app', { via: 'entrar', entorno: 'local' });
  expect(pedidos).toEqual([]);
  expect(await page.evaluate(() => window.posthog)).toBeUndefined();
  expect(errores).toEqual([]);
});

test('sin debug no se guarda nada en window.__nidoEvents', async ({ page }) => {
  await abrir(page, { query: 'analytics=1' });
  await tk(page, 'entrar').click();
  expect(await page.evaluate(() => window.__nidoEvents)).toBeUndefined();
  expect(await eventos(page)).toEqual([]);
});
