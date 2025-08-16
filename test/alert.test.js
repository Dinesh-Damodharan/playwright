const { test, expect } = require('@playwright/test');
require('node-html-parser');
require('dotenv').config({ path: 'dev.env' });
const { AlertPage } = require('../pages/AlertPage');

test('basic test', async ({ page }) => {
    const alertPage = new AlertPage(page);
    await alertPage.goto();
    await alertPage.handleSimpleAlert();
    await alertPage.handleConfirmAlert();
    await alertPage.handlePromptAlert();
    await alertPage.checkModernAlert(expect);
});