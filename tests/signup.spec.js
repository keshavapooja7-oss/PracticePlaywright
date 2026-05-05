import { test, expect } from '@playwright/test';
import { testData } from '../utils/data';
import { generateRandomEmail, generateRandomFirstName, generateRandomPhoneNumber } from '../utils/helpers';

test('Signup for automation exercise', async ({ page }) => {
  await page.goto('https://automationexercise.com/');
  // await expect(page).toHaveTitle(/Automation Exercise/);
  await page.getByRole('link', { name: 'Signup / Login' }).click();
  await expect(page.getByRole('heading', { name: 'New User Signup!' })).toBeVisible();
  await page.getByPlaceholder('Name').fill(Uname);
  await page.locator('[data-qa="signup-email"]').fill(Uemail);
  await page.getByRole('button', { name: 'Signup' }).click();

  // Additional Information
  await expect(page.getByRole('heading', { name: 'Enter Account Information' })).toBeVisible();
  await page.getByRole('radio', { name: 'Mrs.' }).check();
  await page.getByLabel('Password').fill(password);
  await page.locator('#days').selectOption('7');
  await page.locator('#months').selectOption({ label: 'March' });
  await page.locator('#years').selectOption('1994');

  // Address Information
  await page.getByLabel('First name').fill('pooh');
  await page.getByLabel('Last name').fill('Test');
  await page.getByLabel('(Street address, P.O. Box, Company name, etc.)').fill('123 Test street');
  await page.getByLabel('State').fill('state');
  await page.getByLabel('City').fill('city');
  await page.locator('#zipcode').fill('zipcode');
  const randomPhone = generateRandomPhoneNumber();
  await page.getByLabel('Mobile Number').fill(randomPhone);
  await page.getByRole('button', { name: 'Create Account' }).click();

  // Verify account is created
  await expect(page).toHaveURL(/account_created/);
  await expect(page.getByRole('heading', { name: 'Account Created!' })).toBeVisible();
  await page.locator('[data-qa="continue-button"]').click();
  await expect(page.getByText(`Logged in as ${Uname}`)).toBeVisible();

  // Delete account
  await page.getByRole('link', { name: 'Delete Account' }).click();
  await expect(page.getByRole('heading', { name: 'Account Deleted!' })).toBeVisible();
});
