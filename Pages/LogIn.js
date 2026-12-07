
// Import By to locate web elements and until to apply explicit waits
import { By, until } from "selenium-webdriver";

// Import Base class to reuse browser methods and WebDriver
import { Base } from "./Base.js";

// LogIn class inherits properties and methods from Base
class LogIn extends Base {

    constructor() {

        // Calls the parent Base class constructor
        // Initializes the Chrome browser and WebDriver
        super();

        // Locators: Identify web elements on the Login page
        this.logInLinkLocator = By.className("ico-login");
        this.email = By.id("Email");
        this.password = By.id("Password");
        this.loginButtonLocator = By.className("button-1 login-button");
    }

    // Method to click the Login link
    async clickLogin() {

        // Wait until the Login link is present in the DOM
        // Maximum waiting time: 9000 milliseconds (9 seconds)
        await this.driver.wait(
            until.elementLocated(this.logInLinkLocator), 9000
        );

        // Find the Login link and click it
        await this.driver.findElement(this.logInLinkLocator).click();
    }

    // Method to enter an email address
    async EnterEmail(email) {

        // Wait until the Email field is located
        await this.driver.wait(
            until.elementLocated(this.email), 9000
        );

        // Find the Email field and enter the provided email
        await this.driver.findElement(this.email).sendKeys(email);
    }

    // Method to enter a password
    async EnterPassword(password) {

        // Find the Password field and enter the provided password
        await this.driver.findElement(this.password).sendKeys(password);
    }

    // Method to click the Login button
    async clickLogInButton() {

        // Wait until the Login button is present in the DOM
        await this.driver.wait(
            until.elementLocated(this.loginButtonLocator), 9000
        );

        // Find the Login button and click it
        await this.driver.findElement(this.loginButtonLocator).click();
    }
}

// Export LogIn class so it can be imported into test files
export { LogIn };
