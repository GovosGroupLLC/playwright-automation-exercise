import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/login-page';
import { ProductsPage } from '../pages/products-page';
import { CartPage } from '../pages/cart-page';
import { createUser, deleteUser, newUser, User } from './api';

type Fixtures = {
  loginPage: LoginPage;
  productsPage: ProductsPage;
  cartPage: CartPage;
  /** A real account, created before the test and deleted after it. */
  user: User;
};

export const test = base.extend<Fixtures>({
  // Block ads. They cover buttons and make clicks flaky.
  page: async ({ page }, use) => {
    await page.route(/googlesyndication|doubleclick|googleadservices/, (route) => route.abort());
    await use(page);
  },
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  productsPage: async ({ page }, use) => use(new ProductsPage(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  user: async ({ request }, use) => {
    const user = newUser();
    expect((await createUser(request, user)).responseCode).toBe(201);
    await use(user);
    await deleteUser(request, user);
  },
});

export { expect };
