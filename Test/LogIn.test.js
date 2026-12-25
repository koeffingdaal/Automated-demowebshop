import { test } from "node:test";
import { LogIn } from "../Pages/LogIn.js";
import { config } from "./config.js";
import { useBrowser } from "./browser-fixture.js";

test.describe("Login and Logout", () => {
  const page = useBrowser(LogIn);
  const email = process.env.DEMO_SHOP_EMAIL;
  const password = process.env.DEMO_SHOP_PASSWORD;

  test(
    "TC_LOG_001: Log in with valid credentials",
    { skip: !email || !password },
    async () => {
      await page().clickLogIn();
      await page().inputEmail(email);
      await page().inputPassword(password);
      await page().clickLogInButton();

      await page().verifyUserLoggedIn(email);
    },
  );

  test("TC_LOG_002: Log in with a wrong password", async () => {
    const wrongPassword = "Wrong@123";

    await page().clickLogIn();
    await page().inputEmail(email || "test-user@example.com");
    await page().inputPassword(wrongPassword);
    await page().clickLogInButton();

    await page().verifyLoginError();
    await page().verifyUserLoggedOut();
  });

  test("TC_LOG_003: Log in with an unregistered email", async () => {
    const email = "nouser_x91@example.com";
    const password = "Any@12345";

    await page().clickLogIn();
    await page().inputEmail(email);
    await page().inputPassword(password);
    await page().clickLogInButton();

    await page().verifyLoginError();
    await page().verifyUserLoggedOut();
  });

  test(
    "TC_LOG_004: Log out",
    { skip: !email || !password },
    async () => {
      // Precondition: user is logged in
      await page().clickLogIn();
      await page().inputEmail(email);
      await page().inputPassword(password);
      await page().clickLogInButton();
      await page().verifyUserLoggedIn(email);

      // Steps
      await page().clickLogOut();
      await page().goBack();
      await page().refreshPage();

      // Expected result
      await page().verifyUserLoggedOut();
      await page().verifyAccountPageNotAccessible(config.baseUrl);
    },
  );

  test(
    "TC_LOG_005: Request password recovery",
    { skip: !process.env.DEMO_SHOP_RECOVERY_EMAIL },
    async () => {
      await page().clickLogIn();
      await page().clickForgotPassword();
      await page().inputEmail(process.env.DEMO_SHOP_RECOVERY_EMAIL);
      await page().clickRecover();

      await page().verifyRecoveryMessage();
    },
  );
});
