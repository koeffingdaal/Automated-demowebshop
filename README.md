# Automated Demo Web Shop

End-to-end test automation for the [Tricentis Demo Web Shop](https://demowebshop.tricentis.com/), a public e-commerce practice site built on nopCommerce. All test cases are written in **JavaScript with Selenium WebDriver**. The goal of this project is to automate as many of the site's features as possible, using a maintainable framework and clear, repeatable test cases.

> **Status:** Work in progress. The feature checklist below shows what is covered so far.

---

## Table of Contents

- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Running the Tests](#running-the-tests)
- [Feature Coverage](#feature-coverage)
- [Test Design Approach](#test-design-approach)
- [Reporting](#reporting)
- [Roadmap](#roadmap)
- [Notes and Limitations](#notes-and-limitations)
- [Author](#author)

---

## Tech Stack

| Area | Tool |
|------|------|
| Language | JavaScript (Node.js 18+) |
| Browser automation | [Selenium WebDriver](https://www.selenium.dev/) (`selenium-webdriver`) |
| Test runner | [Mocha](https://mochajs.org/) |
| Assertions | [Chai](https://www.chaijs.com/) |
| Design pattern | Page Object Model (POM) |
| Test data | `@faker-js/faker` for unique, random data |
| Config | `dotenv` |
| Reporting | Mochawesome (HTML report) |
| CI | GitHub Actions (planned) |

Selenium 4.6+ includes Selenium Manager, which downloads the matching browser driver (ChromeDriver, GeckoDriver) automatically, so no manual driver setup is needed.

---

## Project Structure

```
Automated-demowebshop/
├── pages/                    # Page Object classes
│   ├── BasePage.js
│   ├── HomePage.js
│   ├── LoginPage.js
│   ├── RegisterPage.js
│   ├── ProductPage.js
│   ├── CartPage.js
│   └── CheckoutPage.js
├── tests/                    # Test files grouped by feature
│   ├── registration.test.js
│   ├── login.test.js
│   ├── search.test.js
│   ├── cart.test.js
│   └── checkout.test.js
├── utils/                    # Helpers
│   ├── driverFactory.js      # Creates and configures the WebDriver
│   ├── waits.js              # Reusable explicit-wait helpers
│   └── dataGenerator.js      # Faker-based test data
├── test-data/                # Static test data (JSON)
├── reports/                  # Generated reports (git-ignored)
├── screenshots/              # Failure screenshots (git-ignored)
├── .mocharc.js               # Mocha configuration
├── package.json
├── .env.example              # Sample environment variables
├── .gitignore
└── README.md
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or newer
- npm (comes with Node.js)
- Google Chrome (or Firefox / Edge)
- Git

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/koeffingdaal/Automated-demowebshop.git
cd Automated-demowebshop

# 2. Install dependencies
npm install
```

To install the dependencies manually in a fresh project:

```bash
npm install --save-dev selenium-webdriver mocha chai mochawesome dotenv @faker-js/faker
```

### Configuration

Keep credentials and the base URL out of source code. Copy the sample file and fill it in:

```bash
cp .env.example .env
```

`.env`:

```
BASE_URL=https://demowebshop.tricentis.com/
TEST_EMAIL=your_test_account@example.com
TEST_PASSWORD=your_password
BROWSER=chrome
HEADLESS=false
```

`.env` is listed in `.gitignore` and must never be committed.

---

## Running the Tests

Suggested `package.json` scripts:

```json
"scripts": {
  "test": "mocha tests/**/*.test.js",
  "test:smoke": "mocha tests/**/*.test.js --grep @smoke",
  "test:report": "mocha tests/**/*.test.js --reporter mochawesome --reporter-options reportDir=reports,reportFilename=report"
}
```

Commands:

```bash
# Run the whole suite
npm test

# Run a single test file
npx mocha tests/login.test.js

# Run tests whose title contains a tag, e.g. @smoke
npm run test:smoke

# Run in headless mode
HEADLESS=true npm test            # macOS/Linux
set HEADLESS=true && npm test     # Windows (cmd)

# Run in another browser
BROWSER=firefox npm test

# Generate an HTML report in reports/
npm run test:report
```

---

## Feature Coverage

Legend: ✅ automated, 🚧 in progress, ⬜ planned

### Account

- ⬜ User registration (valid data, missing fields, duplicate email, password rules)
- ⬜ Login (valid, invalid credentials, empty fields, "remember me")
- ⬜ Logout
- ⬜ Forgot password / password recovery
- ⬜ My Account: customer info, addresses, change password
- ⬜ My Account: order history and order details
- ⬜ My Account: downloadable products, back-in-stock subscriptions, reward points, product reviews

### Catalog and Browsing

- ⬜ Category navigation (Books, Computers, Electronics, Apparel & Shoes, Digital downloads, Jewelry, Gift Cards)
- ⬜ Sub-categories (Desktops, Notebooks, Accessories, Camera/photo, Cell phones)
- ⬜ Sorting, display per page, and view mode (grid/list)
- ⬜ Product filters (price range, attributes where available)
- ⬜ Product details page (images, description, price, attributes)
- ⬜ Product tags
- ⬜ Recently viewed products

### Search

- ⬜ Basic search (valid keyword, no results, empty query)
- ⬜ Advanced search (category, price range, search in descriptions)
- ⬜ Search suggestions

### Shopping Cart and Wishlist

- ⬜ Add to cart from listing and product page
- ⬜ Update quantity, remove item
- ⬜ Cart totals and tax/shipping estimate
- ⬜ Apply discount coupon and gift card
- ⬜ Add to wishlist, move items from wishlist to cart
- ⬜ Share wishlist via email

### Checkout

- ⬜ Checkout as guest
- ⬜ Checkout as registered user
- ⬜ Billing and shipping address
- ⬜ Shipping method selection
- ⬜ Payment methods (COD, Check/Money Order, Credit Card, Purchase Order)
- ⬜ Order confirmation and order number validation
- ⬜ Terms of service acceptance validation

### Product Interaction

- ⬜ Compare products
- ⬜ Product reviews (add, validation)
- ⬜ Email a friend
- ⬜ Add to cart with product attributes (e.g. custom computer configuration, gift card details)

### Community and Content

- ⬜ Newsletter subscription
- ⬜ Community poll
- ⬜ News and blog
- ⬜ Forums
- ⬜ Contact Us form
- ⬜ Footer links (Sitemap, Shipping & Returns, Privacy Notice, Conditions of Use, About Us)

---

## Test Design Approach

- **Page Object Model:** each page or reusable component has its own class holding locators and actions, so a UI change only needs a fix in one place.
- **Explicit waits:** tests use `driver.wait(until...)` conditions instead of fixed `sleep()` calls or long implicit waits.
- **Stable locators:** prefer `id`, `name`, and `data-*` attributes, then short CSS selectors; avoid long, brittle XPath.
- **Fresh browser per test:** a new WebDriver session is created in `beforeEach` (or per suite) and always closed in `afterEach`, so tests stay isolated.
- **Independent tests:** each test sets up its own data and does not depend on another test's result.
- **Async/await:** all Selenium calls use `async/await` for readable, sequential test code.
- **Data-driven tests:** arrays of inputs are looped to cover positive and negative cases.
- **Tags:** tests include tags in their titles (`@smoke`, `@regression`, `@negative`) so subsets can be run with `--grep`.
- **Unique test data:** registration tests generate unique emails with Faker to avoid collisions on the shared site.
- **Screenshots on failure:** a Mocha `afterEach` hook saves a screenshot to `screenshots/` when a test fails.

### Example test structure

```js
const { expect } = require('chai');
const { createDriver } = require('../utils/driverFactory');
const LoginPage = require('../pages/LoginPage');

describe('Login', function () {
  this.timeout(30000);
  let driver, loginPage;

  beforeEach(async () => {
    driver = await createDriver();
    loginPage = new LoginPage(driver);
    await loginPage.open();
  });

  afterEach(async () => {
    await driver.quit();
  });

  it('logs in with valid credentials @smoke', async () => {
    await loginPage.login(process.env.TEST_EMAIL, process.env.TEST_PASSWORD);
    expect(await loginPage.isLoggedIn()).to.be.true;
  });
});
```

---

## Reporting

Run `npm run test:report` to generate a Mochawesome HTML report in `reports/`. Open `reports/report.html` in a browser to see pass/fail results per suite and test. Failed tests also save a screenshot in `screenshots/`.

---

## Roadmap

- [ ] Set up project, driver factory, base page, and Mocha config
- [ ] Automate registration, login, and logout
- [ ] Automate catalog browsing and search
- [ ] Automate cart, wishlist, and coupons
- [ ] Automate guest and registered checkout end to end
- [ ] Add cross-browser runs (Chrome, Firefox, Edge)
- [ ] Add CI pipeline with GitHub Actions
- [ ] Add parallel execution (`mocha --parallel`)

---

## Notes and Limitations

- The Demo Web Shop is a **shared public practice site**. Data (accounts, products, orders) can change at any time, and other users' activity may affect test results.
- Use only throwaway test accounts. Never use real personal or payment information.
- Some features (for example, email delivery) cannot be verified end to end on this site.
- Please be respectful of the site: avoid high-volume or load-style runs against it, and keep parallel workers modest.

---

## Author

**Wasi Ul Islam Tasin**
GitHub: [@koeffingdaal](https://github.com/koeffingdaal)

---

## Disclaimer

This project is for learning and portfolio purposes only. It is not affiliated with or endorsed by Tricentis or nopCommerce.
