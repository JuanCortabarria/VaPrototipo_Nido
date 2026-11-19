const { expect } = require('@playwright/test');

// Errores que ya mostraba el prototipo antes de este trabajo: el navegador lee la plantilla cruda
// (<polyline points="{{ … }}">) antes de que React la dibuje. Están documentados en prototype/README.md.
const CONOCIDOS = [/<polyline> attribute points/, /Problem parsing points=/];

// Junta errores de página y de consola. Ignora los conocidos, el favicon y los pedidos a PostHog
// que el test bloquea a propósito.
function vigilarErrores(page) {
  const errores = [];
  page.on('pageerror', e => errores.push('pageerror: ' + e.message));
  page.on('console', m => {
    if (m.type() !== 'error') return;
    const url = (m.location() && m.location().url) || '';
    if (CONOCIDOS.some(r => r.test(m.text())) || /favicon/.test(url) || /posthog\.com/.test(url)) return;
    errores.push(m.text() + (url ? ' @ ' + url : ''));
  });
  return errores;
}

// Abre el prototipo. opts.orden fija el orden de los conceptos; opts.rol evita la pregunta de rol.
// Los tests nunca hablan con el PostHog real: se cortan sus dominios, salvo que el test los maneje (opts.posthogPropio).
async function abrir(page, opts = {}) {
  if (!opts.posthogPropio) await page.route(/posthog\.com/, r => r.abort());
  await page.addInitScript(o => {
    try {
      if (o.orden && !sessionStorage.getItem('nido_orden_conceptos')) sessionStorage.setItem('nido_orden_conceptos', o.orden);
      if (o.rol && !localStorage.getItem('nido_rol')) localStorage.setItem('nido_rol', o.rol);
    } catch (e) {}
  }, { orden: opts.orden || null, rol: opts.rol === undefined ? 'saltado' : opts.rol });
  await page.goto('/?' + (opts.query != null ? opts.query : 'debug=1&analytics=1') + (opts.extra ? '&' + opts.extra : ''));
  await page.waitForFunction(() => !!document.getElementById('dc-root') && document.getElementById('dc-root').children.length > 0);
}

async function eventos(page, nombre) {
  return page.evaluate(n => (window.__nidoEvents || []).filter(e => !n || e.event === n).map(e => Object.assign({ event: e.event }, e.properties)), nombre || null);
}
async function ultimo(page, nombre) { const l = await eventos(page, nombre); return l[l.length - 1]; }
async function esperarEvento(page, nombre, filtro = {}) {
  await expect.poll(async () => (await eventos(page, nombre)).some(e => Object.keys(filtro).every(k => e[k] === filtro[k])), { message: 'esperaba ' + nombre + ' ' + JSON.stringify(filtro) }).toBe(true);
  return (await eventos(page, nombre)).filter(e => Object.keys(filtro).every(k => e[k] === filtro[k])).pop();
}
async function nombres(page) { return (await eventos(page)).map(e => e.event); }

// Elementos marcados con data-track (el primero visible).
function tk(page, track, id) { return page.locator('[data-track="' + track + '"]' + (id ? '[data-id="' + id + '"]' : '')).first(); }
function pantalla(page, label) { return page.locator('[data-screen-label="' + label + '"]').last(); }
function hoja(page) { return page.locator('[data-zone="sheet"]'); }
function barra(page, nombre) { return page.locator('[data-zone="tab-bar"]').getByRole('button', { name: new RegExp(nombre + '$') }); }

// Propiedades globales que tiene que llevar cada evento.
const GLOBALES = ['viewer', 'page', 'screen', 'modo', 'viewport', 'src', 'sesion_n', 'entorno', 'version_prototipo', 'orden_conceptos'];
function conGlobales(e) { for (const k of GLOBALES) expect(e, 'falta ' + k + ' en ' + e.event).toHaveProperty(k); }

module.exports = { vigilarErrores, abrir, eventos, ultimo, esperarEvento, nombres, tk, pantalla, hoja, barra, conGlobales, expect };
