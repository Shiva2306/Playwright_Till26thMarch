

import {Locator, test} from '@playwright/test'

test('select dropdown', async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')
          await page.waitForTimeout(4000)


   //await page.locator('#country').selectOption('France') //visible text
    //await page.waitForTimeout(4000)


   //await page.locator('#country').selectOption({index:4})
    //await page.waitForTimeout(4000)

    //await page.locator('#country').selectOption({value: 'india'})
    //await page.waitForTimeout(4000)

    //getbyrole

    // await page.getByRole('combobox', {name : 'Country:'}).selectOption('France') //visible text
    //   await page.waitForTimeout(4000)

    // await page.getByRole('combobox', {name: 'Country:'}).selectOption({index:0})
    //       await page.waitForTimeout(4000)

    //  await page.getByRole('combobox', {name: 'Country:'}).selectOption({value: 'india'})
    //       await page.waitForTimeout(4000)

// await page.getByLabel('Country:').selectOption('France')
// await page.waitForTimeout(4000)

      // let totaldropdowns: Locator = page.getByLabel('Country:').locator('option')
  // await  expect(totaldropdowns).toHaveCount(10)

             let alldropdowns: Locator =page.locator('#country>option')
         //  await expect(alldropdowns).toHaveCount(9)


           //print all the countries from the dropdown
             let  options:  string[]=(await alldropdowns.allInnerTexts()).map(text=>text.trim())
             console.log(options); //give values in arrays

             for(let opt of options)
             {
                console.log(opt);
             }
})