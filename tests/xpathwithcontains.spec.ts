


import {test, Locator} from '@playwright/test'

test('advanced xpath demo', async ({page})=>{

    await page.goto('https://tutorialsninja.com/demo/index.php?route=account/register')

    //await page.locator('//a[contains(text(), "Contact Us")]').click()

    page.locator('//input[contains(@name, "firstname")]').fill('kumar')
   //tagname[contains(@attribute, "value")]

   //input[contains(@class,"form-control") and @id="input-firstname"]
   //input[contains(@class,"form-control") and contains(@id,"input-firstname")]
   //input[contains(@class,"form") and contains(@id,"firstname")]


   await page.waitForTimeout(5000)    

})