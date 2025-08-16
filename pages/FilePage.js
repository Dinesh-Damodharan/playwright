class FilePage {
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        this.page = page;
        this.chooseFileBtn = process.env.chooseFileBtn;
        this.downloadExcelBtn = process.env.downlaadExcelbtn;
        this.downloadsFilePath = process.env.downloadsFilePath;
        this.selectedFileText = "//p[.='Selected File: Dinesh-TestEngineer2-3YOE.pdf']";
    }

    async goto() {
        await this.page.goto("https://letcode.in/file");
    }

    async uploadFile(filePath) {
        await this.page.setInputFiles(this.chooseFileBtn, filePath);
        await this.page.locator(this.chooseFileBtn).click();
    }

    async verifyFileUpload(expectedText) {
        await this.page.locator(this.selectedFileText).toHaveText(expectedText);
    }

    async downloadExcelFile() {
        const [download] = await Promise.all([
            this.page.waitForEvent('download'),
            this.page.locator(this.downloadExcelBtn).click(),
        ]);
        
        await download.saveAs(this.downloadsFilePath + download.suggestedFilename());
        return download;
    }

    async uploadAndVerifyFile(filePath, expectedText) {
        await this.uploadFile(filePath);
        await this.verifyFileUpload(expectedText);
    }
}

module.exports = { FilePage }; 