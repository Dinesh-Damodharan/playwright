const { test, expect } = require('@playwright/test');
require('dotenv').config({ path: 'dev.env' });
const { AlertPage } = require('../pages/AlertPage');

test('handle all alert types - native + modern', async ({ page }) => {
    const alertPage = new AlertPage(page);
    await alertPage.goto();
    
    // Handle all native alerts
    await alertPage.handleAllAlertTypes();
    
    // Verify modern alert
    await alertPage.verifyModernAlert();
});



