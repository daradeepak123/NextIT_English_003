import { test, expect } from '@playwright/test';
import { correctDetails, incorrectDetailsPwd } from '../testData/testData'

test("Login with correct details", async ({ page }) => {


    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await page.locator("//input[@name='username']").fill(correctDetails.uName)
    await page.locator("//input[@name='password']").fill(correctDetails.pwd)
    await page.locator("//button").click()

    let data = await page.locator("//h6[text()='Dashboard']").innerText()
    await expect(data).toBe(correctDetails.validationMessage)

})




test("Login with incorrect details", async ({ page }) => {

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    await page.locator("//input[@name='username']").fill(incorrectDetailsPwd.uName)
    await page.locator("//input[@name='password']").fill(incorrectDetailsPwd.pwd)
    await page.locator("//button").click()
    //Invalid credentials

    let data = await page.locator("//p[text()='Invalid credentials']").innerText()
    await expect(data).toBe(incorrectDetailsPwd.validationMessage)


})


