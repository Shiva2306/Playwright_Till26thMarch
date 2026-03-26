
import {test} from "@playwright/test"

test('first test', async ({page})=>{

   //page is a object refernce
   //page is coming from fixtures object, it can also called as fixture beacuse it will 
   //automatically launch btrowser & close the browser
    await page.goto('https://tutorialsninja.com/demo/index.php?route=account/login')
        await page.waitForTimeout(4000)


    //we are using css selector - locator
    await page.locator('#input-email').fill('shiva@gmail.com')
        await page.waitForTimeout(4000)

    
    //we are using css selector - locator
    await page.locator('#input-password').fill('abc123')
        await page.waitForTimeout(4000)

    
        //we are using xpath here 
    await page.locator('//input[@type="submit"]').click()

    await page.waitForTimeout(4000)
})