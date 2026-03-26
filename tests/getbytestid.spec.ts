

import { test, expect } from '@playwright/test';

test('Playwright inbuilt locator practice', async ({ page }) => {

  // Navigate to application
  await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');


  // -------- TestId locator examples --------
  // <input data-testid="username-input">
   await page.getByTestId('username-input').fill('Hello');
  // await page.getByTestId('home-nav-btn').click();

})