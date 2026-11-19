// Capturas antes y después, para confirmar que el diseño no cambió.
//
//   1) Antes (versión original, sin analytics):
//        NIDO_VISUAL=1 NIDO_FASE=antes NIDO_ROOT=<copia del prototipo original> NIDO_PORT=4180 npx playwright test --update-snapshots
//   2) Después (esta versión): compara píxel por píxel contra las capturas de antes.
//        NIDO_VISUAL=1 NIDO_FASE=despues npx playwright test
//
// Los selectores usan textos y roles (no data-track) para que funcionen en las dos versiones.
// La portada cambia a propósito (línea de privacidad y botón de misiones): se guarda, pero no se compara.
const { test, expect } = require('@playwright/test');
const path = require('path');

const FASE = process.env.NIDO_FASE || 'despues';
const DIR = path.join(__dirname, '../evidencia/analytics-2026-11-18');

async function abrir(page) {
  await page.addInitScript(() => { try { sessionStorage.setItem('nido_orden_conceptos', 'C1,C2,C3,C4'); localStorage.setItem('nido_rol', 'saltado'); } catch (e) {} });
  await page.goto('/');
  await page.waitForFunction(() => document.getElementById('dc-root') && document.getElementById('dc-root').children.length > 0);
}
const btn = (page, texto) => page.locator('button', { hasText: texto }).first();
const tab = (page, nombre) => page.getByRole('button', { name: new RegExp(nombre + '$') }).last();
const entrar = async page => { await btn(page, 'Entrar a la app').click(); };

const PANTALLAS = [
  ['hoy', entrar],
  ['hoy-detalle-toma', async p => { await entrar(p); await p.getByText('Tomar Losartán 50 mg').first().click(); }],
  ['hoy-hoja-agregar', async p => { await entrar(p); await p.getByRole('button', { name: 'Agregar', exact: true }).click(); }],
  ['medicacion', async p => { await entrar(p); await btn(p, 'Medicación de Antonio').click(); }],
  ['r1-con-pista', async p => { await btn(p, 'Sofía revisa su día').click(); }],
  ['r3-bloqueo', async p => { await btn(p, '«No puedo» y reasignación').click(); }],
  ['r4-permisos', async p => { await btn(p, 'Permisos y representante').click(); }],
  ['r5-consulta', async p => { await btn(p, 'Preparar una consulta').click(); }],
  ['c1-farmacia', async p => { await btn(p, 'C1 · Concepto').click(); }],
  ['c2-traslado', async p => { await btn(p, 'C2 · Concepto').click(); }],
  ['c3-whatsapp', async p => { await btn(p, 'C3 · Concepto').click(); }],
  ['c4-valores', async p => { await btn(p, 'C4 · Concepto').click(); }],
  ['vista-antonio', async p => { await btn(p, 'Ver como Antonio').click(); }],
  ['ficha-antonio', async p => { await entrar(p); await tab(p, 'Personas').click(); await btn(p, 'Papá de Sofía').click(); }],
  ['calendario', async p => { await entrar(p); await tab(p, 'Calendario').click(); }],
  ['asistente', async p => { await entrar(p); await tab(p, 'Asistente').click(); }],
  ['sistema-visual', async p => { await btn(p, 'Sistema visual y notificaciones').click(); }, true]
];

test.describe('Sin cambios visuales', () => {
  for (const [nombre, ir, full] of PANTALLAS) {
    test(nombre, async ({ page }, info) => {
      await abrir(page);
      await ir(page);
      await page.waitForTimeout(400);
      if (FASE === 'despues') await page.screenshot({ path: path.join(DIR, 'despues', nombre + '-' + info.project.name + '.png'), fullPage: !!full, animations: 'disabled' });
      // Calendario en WebKit varía 1 píxel entre dos capturas de la misma versión original (antialiasing): se tolera solo eso.
      await expect(page).toHaveScreenshot(nombre + '.png', { fullPage: !!full, animations: 'disabled', maxDiffPixels: nombre === 'calendario' ? 2 : 0 });
    });
  }
});

test('portada (cambia a propósito)', async ({ page }, info) => {
  await abrir(page);
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(DIR, FASE, 'portada-' + info.project.name + '.png'), fullPage: true, animations: 'disabled' });
});

test.describe('Lo nuevo', () => {
  test.skip(FASE !== 'despues', 'solo existe en la versión nueva');
  const foto = (page, info, nombre) => page.screenshot({ path: path.join(DIR, 'nuevas', nombre + '-' + info.project.name + '.png'), animations: 'disabled' });

  test('pregunta de rol', async ({ page }, info) => {
    await page.goto('/'); await entrar(page);
    await expect(page.locator('[data-zone="sheet"]')).toBeVisible(); await page.waitForTimeout(300);
    await foto(page, info, 'hoja-rol');
  });
  test('encuesta de concepto', async ({ page }, info) => {
    await abrir(page); await btn(page, 'C4 · Concepto').click();
    await page.locator('[data-track="c4-punto"]').nth(1).click();
    await page.locator('[data-track="back"]').click();
    await expect(page.locator('[data-zone="sheet"]')).toBeVisible(); await page.waitForTimeout(300);
    await foto(page, info, 'hoja-encuesta');
    await page.locator('[data-track="encuesta"][data-id="si_mucho"]').click(); await page.waitForTimeout(300);
    await foto(page, info, 'hoja-encuesta-por-que');
  });
  test('misiones', async ({ page }, info) => {
    await page.addInitScript(() => { try { localStorage.setItem('nido_rol', 'saltado'); } catch (e) {} });
    await page.goto('/?mision=1');
    await expect(page.locator('[data-zone="sheet"]')).toBeVisible(); await page.waitForTimeout(300);
    await foto(page, info, 'hoja-misiones');
    await page.locator('[data-track="mision-empezar"]').click(); await page.waitForTimeout(300);
    await foto(page, info, 'mision-consigna');
    await page.locator('[data-track="no-lo-encuentro"]').click(); await page.waitForTimeout(200);
    await foto(page, info, 'mision-no-lo-encuentro');
  });
});
