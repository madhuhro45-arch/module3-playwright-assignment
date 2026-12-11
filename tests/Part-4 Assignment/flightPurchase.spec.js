// flightPurchase.spec.js
// End-to-End Flight Purchase Automation on BlazeDemo
const { test, expect } = require('@playwright/test');

test('Complete flight purchase on BlazeDemo (Boston to New York, Lufthansa)', async ({ page }) => {
  // ---------- Test data ----------

  test.setTimeout(120000)

  const expectedFlight = {
    airline: /Airline:\s*United/,               // expected airline: United
    flightNumber: /Flight Number:\s*UA954/,     // expected flight number: UA954
    price: /Price:\s*\$?400(\.00)?\b/,          // expected price: $400.00
    fees: /Arbitrary Fees and Taxes:\s*\$?514\.76/, // expected fees: $514.76
    total: /Total Cost:\s*\$?914\.76/,          // expected total: $914.76
  };

  const passenger = {
    name: 'Playwright JS',
    address: 'Bangalore',
    state: 'Karnataka',
    cardType: 'American Express',
    cardNumber: '556622337788',
    year: '2025',
    nameOnCard: 'Playwright By Microsoft',
  };

  // ---------- Step 1: Open site and search flights ----------

    await test.step('Step 1: Search flights from Boston to New York', async () =>
       {
    await page.goto('https://blazedemo.com/');

    await page.locator('select[name="fromPort"]').selectOption('Boston');
    await page.waitForTimeout(2000)

    await page.locator('select[name="toPort"]').selectOption('New York');
    await page.waitForTimeout(5000)

    // Verify the departure and destination selections
    await expect(page.locator('select[name="fromPort"]')).toHaveValue('Boston');
    await expect(page.locator('select[name="toPort"]')).toHaveValue('New York');

    await page.getByRole('button', { name: 'Find Flights' }).click();
    await expect(page).toHaveURL(/reserve/);
    await page.waitForTimeout(2000)
  });

  // ---------- Step 2: Select the Lufthansa flight ----------

  await test.step('Step 2: Choose the Lufthansa flight', async () => 
    {
    const lufthansaRow = page.getByRole('row').filter({ hasText: 'Lufthansa' }).first();
    await expect(lufthansaRow, 'A Lufthansa flight must be listed in the search results').toBeVisible();
    await page.waitForTimeout(5000)

    console.log('Selected flight row:', (await lufthansaRow.innerText()).replace(/\s+/g, ' ').trim());

    await lufthansaRow.getByRole('button', { name: 'Choose This Flight' }).click();
    await page.waitForTimeout(5000)
  });

  // ---------- Step 3: Verify purchase page URL and title ----------

  await test.step('Step 3: Verify the purchase page URL and title', async () => {
    await expect(page, 'URL should contain "purchase"').toHaveURL(/purchase/);
    await expect(page, 'Page title should contain "purchase"').toHaveTitle(/purchase/i);
    await page.waitForTimeout(5000)
  });

  // ---------- Step 4: Verify flight details ----------

  // If the Lufthansa flight does not show the expected United details,
  // these assertions FAIL and report the mismatch (no other flight is chosen silently).

  await test.step('Step 4: Verify flight details on the purchase page', async () => 
    {
    await expect(page.getByText(expectedFlight.airline),
      'Airline mismatch: expected "United"').toBeVisible();
    await expect(page.getByText(expectedFlight.flightNumber),
      'Flight number mismatch: expected "UA954"').toBeVisible();
    await expect(page.getByText(expectedFlight.price),
      'Flight price mismatch: expected "$400.00"').toBeVisible();
    await expect(page.getByText(expectedFlight.fees),
      'Fees and taxes mismatch: expected "$514.76"').toBeVisible();
    await expect(page.getByText(expectedFlight.total),
      'Total cost mismatch: expected "$914.76"').toBeVisible();
      await page.waitForTimeout(2000)
  });

  // ---------- Step 5: Fill passenger and payment details ----------

  await test.step('Step 5: Fill in passenger and payment details', async () => 
    {
    await page.locator('#inputName').fill(passenger.name);
    await page.waitForTimeout(2000)
    await page.locator('#address').fill(passenger.address);
    await page.waitForTimeout(2000)
    await page.locator('#state').fill(passenger.state);
    await page.waitForTimeout(2000)
    await page.locator('#cardType').selectOption({ label: passenger.cardType });
    await page.waitForTimeout(2000)
    await page.locator('#creditCardNumber').fill(passenger.cardNumber);
    await page.waitForTimeout(2000)
    await page.locator('#creditCardYear').fill(passenger.year);
    await page.waitForTimeout(2000)
    await page.locator('#nameOnCard').fill(passenger.nameOnCard);
    await page.waitForTimeout(2000)

    // Verify every field holds the value we entered
    await expect(page.locator('#inputName')).toHaveValue(passenger.name);
    await expect(page.locator('#address')).toHaveValue(passenger.address);
    await expect(page.locator('#state')).toHaveValue(passenger.state);
    await expect(page.locator('#cardType')).toHaveValue('amex');
    await expect(page.locator('#creditCardNumber')).toHaveValue(passenger.cardNumber);
    await expect(page.locator('#creditCardYear')).toHaveValue(passenger.year);
    await expect(page.locator('#nameOnCard')).toHaveValue(passenger.nameOnCard);
    await page.waitForTimeout(5000)
  });

  // ---------- Step 6: Remember me checkbox ----------

  await test.step('Step 6: Click and verify the Remember me checkbox', async () => 
    {
    const rememberMe = page.getByLabel('Remember me');
    await rememberMe.click();
    await expect(rememberMe).toBeChecked();
    await page.waitForTimeout(5000)
  });

  // ---------- Step 7: Purchase the flight ----------

  await test.step('Step 7: Click Purchase Flight', async () => {

    await page.getByRole('button', { name: 'Purchase Flight' }).click();
    await expect(page, 'URL should contain "confirmation"').toHaveURL(/confirmation/);
    await page.waitForTimeout(5000)
  });

  // ---------- Step 8: Verify the confirmation page ----------

    await test.step('Step 8: Capture and verify the Order ID', async () => {

    const orderIdCell = page
      .locator('tr', { has: page.getByRole('cell', { name: 'Id', exact: true }) })
      .getByRole('cell')
      .nth(1);

    await expect(orderIdCell).toBeVisible();
    const orderId = await orderIdCell.textContent();

    expect(orderId, 'Order ID should not be null').not.toBeNull();
    expect(orderId.trim(), 'Order ID should not be empty or only whitespace').not.toBe('');

    console.log('Generated Order ID:', orderId.trim());
    await page.screenshot({ path: 'screenshots/task1-confirmation-page.png', fullPage: true });
    await page.waitForTimeout(5000)
  });
});
