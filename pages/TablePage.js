class TablePage {
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        this.page = page;
        this.shoppingTable = "//table[@id='shopping']";
        this.priceColumn = "//table[@id='shopping']//tbody/tr/td[2]";
        this.totalElement = "//table[@id='shopping']//tfoot//td[2]/b";
        this.rajCheckbox = "//td[.='Raj']/following-sibling::td//input[@type='checkbox']";
        this.caloriesHeader = 'th[mat-sort-header="calories"]';
        this.sortableTable = 'text=Sortable Tables >> .. >> table';
        this.sortableValues = 'tbody tr td:nth-child(2)';
    }

    async goto() {
        await this.page.goto('https://letcode.in/table');
    }

    async getPrices() {
        return await this.page.locator(this.priceColumn).allTextContents();
    }

    async calculateTotal() {
        const prices = await this.getPrices();
        let total = 0;
        for (let i = 0; i < prices.length; i++) {
            const value = prices[i];
            total += parseInt(value);
            console.log("Running Total:", total);
        }
        return total;
    }

    async getShownTotal() {
        const shownTotal = await this.page.locator(this.totalElement).innerText();
        return parseInt(shownTotal);
    }

    async clickRajCheckbox() {
        await this.page.locator(this.rajCheckbox).click();
    }

    async sortByCalories() {
        await this.page.locator(this.caloriesHeader).click();
        await this.page.waitForTimeout(500);
    }

    async getSortableValues() {
        const sortableTable = this.page.locator(this.sortableTable);
        const rawAscValues = await sortableTable.locator(this.sortableValues).allTextContents();
        
        return rawAscValues
            .map(val => parseInt(val.trim()))
            .filter(val => !isNaN(val));
    }

    async verifySortableTableIsSorted() {
        const ascNumbers = await this.getSortableValues();
        const expectedAsc = [...ascNumbers].sort((a, b) => a - b);
        return { actual: ascNumbers, expected: expectedAsc };
    }
}

module.exports = { TablePage }; 