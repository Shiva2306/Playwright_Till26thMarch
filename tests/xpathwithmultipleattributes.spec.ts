

import {test, Locator} from '@playwright/test'

test('advanced xpath demo', async ({page})=>{

    await page.goto('https://tutorialsninja.com/demo/index.php?route=account/register')

 //   await page.locator('//input[@class="form-control" and @name="firstname"]').fill('vinay')

    await page.locator('//input[@placeholder="First Name" or @id="input-firstname"]').fill('kumar')


   await page.waitForTimeout(5000)    

})