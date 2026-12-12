import { test, expect } from '@playwright/test';


let sstr:string="hello"






test('has title', async ({ page }) => {




  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

});
