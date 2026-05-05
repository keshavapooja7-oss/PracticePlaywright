import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/homepage';
import { SignupPage } from '../pages/signup';
import { AccountPage } from '../pages/accountPage';
import { testData } from '../utils/data';
import { generateRandomFirstName, generateRandomEmail, generateRandomPhoneNumber } from '../utils/helpers';

test('Signup an automation exercise account', async ({ page }) => {
    const home = new HomePage(page);
    const signup = new SignupPage(page);
    const account = new AccountPage(page);

    await home.goto();
    await home.clickSignupLogin();

    const Uname = generateRandomFirstName();
    const Uemail = generateRandomEmail();
    await signup.signUp(Uname, Uemail);

    await expect(page.getByRole('heading', { name: 'Enter Account Information' })).toBeVisible();


    //   await page.getByRole('radio', { name: 'Mrs.' }).check();
    //    await expect(page.getByRole('heading', { name: 'Enter Account Information' })).toBeVisible();
    await page.getByRole('radio', { name: 'Mrs.' }).check();
    await page.locator('#days').selectOption('7');
    await page.locator('#months').selectOption({ label: 'March' });
    await page.locator('#years').selectOption('1994');
    await page.getByLabel('First name').fill('pooh');
    await page.getByLabel('Last name').fill('Test');
    await page.getByLabel('(Street address, P.O. Box, Company name, etc.)').fill('123 Test street');
    await account.fillAccountInfo(testData.password, testData.state, testData.city, testData.zipcode, generateRandomPhoneNumber());
    await account.submit();
    // await page.screenshot({ path: 'signup.png', fullPage: true });
    await page.waitForURL('https://automationexercise.com/account_created');
    await expect(page).toHaveURL(/account_created/);
    await expect(page.getByRole('heading', { name: 'Account Created!' })).toBeVisible();
});
