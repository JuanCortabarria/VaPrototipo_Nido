// Cada recorrido de punta a punta: inicio, pasos en orden, final y propiedades globales.
const { test } = require('@playwright/test');
const { vigilarErrores, abrir, eventos, esperarEvento, tk, pantalla, hoja, barra, conGlobales, expect } = require('./helpers');

async function pasos(page, k) { return (await eventos(page, 'recorrido_paso')).filter(e => e.recorrido === k).map(e => e.paso); }

test.describe('Recorridos', () => {
  let errores;
  test.beforeEach(async ({ page }) => { errores = vigilarErrores(page); await abrir(page); });
  test.afterEach(() => expect(errores).toEqual([]));

  test('R1 · Sofía revisa su día', async ({ page }) => {
    await tk(page, 'recorrido', 'R1').click();
    const ini = await esperarEvento(page, 'recorrido_iniciado', { recorrido: 'R1' });
    expect(ini).toMatchObject({ tour_activo: 'R1', modo: 'guiado', viewer: 'sofia' });
    conGlobales(ini);
    await tk(page, 'card', 'a1').click();
    await pantalla(page, 'Detalle de actividad').getByRole('button', { name: /Tomada$/ }).click();
    await esperarEvento(page, 'toma_registrada', { act_id: 'a1', via: 'detalle', resultado: 'tomada' });
    await tk(page, 'deshacer').click();
    const fin = await esperarEvento(page, 'recorrido_completado', { recorrido: 'R1' });
    expect(fin.pasos_hechos).toBe(3);
    expect(await pasos(page, 'R1')).toEqual(['abrir_tarjeta', 'tomada', 'deshacer']);
    await esperarEvento(page, 'toma_deshecha', { act_id: 'a1', via: 'toast' });
    // Después de completar, el modo vuelve a ser libre
    await barra(page, 'Personas').click();
    expect((await eventos(page, 'nav')).pop()).toMatchObject({ tour_activo: null, modo: 'libre' });
  });

  test('R2 · De la indicación a las tomas', async ({ page }) => {
    await tk(page, 'recorrido', 'R2').click();
    await esperarEvento(page, 'recorrido_iniciado', { recorrido: 'R2' });
    await hoja(page).getByRole('button', { name: /Sacar foto o subir documento/ }).click();
    await page.getByRole('button', { name: 'Sacar foto', exact: true }).click();
    await page.getByRole('button', { name: 'Leer la indicación' }).click();
    await page.getByRole('button', { name: 'Confirmar y ver el plan' }).click();
    await page.getByRole('button', { name: 'Crear plan' }).click();
    await esperarEvento(page, 'plan_creado', { para: 'antonio', items: 3 });
    await page.getByRole('button', { name: 'Reponer' }).click();
    await esperarEvento(page, 'recorrido_completado', { recorrido: 'R2' });
    expect(await pasos(page, 'R2')).toEqual(['opcion_foto', 'foto', 'revision', 'plan', 'plan_creado', 'reponer']);
    // «Reponer» abre C1: el concepto queda registrado con origen «recorrido»
    await esperarEvento(page, 'concepto_iniciado', { concepto: 'C1', origen: 'recorrido', recorrido: 'R2' });
    await esperarEvento(page, 'plus_opcion', { opcion: 'foto' });
  });

  test('R3 · «No puedo» y reasignación', async ({ page }) => {
    await tk(page, 'recorrido', 'R3').click();
    await esperarEvento(page, '$pageview', { pantalla: 'bloqueo' });
    await page.locator('[data-zone="lock"]').getByRole('button', { name: 'No puedo' }).click();
    await hoja(page).getByRole('button', { name: 'Estoy lejos' }).click();
    await hoja(page).getByRole('button', { name: /Pedirle a Fernando/ }).click();
    const np = await esperarEvento(page, 'no_puedo', { act_id: 'a3' });
    expect(np).toMatchObject({ modo: 'pedir', a_quien: 'fernando', motivo: 'lejos', origen: 'bloqueo' });
    await tk(page, 'card', 'a3').click();
    await esperarEvento(page, 'recorrido_completado', { recorrido: 'R3' });
    expect(await pasos(page, 'R3')).toEqual(['no_puedo', 'motivo', 'resolver', 'tarjeta_lucia']);
  });

  test('R4 · Permisos y representante', async ({ page }) => {
    await tk(page, 'recorrido', 'R4').click();
    await esperarEvento(page, '$pageview', { pantalla: 'perms', pantalla_param: 'antonio' });
    await pantalla(page, 'Permisos').getByRole('switch', { name: 'Ver información de salud' }).first().click();
    await esperarEvento(page, 'permiso_cambiado', { de: 'antonio', para: 'rosa', permiso: 'salud', valor: true });
    await tk(page, 'ver-como', 'Rosa').click();
    await esperarEvento(page, 'viewer_cambiado', { from: 'sofia', to: 'rosa', donde: 'barra_demo' });
    await esperarEvento(page, 'recorrido_completado', { recorrido: 'R4' });
    expect(await pasos(page, 'R4')).toEqual(['permiso_rosa', 'ver_como_rosa']);
  });

  test('R5 · Preparar una consulta', async ({ page }) => {
    await tk(page, 'recorrido', 'R5').click();
    await pantalla(page, 'Detalle de actividad').getByRole('button', { name: 'Adjuntar desde documentos' }).click();
    await hoja(page).getByRole('button', { name: /Ecocardiograma/ }).click();
    await esperarEvento(page, 'adjunto_agregado', { act_id: 'a2', doc_id: 'd2', sugerido: true });
    await pantalla(page, 'Detalle de actividad').getByRole('button', { name: /Compartir resumen de medicación/ }).click();
    await hoja(page).getByRole('button', { name: 'Compartir' }).click();
    await esperarEvento(page, 'resumen_compartido', { desde: 'consulta' });
    await esperarEvento(page, 'recorrido_completado', { recorrido: 'R5' });
    expect(await pasos(page, 'R5')).toEqual(['adjuntar', 'adjuntado', 'resumen', 'compartido']);
  });

  test('desvío y abandono', async ({ page }) => {
    await tk(page, 'recorrido', 'R5').click();
    await barra(page, 'Asistente').click();
    await esperarEvento(page, 'recorrido_desvio', { recorrido: 'R5', a: 'asistente', paso_actual: 'inicio' });
    await tk(page, 'guia').click();
    await esperarEvento(page, 'recorrido_abandonado', { recorrido: 'R5', motivo: 'volvio_a_guia' });
    await tk(page, 'recorrido', 'R1').click();
    await esperarEvento(page, 'recorrido_iniciado', { recorrido: 'R1' });
  });
});
