import { Base } from "./Base.js";
import { By, until } from "selenium-webdriver";
import assert from "node:assert/strict";

const TIMEOUT = 15000;

class Registration extends Base {
  constructor() {
    super();

    this.registerClick = By.xpath(
      "/html/body/div[4]/div[1]/div[1]/div[2]/div[1]/ul/li[1]/a",
    );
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
    this.accountEmailLocator = By.className("account");
  }

  async waitForVisible(locator) {
    const element = await this.driver.wait(
      until.elementLocated(locator),
      TIMEOUT,
    );

    await this.driver.wait(until.elementIsVisible(element), TIMEOUT);

    return element;
  }

  async clickRegister() {
    const register = await this.waitForVisible(this.registerClick);
    await register.click();
  }

  async selectGender() {
    const gender = await this.waitForVisible(this.clickGenderMale);
    await gender.click();
  }

  async inputFirstName(firstName) {
    const enterFirstName = await this.waitForVisible(this.firstNameInput);
    await enterFirstName.sendKeys(firstName);
  }

  async inputLastName(lastName) {
    const enterLastName = await this.waitForVisible(this.lastNameInput);
    await enterLastName.sendKeys(lastName);
  }

  async inputEmail(email) {
    const enterEmail = await this.waitForVisible(this.emailInput);
    await enterEmail.sendKeys(email);
  }

  async inputPassword(password) {
    const enterPassword = await this.waitForVisible(this.passwordInput);
    await enterPassword.sendKeys(password);
  }

  async inputConfirmPassword(confirmPassword) {
    const enterConfirmPassword = await this.waitForVisible(
      this.confirmPasswordInput
    );
    await enterConfirmPassword.sendKeys(confirmPassword);
  }

  async clickRegisterButton() {
    const submitRegisterButton = await this.waitForVisible(this.registerButton);
    await submitRegisterButton.click();
  }

  async verifySuccessMessage() {
    const element = await this.driver.wait(
      until.elementLocated(By.css(".result")),
      10000,
    );
    await this.driver.wait(until.elementIsVisible(element), 10000);

    const message = await element.getText();
    assert.equal(message.trim(), "Your registration completed");
  }

  async verifyRequiredFieldMessages() {
  const expected = {
    FirstName: "First name is required.",
    LastName: "Last name is required.",
    Email: "Email is required.",
    Password: "Password is required.",
    ConfirmPassword: "Password is required.",
  };

  for (const [field, text] of Object.entries(expected)) {
    const element = await this.driver.wait(
      until.elementLocated(By.css(`[data-valmsg-for='${field}']`)),
      10000
    );
    await this.driver.wait(until.elementTextIs(element, text), 10000);
  }
}

async verifyAccountNotCreated() {
  const currentUrl = await this.driver.getCurrentUrl();
  assert.ok(currentUrl.includes("/register"), "User left the Register page");

  const success = await this.driver.findElements(By.css(".result"));
  assert.equal(success.length, 0, "Success message appeared");
}

async clickLogout() {
  const logout = await this.driver.wait(
    until.elementLocated(By.css("a.ico-logout")),
    10000
  );
  await logout.click();
}

async verifyEmailAlreadyExists() {
  const element = await this.driver.wait(
    until.elementLocated(By.css(".validation-summary-errors")),
    10000
  );
  await this.driver.wait(until.elementIsVisible(element), 10000);

  const message = await element.getText();
  assert.ok(
    message.includes("The specified email already exists"),
    `Unexpected message: ${message}`
  );
}

async verifyInvalidEmailMessage() {
  const element = await this.driver.wait(
    until.elementLocated(By.css("[data-valmsg-for='Email']")),
    10000
  );
  await this.driver.wait(until.elementTextIs(element, "Wrong email"), 10000);
}

async verifyMinPasswordMessage() {
  const element = await this.driver.wait(
    until.elementLocated(By.css("[data-valmsg-for='Password']")),
    10000
  );
  await this.driver.wait(until.elementIsVisible(element), 10000);

  const message = await element.getText();
  assert.ok(
    message.includes("should have at least 6 characters"),
    `Unexpected message: ${message}`
  );
}

async verifyPasswordMismatchMessage() {
  const element = await this.driver.wait(
    until.elementLocated(By.css("[data-valmsg-for='ConfirmPassword']")),
    10000
  );
  await this.driver.wait(until.elementIsVisible(element), 10000);

  const message = await element.getText();
  assert.ok(
    message.includes("do not match"),
    `Unexpected message: ${message}`
  );
}

}

export { Registration };
