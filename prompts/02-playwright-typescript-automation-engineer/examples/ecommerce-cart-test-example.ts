// Illustrative pattern only.
// Replace selectors, route, and business behavior with evidence from your application.

import { expect, test, type Locator, type Page } from '@playwright/test';

type CartLine = {
  productName: string;
  quantity: number;
};

class CartPage {
  readonly page: Page;
  readonly cartHeading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartHeading = page.getByRole('heading', { name: 'Your Cart' });
  }

  async open(): Promise<void> {
    await this.page.goto('/cart');
  }

  async expectLineItem(line: CartLine): Promise<void> {
    const item = this.page.getByRole('row', { name: new RegExp(line.productName) });
    await expect(item).toBeVisible();
    await expect(item.getByRole('spinbutton')).toHaveValue(String(line.quantity));
  }
}

test('cart displays the requested product and quantity', async ({ page }) => {
  // Arrange: this assumes test data has already been created by a project fixture/API.
  const cart = new CartPage(page);

  // Act
  await cart.open();

  // Assert
  await expect(cart.cartHeading).toBeVisible();
  await cart.expectLineItem({
    productName: 'Example product',
    quantity: 1,
  });
});
