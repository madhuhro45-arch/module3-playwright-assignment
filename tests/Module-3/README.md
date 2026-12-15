# Module 3 End Assignment - Playwright End-to-End Browser Workflow

Playwright Test + JavaScript automation for two real-world workflows (25 marks).

## Applications under test

| Question | Application | URL |
|----------|-------------|-----|
| Q1 (15 marks) | Selenium Practice grocery app | https://rahulshettyacademy.com/seleniumPractise/#/ |
| Q2 (10 marks) | GlobalSQA Banking Project | https://www.globalsqa.com/angularJs-protractor/BankingProject/#/login |

## Test files

| File | Scenario |
|------|----------|
| `tests/groceryOrder.spec.js` | Add Broccoli to cart, verify cart, place order, select India, accept terms, verify and print the confirmation message |
| `tests/bankManager.spec.js` | Bank Manager login, add customer (alert), open Dollar account (alert), search by unique last name, delete and verify |

## Prerequisites

- Node.js 18 or newer (`node -v`)
- Internet connection (live websites are used)
- Visual Studio Code (optional)

## Installation

```bash
npm install
npx playwright install chromium
```

## Execution commands

```bash
# run both tests
npx playwright test

# run one test
npx playwright test groceryOrder.spec.js --project=chromium
npx playwright test bankManager.spec.js --project=chromium

# watch the browser
npx playwright test --headed

# open the HTML report
npx playwright show-report
```

## Evidence

- Screenshots: `screenshots/` and `test-results/`
- Console logs (confirmation message, alert messages, customer details): `evidence/`
- HTML report: `playwright-report/` (open with `npx playwright show-report`)

## Assumptions

- The product is listed as "Brocolli" on the website, so the test matches both spellings.
- A unique last name (`Auto` + current time) is generated on every run, so the bank test can be repeated.
- Browser alerts are handled with Playwright's `dialog` event; each message is printed to the console.
- No hard waits are used. The tests rely on auto-waiting and web-first assertions.
- The websites are third-party and may change; locators may need updating if they do.
