import { Locator, Page } from '@playwright/test';

export class CartPage {
  readonly rows: Locator;
  readonly emptyMessage: Locator;

  constructor(page: Page) {
    this.rows = page.locator('#cart_info_table tbody tr');
    this.emptyMessage = page.getByText('Cart is empty!');
  }

  row(productName: string): Locator {
    return this.rows.filter({ hasText: productName });
  }

  quantity(productName: string): Locator {
    return this.row(productName).locator('.cart_quantity');
  }

  total(productName: string): Locator {
    return this.row(productName).locator('.cart_total_price');
  }

  async remove(productName: string) {
    await this.row(productName).locator('.cart_quantity_delete').click();
  }
}
