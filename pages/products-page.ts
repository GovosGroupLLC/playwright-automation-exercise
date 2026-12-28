import { Locator, Page } from '@playwright/test';

export class ProductsPage {
  readonly heading: Locator;
  readonly cards: Locator;
  readonly names: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.locator('.features_items .title');
    this.cards = page.locator('.features_items .product-image-wrapper');
    this.names = this.cards.locator('.productinfo p');
  }

  async goto() {
    await this.page.goto('/products');
  }

  async search(term: string) {
    await this.page.locator('#search_product').fill(term);
    await this.page.locator('#submit_search').click();
  }

  /**
   * Hovering a card slides an overlay over the normal button for half a second.
   * So hover first, then click the overlay's own button. Playwright waits for
   * it to stop moving, which means no sleep is needed.
   */
  async addToCart(productName: string) {
    const card = this.cards.filter({
      has: this.page.locator('.productinfo').getByText(productName, { exact: true }),
    });
    await card.locator('.single-products').hover();
    await card.locator('.product-overlay .add-to-cart').click();
  }

  async addToCartFromDetails(productId: number, quantity: number) {
    await this.page.goto(`/product_details/${productId}`);
    await this.page.locator('#quantity').fill(String(quantity));
    await this.page.getByRole('button', { name: 'Add to cart' }).click();
  }

  async continueShopping() {
    await this.page.getByRole('button', { name: 'Continue Shopping' }).click();
  }

  async viewCart() {
    await this.page.locator('#cartModal').getByRole('link', { name: 'View Cart' }).click();
    // The cart's delete buttons do nothing until the page's scripts have run.
    // waitForURL waits for the load event, so later clicks are not lost.
    await this.page.waitForURL('**/view_cart');
  }
}
