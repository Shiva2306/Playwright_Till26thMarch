
import {test, Locator} from '@playwright/test'

test('advanced xpath demo', async ({page})=>{

    await page.goto('https://tutorialsninja.com/demo/index.php?route=account/register')


   // await page.locator('//b[text()="Privacy Policy"]').click()
   await page.locator('//a[text()="About Us"]').click()
   //we can use this we have these tag names - span, div, label, a, p


   await page.waitForTimeout(5000)    

})