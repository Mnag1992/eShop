import { test, expect } from '@playwright/test';
import { addProductToCart, emptyCart } from '../cart-helpers';

test('TC_COVERAGE_001 Verify largest quantity of one item is shown on the page after this change', async ({ page }) => {
  await emptyCart(page);
  await addProductToCart(page, 'Adventurer GPS Watch');

  await page.goto('/cart');
  await expect(page.getByRole('heading', { name: 'Shopping bag', exact: true })).toBeVisible();

  const largestQuantityElement = page.locator('[data-cart-largest-quantity]');
  await expect(largestQuantityElement).toBeVisible();
  await expect(largestQuantityElement).toContainText('Largest quantity of one item: 1', { timeout: 15_000 });

  const quantityInput = page.locator('[data-cart-quantity-input]');
  await expect(quantityInput).toHaveValue('1');

  const updateRequest = page.waitForRequest(request =>
    request.method() === 'POST' && new URL(request.url()).pathname === '/cart');
  await Promise.all([
    updateRequest,
    page.getByRole('button', { name: /^Increase quantity/ }).first().click(),
  ]);

  await expect(quantityInput).toHaveValue('2', { timeout: 15_000 });
  await expect(largestQuantityElement).toContainText('Largest quantity of one item: 2', { timeout: 15_000 });

  await emptyCart(page);
});
