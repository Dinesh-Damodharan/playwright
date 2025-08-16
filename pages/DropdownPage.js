class DropdownPage {
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        this.page = page;
        this.fruitsDropdown = "id=fruits";
        this.superherosDropdown = "id=superheros";
        this.languageDropdown = "id=lang";
        this.lastLanguageOption = "//select[@id='lang']/option[last()]";
    }

    async goto() {
        await this.page.goto('https://letcode.in/dropdowns');
    }

    async selectFruit(fruitName) {
        await this.page.locator(this.fruitsDropdown).selectOption(fruitName);
    }

    async selectSuperheros(heros) {
        await this.page.locator(this.superherosDropdown).selectOption(heros);
    }

    async clickLanguageDropdown() {
        await this.page.locator(this.languageDropdown).click();
    }

    async getLastLanguageValue() {
        return await this.page.locator(this.lastLanguageOption).getAttribute('value');
    }

    async selectLastLanguage() {
        const lastValue = await this.getLastLanguageValue();
        await this.page.selectOption('#lang', lastValue);
    }

    async selectMultipleOptions() {
        await this.selectFruit("Pine Apple");
        await this.selectSuperheros(["Ant-Man", "Aquaman"]);
        await this.clickLanguageDropdown();
        await this.selectLastLanguage();
    }
}

module.exports = { DropdownPage }; 