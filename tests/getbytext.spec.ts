

import {test} from '@playwright/test'

//this locator we can use for non interactive elements
test('getbytext demo', async ({page})=>{

    await page.goto('https://tutorialsninja.com/demo/index.php?route=account/register')

    //innerText() & textContent() - will extract the text from the element
   //let header: string= await page.getByText('Register Account').innerText()
 //  let header: string | null = await page.getByText('Register Account').textContent()

 //  console.log(header);

    //  let pd: string= await page.getByText('Your Personal Details').innerText()
    //  console.log(pd);

    // let acc: string | null =await page.getByText('My Account').nth(3).textContent()
    // console.log(acc);

    let chk: boolean=await page.getByText('If you already have an account with us').isVisible()
    console.log(chk);

})