class WindowPage {
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        this.page = page;
        this.openWebPageBtn = process.env.openwebpagebtn;
        this.multipleWindowBtn = process.env.multiplewindowbtn;
        this.simpleAlert = process.env.simplealert;
        this.insightText = "//p[.= ' Insight ']";
    }

    async goto() {
        await this.page.goto("https://letcode.in/window");
    }

    async openNewWindow() {
        const [newPage] = await Promise.all([
            this.page.waitForEvent('popup'),
            this.page.locator(this.openWebPageBtn).click(),
        ]);
        
        await newPage.waitForLoadState();
        console.log(await newPage.title());
        
        return newPage;
    }

    async verifyNewWindowURL(newPage, expectedURL) {
        await expect(newPage).toHaveURL(expectedURL);
    }

    async closeWindow(newPage) {
        await newPage.close();
    }

    async openMultipleWindows() {
        const [newPage2] = await Promise.all([
            this.page.waitForEvent('popup'),
            this.page.locator(this.multipleWindowBtn).click(),
        ]);
        
        await newPage2.waitForLoadState();
        return newPage2;
    }

    async handleAlertInNewWindow(newPage) {
        newPage.on('dialog', async (dialog) => {
            console.log('Alert text:', dialog.message());
            await dialog.accept();
        });
        await newPage.locator(this.simpleAlert).click();
    }

    async verifyInsightText(expectedText) {
        await this.page.locator(this.insightText).toHaveText(expectedText);
    }

    async closeMainPage() {
        await this.page.close();
    }
}

module.exports = { WindowPage }; 