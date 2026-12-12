import {test, expect } from '@playwright/test'


test("Alert accept", async({page})=>{

    await page.goto("https://the-internet.herokuapp.com/javascript_alerts")
    
    page.on('dialog', async dialog => {  
        if(dialog.message()=="I am a JS Alert"){    
        await dialog.accept()
        }
        else if(dialog.message()=="I am a JS Confirm")
        {
            await dialog.dismiss()
        }
    
    });

    await page.locator("//button[text()='Click for JS Alert']").click()

    await page.pause()
})
