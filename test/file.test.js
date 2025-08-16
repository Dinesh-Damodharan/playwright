const { test, expect } = require('@playwright/test');
require('dotenv').config({ path: 'dev.env' });
const { FilePage } = require('../pages/FilePage');

test('file test', async ({ page }) => {
    const filePage = new FilePage(page);
    await filePage.goto();
    
    // Upload file and verify
    const filepath = process.env.resumefile;
    await filePage.uploadAndVerifyFile(filepath, "Selected File: Dinesh-TestEngineer2-3YOE.pdf");
    
    // Download Excel file
    await filePage.downloadExcelFile();
});