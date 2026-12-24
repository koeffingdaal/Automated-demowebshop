import { test, beforeEach, afterEach } from "node:test";
import { LogIn } from "../Pages/LogIn.js";

test.describe("Login and Logout", () => {
  let result;
  const url = "https://demowebshop.tricentis.com/";
  
  beforeEach(async () => {
    result = new LogIn();
    await result.navigateTo(url);
  });

  afterEach(async () => {
    await result.quitBrowser();
  });

  test("TC_LOG_001: Log in with valid credentials", async () => {
    const email = "uhabiba1135@gmail.com";
    const password = "T@s1n1221@@@";

    await result.clickLogIn();
    await result.inputEmail(email);
    await result.inputPassword(password);
    await result.clickLogInButton();

    await result.verifyUserLoggedIn(email);
  });

  test("TC_LOG_002: Log in with a wrong password", async () => {
    const email = "uhabiba1135@gmail.com";
    const wrongPassword = "Wrong@123";

    await result.clickLogIn();
    await result.inputEmail(email);
    await result.inputPassword(wrongPassword);
    await result.clickLogInButton();

    await result.verifyLoginError();
    await result.verifyUserLoggedOut();
  });

  test("TC_LOG_003: Log in with an unregistered email", async () => {
    const email = "nouser_x91@example.com";
    const password = "Any@12345";

    await result.clickLogIn();
    await result.inputEmail(email);
    await result.inputPassword(password);
    await result.clickLogInButton();

    await result.verifyLoginError();
    await result.verifyUserLoggedOut();
  });

  test("TC_LOG_004: Log out", async () => {
    const email = "uhabiba1135@gmail.com";
    const password = "T@s1n1221@@@";

    // Precondition: user is logged in
    await result.clickLogIn();
    await result.inputEmail(email);
    await result.inputPassword(password);
    await result.clickLogInButton();
    await result.verifyUserLoggedIn(email);

    // Steps
    await result.clickLogOut();
    await result.goBack();
    await result.refreshPage();

    // Expected result
    await result.verifyUserLoggedOut();
    await result.verifyAccountPageNotAccessible(url);
  });

  test("TC_LOG_005: Request password recovery", async () => {
    const email = "wadassi.wui@gmail.com";

    await result.clickLogIn();
    await result.clickForgotPassword();
    await result.inputEmail(email);
    await result.clickRecover();

    await result.verifyRecoveryMessage();
  });
});
