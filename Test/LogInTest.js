import { LogIn } from "../Pages/LogIn.js";

// Declare the object outside try-catch
let logIn;

try {
  // Create an instance of LogIn class
  logIn = new LogIn();

  // Navigate to Demo Web Shop website
  await logIn.navigateTo("https://demowebshop.tricentis.com/");

  // Click on Login link
  await logIn.clickLogin();

  // Enter email address
  await logIn.EnterEmail("akat@gmail.com");

  // Enter password
  await logIn.EnterPassword("Password123!");

  // Click Login button
  await logIn.clickLogInButton();

  // Display success message
  console.log("Login test executed successfully!");
} catch (error) {
  // Handle errors if any step fails
  console.error("Login test failed:", error);
} finally {
  // Close browser after test execution
  if (logIn) {
    await logIn.driver.sleep(5000);
    await logIn.quit();
  }
}
