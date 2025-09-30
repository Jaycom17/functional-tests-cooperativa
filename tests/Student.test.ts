import { test, expect } from '@playwright/test';

/**
 * Pruebas de integración para la funcionalidad de estudiante.
 * Estas pruebas verifican que un estudiante pueda ingresar a una sala,
 * ya sea como un nuevo estudiante o retomando una sesión existente.
 * Se valida la navegación correcta y la visibilidad de elementos clave en la interfaz.
 */

const cedulaRandom = Math.floor(Math.random() * 1000000000);

/**
 * Test: Estudiante nuevo ingresa a una sala
 * Descripción: Verifica que un estudiante nuevo pueda ingresar a una sala utilizando un código de sala válido,
 * completar su información y acceder a la página principal del estudiante.
 */
test('Estudiante nuevo ingresa a una sala', async ({ page }) => {
    await page.goto('https://pruebasjaycom.shop/');

    await page.getByRole('textbox', { name: 'Código de la sala' }).fill('123456');
    await page.getByRole('button', { name: 'Ingresar' }).click();

    await expect(page).toHaveURL('https://pruebasjaycom.shop/middlewarestudent');

    await page.getByRole('button', { name: 'SI' }).click();
    await page.getByPlaceholder('Cedula').fill(cedulaRandom.toString());
    await page.getByRole('button', { name: 'Ingresar' }).click();

    await expect(page).toHaveURL('https://pruebasjaycom.shop/student');

    await expect(page.getByText('Selecciona el formulario que desea diligenciar')).toBeVisible();
});

/**
 * Test: Estudiante retoma sesión en una sala
 * Descripción: Verifica que un estudiante que ya ha ingresado previamente a una sala pueda retomar su sesión
 * utilizando el mismo código de sala y su cédula, accediendo correctamente a la página principal del estudiante.
 */
test('Estudiante retoma sesión en una sala', async ({ page }) => {
    await page.goto('https://pruebasjaycom.shop/');

    await page.getByRole('textbox', { name: 'Código de la sala' }).fill('123456');
    await page.getByRole('button', { name: 'Ingresar' }).click();

    await expect(page).toHaveURL('https://pruebasjaycom.shop/middlewarestudent');

    await page.getByRole('button', { name: 'NO' }).click();
    await page.getByPlaceholder('Cedula').fill('1002704060');
    await page.getByRole('button', { name: 'Buscar' }).click();

    await expect(page).toHaveURL('https://pruebasjaycom.shop/student');

    await expect(page.getByText('Selecciona el formulario que desea diligenciar')).toBeVisible();
});