import { setWorldConstructor } from '@cucumber/cucumber';
import { Browser, BrowserContext, chromium, Page } from '@playwright/test';

export class CustomWorld {
  browser?: Browser;
  context?: BrowserContext;
  page!: Page;

  constructor(public parameters: object) {}
}

setWorldConstructor(CustomWorld);
