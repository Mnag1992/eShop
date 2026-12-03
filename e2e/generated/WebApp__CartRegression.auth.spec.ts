import { test, expect } from '@playwright/test';
import { addProductToCart, emptyCart, removeFirstCartItem } from '../cart-helpers';

test('TC_CART_002 verify removed summary metrics are no longer displayed on cart page', async ({ page }) => {
  await emptyCart(page);
  await addProductToCart(page, 'Adventurer GPS Watch');

  await page.goto('/cart');
  await expect(page.getByRole('heading', { name: 'Shopping bag', exact: true })).toBeVisible();

  await expect(page.locator('.cart-item').getByText('Adventurer GPS Watch')).toBeVisible();

  // Verify that the removed summary metrics are absent from the DOM
  await expect(page.locator('.cart-summary').getByText(/average price/i)).toHaveCount(0);
  await expect(page.locator('.cart-summary').getByText(/priciest item/i)).toHaveCount(0);
  await expect(page.locator('.cart-summary').getByText(/cheapest item/i)).toHaveCount(0);
  await expect(page.locator('.cart-summary').getByText(/estimated tax/i)).toHaveCount(0);
  await expect(page.locator('.cart-summary').getByText(/shipping cost/i)).toHaveCount(0);
  await expect(page.locator('[data-cart-item-count]')).toBeVisible();

  await emptyCart(page);
});
