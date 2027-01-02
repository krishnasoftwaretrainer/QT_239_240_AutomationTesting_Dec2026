import { test, expect } from '@playwright/test';

test('page.pause', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
   await page.pause();
  await page.locator('[data-test="username"]').fill('standard_user');

  await page.locator('[data-test="password"]').fill('secret_sauce');

  await page.locator('[data-test="login-button"]').click();

  await expect(page.locator('[data-test="title"]')).toBeVisible();

  await page.getByRole('button', { name: 'Open Menu' }).click();

  await page.locator('[data-test="logout-sidebar-link"]').click();
    

});

test.only('codegen script', async ({ page }) => {
  
    await page.goto('https://www.saucedemo.com/');

  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('standard_user');

  await page.locator('[data-test="login-password"]').click();
  await page.locator('[data-test="password"]').fill('secret_sauce');

  await page.locator('[data-test="login-button"]').click();

  await page.locator('[data-test="secondary-header"]').click();
await page.waitForTimeout(3000);
  await page.getByRole('button', { name: 'Open Menu' }).click();

  await page.locator('[data-test="logout-sidebar-link"]').click();

    await page.waitForTimeout(3000);

});