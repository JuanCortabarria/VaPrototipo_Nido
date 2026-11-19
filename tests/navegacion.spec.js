// Captura automática: ui_click, dead_click, nav con su vía, pantallas virtuales, deslizamiento,
// hallabilidad de Medicación y el resumen de la sesión.
const { test } = require('@playwright/test');
const { vigilarErrores, abrir, eventos, ultimo, esperarEvento, tk, pantalla, hoja, barra, conGlobales, expect } = require('./helpers');

test.describe('Navegación y clics', () => {
  let errores;
  test.beforeEach(async ({ page }) => { errores = vigilarErrores(page); await abrir(page); await tk(page, 'entrar').click(); });
  test.afterEach(() => expect(errores).toEqual([]));

  test('ui_click con pantalla, id estable y rol; nav con vía; pantallas virtuales en el #hash', async ({ page }) => {
    await barra(page, 'Personas').click();
    const c = (await eventos(page, 'ui_click')).pop();
    expect(c).toMatchObject({ el_id: 'Barra>Personas', role: 'tab-bar', zone: 'tab-bar', label: 'Personas', screen_label: 'Hoy' });
    conGlobales(c);
    await esperarEvento(page, 'nav', { tipo: 'pantalla', from: 'hoy', to: 'personas', via: 'tab-bar' });
    const pv = await esperarEvento(page, '$pageview', { pantalla: 'personas' });
    expect(pv.$current_url).toMatch(/#\/app\/personas$/);
    expect(pv.$current_url).not.toContain('?'); // sin ?debug=1&analytics=1: los caminos salen limpios
    expect(pv.$pathname).toBe('/app/personas');
    expect(new URL(page.url()).hash).toBe('#/app/personas');

    await pantalla(page, 'Personas').getByRole('button', { name: /Antonio/ }).click();
    const fila = (await eventos(page, 'ui_click')).pop();
    expect(fila).toMatchObject({ el_id: 'Personas>{persona} Papá de {persona} · {n} años', persona: 'antonio', role: 'list-row' });
    await page.locator('[data-track="back"]').click();
    await esperarEvento(page, 'nav', { from: 'persona', to: 'personas', via: 'back-button' });

    await tk(page, 'plus').click();
    await esperarEvento(page, 'nav', { tipo: 'hoja', to: 'hoja:plus' });
    await hoja(page).getByRole('button', { name: /Nueva actividad/ }).click();
    await esperarEvento(page, 'plus_opcion', { opcion: 'nueva_actividad' });
    // El texto que se escribe nunca se manda
    await pantalla(page, 'Nueva actividad').locator('input').first().fill('Consulta con mi cardióloga Dra. Pérez');
    const inp = await esperarEvento(page, 'ui_input', { screen_label: 'Nueva actividad' });
    expect(JSON.stringify(await eventos(page))).not.toContain('Pérez');
    expect(inp.campo).toBe('Ej.: Consulta con cardiología');
  });

  test('clics muertos sobre texto que no se puede tocar', async ({ page }) => {
    await pantalla(page, 'Hoy').getByText('Buen día, Sofía').click();
    const d = await esperarEvento(page, 'dead_click', { screen_label: 'Hoy' });
    expect(d).toMatchObject({ label: 'Buen día, Sofía', tipo: 'texto' });
    // Un botón de verdad no es un clic muerto
    const antes = (await eventos(page, 'dead_click')).length;
    await barra(page, 'Calendario').click();
    expect((await eventos(page, 'dead_click')).length).toBe(antes);
  });

  test('deslizar una tarjeta a la derecha la completa y queda como card_action por swipe', async ({ page }) => {
    const card = tk(page, 'card', 'a1');
    const b = await card.boundingBox();
    await page.mouse.move(b.x + 40, b.y + b.height / 2);
    await page.mouse.down();
    for (let i = 1; i <= 8; i++) await page.mouse.move(b.x + 40 + i * 20, b.y + b.height / 2);
    await page.mouse.up();
    await esperarEvento(page, 'card_swipe', { act_id: 'a1', direccion: 'derecha', resultado: 'completar' });
    await esperarEvento(page, 'toma_registrada', { act_id: 'a1', via: 'swipe' });
    await esperarEvento(page, 'card_action', { accion: 'completar', via: 'swipe', act_id: 'a1' });
  });

  test('hallabilidad de Medicación: camino y tiempo desde la entrada', async ({ page }) => {
    await tk(page, 'med-card').click();
    const m = await esperarEvento(page, 'medicacion_alcanzada', { camino: 'tarjeta_hoy' });
    expect(typeof m.segundos_desde_entrada).toBe('number');
    await page.locator('[data-track="back"]').click();
    await tk(page, 'card', 'a1').click();
    await tk(page, 'ver-medicacion').click();
    await page.waitForTimeout(200);
    expect((await eventos(page, 'medicacion_alcanzada')).length).toBe(1); // una vez por sesión
  });

  test('sesion_resumen al ocultar la página', async ({ page }) => {
    await tk(page, 'card-cta', 'a1').click();
    await page.evaluate(() => window.dispatchEvent(new Event('pagehide')));
    const r = await ultimo(page, 'sesion_resumen');
    expect(r).toMatchObject({ final: true, entro_app: true, via_entrada: 'entrar', completar_boton: 1, rebote: false });
    expect(r.clics).toBeGreaterThanOrEqual(2);
    expect(r.pantallas).toContain('hoy');
    for (const k of ['c1', 'c2', 'c3', 'c4']) expect(r).toHaveProperty(k + '_posicion');
    for (const k of ['r1', 'r2', 'r3', 'r4', 'r5']) expect(r).toHaveProperty(k + '_completado', false);
  });
});

test('vista de Antonio: ayuda_pedida y Mis medicamentos', async ({ page }) => {
  const errores = vigilarErrores(page);
  await abrir(page);
  await tk(page, 'perfil', 'Antonio').click();
  await esperarEvento(page, '$pageview', { pantalla: 'simple' });
  await page.getByRole('button', { name: 'Mis medicamentos' }).click();
  await esperarEvento(page, 'medicacion_alcanzada', { camino: 'vista_antonio' });
  await page.getByRole('button', { name: 'Necesito ayuda' }).click();
  await hoja(page).getByRole('button', { name: 'Sí, avisar' }).click();
  await esperarEvento(page, 'ayuda_pedida', { viewer: 'antonio' });
  expect(errores).toEqual([]);
});

test('Asistente: el texto libre se cuenta pero no se guarda', async ({ page }) => {
  const errores = vigilarErrores(page);
  await abrir(page);
  await tk(page, 'entrar').click();
  await barra(page, 'Asistente').click();
  await pantalla(page, 'Asistente').getByRole('button', { name: /¿Qué hay para hoy\?/ }).click();
  await esperarEvento(page, 'pregunta_asistente', { tipo: 'sugerencia', texto: '¿Qué hay para hoy?', respuesta: 'hoy' });
  await pantalla(page, 'Asistente').getByPlaceholder('Preguntale a Nido').fill('mi papá Juan tiene fiebre');
  await page.getByRole('button', { name: 'Enviar' }).click();
  const libre = await esperarEvento(page, 'pregunta_asistente', { tipo: 'libre' });
  expect(libre.texto).toBeUndefined();
  expect(libre.largo).toBe('mi papá Juan tiene fiebre'.length);
  expect(JSON.stringify(await eventos(page))).not.toContain('fiebre');
  expect(errores).toEqual([]);
});
