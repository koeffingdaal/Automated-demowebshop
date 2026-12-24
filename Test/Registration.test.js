import { test, beforeEach, afterEach } from "node:test";
import { Registration } from "../Pages/Registration.js";

const url = "https://demowebshop.tricentis.com/";

test.describe("Registration Tests", () => {
  let result;

  beforeEach(async () => {
    result = new Registration();
    await result.navigateTo(url);
  });

  afterEach(async () => {
    await result.quitBrowser();
  });

  test("TC_REG_001: Register with valid details", async () => {
    const firstName = "Ummy";
    const lastName = "Habiba";
    const email = `tasin${Date.now()}@gmail.com`;
    //const email = "uhabiba1135@gmail.com";
    const password = "T@s1n1221@@@";
    const confirmPassword = "T@s1n1221@@@";

    await result.clickRegister();
    await result.selectGender();
    await result.inputFirstName(firstName);
    await result.inputLastName(lastName);
    await result.inputEmail(email);
    await result.inputPassword(password);
    await result.inputConfirmPassword(confirmPassword);
    await result.clickRegisterButton();

    await result.verifySuccessMessage();
  });

  test("TC_REG_002: Submit the form with all fields empty", async () => {
    await result.clickRegister();
    await result.clickRegisterButton();

    await result.verifyRequiredFieldMessages();
    await result.verifyAccountNotCreated();
  });

  test("TC_REG_003: Register with an already registered email", async () => {
    const email = `tasin${Date.now()}@gmail.com`;
    const password = "T@s1n1221@@@";

    // Precondition: an account exists for the email
    await result.clickRegister();
    await result.selectGender();
    await result.inputFirstName("Ummy");
    await result.inputLastName("Habiba");
    await result.inputEmail(email);
    await result.inputPassword(password);
    await result.inputConfirmPassword(password);
    await result.clickRegisterButton();
    await result.verifySuccessMessage();
    await result.clickLogout();

    // Steps: register again with the same email
    await result.navigateTo(url);
    await result.clickRegister();
    await result.selectGender();
    await result.inputFirstName("Ummy");
    await result.inputLastName("Habiba");
    await result.inputEmail(email);
    await result.inputPassword(password);
    await result.inputConfirmPassword(password);
    await result.clickRegisterButton();

    // Expected result
    await result.verifyEmailAlreadyExists();
    await result.verifyAccountNotCreated();
  });

  test("TC_REG_004: Register with an invalid email format", async () => {
    const password = "T@s1n1221@@@";

    await result.clickRegister();
    await result.selectGender();
    await result.inputFirstName("Ummy");
    await result.inputLastName("Habiba");
    await result.inputEmail("testuser@");
    await result.inputPassword(password);
    await result.inputConfirmPassword(password);
    await result.clickRegisterButton();

    await result.verifyInvalidEmailMessage();
    await result.verifyAccountNotCreated();
  });

  test("TC_REG_005: Password shorter than the minimum", async () => {
    const shortPassword = "Ab@12";

    await result.clickRegister();
    await result.selectGender();
    await result.inputFirstName("Ummy");
    await result.inputLastName("Habiba");
    await result.inputEmail(`tasin${Date.now()}@gmail.com`);
    await result.inputPassword(shortPassword);
    await result.inputConfirmPassword(shortPassword);
    await result.clickRegisterButton();

    await result.verifyMinPasswordMessage();
    await result.verifyAccountNotCreated();
  });

  test("TC_REG_006: Password and confirmation do not match", async () => {
    await result.clickRegister();
    await result.selectGender();
    await result.inputFirstName("Ummy");
    await result.inputLastName("Habiba");
    await result.inputEmail(`tasin${Date.now()}@gmail.com`);
    await result.inputPassword("Test@123");
    await result.inputConfirmPassword("Test@124");
    await result.clickRegisterButton();

    await result.verifyPasswordMismatchMessage();
    await result.verifyAccountNotCreated();
  });
});
