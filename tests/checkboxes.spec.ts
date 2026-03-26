

import {Locator, test} from '@playwright/test'

test('checkboxes demo', async({page})=>{

   await page.goto('https://testautomationpractice.blogspot.com/')

   //let chk1:Locator=page.getByLabel('Sunday')
  // await chk1.check()

  // await page.waitForTimeout(5000)

   //click on all the checkboxes

     let days:string[] = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
     let checkboxes:Locator[]=days.map(i=>page.getByLabel(i))

    /* for(let chk of checkboxes)
     {
       await chk.click()

     }

       await page.waitForTimeout(5000) */

       //to click on first 3 checkboxes

       /* for(let chk of checkboxes.slice(-3))
       {
        await chk.check()
       }

   await page.waitForTimeout(5000) */

      let randomcheckboxes: number[]= [1, 4]

      for(let chk1 of randomcheckboxes)
      {
           await  checkboxes[chk1].check()
      }

   await page.waitForTimeout(5000)


})