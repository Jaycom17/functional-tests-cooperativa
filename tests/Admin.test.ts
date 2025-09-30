import { test, expect } from '@playwright/test';

/**
 * Pruebas de integración para la funcionalidad de administrador.
 * Estas pruebas verifican que un administrador pueda iniciar sesión correctamente,
 * manejar errores de autenticación y crear nuevos docentes en el sistema.
 * Se valida la navegación correcta y la visibilidad de elementos clave en la interfaz.
 */

/**
 * Test: Inicio de sesión correcto admin
 * Descripción: Verifica que un administrador pueda iniciar sesión con credenciales válidas
 * y sea redirigido a la página principal del administrador.
 */
test('Inicio de sesión correcto admin', async ({ page }) => {
  await page.goto('https://pruebasjaycom.shop/');

  await page.getByRole('link', { name: '¡Inicia sesión!' }).click();

  await page.getByRole('textbox', { name: 'Correo electrónico' }).fill('admin@cooperativa.com');
  await page.getByRole('textbox', { name: 'Contraseña' }).fill('Admin123@');

  await page.getByRole('button', { name: 'Ingresar' }).click();

  await expect(page).toHaveURL('https://pruebasjaycom.shop/admin');
});

/**
 * Test: Inicio de sesión con credenciales incorrectas admin
 * Descripción: Verifica que al intentar iniciar sesión con credenciales inválidas,
 * el sistema muestre un mensaje de error y no permita el acceso a la página del administrador.
 */
test('Inicio de sesión con credenciales incorrectas admin', async ({ page }) => {
  await page.goto('https://pruebasjaycom.shop/');

  await page.getByRole('link', { name: '¡Inicia sesión!' }).click();

  await page.getByRole('textbox', { name: 'Correo electrónico' }).fill('admin@gmail.com');
  await page.getByRole('textbox', { name: 'Contraseña' }).fill('Admin1235@');

  await page.getByRole('button', { name: 'Ingresar' }).click();

  await expect(page.getByText('Credenciales incorrectas')).toBeVisible();

  await expect(page).toHaveURL('https://pruebasjaycom.shop/login');
});

/**
 * Test: Creación de un docente con datos correctos y redirección
 * Descripción: Verifica que un administrador pueda crear un nuevo docente
 * con datos válidos, y que después de la creación, el sistema redirija correctamente
 * a la página principal del administrador mostrando el nuevo docente en la lista.
 */
test('Creación de un docente con datos correctos y redirección', async ({ page }) => {
  await page.goto('https://pruebasjaycom.shop/');

  await page.getByRole('link', { name: '¡Inicia sesión!' }).click();
  
  await page.getByRole('textbox', { name: 'Correo electrónico' }).fill('admin@cooperativa.com');
  await page.getByRole('textbox', { name: 'Contraseña' }).fill('Admin123@');
  await page.getByRole('button', { name: 'Ingresar' }).click();

  await expect(page).toHaveURL('https://pruebasjaycom.shop/admin');

  await page.getByRole('link', { name: 'Crear profesor' }).click();

  await page.getByRole('textbox', { name: 'Nombre' }).fill('Juan');
  await page.getByRole('textbox', { name: 'Correo electronico' }).fill(`juan${Math.floor(Math.random() * 100)}@gmail.com`);
  await page.getByRole('textbox', { name: 'Contraseña', exact: true }).fill('Admin123@');
  await page.getByRole('textbox', { name: 'Repita la contraseña' }).fill('Admin123@');
  await page.getByRole('button', { name: 'Confirmar' }).click();

  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  
  await expect(page).toHaveURL('https://pruebasjaycom.shop/admin');

  await expect(page.getByText('juan1@gmail.com')).toBeVisible();
});

/**
 * Test: Creación de un docente con datos errados
 * Descripción: Verifica que al intentar crear un docente con un correo electrónico
 * que ya existe en el sistema, se muestre un mensaje de error adecuado.
 * NOTA: Este test depende de que el correo 'juan1@gmail.com' ya esté registrado.
 */
test('Creación de un docente con datos errados', async ({ page }) => {
  await page.goto('https://pruebasjaycom.shop/');

  await page.getByRole('link', { name: '¡Inicia sesión!' }).click();
  
  await page.getByRole('textbox', { name: 'Correo electrónico' }).fill('admin@cooperativa.com');
  await page.getByRole('textbox', { name: 'Contraseña' }).fill('Admin123@');
  await page.getByRole('button', { name: 'Ingresar' }).click();

  await expect(page).toHaveURL('https://pruebasjaycom.shop/admin');

  await page.getByRole('link', { name: 'Crear profesor' }).click();

  await page.getByRole('textbox', { name: 'Nombre' }).fill('Juan');
  await page.getByRole('textbox', { name: 'Correo electronico' }).fill('juan1@gmail.com');
  await page.getByRole('textbox', { name: 'Contraseña', exact: true }).fill('Admin123@');
  await page.getByRole('textbox', { name: 'Repita la contraseña' }).fill('Admin123@');
  await page.getByRole('button', { name: 'Confirmar' }).click();

  await expect(page.getByText('Usuario con email juan1@gmail.com ya existe.')).toBeVisible();
});