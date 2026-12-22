
const { test, expect } = require('@playwright/test');

test('Login page opened', async ({ page }) => {
  await page.goto('https://demoqa.com/automation-practice-form');

  await page.locator('#firstName').fill('tom');
  console.log('Firstname entered')
  await page.locator('#lastName').fill('smith');
  console.log('Lastname entered');
  await page.locator('#userEmail').fill('johnnyboy@gmail.com');

  await page.locator('#Mobile').fill('808017824');
  console.log('Password entered');
  await page.locator('#Date of Birth').fill('');
  await page.locator('#Subject').fill('Engilsh');
  await page.locator('button[#Male]').click();
  console.log('Login button clicked');

  await expect(page.locator('a[href="/logout"]')).toBeVisible();
  await page.locator('button[type="submit"]').click();
  console.log('Logout button verified');
  console.log('Login automation done successfully');
  await page.waitForEvent(10000);
});
