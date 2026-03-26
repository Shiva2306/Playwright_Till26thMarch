

import {test} from '@playwright/test'

test('getbylabel demo', async ({page})=>{

    await page.goto('https://tutorialsninja.com/demo/index.php?route=account/register')
       await page.waitForTimeout(4000)

    await  page.getByLabel('First Name').highlight()
    await page.waitForTimeout(4000)

    await page.getByLabel('First Name').fill('vinay')
        await page.waitForTimeout(4000)

       await page.getByLabel('E-Mail').fill('abc@gmail.com')
               await page.waitForTimeout(4000)


   

})