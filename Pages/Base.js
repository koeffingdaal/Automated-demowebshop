import { Browser, Builder } from "selenium-webdriver";

class Base {
    constructor(){
        this.driver = new Builder().forBrowser(Browser.CHROME).build();
    }

    async navigateTo (url) {
        await this.driver.get(url);
    }

    async quitBrowser () {
        await this.driver.quit();
    } 
}

export {Base};