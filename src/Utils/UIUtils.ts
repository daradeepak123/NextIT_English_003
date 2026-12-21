import { Locator, Page } from "@playwright/test"


export async function getData(ele: Locator):Promise<String> {
    let flag = await ele.isVisible()
    let flag1 = await ele.isEnabled()
    let txt: string = ""
    if (flag && flag1) {
     txt = await ele.innerText()
    }
    else {
        console.log("Not able to see the text element ")
    }
    return txt
}

export async function sendDataTB(ele: Locator,data:string)
{
     let hding: Locator = ele
    let flag = await hding.isVisible()
    let flag1 = await hding.isEnabled()
    if (flag && flag1) {
     await ele.fill(data)
    }
}

export async function checkBoxInternet(ele: Locator)
{
     let flag = await ele.isVisible()
    let flag1 = await ele.isEnabled()
    if(flag && flag1){
        await ele.check()
    }
}
console.log()