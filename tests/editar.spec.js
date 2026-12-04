// Editar y reprogramar actividades (RF-ACT-03, 04, 08, 09 y RF-AVI-08).
const { test } = require('@playwright/test');
const { vigilarErrores, abrir, esperarEvento, tk, pantalla, hoja, expect } = require('./helpers');

const editar = page => pantalla(page, 'Editar actividad');
const detalle = page => pantalla(page, 'Detalle de actividad');

async function abrirEdicion(page, id) {
  await tk(page, 'card', id).click();
  await tk(page, 'editar').click();
  await esperarEvento(page, 'editar_abierto', { act_id: id });
}

test.describe('Editar actividades', () => {
  let errores;
  test.beforeEach(async ({ page }) => { errores = vigilarErrores(page); await abrir(page); await tk(page, 'entrar').click(); });
  test.afterEach(() => expect(errores).toEqual([]));

  test('toma que se repite · solo esta vez, con aviso a quien la hace y deshacer', async ({ page }) => {
    await abrirEdicion(page, 'a1');
    const guardar = tk(page, 'editar-guardar');
    await expect(guardar).toBeDisabled(); // sin cambios no se puede guardar
    await editar(page).getByRole('button', { name: '15 minutos después' }).click();
    await expect(editar(page)).toContainText('Hora: 08:00 → 08:15');
    await expect(editar(page)).toContainText('Le vamos a avisar a Rosa');
    await guardar.click();
    // Se repite todos los días: pregunta a qué aplica
    await expect(hoja(page)).toContainText('Cambia solo la de hoy. Las próximas quedan como estaban.');
    await tk(page, 'alcance', 'una').click();
    const ev = await esperarEvento(page, 'actividad_editada', { act_id: 'a1' });
    expect(ev).toMatchObject({ tipo: 'toma', alcance: 'una', avisados: 1 });
    await expect(detalle(page)).toContainText('Cambiada solo esta vez · normalmente a las 08:00');
    await expect(detalle(page)).toContainText('hora 08:00 → 08:15 · solo esta vez');
    await expect(page.getByText(/Cambios guardados · le avisamos a Rosa/)).toBeVisible();
    await tk(page, 'deshacer').click();
    await expect(detalle(page)).not.toContainText('Cambiada solo esta vez');
    await expect(detalle(page)).toContainText('08:00');
  });

  test('toma · esta y las próximas cambia el plan y Rosa lo ve en Novedades', async ({ page }) => {
    await abrirEdicion(page, 'a4');
    await editar(page).getByRole('button', { name: '15 minutos antes' }).click();
    await tk(page, 'editar-guardar').click();
    await tk(page, 'alcance', 'proximas').click();
    await esperarEvento(page, 'actividad_editada', { act_id: 'a4', alcance: 'proximas' });
    // No queda como excepción: es la nueva hora de siempre
    await expect(detalle(page)).not.toContainText('Cambiada solo esta vez');
    await expect(detalle(page)).toContainText('20:45');
    await tk(page, 'ver-como', 'Rosa').click();
    await page.locator('[data-zone="tab-bar"]').getByRole('button', { name: /Alertas/ }).click();
    await expect(page.getByText(/Sofía cambió «Tomar Atorvastatina 20 mg»: hora 21:00 → 20:45/)).toBeVisible();
  });

  test('consulta sin repetición · cambia el día y guarda sin preguntar', async ({ page }) => {
    await abrirEdicion(page, 'a2');
    await editar(page).getByRole('button', { name: 'Día siguiente' }).click();
    await expect(editar(page)).toContainText('Día: Hoy → Mañana');
    await tk(page, 'editar-guardar').click();
    const ev = await esperarEvento(page, 'actividad_editada', { act_id: 'a2' });
    expect(ev).toMatchObject({ tipo: 'consulta', alcance: 'unica' });
    await expect(hoja(page)).toHaveCount(0);
    await expect(detalle(page)).toContainText('Mañana');
  });

  test('permisos · Antonio no edita, Lucía edita lo suyo, Rosa edita la toma de Antonio', async ({ page }) => {
    await tk(page, 'ver-como', 'Rosa').click();
    await tk(page, 'card', 'a1').click();
    await expect(tk(page, 'editar')).toBeVisible();
    await page.locator('[data-track="back"]').click();

    await tk(page, 'ver-como', 'Lucía').click();
    await tk(page, 'card', 'a3').click();
    await expect(tk(page, 'editar')).toBeVisible();

    await tk(page, 'ver-como', 'Antonio').click();
    await expect(page.locator('[data-track="editar"]')).toHaveCount(0);
  });
});
