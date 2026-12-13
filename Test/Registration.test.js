import { test, beforeEach, afterEach } from "node:test";
import { Registration } from "../Pages/Registration.js";

const url = "https://demowebshop.tricentis.com/";
let result;

beforeEach(async () => {
  result = new Registration();
  await result.navigateTo(url);
});

afterEach(async () => {
  await result.quitBrowser();
});

test("Test 1: Register with valid details", async () => {
  const firstName = "Ummy";
  const lastName = "Habiba";
  // const email = `tasin${Date.now()}@gmail.com`;
  const email = "uhabiba13@gmail.com";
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