import { test, expect } from '@playwright/test';
import { readBody } from '../../utils/api';

test.describe('Products API', () => {
  test('GET productsList returns complete products', async ({ request }) => {
    const body = await readBody(await request.get('/api/productsList'));
    expect(body.responseCode).toBe(200);
    expect(body.products.length).toBeGreaterThan(0);
    for (const product of body.products) {
      expect(product).toMatchObject({
        id: expect.any(Number),
        name: expect.any(String),
        price: expect.stringMatching(/^Rs\. \d+$/),
        brand: expect.any(String),
      });
    }
  });

  test('POST productsList is not allowed', async ({ request }) => {
    const body = await readBody(await request.post('/api/productsList'));
    expect(body.responseCode).toBe(405);
    expect(body.message).toBe('This request method is not supported.');
  });

  test('search returns matching products', async ({ request }) => {
    const body = await readBody(
      await request.post('/api/searchProduct', { form: { search_product: 'jean' } }),
    );
    expect(body.responseCode).toBe(200);
    expect(body.products.length).toBeGreaterThan(0);
    for (const product of body.products) {
      expect(product.name).toMatch(/jean/i);
    }
  });

  test('search without a term is a bad request', async ({ request }) => {
    const body = await readBody(await request.post('/api/searchProduct'));
    expect(body.responseCode).toBe(400);
    expect(body.message).toContain('search_product parameter is missing');
  });
});
