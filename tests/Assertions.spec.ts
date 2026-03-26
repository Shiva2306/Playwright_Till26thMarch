

import {test, expect, Locator} from '@playwright/test'

//Hard vs soft assertion assertion

test('Hard assertion demo', async({page})=>{

    await page.goto('https://tutorialsninja.com/demo/')

    await expect(page).toHaveTitle('My Store')
    await expect(page).toHaveURL('https://tutorialsninja.com/demo/')

    let logo: Locator=page.locator('//a[text()="Qafox.com"]')
    await expect(logo).toBeVisible()

    //In hard assertion, if one of the validation fails, rest of the statements after that validation is skipped or not execeuted

})


test('Soft Assertion demo', async({page})=>{

    await page.goto('https://tutorialsninja.com/demo/')

    await expect.soft(page).toHaveTitle('My Store')
    await expect.soft(page).toHaveURL('https://tutorialsninja.com/demo/')

    let logo: Locator=page.locator('//a[text()="Qafox.com"]')
    await expect.soft(logo).toBeVisible()

    //In soft assertion, if one of the validation fails, rest of the statements will still be executed

})