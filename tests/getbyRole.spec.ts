

import {test} from '@playwright/test'


//we use this locator to deal with interactive elements
test('getbyrole demo', async ({page})=>{

    await page.goto('https://tutorialsninja.com/demo/index.php?route=account/register')
        await page.waitForTimeout(2000)


    await page.getByRole('textbox', {name: 'First Name'}).fill('vinay')
    await page.waitForTimeout(2000)

    await page.getByRole('textbox', {name:'Last '}).fill('kumar')
        await page.waitForTimeout(2000)

      await  page.getByRole('radio', {name: 'Yes'}).click()
              await page.waitForTimeout(2000)

    await page.getByRole('checkbox').click()
         await page.waitForTimeout(4000)

    await page.getByRole('button').last().click()
             await page.waitForTimeout(4000)



})