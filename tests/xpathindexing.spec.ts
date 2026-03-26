
import {test, Locator} from '@playwright/test'

test('advanced xpath demo', async ({page})=>{

    await page.goto('https://tutorialsninja.com/demo/index.php?route=account/register')


   //basic syntax for xpath - //tagname[@attribute='value']

 // await page.locator('//input[@type="text"]').last().fill('vinay@gmail.com')
  //  await page.locator('//input[@type="text"]').nth(1).fill('vinay@gmail.com')

  //await page.locator('(//input[@type="text"])[2]').fill('vinay@gmail.com')
   // await page.locator('(//input[@type="text"])[last()]').fill('vinay@gmail.com')

  await page.locator('(//input[@class="form-control"])[3]').fill('kumar@gmail.com')



   await page.waitForTimeout(5000)    

})