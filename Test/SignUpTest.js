import { By } from "selenium-webdriver";
import { SignUp } from "../Pages/SignUp.js";

// Declare SignUp object outside try-catch
let signUp;

try {

    // Create an instance of SignUp class
    signUp = new SignUp();

    // Navigate to Demo Web Shop website
    await signUp.navigateTo("https://demowebshop.tricentis.com/");

    // Click on Register link
    await signUp.clickRegisterLink();

    // Select gender
    await signUp.selectGender();

    // Enter First Name
    await signUp.enterFirstName("John");

    // Enter Last Name
    await signUp.enterLastName("Doe");

    // Enter Email Address
    await signUp.enterEmail("akaasas7s7at@gmail.com");

    // Enter Password
    await signUp.enterPassword("Password123!");

    // Confirm Password
    await signUp.enterConfirmPassword("Password123!");

    // Click Register button
    await signUp.clickRegisterButton();

    // Display success message
    const logoutLink = await signUp.driver.findElements(By.className("ico-logout"));
    
      if (logoutLink.length > 0) {
        console.log("✅ PASS: Registration Test successful");
      } else {
        console.log("❌ FAIL: Registration Test failed");
      }

} catch (error) {

    // Handle errors if any registration step fails
    console.error("Registration test failed:", error);

} finally {

    // Close browser after test execution
    if (signUp) {
        await signUp.driver.sleep(5000);
        await signUp.quit();
    }
}
