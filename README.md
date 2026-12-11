# Part Assignment 4 - Web Automation using Playwright

Playwright + JavaScript end-to-end tests for three practical tasks 

## Test files

| File | Task | Application under test |
|------|------|------------------------|
| `tests/flightPurchase.spec.js`       | Task 1 - Flight purchase                      |  https://blazedemo.com/ |
| `tests/loginLogout.spec.js`          | Task 2 - Login and logout                     | https://www.saucedemo.com/v1/index.html |
| `tests/loginValidation.spec.js`      | Task 3 - Login form validation, 4 test cases  | https://freelance-learn-automation.vercel.app/login |

## Prerequisites

- Node.js 18 or newer (check with `node -v`)
- Internet connection (the tests use live websites)

## Installation

```bash
npm install
npx playwright install chromium
```

## Running the tests

```bash
# all tests
npx playwright test

# one file at a time
npx playwright test flightPurchase.spec.js
npx playwright test loginLogout.spec.js
npx playwright test loginValidation.spec.js

# Chromium only
npx playwright test loginLogout.spec.js --project=chromium

# open the HTML report
npx playwright show-report
```

## Evidence

- Screenshots are saved in `screenshots/` (and in `test-results/` after each run).
- Console output of the run (including the generated Order ID) is in `evidence/`.