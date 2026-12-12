import { test, expect, Locator } from '@playwright/test';
import { getData, sendDataTB } from '../src/Utils/UIUtils'



test("dropdown",async ({page})=>{

await page.goto("https://the-internet.herokuapp.com/dropdown")

let dw:Locator=page.locator("//select[@id='dropdown']")

await dw.selectOption({label:"Option 1"})


await dw.selectOption("2")

await page.pause()


})

