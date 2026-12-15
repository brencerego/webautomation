
const { test, expect } = require('@playwright/test');

test("DemoQA Practice Form Automation", async ({ page }) => {

    // Open website
    await page.goto('https://demoqa.com/automation-practice-form');

    console.log("Practice form opened successfully");

    // First Name
    await page.fill('#firstName', 'John');

    // Last Name
    await page.fill('#lastName', 'Smith');

    // Email
    await page.fill('#userEmail', 'johnsmith@gmail.com');

    // Gender
    await page.locator('label[for="gender-radio-1"]').click();

    // Mobile Number
    await page.fill('#userNumber', '9876543210');

    // Date of Birth
    await page.locator('#dateOfBirthInput').click();

    await page.locator('.react-datepicker__month-select')
        .selectOption({ label: 'May' });

    await page.locator('.react-datepicker__year-select')
        .selectOption({ label: '2000' });

    await page.locator('.react-datepicker__day--015:not(.react-datepicker__day--outside-month)')
        .click();

    // Subjects
    await page.locator('#subjectsInput').fill('Maths');

    await page.locator('.subjects-auto-complete__option')
        .filter({ hasText: 'Maths' })
        .click();

    // Hobbies
    await page.locator('label[for="hobbies-checkbox-1"]').click();

    await page.locator('label[for="hobbies-checkbox-2"]').click();

    // Current Address
    await page.fill('#currentAddress', 'Bangalore, Karnataka, India');

    // State
    await page.locator('#state').click();

    await page.getByText('NCR', { exact: true }).click();

    // City
    await page.locator('#city').click();

    await page.getByText('Delhi', { exact: true }).click();

    console.log("All form details entered successfully");

    // Submit
    await page.locator('#submit').scrollIntoViewIfNeeded();

    await page.locator('#submit').click();

    console.log("Submit button clicked successfully");

    // Verify success message
    await expect(
        page.locator('#example-modal-sizes-title-lg')
    ).toHaveText('Thanks for submitting the form');

    console.log("Form submitted successfully");

    // Verify submitted details
    await expect(page.locator('.modal-content'))
        .toContainText('John');

    await expect(page.locator('.modal-content'))
        .toContainText('Smith');

    await expect(page.locator('.modal-content'))
        .toContainText('johnsmith@gmail.com');

    console.log("Submitted details verified successfully");

});
