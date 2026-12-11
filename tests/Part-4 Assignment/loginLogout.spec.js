// loginLogout.spec.js
//  Playwright Login and Logout Verification (SauceDemo)
const { test, expect } = require('@playwright/test');

test('SauceDemo: login with standard_user and logout', async ({ page }) => {
  
  const usernameField = page.locator('#user-name');
  const passwordField = page.locator('#password');
  const loginButton = page.locator('#login-button');

  test.setTimeout(120000)

  // 1. Open the login page
  await page.goto('https://www.saucedemo.com/v1/index.html');
  await expect(usernameField).toBeVisible();
  await page.waitForTimeout(5000)

  // 2. Enter credentials
  await usernameField.fill('standard_user');
  await page.waitForTimeout(2000)
  await passwordField.fill('secret_sauce');
  await page.waitForTimeout(2000)

  // 3. Click Login
  await loginButton.click();
  await page.waitForTimeout(2000)

  // 4-5. Verify successful login: inventory page and URL
  await expect(page, 'URL should contain inventory.html after login').toHaveURL(/inventory\.html/);
  await expect(page.locator('.inventory_list')).toBeVisible();
  await page.screenshot({ path: 'screenshots/task2-after-login.png' });

  // 6. Open the hamburger menu
  await page.locator('.bm-burger-button button').click();
  const logoutLink = page.locator('#logout_sidebar_link');
  await expect(logoutLink, 'Menu should open and show the Logout option').toBeVisible();
  await page.waitForTimeout(2000)

  // 7. Click Logout
  await logoutLink.click();
  await page.waitForTimeout(2000)

  // 8-9. Verify redirect to the login page
  await expect(page, 'Should be back on the login page after logout').toHaveURL(/saucedemo\.com\/?$/);
  
  // Note: the site redirects to https://www.saucedemo.com/ after logout (not index.html)

  // 10. Verify the login form is visible again
  await expect(usernameField).toBeVisible();
  await expect(passwordField).toBeVisible();
  await expect(loginButton).toBeVisible();
  await page.screenshot({ path: 'screenshots/task2-after-logout.png' });
});
