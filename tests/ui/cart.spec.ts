import { test, expect } from '../../utils/fixtures';

test.describe('Cart', () => {
  test('two products can be added', async ({ productsPage, cartPage }) => {
    await productsPage.goto();
    await productsPage.addToCart('Blue Top');
    await productsPage.continueShopping();
    await productsPage.addToCart('Men Tshirt');
    await productsPage.viewCart();

    await expect(cartPage.rows).toHaveCount(2);
    await expect(cartPage.row('Blue Top')).toBeVisible();
    await expect(cartPage.row('Men Tshirt')).toBeVisible();
  });

  test('the total is price times quantity', async ({ productsPage, cartPage }) => {
    await productsPage.addToCartFromDetails(1, 3); // Blue Top, Rs. 500
    await productsPage.viewCart();

    await expect(cartPage.quantity('Blue Top')).toHaveText('3');
    await expect(cartPage.total('Blue Top')).toHaveText('Rs. 1500');
  });

  test('removing the last product empties the cart', async ({ productsPage, cartPage }) => {
    await productsPage.goto();
    await productsPage.addToCart('Blue Top');
    await productsPage.viewCart();
    await cartPage.remove('Blue Top');

    await expect(cartPage.rows).toHaveCount(0);
    await expect(cartPage.emptyMessage).toBeVisible();
  });
});
