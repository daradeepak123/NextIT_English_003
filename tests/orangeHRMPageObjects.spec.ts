import { expect, test } from '@playwright/test';
import { Page } from '@playwright/test';
import { DashboardPage } from '../src/pages/DashboardPage';
import { LoginPage } from '../src/pages/LoginPage';
import { PIMPage } from '../src/pages/PIMPage';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

interface OrangeHRMTestData {
  app: { loginUrl: string };
  users: {
    valid: { username: string; password: string };
    invalid: { username: string; password: string };
  };
  loginPage: {
    browserTitle: string;
    heading: string;
    usernameLabel: string;
    passwordLabel: string;
    loginButton: string;
    invalidCredentialsMessage: string;
  };
  dashboardPage: {
    heading: string;
    quickLaunchItems: string[];
    widgets: {
      timeAtWork: string;
      myActions: string;
      quickLaunch: string;
    };
    pimNavigationLink: string;
  };
  pimPage: {
    heading: string;
    employeeInformationHeading: string;
    employeeListLink: string;
    addEmployeeLink: string;
    addButton: string;
    recordsFoundLabel: string;
    firstNameLabel: string;
    lastNameLabel: string;
    saveButton: string;
  };
}

const testData = JSON.parse(
  readFileSync(resolve(__dirname, '../testData/orangeHRMData.json'), 'utf8'),
) as OrangeHRMTestData;


async function loginAsValidUser(page: Page): Promise<void> {
  const loginPage = new LoginPage(page);
  await loginPage.goto(testData.app.loginUrl);
  await loginPage.login(testData.users.valid.username, testData.users.valid.password);
}

test.describe('OrangeHRM Login page', () => {
  test.beforeEach(async ({ page }) => {
    await new LoginPage(page).goto(testData.app.loginUrl);
  });

  test('shows the expected browser title and login heading', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await expect(page).toHaveTitle(testData.loginPage.browserTitle);
    await expect(loginPage.heading).toHaveText(testData.loginPage.heading);
    await expect(loginPage.loginButton).toHaveText(testData.loginPage.loginButton);
  });

  test('shows the username field', async ({ page }) => {
    await expect(new LoginPage(page).username).toHaveAccessibleName(
      testData.loginPage.usernameLabel,
    );
  });

  test('shows a masked password field', async ({ page }) => {
    const password = new LoginPage(page).password;
    await expect(password).toBeVisible();
    await expect(password).toHaveAccessibleName(testData.loginPage.passwordLabel);
    await expect(password).toHaveAttribute('type', 'password');
  });

  test('logs in with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    await loginPage.login(testData.users.valid.username, testData.users.valid.password);

    await expect(dashboardPage.heading).toHaveText(testData.dashboardPage.heading);
  });

  test('shows an error for invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login(testData.users.invalid.username, testData.users.invalid.password);

    await expect(loginPage.invalidCredentialsMessage).toHaveText(
      testData.loginPage.invalidCredentialsMessage,
    );
  });
});

test.describe('OrangeHRM Dashboard page', () => {
  test.beforeEach(async ({ page }) => {
    await loginAsValidUser(page);
    await expect(new DashboardPage(page).heading).toBeVisible();
  });

  test('shows the dashboard heading', async ({ page }) => {
    await expect(new DashboardPage(page).heading).toHaveText(testData.dashboardPage.heading);
  });

  test('shows the Time at Work widget', async ({ page }) => {
    await expect(new DashboardPage(page).timeAtWorkWidget).toHaveText(
      testData.dashboardPage.widgets.timeAtWork,
    );
  });

  test('shows the My Actions widget', async ({ page }) => {
    await expect(new DashboardPage(page).myActionsWidget).toHaveText(
      testData.dashboardPage.widgets.myActions,
    );
  });

  test('shows the Quick Launch widget', async ({ page }) => {
    await expect(new DashboardPage(page).quickLaunchHeading).toHaveText(
      testData.dashboardPage.widgets.quickLaunch,
    );
  });

  test('opens PIM from dashboard navigation', async ({ page }) => {
    const dashboardPage = new DashboardPage(page);
    const pimPage = new PIMPage(page);

    await expect(dashboardPage.pimNavigationLink).toHaveText(
      testData.dashboardPage.pimNavigationLink,
    );
    await dashboardPage.openPIM();

    await expect(pimPage.heading).toHaveText(testData.pimPage.heading);
  });
});

test.describe('OrangeHRM PIM page', () => {
  test.beforeEach(async ({ page }) => {
    await loginAsValidUser(page);
    await new DashboardPage(page).openPIM();
    await expect(new PIMPage(page).heading).toBeVisible();
  });

  test('shows the PIM heading and employee information section', async ({ page }) => {
    const pimPage = new PIMPage(page);
    await expect(pimPage.heading).toHaveText(testData.pimPage.heading);
    await expect(pimPage.employeeInformationHeading).toHaveText(
      testData.pimPage.employeeInformationHeading,
    );
  });

  test('shows the Employee List navigation link', async ({ page }) => {
    await expect(new PIMPage(page).employeeListLink).toHaveText(
      testData.pimPage.employeeListLink,
    );
  });

  test('shows the Add Employee navigation link', async ({ page }) => {
    await expect(new PIMPage(page).addEmployeeLink).toHaveText(
      testData.pimPage.addEmployeeLink,
    );
  });

  test('shows employee records and their count', async ({ page }) => {
    const pimPage = new PIMPage(page);
    await expect(pimPage.employeeTable).toBeVisible();
    await expect(pimPage.recordsFound).toContainText(testData.pimPage.recordsFoundLabel);
  });

  test('opens the Add Employee form without submitting it', async ({ page }) => {
    const pimPage = new PIMPage(page);

    await expect(pimPage.addButton).toContainText(testData.pimPage.addButton);
    await pimPage.openAddEmployeeForm();

    await expect(pimPage.addEmployeeHeading).toHaveText(testData.pimPage.addEmployeeLink);
    await expect(pimPage.firstNameInput).toHaveAccessibleName(testData.pimPage.firstNameLabel);
    await expect(pimPage.lastNameInput).toHaveAccessibleName(testData.pimPage.lastNameLabel);
    await expect(pimPage.saveButton).toHaveText(testData.pimPage.saveButton);
  });
});
