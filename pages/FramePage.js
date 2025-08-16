class FramePage {
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        this.page = page;
        this.firstFrame = "#firstFr";
        this.innerFrame = "//iframe[@src='innerframe']";
        this.firstNameInput = "//input[@name='fname']";
        this.lastNameInput = "//input[@name='lname']";
        this.emailInput = "//input[@name='email']";
    }

    async goto() {
        await this.page.goto('https://letcode.in/frame');
    }

    async fillFirstName(firstName) {
        const frame = this.page.frameLocator(this.firstFrame);
        await frame.locator(this.firstNameInput).fill(firstName);
    }

    async fillLastName(lastName) {
        const frame = this.page.frameLocator(this.firstFrame);
        await frame.locator(this.lastNameInput).fill(lastName);
    }

    async fillEmail(email) {
        const frame = this.page.frameLocator(this.firstFrame);
        const frame2 = frame.frameLocator(this.innerFrame);
        await frame2.locator(this.emailInput).fill(email);
    }

    async fillAllFields(firstName, lastName, email) {
        await this.fillFirstName(firstName);
        await this.fillLastName(lastName);
        await this.fillEmail(email);
    }
}

module.exports = { FramePage }; 