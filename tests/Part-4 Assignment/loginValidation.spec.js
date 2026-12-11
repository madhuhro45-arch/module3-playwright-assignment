// loginValidation.spec.js
//  Playwright Login Form Validation Tests
// Each test opens the login page itself, so every test can run independently.

const { test, expect } = require('@playwright/test');

const LOGIN_URL = 'https://freelance-learn-automation.vercel.app/login';

  test.setTimeout(120000)

test.describe('Login form validation', () => {
  let emailField;
  let passwordField;
  let signInButton;

  test.beforeEach(async ({ page }) => 
    {

    emailField = page.locator('#email1');
    passwordField = page.locator('#password1');
    signInButton = page.getByRole('button', { name: /sign in/i });

    await page.goto(LOGIN_URL);
    await expect(emailField, 'Login page should load').toBeVisible();
    await expect(signInButton).toBeVisible();
  });

  test('Test Case 1: Empty login attempt shows required message', async ({ page }) => 
    {
    await signInButton.click();
    await expect(page.getByText('Email and Password is required', { exact: true })).toBeVisible();
    await page.waitForTimeout(2000)
  });

  test('Test Case 2: Email only shows password required message', async ({ page }) => 
    {
    await emailField.fill('sibi@gmail.com');
    await page.waitForTimeout(2000)
    await signInButton.click();
   
    await expect(page.getByText('Password is required', { exact: true })).toBeVisible();
    await page.waitForTimeout(2000)
  });

  test('Test Case 3: Password only shows email required message', async ({ page }) => 
    {
    await passwordField.fill('sibi@gmail.com');
    await page.waitForTimeout(2000)
    await signInButton.click();
    
    await expect(page.getByText('Email is required', { exact: true })).toBeVisible();
    await page.waitForTimeout(2000)
  });
test('Test Case 4: Invalid credentials show mismatch message', async ({ page }) => 
  {
  await emailField.fill('sibi@gmail.com');
  await page.waitForTimeout(2000)

  await passwordField.fill('WrongPass@999');
  await page.waitForTimeout(2000)

  await signInButton.click();

  await expect(page.getByText("Email and Password Doesn't match", { exact: true })).toBeVisible();
});

//test('Test Case 5:valid credentials show message', async ({ page }) => 
  //{
  //await emailField.fill('sibi@gmail.com');
  //await page.waitForTimeout(2000)

  //await passwordField.fill('sibi@gmail.com');
  //await page.waitForTimeout(2000)

  //await signInButton.click();
  
  //await page.waitForTimeout(5000)

//});

  });

