import { Builder, By } from "selenium-webdriver";
import { Options } from "selenium-webdriver/chrome.js";
import { config } from "../Test/config.js";

class Base {
  constructor() {
    this.driver = null;
  }

  async initializeBrowser() {
    if (!this.driver) {
      const options = new Options();
      if (config.headless) {
        options.addArguments("--headless=new", "--disable-dev-shm-usage");
      }
      options.addArguments("--window-size=1440,1000");

      this.driver = await new Builder()
        .forBrowser(config.browser)
        .setChromeOptions(options)
        .build();
    }
  }

  async navigateTo(url = config.baseUrl) {
    await this.initializeBrowser();
    await this.driver.get(url);
  }

  async waitForVisible(locator, timeout = config.timeout) {
    return this.driver.wait(async () => {
      try {
        const element = await this.driver.findElement(locator);
        return (await element.isDisplayed()) ? element : false;
      } catch (error) {
        if (
          error.name === "NoSuchElementError" ||
          error.name === "StaleElementReferenceError"
        ) {
          return false;
        }
        throw error;
      }
    }, timeout);
  }

  async waitForText(locator, expectedText, timeout = config.timeout) {
    return this.driver.wait(async () => {
      try {
        const element = await this.driver.findElement(locator);
        return (await element.getText()).trim() === expectedText;
      } catch (error) {
        if (
          error.name === "NoSuchElementError" ||
          error.name === "StaleElementReferenceError"
        ) {
          return false;
        }
        throw error;
      }
    }, timeout);
  }

  async quitBrowser() {
    if (this.driver) {
      const driver = this.driver;
      this.driver = null;
      await driver.quit();
    }
  }
}

export { Base };