const { test, expect } = require('@playwright/test');
require('dotenv').config({ path: 'dev.env' });
const { WindowPage } = require('../pages/WindowPage');

test('page', async ({ page }) => {
    const windowPage = new WindowPage(page);
    await windowPage.goto();
    
    // Test single window
    const newPage = await windowPage.openNewWindow();
    await windowPage.verifyNewWindowURL(newPage, "https://letcode.in/test");
    await windowPage.closeWindow(newPage);
    
    // Test multiple windows
    const newPage2 = await windowPage.openMultipleWindows();
    await windowPage.verifyNewWindowURL(newPage2, "https://letcode.in/alert");
    await windowPage.handleAlertInNewWindow(newPage2);
    await windowPage.verifyInsightText("Insight");
    await windowPage.closeMainPage();
});