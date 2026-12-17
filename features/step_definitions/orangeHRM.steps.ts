import { Given, Then, When } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { DashboardPage } from '../../src/pages/DashboardPage';
import { LoginPage } from '../../src/pages/LoginPage';
import { CustomWorld } from '../support/world';

interface OrangeHRMTestData {
  app: { loginUrl: string };
  users: {
    valid: { username: string; password: string };
    invalid: { username: string; password: string };
  };
  dashboardPage: { heading: string };
  loginPage: { invalidCredentialsMessage: string };
}

const testData = JSON.parse(
  readFileSync(resolve(__dirname, '../../testData/orangeHRMData.json'), 'utf8'),
) as OrangeHRMTestData;

Given('the user is on the OrangeHRM login page', async function (this: CustomWorld) {
  await new LoginPage(this.page).goto(testData.app.loginUrl);
});

When('the user logs in with valid credentials', async function (this: CustomWorld) {
  await new LoginPage(this.page).login(
    testData.users.valid.username,
    testData.users.valid.password,
  );
});

When('the user logs in with invalid credentials', async function (this: CustomWorld) {
  await new LoginPage(this.page).login(
    testData.users.invalid.username,
    testData.users.invalid.password,
  );
});

Then('the Dashboard heading should be displayed', async function (this: CustomWorld) {
  await expect(new DashboardPage(this.page).heading).toHaveText(testData.dashboardPage.heading);
});

Then('the invalid credentials message should be displayed', async function (this: CustomWorld) {
  await expect(new LoginPage(this.page).invalidCredentialsMessage).toHaveText(
    testData.loginPage.invalidCredentialsMessage,
  );
});
