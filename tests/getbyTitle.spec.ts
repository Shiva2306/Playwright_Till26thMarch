import { test } from "@playwright/test";

test("Register page locator examples", async ({ page }) => {

    // Navigate to application
    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register");

    // Example  — Title attribute locator
    let logo: boolean = await page.getByTitle('naveenopencart').isVisible();
    console.log(logo);
    await page.waitForTimeout(4000);


});

