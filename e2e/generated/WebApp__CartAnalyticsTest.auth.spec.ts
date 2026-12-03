import { test, expect } from '@playwright/test';
import { addProductToCart, emptyCart } from '../cart-helpers';

test('TC_CART_ANALYTICS_001 verify cart summary display product count and average price', async ({ page }) => {
  await emptyCart(page);
  await addProductToCart(page, 'Adventurer GPS Watch');

  await page.goto('/cart');
  await expect(page.getByRole('heading', { name: 'Shopping bag', exact: true })).toBeVisible();

  await expect(page.locator('[data-cart-product-count]')).toHaveText('1 product', { timeout: 15_000 });
  await expect(page.locator('[data-cart-average-price]')).toHaveText('Average price per item: $199.99', { timeout: 15_000 });
});

test('TC_CART_ANALYTICS_002 verify cart summary tax and shipping cost display', async ({ page }) => {
  await emptyCart(page);
  await addProductToCart(page, 'Adventurer GPS Watch');

  await page.goto('/cart');
  await expect(page.getByRole('heading', { name: 'Shopping bag', exact: true })).toBeVisible();

  await expect(page.locator('[data-cart-estimated-tax]')).toHaveText('Estimated tax (8%): $16.00', { timeout: 15_000 });
  await expect(page.locator('[data-cart-shipping-cost]')).toHaveText('Shipping: $9.99', { timeout: 15_000 });
});
