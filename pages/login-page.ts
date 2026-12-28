import { Locator, Page } from '@playwright/test';

export class LoginPage {
  readonly error: Locator;
  readonly loggedInAs: Locator;
  readonly logoutLink: Locator;
  readonly loginButton: Locator;

  constructor(private readonly page: Page) {
    this.error = page.getByText('Your email or password is incorrect!');
    this.loggedInAs = page.getByText('Logged in as');
    this.logoutLink = page.getByRole('link', { name: 'Logout' });
    this.loginButton = page.locator('[data-qa="login-button"]');
  }

  async goto() {
    await this.page.goto('/login');
  }

  async login(email: string, password: string) {
    await this.page.locator('[data-qa="login-email"]').fill(email);
    await this.page.locator('[data-qa="login-password"]').fill(password);
    await this.loginButton.click();
  }
}
