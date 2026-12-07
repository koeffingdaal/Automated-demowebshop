
import { Builder, Browser } from 'selenium-webdriver';

// Base class: Provides common browser operations
// Other Page Classes can reuse this class through inheritance.
class Base {

    // Constructor: Initializes the Chrome browser
    constructor() {

        // Builder() creates a new WebDriver instance
        // forBrowser() specifies which browser to use
        // build() creates and returns the browser driver
        this.driver = new Builder()
            .forBrowser(Browser.CHROME)
            .build();
    }

    // Method to navigate to a specific URL
    async navigateTo(url) {

        // Opens the provided URL in the browser
        await this.driver.get(url);
    }

    // Method to close the browser
    async quit() {

        // Terminates the browser session
        await this.driver.quit();
    }
}

// Export Base class so other files can import and extend it
export { Base };
