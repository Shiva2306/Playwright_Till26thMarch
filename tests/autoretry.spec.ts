

import {test, expect, Locator} from '@playwright/test'

//auto retry

test(' assertion auto retry', async({page})=>{

    await page.goto('https://tutorialsninja.com/demo/')

    //auto retry - this will wait for the element to be available & then validate, this is applicable on page & elements only
   //auto retry will always wait for 5 seconds(default time)
    // await expect(page).toHaveTitle('My Store')
    // await expect(page).toHaveURL('https://tutorialsninja.com/demo/')

    //non retrying assertion - this will execute immediate, not wait for an element, this is applicable for the values not for direct pages or locators
     //it will not wait for default time because here validation is on the value not on page or locator
    let title=await page.title()
     expect(title.includes('My Store')).toBeTruthy()

    

})