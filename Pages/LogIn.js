import { By, until } from "selenium-webdriver";
import { Base } from "./Base.js";

class LogIn extends Base {
    constructor(){
        super();

        this.logInLinkLocator = By.className("ico-login");
        this.email = By.id("Email");
        this.password = By.id("Password")
        this.loginButtonLocator = By.className("button-1 login-button")
    }

    async clickLogin(){
        await this.driver.wait(
            until.elementLocated(this.logInLinkLocator), 9000
        );

        await this.driver.findElement(this.logInLinkLocator).click();
    }

    async EnterEmail(email){
        await this.driver.wait(
            until.elementLocated(this.email), 9000
        );

        await this.driver.findElement(this.email).sendKeys(email);
    }

    async EnterPassword(password){
        await this.driver.findElement(this.password).sendKeys(password);
    }

    async clickLogInButton(){
        await this.driver.wait(
            until.elementLocated(this.loginButtonLocator), 9000
        );

        await this.driver.findElement(this.loginButtonLocator).click();
    }
}

// const logIn = new LogIn();
// await logIn.navigateTo("https://demowebshop.tricentis.com/");
// await logIn.clickLogin();
// await logIn.EnterEmail("akat@gmail.com")
// await logIn.EnterPassword("Password123!")
// await logIn.clickLogInButton();



export {LogIn}
