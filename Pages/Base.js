import {Builder, Browser} from 'selenium-webdriver';

class Base {
    constructor() {
        this.driver = new Builder().forBrowser(Browser.CHROME).build();
    }

    async navigateTo(url) {
        await this.driver.get(url);
    }

    async quit() {
        await this.driver.quit();
    }
}


export {Base};