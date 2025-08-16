const { test, expect } = require('@playwright/test');
require('dotenv').config({ path: 'dev.env' });
const { FramePage } = require('../pages/FramePage');

test("frametest", async ({ page }) => {
    const framePage = new FramePage(page);
    await framePage.goto();
    await framePage.fillAllFields("D", "Dinesh", "Dinesh@gmail.com");
});
