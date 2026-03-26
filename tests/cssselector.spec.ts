


import {test} from "@playwright/test"

test('css selector demo', async ({page})=>{

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

    //css selector - 
    //with id - tagname#idvalue
    //classname - tagname.classvalue
    //do not have id & classname - tagname[attribute='value']

    //tagname is not mandatory
    await page.locator('[name="username"]').pressSequentially('Admin', {delay:1000})
    await page.waitForTimeout(2000)

   await page.locator('input[type="password"]').pressSequentially('admin123',{delay:1000} )
       await page.waitForTimeout(2000)


   await page.locator('button[type="submit"]').click()
       await page.waitForTimeout(2000)


})