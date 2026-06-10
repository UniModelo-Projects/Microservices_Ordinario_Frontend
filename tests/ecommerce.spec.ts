import { test, expect } from '@playwright/test';

test.describe('E-commerce Flow', () => {
  test('should navigate to products page', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Mejia E-commerce/);
    await expect(page.locator('h2')).toContainText('Nuestros Productos');
  });

  test('should navigate to create product page', async ({ page }) => {
    await page.goto('/products/create');
    await expect(page.locator('h2')).toContainText('Añadir Nuevo Producto');
  });

  test('should create a new product', async ({ page }) => {
    await page.goto('/products/create');
    
    // Set up dialog handler before clicking
    page.on('dialog', async dialog => {
      expect(dialog.message()).toContain('Producto creado con éxito');
      await dialog.accept();
    });

    await page.fill('input[formControlName="nombre"]', 'Test Product');
    await page.fill('input[formControlName="precio"]', '1500');
    await page.fill('input[formControlName="stock"]', '10');
    await page.fill('textarea[formControlName="descripcion"]', 'This is a test product created by Playwright');
    
    // Intercept the POST request
    await page.route('**/productos', route => route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ id: '123', nombre: 'Test Product' }),
    }));

    await page.click('button[type="submit"]');
    
    // After dialog is accepted, it should navigate back to products
    await expect(page).toHaveURL(/\/products$/);
  });

  test('should navigate to orders page', async ({ page }) => {
    await page.goto('/orders');
    await expect(page.locator('h2')).toContainText('Mis Órdenes');
  });
});
