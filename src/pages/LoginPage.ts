import { Locator, Page } from '@playwright/test';
import { UIHelper } from '../Utils/UIHelper';

export class LoginPage {
  readonly heading: Locator;
  readonly username: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly invalidCredentialsMessage: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'Login', exact: true });
    this.username = page.getByRole('textbox', { name: 'Username' });
    this.password = page.getByRole('textbox', { name: 'Password' });
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.invalidCredentialsMessage = page.getByText('Invalid credentials', { exact: true });
  }

  async goto(loginUrl: string): Promise<void> {
    await this.page.goto(loginUrl, {
      waitUntil: 'domcontentloaded',
      timeout: 30_000,
    });
  }

  async login(username: string, password: string): Promise<void> {
    await UIHelper.fillTextBox(this.username, username);
    await UIHelper.fillTextBox(this.password, password);
    await UIHelper.clickElement(this.loginButton);
  }
}
