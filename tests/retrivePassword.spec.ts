import { test, expect, Locator } from '@playwright/test';
import { getData, sendDataTB } from '../src/Utils/UIUtils'


test('Forgot password in hero app', async ({ page }) => {

    await page.goto("https://the-internet.herokuapp.com/forgot_password")

    let hding: Locator = page.locator("//h2")
    const forgotPassword = await getData(hding)
    expect(forgotPassword).toBe("Forgot Password")

    let emailEle: Locator = page.locator("//label[@for='email']")
    await getData(emailEle)
    let emailTB: Locator = page.locator("//input[@id='email']")
    await sendDataTB(emailTB, "deepak@deepak.com")

    let retrivePWDkBTN: Locator = page.locator("//button[@id='form_submit']")
    await retrivePWDkBTN.click()


    let message: Locator = page.locator("//div[@id='content']")

    const messageData = await getData(message)
    expect(messageData).toBe("Your e-mail's been sent!")
    
})