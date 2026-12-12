import { test, expect, Locator} from '@playwright/test';
import { getData, sendDataTB,checkBoxInternet } from '../src/Utils/UIUtils'

////label[text()='Red']/preceding-sibling::input


test('RadioButton', async ({ page }) => {

   await page.goto("https://the-internet.herokuapp.com/radio_buttons")

   let strColour:string="Red"

   let colourRB:Locator=page.locator("//label[text()='"+strColour+"']/preceding-sibling::input")
    checkBoxInternet(colourRB)

   await page.pause()
    
})