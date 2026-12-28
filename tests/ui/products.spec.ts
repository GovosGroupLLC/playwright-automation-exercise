import { test, expect } from '../../utils/fixtures';
import { readBody } from '../../utils/api';

test.describe('Products', () => {
  test('the page lists every product the API returns', async ({ productsPage, request }) => {
    const { products } = await readBody(await request.get('/api/productsList'));
    await productsPage.goto();
    await expect(productsPage.cards).toHaveCount(products.length);
  });

  test('search shows only matching products', async ({ productsPage }) => {
    await productsPage.goto();
    await productsPage.search('jean');
    await expect(productsPage.heading).toHaveText(/searched products/i);

    const names = await productsPage.names.allTextContents();
    expect(names.length).toBeGreaterThan(0);
    for (const name of names) {
      expect(name).toMatch(/jean/i);
    }
  });
});
