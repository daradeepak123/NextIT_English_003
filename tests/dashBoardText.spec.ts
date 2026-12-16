import { test, expect } from '@playwright/test';
import { correctDetails, incorrectDetailsPwd } from '../testData/testData'

test("Dashboard section text validation ", async ({ page }) => {


    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await page.locator("//input[@name='username']").fill(correctDetails.uName)
    await page.locator("//input[@name='password']").fill(correctDetails.pwd)
    await page.locator("//button").click()

    let data = await page.locator("//h6[text()='Dashboard']").innerText()
    await expect(data).toBe(correctDetails.validationMessage)

    let quickLaunchTexts:string[]=["Assign Leave","Leave List","Timesheets","Apply Leave","My Leave","My Timesheet"]
   

    const texts = page.locator("//p[text()='Assign Leave']/../../..//p")


    for (let i = 0; i <= 5; i++) {

        quickLaunchTexts.includes(await texts.nth(i).innerText())

        await expect(quickLaunchTexts.includes(await texts.nth(i).innerText())).toBe(true)

        // console.log(await texts.nth(i).innerText())
    }


})