import { test, expect, Locator } from '@playwright/test';
import { getData, sendDataTB } from '../src/Utils/UIUtils'

test("",async({page})=>{

    await page.goto("https://the-internet.herokuapp.com/checkboxes")

    let chkBox1:Locator=page.locator("(//input)[1]")
    
    let chkBox2:Locator=page.locator("(//input)[2]")


    chkBox1.check()
    
    chkBox2.check()
    chkBox2.uncheck()
    

    await page.pause()





})