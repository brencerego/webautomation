const {test,expect} = require('@playwright/test');
test("Login Automation", async ({page}) => {
    await page.goto('https://the-internet.herokuapp.com/login');
    console.log("Login page opened successfully");
    await page.fill('#username', 'tomsmith');
    console.log("Username entered successfully");
    await page.fill('#password', 'SuperSecretPassword!');
    console.log("Password entered successfully");
    await page.locator('button[type="submit"]').click();
    console.log("Login button clicked successfully");
    await expect(page.locator('#flash')).
    toContainText('You logged into a secure area!');
    console.log("Login successful");
    await expect(page.locator('a[href="/logout"]')).toBeVisible();
    console.log("Logout button is visible");
    console.log("Login Automation test completed successfully");    
});
