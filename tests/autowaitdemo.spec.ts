


import { test, expect } from "@playwright/test";

test("Auto wait example", async ({ page }) => {

    // Navigate to application
    test.setTimeout(800000)
    await page.goto("https://demowebshop.tricentis.com/");


    await page.locator('//input[@value="Search store"]').fill("Books", {force:true})
           await page.waitForTimeout(2000)


    await page.locator('//input[@value="Search"]').click({force:true})
           await page.waitForTimeout(2000)

    await expect(page).toHaveURL('https://demowebshop.tricentis.com/', ({timeout:8000}));  //5 seconds



});

