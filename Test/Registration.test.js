import { randomUUID } from "node:crypto";
import { test } from "node:test";
import { Registration } from "../Pages/Registration.js";
import { useBrowser } from "./browser-fixture.js";

test.describe("Registration Tests", () => {
  const page = useBrowser(Registration);

  test("TC_REG_001: Register with valid details", async () => {
    const firstName = "Ummy";
    const lastName = "Habiba";
    const email = `demowebshop-${randomUUID()}@example.com`;
    const password = "Test@123";
    const confirmPassword = "Test@123";

    await page().clickRegister();
    await page().selectGender();
    await page().inputFirstName(firstName);
    await page().inputLastName(lastName);
    await page().inputEmail(email);
    await page().inputPassword(password);
    await page().inputConfirmPassword(confirmPassword);
    await page().clickRegisterButton();

    await page().verifySuccessMessage();
  });

  test("TC_REG_002: Submit the form with all fields empty", async () => {
    await page().clickRegister();
    await page().clickRegisterButton();

    await page().verifyRequiredFieldMessages();
    await page().verifyAccountNotCreated();
  });

  test("TC_REG_003: Register with an already registered email", async () => {
    const email = `demowebshop-${randomUUID()}@example.com`;
    const password = "Test@123";

    // Precondition: an account exists for the email
    await page().clickRegister();
    await page().selectGender();
    await page().inputFirstName("Ummy");
    await page().inputLastName("Habiba");
    await page().inputEmail(email);
    await page().inputPassword(password);
    await page().inputConfirmPassword(password);
    await page().clickRegisterButton();
    await page().verifySuccessMessage();
    await page().clickLogout();

    // Steps: register again with the same email
    await page().navigateTo();
    await page().clickRegister();
    await page().selectGender();
    await page().inputFirstName("Ummy");
    await page().inputLastName("Habiba");
    await page().inputEmail(email);
    await page().inputPassword(password);
    await page().inputConfirmPassword(password);
    await page().clickRegisterButton();

    // Expected result
    await page().verifyEmailAlreadyExists();
    await page().verifyAccountNotCreated();
  });

  test("TC_REG_004: Register with an invalid email format", async () => {
    const password = "Test@123";

    await page().clickRegister();
    await page().selectGender();
    await page().inputFirstName("Ummy");
    await page().inputLastName("Habiba");
    await page().inputEmail("testuser@");
    await page().inputPassword(password);
    await page().inputConfirmPassword(password);
    await page().clickRegisterButton();

    await page().verifyInvalidEmailMessage();
    await page().verifyAccountNotCreated();
  });

  test("TC_REG_005: Password shorter than the minimum", async () => {
    const shortPassword = "Ab@12";

    await page().clickRegister();
    await page().selectGender();
    await page().inputFirstName("Ummy");
    await page().inputLastName("Habiba");
    await page().inputEmail(`demowebshop-${randomUUID()}@example.com`);
    await page().inputPassword(shortPassword);
    await page().inputConfirmPassword(shortPassword);
    await page().clickRegisterButton();

    await page().verifyMinPasswordMessage();
    await page().verifyAccountNotCreated();
  });

  test("TC_REG_006: Password and confirmation do not match", async () => {
    await page().clickRegister();
    await page().selectGender();
    await page().inputFirstName("Ummy");
    await page().inputLastName("Habiba");
    await page().inputEmail(`demowebshop-${randomUUID()}@example.com`);
    await page().inputPassword("Test@123");
    await page().inputConfirmPassword("Test@124");
    await page().clickRegisterButton();

    await page().verifyPasswordMismatchMessage();
    await page().verifyAccountNotCreated();
  });
});
