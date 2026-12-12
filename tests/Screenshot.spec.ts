import { test } from '@playwright/test'

test('Take screenshot', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/');

  await page.screenshot({path: 'screenshots/the-internet-homepage.png',fullPage: true});

});