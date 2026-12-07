
// Import By to locate web elements and until to apply explicit waits
import { By, until } from "selenium-webdriver";

// Import Base class to reuse browser methods and WebDriver
import { Base } from "./Base.js";

// SignUp class inherits properties and methods from Base
class SignUp extends Base {

  constructor() {

    // Calls the parent Base class constructor
    // Initializes the Chrome browser and WebDriver
    super();

    // =====================================
    // LOCATORS: Identify elements on the Registration page
    // =====================================

    // Locator for the Register link
    this.registerLinkLocator = By.className("ico-register");

    // Locators for Gender radio buttons
    this.clickGenderMale = By.id("gender-male");
    this.clickGenderFemale = By.id("gender-female");

    // Locators for Registration form input fields
    this.firstNameInput = By.id("FirstName");
    this.lastNameInput = By.id("LastName");
    this.emailInput = By.id("Email");
    this.passwordInput = By.id("Password");
    this.confirmPasswordInput = By.id("ConfirmPassword");

    // Locator for the Register button
    this.registerButton = By.id("register-button");
  }

  // =====================================
  // ACTION METHODS: Perform actions on web elements
  // =====================================

  // Method to click the Register link
  async clickRegisterLink() {

    // Wait until the Register link is located in the DOM
    // Maximum waiting time: 9000 milliseconds (9 seconds)
    await this.driver.wait(
      until.elementLocated(this.registerLinkLocator),
      9000
    );

    // Find the Register link and click it
    await this.driver.findElement(this.registerLinkLocator).click();
  }

  // Method to select Male gender
  async selectGender() {

    // Wait until the Male radio button is located
    // Maximum waiting time: 7000 milliseconds (7 seconds)
    await this.driver.wait(
      until.elementLocated(this.clickGenderMale),
      7000
    );

    // Find and click the Male radio button
    await this.driver.findElement(this.clickGenderMale).click();
  }

  // Method to enter First Name
  async enterFirstName(firstName) {

    // Wait until the First Name field is located
    await this.driver.wait(
      until.elementLocated(this.firstNameInput),
      7000
    );

    // Enter the provided First Name
    await this.driver.findElement(this.firstNameInput).sendKeys(firstName);
  }

  // Method to enter Last Name
  async enterLastName(lastName) {

    // Wait until the Last Name field is located
    await this.driver.wait(
      until.elementLocated(this.lastNameInput),
      7000
    );

    // Enter the provided Last Name
    await this.driver.findElement(this.lastNameInput).sendKeys(lastName);
  }

  // Method to enter Email Address
  async enterEmail(email) {

    // Wait until the Email field is located
    await this.driver.wait(
      until.elementLocated(this.emailInput),
      7000
    );

    // Enter the provided Email Address
    await this.driver.findElement(this.emailInput).sendKeys(email);
  }

  // Method to enter Password
  async enterPassword(password) {

    // Wait until the Password field is located
    await this.driver.wait(
      until.elementLocated(this.passwordInput),
      7000
    );

    // Enter the provided Password
    await this.driver.findElement(this.passwordInput).sendKeys(password);
  }

  // Method to confirm Password
  async enterConfirmPassword(confirmPassword) {

    // Wait until the Confirm Password field is located
    await this.driver.wait(
      until.elementLocated(this.confirmPasswordInput),
      7000
    );

    // Enter the confirmation password
    await this.driver.findElement(this.confirmPasswordInput).sendKeys(confirmPassword);
  }

  // Method to click the Register button
  async clickRegisterButton() {

    // Wait until the Register button is located
    await this.driver.wait(
      until.elementLocated(this.registerButton),
      7000
    );

    // Find and click the Register button
    await this.driver.findElement(this.registerButton).click();
  }

}

// Export SignUp class so it can be imported into test files
export { SignUp };
