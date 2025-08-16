class ButtonPage {
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        this.page = page;
        this.clickLink = "//a[.=' Click ']";
        this.homeButton = "id=home";
        this.positionButton = "id=position";
        this.disabledButton = "id=isDisabled";
        this.holdButton = "//h2 [.=' Button Hold!']";
    }

    async goto() {
        await this.page.goto('https://letcode.in/test');
    }

    async clickButtonLink() {
        await this.page.locator(this.clickLink).click();
    }

    async verifyButtonPageURL() {
        await expect(this.page).toHaveURL("https://letcode.in/button");
    }

    async clickHomeButton() {
        await this.page.locator(this.homeButton).click();
    }

    async goBack() {
        await this.page.goBack();
    }

    async getButtonPosition() {
        const box = await this.page.locator(this.positionButton).boundingBox();
        console.log(`Width: ${box?.width}, Height: ${box?.height}`);
        return box;
    }

    async checkButtonDisabled() {
        return await this.page.locator(this.disabledButton).isDisabled();
    }

    async holdButton() {
        const button = this.page.locator(this.holdButton);
        
        // Move to the button
        await button.hover();
        
        // Press and hold mouse button
        await this.page.mouse.down();
        
        // Hold for 2 seconds
        await this.page.waitForTimeout(2000);
        
        // Release the button
        await this.page.mouse.up();
    }

    async performAllButtonActions() {
        await this.clickButtonLink();
        await this.verifyButtonPageURL();
        await this.clickHomeButton();
        await this.goBack();
        await this.getButtonPosition();
        await this.checkButtonDisabled();
        await this.holdButton();
    }
}

module.exports = { ButtonPage }; 