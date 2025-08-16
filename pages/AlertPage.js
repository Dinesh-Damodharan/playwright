class AlertPage {
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        this.page = page;
        this.simpleAlertBtn = process.env.simplealert;
        this.confirmAlertBtn = process.env.confirmalert;
        this.promptAlertBtn = process.env.promptalert;
        this.modernAlertBtn = process.env.modernalert;
        this.modernAlertMsg = process.env.modernalertmessage;
        this.modernAlertText = process.env.modernalerttext;
    }

    async goto() {
        await this.page.goto('https://letcode.in/alert');
    }

    async handleSimpleAlert() {
        this.page.once('dialog', async (dialog) => {
            console.log('Alert text:', dialog.message());
            await dialog.accept();
        });
        await this.page.locator(this.simpleAlertBtn).click();
    }

    async handleConfirmAlert() {
        this.page.once('dialog', async (dialog) => {
            console.log('Alert text:', dialog.message());
            await dialog.dismiss();
        });
        await this.page.locator(this.confirmAlertBtn).click();
    }

    async handlePromptAlert() {
        this.page.once('dialog', async (dialog) => {
            console.log('Alert text:', dialog.message());
            await dialog.accept('test');
        });
        await this.page.locator(this.promptAlertBtn).click();
    }

    async checkModernAlert(expect) {
        await this.page.locator(this.modernAlertBtn).click();
        await this.page.waitForTimeout(2000);
        await expect(this.page.locator(this.modernAlertMsg)).toHaveText(this.modernAlertText);
    }

    // Method for handling all alert types with a single dialog handler
    async setupUniversalAlertHandler() {
        this.page.once('dialog', async (dialog) => {
            const type = dialog.type();
            
            if (type === 'alert') {
                await dialog.accept();
            } else if (type === 'confirm') {
                await dialog.dismiss();
            } else if (type === 'prompt') {
                await dialog.accept('Dinesh');
            }
        });
    }

    async triggerAlert(selector) {
        const locator = this.page.locator(selector);
        await expect(locator).toBeVisible();
        await locator.click();
    }

    async handleAllAlertTypes() {
        await this.setupUniversalAlertHandler();
        await this.triggerAlert(this.simpleAlertBtn);
        await this.setupUniversalAlertHandler();
        await this.triggerAlert(this.confirmAlertBtn);
        await this.setupUniversalAlertHandler();
        await this.triggerAlert(this.promptAlertBtn);
    }

    async verifyModernAlert() {
        await this.page.locator(this.modernAlertBtn).click();
        await expect(this.page.locator(this.modernAlertMsg)).toHaveText(this.modernAlertText);
    }
}

module.exports = { AlertPage }; 