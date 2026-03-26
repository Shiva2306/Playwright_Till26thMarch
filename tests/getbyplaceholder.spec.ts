


import {test} from "@playwright/test"

test('getbyplaceholder demo', async ({page})=>{

    await page.goto('https://tutorialsninja.com/demo/index.php?route=account/register')
    await page.waitForTimeout(2000)

    await page.getByPlaceholder('First Name').fill('Shiva')
        await page.waitForTimeout(2000)


    await page.getByPlaceholder('Last Name').fill('Kumar')
        await page.waitForTimeout(2000)


    await page.getByPlaceholder('E-Mail').fill('abc@gmail.com')
        await page.waitForTimeout(2000)


    await page.getByPlaceholder('Telephone').fill('7876867656')
        await page.waitForTimeout(2000)

    await page.getByPlaceholder('Password').nth(0).fill('abc')
            await page.waitForTimeout(2000)

    await page.getByPlaceholder('Password Confirm', {exact:true}).fill('abc123')
            await page.waitForTimeout(2000)




})