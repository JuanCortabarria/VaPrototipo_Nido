// Conceptos: inicio, interacción, hito de uso real, salida y la encuesta «¿Esto te serviría en tu familia?».
const { test } = require('@playwright/test');
const { vigilarErrores, abrir, eventos, esperarEvento, tk, pantalla, hoja, barra, conGlobales, expect } = require('./helpers');

test.describe('Conceptos', () => {
  let errores;
  test.beforeEach(async ({ page }) => { errores = vigilarErrores(page); await abrir(page, { orden: 'C1,C2,C3,C4' }); });
  test.afterEach(() => expect(errores).toEqual([]));

  test('C1 · Comprar medicamentos: elegir farmacia, uso real, encuesta con comentario y una sola vez por sesión', async ({ page }) => {
    await tk(page, 'concepto', 'C1').click();
    const click = await esperarEvento(page, 'concepto_click', { concepto: 'C1' });
    expect(click).toMatchObject({ posicion: 1, orden: 'C1,C2,C3,C4' });
    const ini = await esperarEvento(page, 'concepto_iniciado', { concepto: 'C1' });
    expect(ini).toMatchObject({ origen: 'portada', tour_activo: 'C1', modo: 'guiado' });
    conGlobales(ini);
    await pantalla(page, 'C1 Farmacia').getByRole('button', { name: 'Una caja más' }).first().click();
    await esperarEvento(page, 'concepto_interaccion', { concepto: 'C1' });
    // La más barata viene elegida; elegir otra en la lista también cuenta
    await tk(page, 'farmacia', 'centro').click();
    await esperarEvento(page, 'farmacia_elegida', { farmacia: 'centro', mas_barata: false });
    await page.getByRole('button', { name: /^Pedir en Farmacia Centro/ }).click();
    await esperarEvento(page, 'pedido_enviado', { lista_editada: true, farmacia: 'centro' });
    await esperarEvento(page, 'concepto_completado', { concepto: 'C1', hito: 'pedido_enviado' });
    // Se completó: el modo deja de ser guiado
    expect((await eventos(page, 'concepto_completado')).pop().modo).toBe('libre');

    await page.getByRole('button', { name: 'Volver a medicación' }).click();
    await esperarEvento(page, 'concepto_salida', { concepto: 'C1', completo: true, motivo: 'atras' });
    await expect(hoja(page)).toContainText('¿Esto te serviría en tu familia?');
    await hoja(page).getByRole('button', { name: 'Sí, mucho' }).click();
    const enc = await esperarEvento(page, 'concepto_encuesta', { concepto: 'C1' });
    expect(enc).toMatchObject({ respuesta: 'si_mucho', completo_concepto: true, origen: 'portada' });
    await hoja(page).locator('textarea').fill('Me ahorraría ir a la farmacia. Mi mail es ana@ejemplo.com y mi cel 099 123 456');
    await hoja(page).getByRole('button', { name: 'Enviar' }).click();
    const com = await esperarEvento(page, 'concepto_encuesta_comentario', { concepto: 'C1' });
    expect(com.comentario).toContain('Me ahorraría ir a la farmacia');
    expect(com.comentario).not.toContain('ana@ejemplo.com');
    expect(com.comentario).not.toContain('099 123 456');
    await expect(hoja(page)).toHaveCount(0);

    // Volver a entrar y salir: no se pregunta de nuevo
    await page.getByRole('button', { name: 'Reponer' }).click();
    await esperarEvento(page, 'concepto_iniciado', { concepto: 'C1', visita: 2, origen: 'app' });
    await page.locator('[data-track="back"]').click();
    await esperarEvento(page, 'concepto_salida', { concepto: 'C1', motivo: 'atras' });
    await page.waitForTimeout(300);
    await expect(hoja(page)).toHaveCount(0);
    expect((await eventos(page, 'concepto_encuesta_vista')).length).toBe(1);
  });

  test('C2 · Ubicación en tiempo real: pausar es uso real; la encuesta se cierra con la X', async ({ page }) => {
    await tk(page, 'concepto', 'C2').click();
    await esperarEvento(page, 'concepto_iniciado', { concepto: 'C2', origen: 'portada' });
    await expect(pantalla(page, 'C2 Ubicación')).toContainText('Camino a la Policlínica Centro');
    await tk(page, 'ubicacion-persona', 'Fernando').click();
    await esperarEvento(page, 'ubicacion_configurada', { accion: 'agregar_fernando' });
    await esperarEvento(page, 'concepto_completado', { concepto: 'C2', hito: 'ubicacion_configurada' });
    await tk(page, 'ubicacion-pausar').click();
    await esperarEvento(page, 'ubicacion_configurada', { accion: 'pausar' });
    await expect(pantalla(page, 'C2 Ubicación')).toContainText('En pausa');
    await tk(page, 'ubicacion-reanudar').click();
    await esperarEvento(page, 'ubicacion_configurada', { accion: 'reanudar' });
    await page.locator('[data-track="back"]').click();
    await expect(hoja(page)).toContainText('Ubicación en tiempo real');
    await tk(page, 'sheet-close').click();
    await esperarEvento(page, 'concepto_encuesta_cerrada', { concepto: 'C2', paso: 1 });
    expect(await eventos(page, 'concepto_encuesta')).toEqual([]);
  });

  test('C3 · WhatsApp con formulario: al volver a la Guía la encuesta aparece antes y Saltear sigue a la portada', async ({ page }) => {
    await tk(page, 'concepto', 'C3').click();
    await tk(page, 'wa-abrir-formulario').click();
    await esperarEvento(page, 'whatsapp_formulario_abierto');
    await pantalla(page, 'C3 WhatsApp').getByRole('button', { name: '08:00', exact: true }).click();
    await tk(page, 'wa-enviar').click();
    await esperarEvento(page, 'whatsapp_respuesta', { respuesta: 'si', via: 'formulario' });
    await expect(pantalla(page, 'C3 WhatsApp')).toContainText('Se la di a las 08:00');
    await esperarEvento(page, 'concepto_completado', { concepto: 'C3', hito: 'whatsapp_respuesta' });
    await tk(page, 'guia').click();
    await expect(hoja(page)).toContainText('WhatsApp con formulario');
    await hoja(page).getByRole('button', { name: 'Puede ser' }).click();
    await hoja(page).getByRole('button', { name: 'Saltear' }).click();
    await esperarEvento(page, 'concepto_encuesta', { concepto: 'C3', respuesta: 'puede_ser' });
    await esperarEvento(page, 'portada_vista', { desde: 'app' });
    await esperarEvento(page, 'concepto_salida', { concepto: 'C3', motivo: 'portada' });
    expect(await eventos(page, 'concepto_encuesta_comentario')).toEqual([]);
    await expect(page.getByRole('heading', { name: 'Nido', exact: true })).toBeVisible();
  });

  test('C4 · Dispositivos: tocar un punto es uso real; tocar un registro es un clic muerto con interés', async ({ page }) => {
    await tk(page, 'concepto', 'C4').click();
    await tk(page, 'c4-punto', '21 oct').click();
    await esperarEvento(page, 'valor_consultado', { indice: 1, es_ultimo: false, fuente: 'disp' });
    await expect(pantalla(page, 'C4 Valores')).toContainText('1 h 12 min después del Losartán');
    await esperarEvento(page, 'concepto_completado', { concepto: 'C4', hito: 'valor_consultado' });
    await tk(page, 'c4-registro').click();
    await esperarEvento(page, 'dead_click', { track: 'c4-registro', screen_label: 'C4 Valores' });
    await esperarEvento(page, 'concepto_interaccion', { concepto: 'C4', tocable: false });
    await barra(page, 'Hoy').click();
    await esperarEvento(page, 'concepto_salida', { concepto: 'C4', motivo: 'pestana' });
    await hoja(page).getByRole('button', { name: 'No', exact: true }).click();
    await esperarEvento(page, 'concepto_encuesta', { concepto: 'C4', respuesta: 'no', completo_concepto: true });
    await hoja(page).getByRole('button', { name: 'Saltear' }).click();
    await expect(hoja(page)).toHaveCount(0);
  });

  test('entrada orgánica: C4 desde la ficha de Antonio cuenta como origen «app»', async ({ page }) => {
    await tk(page, 'entrar').click();
    await barra(page, 'Personas').click();
    await pantalla(page, 'Personas').getByRole('button', { name: /Antonio/ }).click();
    await pantalla(page, 'Ficha de persona').getByRole('button', { name: /Valores registrados/ }).click();
    const ini = await esperarEvento(page, 'concepto_iniciado', { concepto: 'C4' });
    expect(ini).toMatchObject({ origen: 'app', desde: 'persona', modo: 'libre' });
    // Una visita corta y sin tocar nada no dispara la encuesta
    await page.locator('[data-track="back"]').click();
    await esperarEvento(page, 'concepto_salida', { concepto: 'C4' });
    await page.waitForTimeout(300);
    await expect(hoja(page)).toHaveCount(0);
  });
});
