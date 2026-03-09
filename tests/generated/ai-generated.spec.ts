import { test, expect } from '@playwright/test';

test('basic test', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.fill('input#user-name', 'standard_user');
  await page.fill('input#password', 'secret_sauce');
  await page.click('input#login-button');
});

test('fill username', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.fill('input#user-name', 'standard_user');
  await page.fill('input#password', 'secret_sauce');
  await page.click('input#login-button');
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
});

test('fill password', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.fill('input[name="user-name"]', 'standard_user');
  await page.fill('input[name="password"]', 'secret_sauce');
  await page.click('input#login-button');
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
});

test('fill login button', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.fill('input#user-name', 'standard_user');
  await page.fill('input[name="password"]', 'secret_sauce');
  await page.click('input[name="login-button"]');
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
});