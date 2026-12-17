import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

interface OrangeHRMTestData {
    app: { loginUrl: string }
    users: {
        valid: { username: string; password: string }
        invalid: { username: string; password: string }
    }
    dashboardPage: { heading: string }
    loginPage: { invalidCredentialsMessage: string }
}

const testData = JSON.parse(
    readFileSync(resolve(__dirname, '../testData/orangeHRMData.json'), 'utf8'),
) as OrangeHRMTestData

test("Login with correct details", async ({ page }) => {
    await page.goto(testData.app.loginUrl)
    await page.locator("//input[@name='username']").fill(testData.users.valid.username)
    await page.locator("//input[@name='password']").fill(testData.users.valid.password)
    await page.locator("//button").click()

    let data = await page.locator("//h6[text()='Dashboard']").innerText()
    await expect(data).toBe(testData.dashboardPage.heading)
})

test("Login with incorrect details", async ({ page }) => {
    await page.goto(testData.app.loginUrl)
    await page.locator("//input[@name='username']").fill(testData.users.invalid.username)
    await page.locator("//input[@name='password']").fill(testData.users.invalid.password)
    await page.locator("//button").click()

    let data = await page.locator("//p[text()='Invalid credentials']").innerText()
    await expect(data).toBe(testData.loginPage.invalidCredentialsMessage)
})


