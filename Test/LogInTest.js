import { LogIn } from "../Pages/LogIn";

const logIn = new LogIn();
await logIn.navigateTo("https://demowebshop.tricentis.com/");
await logIn.clickLogin();
await logIn.EnterEmail("akat@gmail.com")
await logIn.loginButtonLocator();