import { test, expect } from '../../utils/fixtures';

test.describe('Login', () => {
  test('a registered user can log in and log out', async ({ page, loginPage, user }) => {
    await loginPage.goto();
    await loginPage.login(user.email, user.password);
    await expect(loginPage.loggedInAs).toContainText(user.name);

    await loginPage.logoutLink.click();
    await expect(page).toHaveURL(/\/login/);
    await expect(loginPage.loginButton).toBeVisible();
  });

  test('a wrong password shows an error', async ({ loginPage, user }) => {
    await loginPage.goto();
    await loginPage.login(user.email, 'wrong-password');
    await expect(loginPage.error).toBeVisible();
    await expect(loginPage.loggedInAs).toBeHidden();
  });
});
