import { test, expect } from '@playwright/test';

test('Check Test', async ({ page }) => {

  //Open Browser
  await page.goto('https://www.saucedemo.com/');
  await page.waitForTimeout(3000);
  //Close Browser
});