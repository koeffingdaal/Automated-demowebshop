import { By } from "selenium-webdriver";
import { LogIn } from "../Pages/LogIn.js";

let logIn;

try {
  logIn = new LogIn();

  // Steps
  await logIn.navigateTo("https://demowebshop.tricentis.com/");
  await logIn.clickLogin();
  await logIn.EnterEmail("akat@gmail.com");
  await logIn.EnterPassword("Password123!");
  await logIn.clickLogInButton();

  // Wait for the page to load after login
  await logIn.driver.sleep(2000);

  // Check: the "Log out" link only appears when login works
  const logoutLink = await logIn.driver.findElements(
    By.className("ico-logout"),
  );

  if (logoutLink.length > 0) {
    console.log("✅ PASS: Login successful");
  } else {
    console.log("❌ FAIL: Login failed");
  }
} catch (error) {
    console.log("❌ FAIL: Test stopped because of an error");
    console.log(error.message);
} finally {
  if (logIn) {
    await logIn.quit();
  }
}
