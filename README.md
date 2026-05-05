# Playwright Page Object Model Project

This project demonstrates automated UI testing using [Playwright](https://playwright.dev/) with a **Page Object Model (POM)** structure. The goal is to keep tests clean, maintainable, and reusable by separating locators, actions, and test data.

---

## 📂 Project Structure

tests/
signup.spec.js        # Example test using POM
pages/
HomePage.js           # Encapsulates homepage locators & actions
SignupPage.js         # Encapsulates signup form locators & actions
AccountPage.js        # Encapsulates account creation locators & actions
utils/
data.js               # Centralized test data
helpers.js            # Random data generators (name, email, phone)

Code

---

## 🚀 Getting Started

### Install dependencies
```bash
npm install
Run all tests
bash
npx playwright test
Run a single test in headed Chromium
bash
npx playwright test tests/signup.spec.js --project=chromium --headed -g "Signup an automation exercise account"
🧩 Page Object Model (POM)
HomePage.js → navigation and signup link

SignupPage.js → signup form (name, email, button)

AccountPage.js → account info and address details

Each page class:

Accepts page in its constructor

Defines locators as properties

Provides methods for actions (e.g., goto(), signup(), fillAccountInfo())

🔧 Utilities
data.js → static values like password, state, city, zipcode

helpers.js → dynamic generators for random names, emails, phone numbers

js
// utils/data.js
export const testData = {
  password: 'PoohTest@1234',
  state: 'Telangana',
  city: 'Hyderabad',
  zipcode: '500001',
};

// utils/helpers.js
export function generateRandomFirstName() {
  return `Auto${Math.floor(Math.random() * 9000) + 1000}`;
}

export function generateRandomEmail() {
  return `auto${Date.now()}@example.com`;
}

export function generateRandomPhoneNumber() {
  return `9${Math.floor(100000000 + Math.random() * 900000000)}`;
}
📄 Example Test
js
import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { SignupPage } from '../pages/SignupPage';
import { AccountPage } from '../pages/AccountPage';
import { testData } from '../utils/data';
import { generateRandomFirstName, generateRandomEmail, generateRandomPhoneNumber } from '../utils/helpers';

test('Signup an automation exercise account', async ({ page }) => {
  const home = new HomePage(page);
  const signup = new SignupPage(page);
  const account = new AccountPage(page);

  await home.goto();
  await home.clickSignup();

  const Uname = generateRandomFirstName();
  const Uemail = generateRandomEmail();
  await signup.signup(Uname, Uemail);

  await expect(page.getByRole('heading', { name: 'Enter Account Information' })).toBeVisible();

  await account.fillAccountInfo(
    testData.password,
    testData.state,
    testData.city,
    testData.zipcode,
    generateRandomPhoneNumber()
  );
  await account.submit();

  await expect(page).toHaveURL(/account_created/);
  await expect(page.getByRole('heading', { name: 'Account Created!' })).toBeVisible();
});
✅ Best Practices
Keep locators inside page objects, not in tests.

Use semantic locators (getByRole, getByLabel) whenever possible.

Centralize test data and helper functions.

Use .only or -g flag to debug single tests.

Prefer waiting for UI state (toBeVisible) over raw URL waits.

Keep methods consistent (goto, signup, fillAccountInfo) for clarity.

🔄 CI/CD Integration (Optional)
You can run Playwright tests in GitHub Actions by adding a workflow file:

yaml
name: Playwright Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: npm install
      - run: npx playwright install --with-deps
      - run: npx playwright test
