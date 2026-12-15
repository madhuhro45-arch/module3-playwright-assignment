
//  Bank Manager - Add Customer, Open Account, Search and Delete


const { test, expect } = require('@playwright/test');

const BANK_URL = 'https://www.globalsqa.com/angularJs-protractor/BankingProject/#/login';

// Clicks a button that opens a browser alert, captures its message with the
// Playwright "dialog" event, accepts the alert and returns the message.

async function clickAndHandleAlert(page, button) {

  let alertMessage = '';
  page.once('dialog', async (dialog) => {
    alertMessage = dialog.message();
    await dialog.accept();
  });
  await button.click();
  await expect.poll(() => alertMessage, { message: 'A browser alert should appear' }).not.toBe('');
  return alertMessage;
}

test('Bank Manager: add customer, open account, search and delete', async ({ page }) => {

  // Unique last name so the test can be repeated without duplicate-record conflicts

  const firstName = 'John';
  const lastName = `Auto${Date.now()}`;
  const postCode = '682001';
  const fullName = `${firstName} ${lastName}`;

  // ---------- 1. Bank Manager Login ----------

    await test.step('Login as Bank Manager and verify the dashboard', async () => {

    await page.goto(BANK_URL);
    await page.getByRole('button', { name: 'Bank Manager Login' }).click();
    await page.waitForTimeout(2000)

    await expect(page.getByRole('button', { name: 'Add Customer' }),
      'Manager dashboard should show Add Customer').toBeVisible();
    await page.waitForTimeout(2000)

    await expect(page.getByRole('button', { name: 'Open Account' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Customers' })).toBeVisible();
  });


  // ---------- 2 and 3. Add Customer and handle the alert ----------

  await test.step('Add a new customer and handle the alert', async () => {

    await page.getByRole('button', { name: 'Add Customer' }).click();
    await page.waitForTimeout(2000)

    await page.getByPlaceholder('First Name').fill(firstName);
    await page.waitForTimeout(2000)

    await page.getByPlaceholder('Last Name').fill(lastName);
    await page.waitForTimeout(2000)

    await page.getByPlaceholder('Post Code').fill(postCode);
    await page.waitForTimeout(2000)

    const message = await clickAndHandleAlert(page, page.locator('form button[type="submit"]'));
    console.log('Add Customer alert:', message);

    expect(message).toContain('Customer added successfully');
  });


  // ---------- 4. Open Account for the new customer ----------

  await test.step('Open a Dollar account for the new customer', async () => {

    await page.getByRole('button', { name: 'Open Account' }).click();
    await page.waitForTimeout(2000)

    await page.locator('#userSelect').selectOption({ label: fullName });
    await page.waitForTimeout(2000)
    await page.locator('#currency').selectOption('Dollar');
    await page.waitForTimeout(2000)
    await expect(page.locator('#currency')).toHaveValue('Dollar');
    await page.waitForTimeout(2000)

    const message = await clickAndHandleAlert(page, page.getByRole('button', { name: 'Process' }));
    console.log('Open Account alert:', message);
    expect(message).toContain('Account created successfully');
  });

  // ---------- 5. Search and validate ----------

  await test.step('Search the customer by unique last name', async () => {

    await page.getByRole('button', { name: 'Customers' }).click();
    await page.waitForTimeout(2000)
    await page.getByPlaceholder('Search Customer').fill(lastName);
    await page.waitForTimeout(2000)

    const rows = page.locator('table tbody tr');
    await expect(rows, 'Exactly one matching record should be displayed').toHaveCount(1);
    await expect(rows.first()).toContainText(firstName);
    await expect(rows.first()).toContainText(lastName);
    await expect(rows.first()).toContainText(postCode);

    console.log('Customer details:', (await rows.first().innerText()).replace(/\s+/g, ' ').trim());
    await page.screenshot({ path: 'screenshots/Task_2-customer-found.png' });
  });


  // ---------- 6. Delete and verify ----------

  await test.step('Delete the customer and verify it is removed', async () => {

    const rows = page.locator('table tbody tr');
    await rows.first().getByRole('button', { name: 'Delete' }).click();
    await page.waitForTimeout(2000)


    await expect(rows, 'No matching record should remain after deletion').toHaveCount(0);

    console.log(`Deletion confirmed: customer "${fullName}" has been deleted and no matching record remains.`);
    
    await page.screenshot({ path: 'screenshots/Task_2-customer-deleted.png' });
  });
});
