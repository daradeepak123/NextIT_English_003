import { expect, Locator, Page } from '@playwright/test';

type ElementTarget = string | Locator;

export class UIHelper {
  constructor(private readonly page: Page) {}

  static generateRandomText(prefix = 'test'): string {
    const randomPart = Math.random().toString(36).substring(2, 8);
    return `${prefix}${Date.now()}${randomPart}`;
  }

  static async isReady(locator: Locator): Promise<boolean> {
    return (await locator.isVisible()) && (await locator.isEnabled());
  }

  static async verifyHeading(locator: Locator, expectedText: string): Promise<void> {
    await expect(locator).toBeVisible();
    await expect(locator).toHaveText(expectedText);
  }

  static async fillTextBox(locator: Locator, text: string): Promise<void> {
    await locator.fill(text);
  }

  static async clickElement(locator: Locator): Promise<void> {
    await locator.click();
  }

  async click(target: ElementTarget): Promise<void> {
    await this.getTarget(target).click();
  }

  async fill(target: ElementTarget, text: string): Promise<void> {
    await this.getTarget(target).fill(text);
  }

  async getText(target: ElementTarget): Promise<string> {
    return (await this.getTarget(target).textContent()) ?? '';
  }

  async isElementVisible(target: ElementTarget): Promise<boolean> {
    return this.getTarget(target).isVisible();
  }

  async waitForElement(target: ElementTarget, timeoutMs = 5000): Promise<void> {
    await this.getTarget(target).waitFor({ state: 'visible', timeout: timeoutMs });
  }

  getLocator(selector: string): Locator {
    return this.page.locator(selector);
  }

  async type(target: ElementTarget, text: string, delayMs = 0): Promise<void> {
    await this.getTarget(target).pressSequentially(text, { delay: delayMs });
  }

  async doubleClick(target: ElementTarget): Promise<void> {
    await this.getTarget(target).dblclick();
  }

  async rightClick(target: ElementTarget): Promise<void> {
    await this.getTarget(target).click({ button: 'right' });
  }

  async hover(target: ElementTarget): Promise<void> {
    await this.getTarget(target).hover();
  }

  async getElementCount(selector: string): Promise<number> {
    return this.page.locator(selector).count();
  }

  async getAllTextContents(selector: string): Promise<string[]> {
    return this.page.locator(selector).allTextContents();
  }

  async isElementEnabled(target: ElementTarget): Promise<boolean> {
    return this.getTarget(target).isEnabled();
  }

  async clear(target: ElementTarget): Promise<void> {
    await this.getTarget(target).clear();
  }

  async pressKey(target: ElementTarget, key: string): Promise<void> {
    await this.getTarget(target).press(key);
  }

  async getAttribute(target: ElementTarget, attributeName: string): Promise<string | null> {
    return this.getTarget(target).getAttribute(attributeName);
  }

  async selectOption(target: ElementTarget, optionValue: string): Promise<void> {
    await this.getTarget(target).selectOption(optionValue);
  }

  private getTarget(target: ElementTarget): Locator {
    return typeof target === 'string' ? this.page.locator(target) : target;
  }
}
