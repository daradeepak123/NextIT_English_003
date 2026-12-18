import { After, Before, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium } from '@playwright/test';
import { CustomWorld } from './world';

setDefaultTimeout(30_000);

Before(async function (this: CustomWorld) {
  const headless = process.env.HEADLESS !== 'false';
  const proxyServer = process.env.HTTPS_PROXY ?? process.env.HTTP_PROXY;
  this.browser = await chromium.launch({
    headless,
    proxy: proxyServer ? { server: proxyServer } : undefined,
  });
  this.context = await this.browser.newContext({
    ignoreHTTPSErrors: true,
  });
  this.page = await this.context.newPage();
});

After(async function (this: CustomWorld) {
  await this.context?.close();
  await this.browser?.close();
});
