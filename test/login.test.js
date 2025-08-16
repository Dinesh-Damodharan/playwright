const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

test('basic test', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login("mor_2314", "83r5^_");
});

