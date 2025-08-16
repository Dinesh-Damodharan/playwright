const { test, expect } = require('@playwright/test');
const { ButtonPage } = require('../pages/ButtonPage');

test('basic test', async ({ page }) => {
    const buttonPage = new ButtonPage(page);
    await buttonPage.goto();
    await buttonPage.performAllButtonActions();
});