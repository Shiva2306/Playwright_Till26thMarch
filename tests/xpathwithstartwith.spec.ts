



import {test, Locator} from '@playwright/test'

test('advanced xpath demo', async ({page})=>{

    await page.goto('https://tutorialsninja.com/demo/index.php?route=account/register')

   //await page.locator('//input[starts-with(@name,"first")]').fill('vinay')

   //input[starts-with(@name,"tele")]

   await page.locator('//a[starts-with(text(),"Terms & ")]').click()

   await page.waitForTimeout(5000)    

})