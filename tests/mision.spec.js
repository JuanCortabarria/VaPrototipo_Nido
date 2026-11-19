// Modo misión: ?mision=1 → intro → (rol) → 4 misiones en orden aleatorio, con éxito, «No lo encuentro» y final.
const { test } = require('@playwright/test');
const { vigilarErrores, abrir, eventos, esperarEvento, tk, pantalla, hoja, barra, expect } = require('./helpers');

// Cómo resolver cada misión por un camino concreto, y qué camino tiene que quedar registrado.
const RESOLVER = {
  M1: { camino: 'tarjeta_hoy', fn: async page => { await tk(page, 'med-card').click(); } },
  M2: { camino: 'detalle', fn: async page => {
    await tk(page, 'card', 'a3').click();
    await pantalla(page, 'Detalle de actividad').getByRole('button', { name: 'No puedo' }).click();
    await hoja(page).getByRole('button', { name: 'Estoy lejos' }).click();
    await hoja(page).getByRole('button', { name: /Pedirle a Fernando/ }).click();
  } },
  M3: { camino: 'ficha_documentos', fn: async page => {
    await barra(page, 'Personas').click();
    await pantalla(page, 'Personas').getByRole('button', { name: /Antonio/ }).click();
    await pantalla(page, 'Ficha de persona').getByRole('button', { name: /Documentos/ }).click();
    await pantalla(page, 'Documentos').getByRole('button', { name: /Hemograma/ }).click();
  } },
  M4: { camino: 'ficha', fn: async page => {
    await barra(page, 'Personas').click();
    await pantalla(page, 'Personas').getByRole('button', { name: /Antonio/ }).click();
    await pantalla(page, 'Ficha de persona').getByRole('button', { name: /Quién ve la información de Antonio/ }).click();
  } }
};

test('misiones: intro, rol, éxito, «No lo encuentro» y final', async ({ page }) => {
  const errores = vigilarErrores(page);
  await abrir(page, { rol: null, extra: 'mision=1' });
  await expect(hoja(page)).toContainText('Te vamos a pedir que encuentres 4 cosas');
  await expect(hoja(page)).toContainText('Medimos de forma anónima'); // entró sin pasar por la portada
  expect((await eventos(page, 'portada_vista')).length).toBe(0);
  await tk(page, 'mision-empezar').click();
  await expect(hoja(page)).toContainText('¿Cuál se parece más a vos?');
  await tk(page, 'rol', 'mirando').click();
  const modo = await esperarEvento(page, 'mision_modo', { desde: 'url' });
  const orden = modo.orden.split(',');
  expect(orden.sort()).toEqual(['M1', 'M2', 'M3', 'M4']);
  const real = modo.orden.split(',');

  for (let i = 0; i < 4; i++) {
    const k = real[i];
    const ini = await esperarEvento(page, 'mision_iniciada', { mision: k, n_orden: i + 1 });
    expect(ini.modo).toBe('mision');
    await expect(page.locator('[data-zone="mision"]').first()).toContainText(i + 1 + '/4');
    if (i === 1) {
      await tk(page, 'no-lo-encuentro').click();
      const ab = await esperarEvento(page, 'mision_abandonada', { mision: k, motivo: 'no_lo_encuentro' });
      expect(ab.tiempo_s).toBeGreaterThanOrEqual(0);
      await expect(page.locator('[data-zone="mision"]').first()).toContainText('Estaba en:');
    } else {
      await RESOLVER[k].fn(page);
      const ok = await esperarEvento(page, 'mision_completada', { mision: k });
      expect(ok.camino).toBe(RESOLVER[k].camino);
      expect(ok.clics).toBeGreaterThan(0);
      expect(ok.pantallas.startsWith('hoy')).toBe(true);
      await expect(page.locator('[data-zone="mision"]').first()).toContainText('¡Lo encontraste!');
    }
    await tk(page, 'mision-siguiente').click();
  }
  const fin = await esperarEvento(page, 'misiones_terminadas', {});
  expect(fin).toMatchObject({ completadas: 3, no_encontradas: 1 });
  await tk(page, 'mision-salir').click();
  await expect(page.locator('[data-zone="mision"]')).toHaveCount(0);
  expect(errores).toEqual([]);
});

test('misión desde la portada; volver a la Guía la abandona', async ({ page }) => {
  const errores = vigilarErrores(page);
  await abrir(page);
  await tk(page, 'mision').click();
  await esperarEvento(page, 'entrada_app', { via: 'mision' });
  await expect(hoja(page)).not.toContainText('Medimos de forma anónima'); // ya la vio en la portada
  await tk(page, 'mision-empezar').click();
  const ini = await esperarEvento(page, 'mision_iniciada', { n_orden: 1 });
  // En el celular la consigna tapa la barra de demo y trae su propio «<»; en escritorio está la Guía de siempre.
  await page.locator('[data-track="guia"]').last().click();
  await esperarEvento(page, 'mision_abandonada', { mision: ini.mision, motivo: 'volvio_a_guia' });
  expect(errores).toEqual([]);
});
