
// Online Grocery Order Placement (Broccoli)
const { test, expect } = require('@playwright/test');

test('Place an order for Broccoli and verify the confirmation message', async ({ page }) => {
  const confirmationText = 'Thank you, your order has been placed successfully';
  // The site spells the product "Brocolli", so this pattern accepts both spellings.
  const broccoliName = /bro(c|cc)o(l|ll)i/i;

  // ---------- 1. Launch the application and add Broccoli ----------

    await test.step('Open the application and add Broccoli to the cart', async () => {
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');

    const broccoliCard = page.locator('.product').filter({ hasText: broccoliName });
    await expect(broccoliCard, 'Exactly one Broccoli product should be listed').toHaveCount(1);

    await broccoliCard.getByRole('button', { name: 'ADD TO CART' }).click();
  });

  // ---------- 2. Open the cart and verify the product ----------

    await test.step('Open the cart, verify Broccoli and proceed to checkout', async () => {
    await page.locator('a.cart-icon').click();

    const cartItems = page.locator('.cart-preview .cart-item');
    await expect(cartItems, 'Cart should contain one item').toHaveCount(1);
    await expect(cartItems.locator('.product-name'),
      'The cart item should be Broccoli').toContainText(broccoliName);

    await page.getByRole('button', { name: 'PROCEED TO CHECKOUT' }).click();
    await expect(page).toHaveURL(/cart/);
    await expect(page.locator('p.product-name'),
      'The checkout table should show Broccoli').toContainText(broccoliName);
  });

  // ---------- 3. Place order, choose India, accept terms, proceed ----------

  await test.step('Place the order, select India, accept terms and proceed', async () => {
    await page.getByRole('button', { name: 'Place Order' }).click();

    const countryDropdown = page.locator('select');
    await countryDropdown.selectOption('India');
    await expect(countryDropdown).toHaveValue('India');

    const termsCheckbox = page.locator('input.chkAgree');
    await termsCheckbox.check();
    //await page.screenshot({ path: 'screenshots/task_1 passing run after the fix .png' });
    await expect(termsCheckbox).toBeChecked();
    //await page.screenshot({ path: 'screenshots/task_1 passing run after the fix  final validation.png' });

  

    await page.getByRole('button', { name: 'Proceed' }).click();
   
  });


  // ---------- 4 and 5. Verify and print the confirmation message ----------

    await test.step('Verify and print the confirmation message', async () => {
    const confirmation = page.getByText(confirmationText);
    await expect(confirmation, 'Order confirmation message should be displayed').toBeVisible();
    await expect(confirmation).toContainText(confirmationText);

    const message = (await confirmation.innerText()).replace(/\s+/g, ' ').trim();
    console.log('Confirmation message:', message);

    await page.screenshot({ path: 'screenshots/task_1-order-confirmation.png' });
  });
});
