class LoginPage {
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        this.page = page;
        this.loginTitle = "//h2[.='Login']";
        this.usernameInput = "//input[@placeholder='Enter Username']";
        this.passwordInput = "//input[@placeholder='Enter Password']";
        this.loginButton = "//button[.='Login']";
        this.productsTitle = "//h2[.='Products']";
    }

    async goto() {
        await this.page.goto('https://letcode.in/login');
    }

    async verifyLoginTitle() {
        await expect(this.page.locator(this.loginTitle)).toHaveText("Login");
    }

    async fillUsername(username) {
        await this.page.locator(this.usernameInput).fill(username);
    }

    async fillPassword(password) {
        await this.page.locator(this.passwordInput).fill(password);
    }

    async clickLogin() {
        await this.page.locator(this.loginButton).click();
    }

    async verifyProductsTitle() {
        await expect(this.page.locator(this.productsTitle)).toHaveText("Products");
    }

    async login(username, password) {
        await this.verifyLoginTitle();
        await this.fillUsername(username);
        await this.fillPassword(password);
        await this.clickLogin();
        await this.verifyProductsTitle();
    }
}

module.exports = { LoginPage }; 