const { test, expect } = require('@playwright/test');
const { DropdownPage } = require('../pages/DropdownPage');

test('basic test', async ({ page }) => {
    const dropdownPage = new DropdownPage(page);
    await dropdownPage.goto();
    await dropdownPage.selectMultipleOptions();
});