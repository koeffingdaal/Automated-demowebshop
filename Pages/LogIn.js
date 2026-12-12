
import { By, until } from "selenium-webdriver";
import { Base } from "./Base.js";

class LogIn extends Base {

    constructor() {
        super();

        // Locators
        this.logInLinkLocator = By.className("ico-login");
        this.emailLocator = By.id("Email");
        this.passwordLocator = By.id("Password");

        // CSS selector for multiple classes
        this.loginButtonLocator = By.css(".button-1.login-button");
    }

    // Reusable Explicit Wait method
    async waitForVisible(locator) {

        const element = await this.driver.wait(
            until.elementLocated(locator),
            9000
        );

        await this.driver.wait(
            until.elementIsVisible(element),
            9000
        );

        return element;
    }

    async clickLogin() {
        const loginLink = await this.waitForVisible(
            this.logInLinkLocator
        );

        await loginLink.click();
    }

    async enterEmail(email) {
        const emailField = await this.waitForVisible(
            this.emailLocator
        );

        await emailField.sendKeys(email);
    }

    async enterPassword(password) {
        const passwordField = await this.waitForVisible(
            this.passwordLocator
        );

        await passwordField.sendKeys(password);
    }

    async clickLoginButton() {
        const loginButton = await this.waitForVisible(
            this.loginButtonLocator
        );

        await this.driver.wait(
            until.elementIsEnabled(loginButton),
            9000
        );

        await loginButton.click();
    }
}

export { LogIn };
