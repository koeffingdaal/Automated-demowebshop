import {SignUp} from "../Pages/SignUp.js";

const signUp = new SignUp();

await signUp.navigateTo("https://demowebshop.tricentis.com/");
await signUp.clickRegisterLink();
await signUp.selectGender();
await signUp.enterFirstName("John");
await signUp.enterLastName("Doe");
await signUp.enterEmail("akat@gmail.com");
await signUp.enterPassword("Password123!");
await signUp.enterConfirmPassword("Password123!");
await signUp.clickRegisterButton();