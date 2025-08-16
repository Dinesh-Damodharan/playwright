const { test, expect } = require('@playwright/test');
const { InputPage } = require('../pages/InputPage');

test('basic test', async ({ page }) => {
    const inputPage = new InputPage(page);
    await inputPage.goto();
    await inputPage.performAllInputActions("Dinesh", "Dinesh");
});