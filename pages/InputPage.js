class InputPage {
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        this.page = page;
        this.editLink = "//a[.=' Edit ']";
        this.fullNameInput = "id=fullName";
        this.joinInput = "id=join";
        this.getMeInput = "id=getMe";
        this.clearMeInput = "id=clearMe";
        this.noEditInput = "id=noEdit";
        this.dontWriteInput = "id=dontwrite";
    }

    async goto() {
        await this.page.goto('https://letcode.in/test');
    }

    async clickEditLink() {
        await this.page.locator(this.editLink).click();
    }

    async fillFullName(name) {
        await this.page.locator(this.fullNameInput).fill(name);
    }

    async fillJoinText(text) {
        await this.page.locator(this.joinInput).fill(text);
    }

    async pressTab() {
        await this.page.keyboard.press('Tab');
    }

    async getGetMeValue() {
        const value = await this.page.locator(this.getMeInput).getAttribute("ortonikc");
        console.log("Value in getMe field:", value);
        return value;
    }

    async clearGetMeField() {
        await this.page.locator(this.clearMeInput).clear();
    }

    async checkNoEditDisabled() {
        const isDisabled = await this.page.locator(this.noEditInput).isDisabled();
        console.log("Is 'noEdit' disabled:", isDisabled);
        return isDisabled;
    }

    async checkDontWriteEditable() {
        const isEditable = await this.page.locator(this.dontWriteInput).isEditable();
        console.log("Is 'dontwrite' editable:", isEditable);
        return isEditable;
    }

    async performAllInputActions(name, joinText) {
        await this.clickEditLink();
        await this.fillFullName(name);
        await this.fillJoinText(joinText);
        await this.pressTab();
        await this.getGetMeValue();
        await this.clearGetMeField();
        await this.checkNoEditDisabled();
        await this.checkDontWriteEditable();
    }
}

module.exports = { InputPage }; 