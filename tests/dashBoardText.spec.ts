import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

interface OrangeHRMTestData {
    app: { loginUrl: string }
    users: {
        valid: { username: string; password: string }
    }
    dashboardPage: {
        heading: string
        quickLaunchItems: string[]
    }
}

const testData = JSON.parse(
    readFileSync(resolve(__dirname, '../testData/orangeHRMData.json'), 'utf8'),
) as OrangeHRMTestData

test("Dashboard section text validation ", async ({ page }) => {
    await page.goto(testData.app.loginUrl)
    await page.locator("//input[@name='username']").fill(testData.users.valid.username)
    await page.locator("//input[@name='password']").fill(testData.users.valid.password)
    await page.locator("//button").click()

    let data = await page.locator("//h6[text()='Dashboard']").innerText()
    await expect(data).toBe(testData.dashboardPage.heading)

    const texts = page.locator("//p[text()='Assign Leave']/../../..//p")

    for (let i = 0; i < testData.dashboardPage.quickLaunchItems.length; i++) {
        const text = await texts.nth(i).innerText()
        await expect(testData.dashboardPage.quickLaunchItems.includes(text)).toBe(true)
    }
})
