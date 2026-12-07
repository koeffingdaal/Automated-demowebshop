import { By, until } from "selenium-webdriver";
import { Base } from "./Base.js";

class SignUp extends Base {
  constructor() {
    super();

    // Locators
    this.registerLinkLocator = By.className("ico-register");

    this.clickGenderMale = By.id("gender-male");
    this.clickGenderFemale = By.id("gender-female");

    this.firstNameInput = By.id("FirstName");
    this.lastNameInput = By.id("LastName");
    this.emailInput = By.id("Email");
    this.passwordInput = By.id("Password");
    this.confirmPasswordInput = By.id("ConfirmPassword");
    this.registerButton = By.id("register-button");
  }

  async clickRegisterLink() {
    await this.driver.wait(
      until.elementLocated(this.registerLinkLocator),
      9000,
    );
    await this.driver.findElement(this.registerLinkLocator).click();
  }

  async selectGender() {
    await this.driver.wait(
        until.elementLocated(this.clickGenderFemale), 7000
    )
    await this.driver.findElement(this.clickGenderFemale).click();
  }

  async enterFirstName(firstName) {
    await this.driver.wait(
      until.elementLocated(this.firstNameInput),
      7000,
    );
    await this.driver.findElement(this.firstNameInput).sendKeys(firstName);
  }

  async enterLastName(lastName) {
    await this.driver.wait(
      until.elementLocated(this.lastNameInput),
      7000,
    );
    await this.driver.findElement(this.lastNameInput).sendKeys(lastName);
  }

  async enterEmail(email) {
    await this.driver.wait(
      until.elementLocated(this.emailInput),
      7000,
    );
    await this.driver.findElement(this.emailInput).sendKeys(email);
  }

  async enterPassword(password) {
    await this.driver.wait(
      until.elementLocated(this.passwordInput),
      7000,
    );
    await this.driver.findElement(this.passwordInput).sendKeys(password);
  }

  async enterConfirmPassword(confirmPassword) {
    await this.driver.wait(
      until.elementLocated(this.confirmPasswordInput),
      7000,
    );
    await this.driver.findElement(this.confirmPasswordInput).sendKeys(confirmPassword);
  }

  async clickRegisterButton() {
    await this.driver.wait(
      until.elementLocated(this.registerButton),
      7000,
    );
    await this.driver.findElement(this.registerButton).click();
  }
  
}




// export
export { SignUp };
