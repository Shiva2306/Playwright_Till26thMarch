


import {test} from "@playwright/test"

test('xpath demo', async ({page})=>{

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

   //xpath
   //basic syntax - //tagname[@attribute="value"]

   //if no attribute available, and text is independent
   //syntax - //tagname[text()="value"]

   await page.locator('//input[@name="username"]').fill('Admin')
   await page.waitForTimeout(2000)

   await page.locator('//input[@type="password"]').fill('admin123')
      await page.waitForTimeout(2000)


   await page.locator('//a[text()="OrangeHRM, Inc"]').click()
      await page.waitForTimeout(2000)


})