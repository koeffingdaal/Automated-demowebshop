# Automated Demo Web Shop

UI test automation for the [Tricentis Demo Web Shop](https://demowebshop.tricentis.com/) (a nopCommerce demo store), built with JavaScript, Selenium WebDriver and the Page Object Model. It comes with a test plan and a manual test case workbook.

## Tech stack

- JavaScript (ES modules)
- Selenium WebDriver 4
- Node.js built-in test runner (`node:test`) and `node:assert`
- Google Chrome (headless by default)
- GitHub Actions CI with JUnit test reports

## Project structure

```
Automated-demowebshop/
├── Pages/
│   ├── Base.js                 # Shared browser setup, waits, navigation, teardown
│   ├── LogIn.js                # Login, logout and password recovery page actions
│   └── Registration.js         # Registration page actions and checks
├── Test/
│   ├── LogIn.test.js           # TC_LOG_001 to TC_LOG_005
│   └── Registration.test.js    # TC_REG_001 to TC_REG_006
│   ├── browser-fixture.js      # Shared test browser lifecycle
│   └── config.js               # Validated environment-based configuration
├── .github/workflows/test.yml  # Pull request and main-branch CI
├── Demo_Web_Shop_Test_Cases_v2.xlsx
├── Test Plan — Tricentis Demo Web Shop.pdf
└── package.json
```

## Getting started

### Prerequisites

- Node.js 22 or later
- Google Chrome (Selenium Manager downloads a matching driver automatically)

### Installation

```bash
git clone https://github.com/koeffingdaal/Automated-demowebshop.git
cd Automated-demowebshop
npm install
```

### Configuration

Configuration is read from environment variables; defaults target the public demo shop and run Chrome headlessly.

| Variable | Default | Purpose |
|----------|---------|---------|
| `BASE_URL` | `https://demowebshop.tricentis.com/` | Shop base URL |
| `BROWSER` | `chrome` | Browser (currently Chrome only) |
| `HEADLESS` | `true` | Run Chrome without a visible window |
| `WAIT_TIMEOUT_MS` | `10000` | Explicit wait timeout |
| `DEMO_SHOP_EMAIL` / `DEMO_SHOP_PASSWORD` | unset | Existing account for valid-login and logout tests |
| `DEMO_SHOP_RECOVERY_EMAIL` | unset | Opt in to the email-recovery test |

Set the optional account values in your shell or repository Actions secrets. Tests requiring absent credentials are reported as skipped, not failed. Recovery is opt-in because it requests an email from the external demo service. Use a throwaway account and password.

### Running the tests

```bash
# Syntax checks
npm run check

# Configuration unit tests
npm run test:unit

# Browser-based UI tests
npm run test:e2e

# All browser and configuration tests (serial execution)
npm test

# CI-compatible JUnit report in test-results/junit.xml
npm run test:ci

# One test case
node --test --test-name-pattern="TC_LOG_001" Test/LogIn.test.js
```

Selenium Manager resolves the matching ChromeDriver. Each test gets a fresh Chrome session; shared hooks close it after each test, including failed tests. The CI workflow runs checks and tests on pull requests and uploads the JUnit report.

## Automated test coverage

### Login and logout

| ID | Scenario |
|----|----------|
| TC_LOG_001 | Log in with valid credentials |
| TC_LOG_002 | Log in with a wrong password |
| TC_LOG_003 | Log in with an unregistered email |
| TC_LOG_004 | Log out, then confirm account pages are blocked |
| TC_LOG_005 | Request password recovery |

### Registration

| ID | Scenario |
|----|----------|
| TC_REG_001 | Register with valid details |
| TC_REG_002 | Submit the form with all fields empty |
| TC_REG_003 | Register with an already registered email |
| TC_REG_004 | Register with an invalid email format |
| TC_REG_005 | Password shorter than the minimum |
| TC_REG_006 | Password and confirmation do not match |

## Test documentation

The workbook defines 28 test cases, 11 of which are automated so far.

| Module | Test cases | Automated |
|--------|-----------:|----------:|
| Registration | 6 | 6 |
| Login | 5 | 5 |
| Search | 4 | 0 |
| Catalog | 2 | 0 |
| Cart | 5 | 0 |
| Checkout | 3 | 0 |
| Wishlist | 1 | 0 |
| Compare | 1 | 0 |
| Newsletter | 1 | 0 |
| **Total** | **28** | **11** |

The test plan (TP-DWS-001) covers scope, approach, environment, schedule, entry and exit criteria, defect management and risks.

## Roadmap

- Automate the Search, Catalog, Cart, Checkout, Wishlist, Compare and Newsletter cases
- Reach the test plan's target of at least 30 automated test cases
- Run tests on Firefox, Edge and Safari
- Move credentials and the base URL into environment variables

## Author

**Wasi Ul Islam Tasin**
