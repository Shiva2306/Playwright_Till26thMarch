

import {Locator, test} from '@playwright/test'

test('getbyalttext demo', async ({page})=>{

//     await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

// let logo: boolean= await page.getByAltText('company-branding').first().isVisible()
// console.log(logo);

// // let logo1:boolean=await logo.isVisible()

// // console.log(logo1);


await page.goto('https://tutorialsninja.com/demo/')

// let mac: boolean=await page.getByAltText('MacBook').nth(2).isVisible()
// console.log(mac);

let iphone:boolean=await page.getByAltText('iPhone').nth(2).isVisible()
console.log(iphone);

})