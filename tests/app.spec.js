import { expect, test } from '@playwright/test';

test('catalog links open a product and survive a refresh', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  await page.getByRole('link', { name: 'Product', exact: true }).click();
  const product = page.locator('a[href^="#/product/"]').first();
  await expect(product).toBeVisible();
  await product.click();
  await expect(page.getByRole('heading', { name: 'Product Details' })).toBeVisible();
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Product Details' })).toBeVisible();
  await page.getByRole('link', { name: 'Back to products' }).click();
  await expect(product).toBeVisible();
  expect(errors).toEqual([]);
});
