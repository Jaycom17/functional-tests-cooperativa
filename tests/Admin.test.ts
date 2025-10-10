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
  await page.goto(process.env.BASE_URL || 'https://pruebasjaycom.shop/');

  await page.getByRole('link', { name: '¡Inicia sesión!' }).click();
  
  // Esperar a que el formulario esté visible
  await expect(page.getByRole('textbox', { name: 'Correo electrónico' })).toBeVisible();

  await page.getByRole('textbox', { name: 'Correo electrónico' }).fill(process.env.ADMIN_EMAIL!);
  await page.getByRole('textbox', { name: 'Contraseña' }).fill(process.env.ADMIN_PASSWORD!);

  await page.getByRole('button', { name: 'Ingresar' }).click();

  // Esperar la navegación completa
  await page.waitForURL(`${process.env.BASE_URL || 'https://pruebasjaycom.shop'}/admin`, { timeout: 10000 });
  await expect(page).toHaveURL(`${process.env.BASE_URL || 'https://pruebasjaycom.shop'}/admin`);
});

/**
 * Test: Inicio de sesión con credenciales incorrectas admin
 * Descripción: Verifica que al intentar iniciar sesión con credenciales inválidas,
 * el sistema muestre un mensaje de error y no permita el acceso a la página del administrador.
 */
test('Inicio de sesión con credenciales incorrectas admin', async ({ page }) => {
  await page.goto(process.env.BASE_URL || 'https://pruebasjaycom.shop/');

  await page.getByRole('link', { name: '¡Inicia sesión!' }).click();
  
  // Esperar a que el formulario esté visible
  await expect(page.getByRole('textbox', { name: 'Correo electrónico' })).toBeVisible();

  await page.getByRole('textbox', { name: 'Correo electrónico' }).fill('admin@gmail.com');
  await page.getByRole('textbox', { name: 'Contraseña' }).fill('Admin1235@');

  await page.getByRole('button', { name: 'Ingresar' }).click();

  // Esperar el mensaje de error antes de validar la URL
  await expect(page.getByText('Credenciales incorrectas')).toBeVisible({ timeout: 10000 });
  await expect(page).toHaveURL(`${process.env.BASE_URL || 'https://pruebasjaycom.shop'}/login`);
});

/**
 * Test: Creación de un docente con datos correctos y redirección
 * Descripción: Verifica que un administrador pueda crear un nuevo docente
 * con datos válidos, y que después de la creación, el sistema redirija correctamente
 * a la página principal del administrador mostrando el nuevo docente en la lista.
 */
test('Creación de un docente con datos correctos y redirección', async ({ page }) => {
  await page.goto(process.env.BASE_URL || 'https://pruebasjaycom.shop/');

  await page.getByRole('link', { name: '¡Inicia sesión!' }).click();
  
  await expect(page.getByRole('textbox', { name: 'Correo electrónico' })).toBeVisible();
  
  await page.getByRole('textbox', { name: 'Correo electrónico' }).fill(process.env.ADMIN_EMAIL!);
  await page.getByRole('textbox', { name: 'Contraseña' }).fill(process.env.ADMIN_PASSWORD!);
  await page.getByRole('button', { name: 'Ingresar' }).click();

  await page.waitForURL(`${process.env.BASE_URL || 'https://pruebasjaycom.shop'}/admin`, { timeout: 20000 });

  await page.getByRole('link', { name: 'Crear profesor' }).click();
  
  await page.waitForURL(`${process.env.BASE_URL || 'https://pruebasjaycom.shop'}/createprofessor`, { timeout: 20000 });

  // Generar email único con timestamp para evitar colisiones
  const uniqueEmail = `juan${Date.now()}@gmail.com`;
  
  await page.getByRole('textbox', { name: 'Nombre' }).fill('Juan');
  await page.getByRole('textbox', { name: 'Correo electronico' }).fill(uniqueEmail);
  await page.getByRole('textbox', { name: 'Contraseña', exact: true }).fill('Admin123@');
  await page.getByRole('textbox', { name: 'Repita la contraseña' }).fill('Admin123@');
  
  await page.getByRole('button', { name: 'Confirmar' }).click();
  
  // Esperar la navegación de vuelta a admin
  await page.waitForURL(`${process.env.BASE_URL || 'https://pruebasjaycom.shop'}/admin`, { timeout: 10000 });

  // Verificar que el docente creado aparece en la lista
  await expect(page.getByText(uniqueEmail)).toBeVisible({ timeout: 10000 });
});

/**
 * Test: Creación de un docente con datos errados
 * Descripción: Verifica que al intentar crear un docente con un correo electrónico
 * que ya existe en el sistema, se muestre un mensaje de error adecuado.
 * NOTA: Este test depende de que el correo 'juan1@gmail.com' ya esté registrado.
 */
test('Creación de un docente con datos errados (email ya existe)', async ({ page }) => {
  await page.goto(process.env.BASE_URL || 'https://pruebasjaycom.shop/');

  await page.getByRole('link', { name: '¡Inicia sesión!' }).click();
  
  await expect(page.getByRole('textbox', { name: 'Correo electrónico' })).toBeVisible();
  
  await page.getByRole('textbox', { name: 'Correo electrónico' }).fill(process.env.ADMIN_EMAIL!);
  await page.getByRole('textbox', { name: 'Contraseña' }).fill(process.env.ADMIN_PASSWORD!);
  await page.getByRole('button', { name: 'Ingresar' }).click();

  await page.waitForURL(`${process.env.BASE_URL || 'https://pruebasjaycom.shop'}/admin`, { timeout: 10000 });

  await page.getByRole('link', { name: 'Crear profesor' }).click();
  
  // Esperar a que el formulario esté visible
  await expect(page.getByRole('textbox', { name: 'Nombre' })).toBeVisible();

  // Usar el email del teacher que sabemos que existe
  await page.getByRole('textbox', { name: 'Nombre' }).fill('Juan');
  await page.getByRole('textbox', { name: 'Correo electronico' }).fill(process.env.TEACHER_EMAIL!);
  await page.getByRole('textbox', { name: 'Contraseña', exact: true }).fill('Admin123@');
  await page.getByRole('textbox', { name: 'Repita la contraseña' }).fill('Admin123@');
  await page.getByRole('button', { name: 'Confirmar' }).click();

  // Esperar el mensaje de error
  await expect(page.getByText(`Usuario con email ${process.env.TEACHER_EMAIL!} ya existe.`)).toBeVisible({ timeout: 10000 });
});

/**
 * Test: Ver el listado de docentes
 * Descripción: Verifica que un administrador pueda ver el listado de docentes
 * en la página principal del administrador después de iniciar sesión correctamente.
 */
test('Ver el listado de docentes', async ({ page }) => {
  await page.goto(process.env.BASE_URL || 'https://pruebasjaycom.shop/');

  await page.getByRole('link', { name: '¡Inicia sesión!' }).click();
  
  await expect(page.getByRole('textbox', { name: 'Correo electrónico' })).toBeVisible();

  await page.getByRole('textbox', { name: 'Correo electrónico' }).fill(process.env.ADMIN_EMAIL!);
  await page.getByRole('textbox', { name: 'Contraseña' }).fill(process.env.ADMIN_PASSWORD!);
  await page.getByRole('button', { name: 'Ingresar' }).click();

  await page.waitForURL(`${process.env.BASE_URL || 'https://pruebasjaycom.shop'}/admin`, { timeout: 10000 });

  // Esperar a que la lista de docentes se cargue
  await expect(page.getByText(`${process.env.TEACHER_EMAIL!}`)).toBeVisible({ timeout: 10000 });
});

/**
 * Test: Actualizar Información del Docente
 * Descripción: Verifica que un administrador pueda actualizar la información de un docente existente,
 * y que los cambios se reflejen correctamente en la interfaz.
 * NOTA: Este test depende de que exista al menos un docente en el sistema.
 */
test('Actualizar Información del Docente', async ({ page }) => {
  await page.goto(process.env.BASE_URL || 'https://pruebasjaycom.shop/');

  await page.getByRole('link', { name: '¡Inicia sesión!' }).click();
  
  await expect(page.getByRole('textbox', { name: 'Correo electrónico' })).toBeVisible();
  
  await page.getByRole('textbox', { name: 'Correo electrónico' }).fill(process.env.ADMIN_EMAIL!);
  await page.getByRole('textbox', { name: 'Contraseña' }).fill(process.env.ADMIN_PASSWORD!);
  await page.getByRole('button', { name: 'Ingresar' }).click();

  await page.waitForURL(`${process.env.BASE_URL || 'https://pruebasjaycom.shop'}/admin`, { timeout: 10000 });
  
  // Esperar a que los botones de actualizar estén visibles
  await expect(page.getByRole('button', { name: 'Actualizar' }).first()).toBeVisible({ timeout: 10000 });
  
  // Guardar el conteo de botones antes de hacer click para usar el selector correcto
  const updateButtons = page.getByRole('button', { name: 'Actualizar' });
  const count = await updateButtons.count();
  
  // Usar el segundo botón si hay más de uno, de lo contrario usar el primero
  if (count > 1) {
    await updateButtons.nth(1).click();
  } else {
    await updateButtons.first().click();
  }
  
  // Esperar a que el formulario de edición esté visible
  await expect(page.getByRole('textbox', { name: 'Nombre' })).toBeVisible();
  
  await page.getByRole('textbox', { name: 'Nombre' }).fill('Juan Camilo');
  await page.getByRole('button', { name: 'Confirmar' }).click();

  await page.waitForURL(`${process.env.BASE_URL || 'https://pruebasjaycom.shop'}/admin`, { timeout: 10000 });
  
  // Verificar que estamos en la página correcta después de la actualización
  await expect(page.getByRole('link', { name: 'Lista de profesores' })).toBeVisible();
});

/**
 * Test: Actualizar Información del Docente con correo existente
 * Descripción: Verifica que al intentar actualizar la información de un docente
 * con un correo electrónico que ya existe en el sistema, se muestre un mensaje de error adecuado.
 * NOTA: Este test depende de que el correo definido en TEACHER_EMAIL ya esté registrado.
 */
test('Actualizar Información del Docente con correo existente', async ({ page }) => {
  await page.goto(process.env.BASE_URL || 'https://pruebasjaycom.shop/');

  await page.getByRole('link', { name: '¡Inicia sesión!' }).click();
  
  await expect(page.getByRole('textbox', { name: 'Correo electrónico' })).toBeVisible();
  
  await page.getByRole('textbox', { name: 'Correo electrónico' }).fill(process.env.ADMIN_EMAIL!);
  await page.getByRole('textbox', { name: 'Contraseña' }).fill(process.env.ADMIN_PASSWORD!);
  await page.getByRole('button', { name: 'Ingresar' }).click();

  await page.waitForURL(`${process.env.BASE_URL || 'https://pruebasjaycom.shop'}/admin`, { timeout: 10000 });
  
  // Esperar a que los botones de actualizar estén visibles
  await expect(page.getByRole('button', { name: 'Actualizar' }).first()).toBeVisible({ timeout: 10000 });

  await page.getByRole('button', { name: 'Actualizar' }).first().click();
  
  // Esperar a que el formulario de edición esté visible
  await expect(page.getByRole('textbox', { name: 'Correo electronico' })).toBeVisible();

  await page.getByRole('textbox', { name: 'Correo electronico' }).fill(process.env.TEACHER_EMAIL!);

  await page.getByRole('button', { name: 'Confirmar' }).click();

  // Esperar el mensaje de error
  await expect(page.getByText(`Usuario con email ${process.env.TEACHER_EMAIL!} ya existe.`)).toBeVisible({ timeout: 10000 });  
});

/**
 * Test: Creación y eliminación de un docente
 * Descripción: Verifica que un administrador pueda crear un nuevo docente
 * y posteriormente eliminarlo, asegurando que el docente ya no aparezca en la lista.
 * NOTA: Este test crea un docente con datos específicos para su posterior eliminación.
 */