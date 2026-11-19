// Portada: orden aleatorio de conceptos, impresiones, secciones vistas, formas de entrar, privacidad y pregunta de rol.
const { test } = require('@playwright/test');
const { vigilarErrores, abrir, eventos, esperarEvento, nombres, tk, hoja, expect } = require('./helpers');

test.describe('Portada', () => {
  test('el orden de los conceptos cambia entre sesiones y la posición queda registrada', async ({ browser }) => {
    test.setTimeout(120000); // abre 8 sesiones nuevas
    const ordenes = new Set();
    for (let i = 0; i < 8; i++) {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
      const page = await ctx.newPage();
      await abrir(page);
      const dom = await page.locator('[data-track="concepto"]').evaluateAll(els => els.map(e => e.getAttribute('data-id')).join(','));
      const vista = await page.evaluate(() => window.__nidoEvents[0].properties.orden_conceptos);
      expect(dom).toBe(vista);
      ordenes.add(dom);
      // Recargar en la misma pestaña mantiene el orden (es por sesión)
      await page.reload();
      expect(await page.locator('[data-track="concepto"]').evaluateAll(els => els.map(e => e.getAttribute('data-id')).join(','))).toBe(dom);
      if (i === 0) {
        const tercero = dom.split(',')[2];
        await page.locator('[data-track="concepto"]').nth(2).scrollIntoViewIfNeeded();
        await esperarEvento(page, 'concepto_impresion', { concepto: tercero, posicion: 3 });
        await page.locator('[data-track="concepto"]').nth(2).click();
        await esperarEvento(page, 'concepto_click', { concepto: tercero, posicion: 3, orden: dom });
        await esperarEvento(page, 'entrada_app', { via: 'concepto', id: tercero });
      }
      await ctx.close();
    }
    expect(ordenes.size).toBeGreaterThan(1);
  });

  test.describe('con la página abierta', () => {
    let errores;
    test.beforeEach(async ({ page }) => { errores = vigilarErrores(page); });
    test.afterEach(() => expect(errores).toEqual([]));

    test('portada_vista, secciones vistas y formas de entrar', async ({ page }) => {
      await abrir(page);
      await esperarEvento(page, 'portada_vista', { n: 1, desde: 'inicio' });
      await page.locator('[data-section="conceptos"]').scrollIntoViewIfNeeded();
      await esperarEvento(page, 'portada_scroll', { seccion: 'conceptos' });
      await page.evaluate(() => window.scrollTo(0, 0));
      await tk(page, 'perfil', 'Rosa').click();
      await esperarEvento(page, 'entrada_app', { via: 'ver_como', id: 'rosa' });
      await esperarEvento(page, 'viewer_cambiado', { from: 'sofia', to: 'rosa', donde: 'portada' });
      await tk(page, 'guia').click();
      await esperarEvento(page, 'portada_vista', { n: 2, desde: 'app' });
      await tk(page, 'entrar').click();
      await esperarEvento(page, 'entrada_app', { via: 'entrar', n: 2 });
      await tk(page, 'guia').click();
      await tk(page, 'sistema').click();
      await esperarEvento(page, '$pageview', { pantalla: 'sistema' });
    });

    test('no participar: corta los eventos, se recuerda y se puede volver', async ({ page }) => {
      await abrir(page);
      await expect(page.locator('[data-zone="privacidad"]')).toContainText('Medimos de forma anónima');
      await tk(page, 'no-participar').click();
      await expect(page.locator('[data-zone="privacidad"]')).toContainText('no medimos');
      const antes = (await eventos(page)).length;
      await tk(page, 'entrar').click();
      await page.waitForTimeout(300);
      expect((await eventos(page)).length).toBe(antes);
      await expect(hoja(page)).toHaveCount(0); // tampoco aparece la pregunta de rol
      await page.reload();
      await expect(page.locator('[data-zone="privacidad"]')).toContainText('Volver a participar');
      expect((await eventos(page)).length).toBe(0);
      await tk(page, 'participar').click();
      await tk(page, 'entrar').click();
      await esperarEvento(page, 'entrada_app', { via: 'entrar' });
    });
  });
});

test.describe('Pregunta de rol', () => {
  let errores;
  test.beforeEach(async ({ page }) => { errores = vigilarErrores(page); await abrir(page, { rol: null }); });
  test.afterEach(() => expect(errores).toEqual([]));

  test('aparece la primera vez, se guarda y no vuelve a aparecer', async ({ page }) => {
    await tk(page, 'entrar').click();
    await expect(hoja(page)).toContainText('¿Cuál se parece más a vos?');
    await tk(page, 'rol', 'organizo').click();
    await esperarEvento(page, 'rol_declarado', { rol: 'organizo' });
    await expect(hoja(page)).toHaveCount(0);
    await tk(page, 'card-cta', 'a1').click();
    expect((await eventos(page, 'toma_registrada')).pop().rol_declarado).toBe('organizo');
    await tk(page, 'guia').click();
    await tk(page, 'entrar').click();
    await page.waitForTimeout(300);
    await expect(hoja(page)).toHaveCount(0);
    await page.reload();
    await tk(page, 'entrar').click();
    await page.waitForTimeout(300);
    await expect(hoja(page)).toHaveCount(0);
    expect((await eventos(page, 'entrada_app')).pop().rol_declarado).toBe('organizo');
  });

  test('en R2 no tapa el ＋: al responder vuelve la hoja del recorrido', async ({ page }) => {
    await tk(page, 'recorrido', 'R2').click();
    await expect(hoja(page)).toContainText('¿Cuál se parece más a vos?');
    await tk(page, 'rol', 'cuido').click();
    await expect(hoja(page)).toContainText('Sacar foto o subir documento');
  });

  test('en R3 se puede saltear y vuelve la pantalla bloqueada', async ({ page }) => {
    await tk(page, 'recorrido', 'R3').click();
    await expect(hoja(page)).toContainText('¿Cuál se parece más a vos?');
    await tk(page, 'rol-saltear').click();
    await esperarEvento(page, 'rol_salteado', { via: 'saltear' });
    await expect(page.locator('[data-zone="lock"]')).toBeVisible();
    expect(await nombres(page)).not.toContain('rol_declarado');
  });
});
