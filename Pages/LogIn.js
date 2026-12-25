import { Base } from "./Base.js";
import { By } from "selenium-webdriver";
import assert from "node:assert/strict";

class LogIn extends Base {
  constructor() {
    super();

    // locators
    this.logInClick = By.className("ico-login");
    this.emailInput = By.id("Email");
    this.passwordInput = By.id("Password");
    this.logInButtonClick = By.css("input.login-button");
    this.accountLink = By.css("a.account");
    this.logOutLink = By.css("a.ico-logout");
    this.forgotPasswordLink = By.css("a[href='/passwordrecovery']");
    this.recoverButton = By.css("input.password-recovery-button");
    this.recoveryResult = By.css(".result");
  }

  async clickLogIn() {
    const logIn = await this.waitForVisible(this.logInClick);
    await logIn.click();
  }

  async inputEmail(email) {
    const enterEmail = await this.waitForVisible(this.emailInput);
    await enterEmail.sendKeys(email);
  }

  async inputPassword(password) {
    const enterPassword = await this.waitForVisible(this.passwordInput);
    await enterPassword.sendKeys(password);
  }

  async clickLogInButton() {
    const logInButton = await this.waitForVisible(this.logInButtonClick);
    await logInButton.click();
  }

  async verifyUserLoggedIn(email) {
    await this.waitForText(this.accountLink, email);

    const logout = await this.driver.findElements(this.logOutLink);
    assert.equal(logout.length, 1, "Log out link is not shown");
  }

  async verifyUserLoggedOut() {
    const logout = await this.driver.findElements(this.logOutLink);
    assert.equal(logout.length, 0, "Log out link is shown, user is logged in");

    const login = await this.driver.findElements(this.logInClick);
    assert.equal(login.length, 1, "Log in link is not shown");
  }

  async verifyLoginError(detail = "") {
    const error = await this.waitForVisible(
      By.css(".validation-summary-errors"),
    );
    const message = await error.getText();
    assert.ok(
      message.includes("Login was unsuccessful"),
      `Unexpected message: ${message}`,
    );
    if (detail) {
      assert.ok(message.includes(detail), `Missing detail: ${detail}`);
    }
  }

  async clickLogOut() {
    const logOut = await this.waitForVisible(this.logOutLink);
    await logOut.click();
    await this.waitForVisible(this.logInClick); // wait until the page shows Log in
  }

  async goBack() {
    await this.driver.navigate().back();
  }

  async refreshPage() {
    await this.driver.navigate().refresh();
  }

  async verifyAccountPageNotAccessible(baseUrl) {
    await this.driver.get(`${baseUrl}customer/info`);
    const currentUrl = await this.driver.getCurrentUrl();
    assert.ok(
      currentUrl.includes("/login"),
      `Account page was reachable: ${currentUrl}`,
    );
  }

  async clickForgotPassword() {
    const link = await this.waitForVisible(this.forgotPasswordLink);
    await link.click();
  }

  async clickRecover() {
    const button = await this.waitForVisible(this.recoverButton);
    await button.click();
  }

  async verifyRecoveryMessage() {
    const result = await this.waitForVisible(this.recoveryResult);
    const message = await result.getText();
    assert.ok(
      message.includes("Email with instructions has been sent"),
      `Unexpected message: ${message}`,
    );
  }
}

export { LogIn };
