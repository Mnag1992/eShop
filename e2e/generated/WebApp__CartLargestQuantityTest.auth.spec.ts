import { test, expect } from '@playwright/test';
import { addProductToCart, emptyCart } from '../cart-helpers';

test('TC_CART_LARGEST_QUANTITY_001 Verify largest quantity metric in cart summary with multiple items', async ({ page }) => {
  await emptyCart(page);
  
  await addProductToCart(page, 'Adventurer GPS Watch');
  await page.goto('/cart');
  const watchQuantityInput = page.locator('.cart-item').filter({ hasText: 'Adventurer GPS Watch' }).locator('[data-cart-quantity-input]');
  await expect(watchQuantityInput).toHaveValue('1');
  const updateRequest1 = page.waitForRequest(request =>
    request.method() === 'POST' && new URL(request.url()).pathname === '/cart');
  await Promise.all([
    updateRequest1,
    page.locator('.cart-item').filter({ hasText: 'Adventurer GPS Watch' }).getByRole('button', { name: /^Increase quantity/ }).click(),
  ]);
  await expect(watchQuantityInput).toHaveValue('2', { timeout: 15_000 });

  await addProductToCart(page, 'Summit Pro Climbing Harness');
  await page.goto('/cart');
  const harnessQuantityInput = page.locator('.cart-item').filter({ hasText: 'Summit Pro Climbing Harness' }).locator('[data-cart-quantity-input]');
  await expect(harnessQuantityInput).toHaveValue('1');

  for (let i = 0; i < 3; i++) {
    const updateRequest = page.waitForRequest(request =>
      request.method() === 'POST' && new URL(request.url()).pathname === '/cart');
    await Promise.all([
      updateRequest,
      page.locator('.cart-item').filter({ hasText: 'Summit Pro Climbing Harness' }).getByRole('button', { name: /^Increase quantity/ }).click(),
    ]);
  }
  await expect(harnessQuantityInput).toHaveValue('4', { timeout: 15_000 });

  await expect(page.locator('[data-cart-largest-quantity]')).toHaveText('Largest quantity of one item: 4', { timeout: 15_000 });

  await emptyCart(page);
});
