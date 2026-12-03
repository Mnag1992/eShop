import { test, expect } from '@playwright/test';
import { addProductToCart, emptyCart } from '../cart-helpers';

test('TC_CART_CLEANUP_001 Verify removed cart metrics are no longer displayed on the cart page', async ({ page }) => {
  await emptyCart(page);
  await addProductToCart(page, 'Adventurer GPS Watch');

  await page.goto('/cart');
  await expect(page.getByRole('heading', { name: 'Shopping bag', exact: true })).toBeVisible();
  await expect(page.locator('.cart-item').getByText('Adventurer GPS Watch')).toBeVisible();

  await expect(page.getByText('Estimated tax')).not.toBeVisible();
  await expect(page.getByText('product count')).not.toBeVisible();
  await expect(page.getByText('average price')).not.toBeVisible();
  await expect(page.getByText('priciest item')).not.toBeVisible();
  await expect(page.getByText('cheapest item')).not.toBeVisible();
  await expect(page.getByText('largest line total')).not.toBeVisible();
  await expect(page.locator('.cart-summary').getByText('order size')).not.toBeVisible();
  await expect(page.getByText('shipping cost')).not.toBeVisible();

  await emptyCart(page);
});
