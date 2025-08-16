const { test, expect } = require('@playwright/test');
require('dotenv').config({ path: 'dev.env' });
const { TablePage } = require('../pages/TablePage');

test('basic test', async ({ page }) => {
    const tablePage = new TablePage(page);
    await tablePage.goto();
    
    // Calculate and verify total
    const calculatedTotal = await tablePage.calculateTotal();
    const shownTotal = await tablePage.getShownTotal();
    expect(calculatedTotal).toBe(shownTotal);
    
    // Click Raj checkbox
    await tablePage.clickRajCheckbox();
    
    // Sort and verify table
    await tablePage.sortByCalories();
    const { actual, expected } = await tablePage.verifySortableTableIsSorted();
    expect(actual).toEqual(expected);
});




