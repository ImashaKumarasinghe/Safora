const { test, expect } = require('@playwright/test');

const CONTACT_URL = 'https://safora.se/en/contact.html';

test.describe('Safora Contact Us Form Automation', () => {

  test('TC-01 Contact Us page loads correctly', async ({ page }) => {
    await page.goto(CONTACT_URL);

    await expect(page).toHaveURL(/contact/);
    await expect(page.locator('text=Get In Touch')).toBeVisible();
    await expect(page.locator('text=Send Message')).toBeVisible();

    await page.screenshot({ path: 'screenshots/TC-01-contact-page.png' });
  });

  test('TC-02 User can fill all contact form fields', async ({ page }) => {
    await page.goto(CONTACT_URL);

    await page.fill('input[placeholder="Your Name"]', 'Imasha Kumarasinghe');
    await page.fill('input[placeholder="Email Address"]', 'imasha.test@example.com');
    await page.fill('input[placeholder="Phone Number"]', '0771234567');
    await page.fill('textarea[placeholder="Your Message"]', 'Hello, I would like to know more about Safora.');

    await expect(page.locator('input[placeholder="Your Name"]')).toHaveValue('Imasha Kumarasinghe');
    await expect(page.locator('input[placeholder="Email Address"]')).toHaveValue('imasha.test@example.com');
    await expect(page.locator('input[placeholder="Phone Number"]')).toHaveValue('0771234567');
    await expect(page.locator('textarea[placeholder="Your Message"]')).toHaveValue('Hello, I would like to know more about Safora.');

    await page.screenshot({ path: 'screenshots/TC-02-filled-form.png' });
  });

  test('TC-03 Empty form should not be submitted', async ({ page }) => {
    await page.goto(CONTACT_URL);

    await page.click('text=Send Message');

    await expect(page).toHaveURL(/contact/);
    await expect(page.locator('text=Send Message')).toBeVisible();

    await page.screenshot({ path: 'screenshots/TC-03-empty-form.png' });
  });

  test('TC-04 Invalid email format should prevent valid submission', async ({ page }) => {
    await page.goto(CONTACT_URL);

    await page.fill('input[placeholder="Your Name"]', 'Test User');
    await page.fill('input[placeholder="Email Address"]', 'wrong-email');
    await page.fill('input[placeholder="Phone Number"]', '0771234567');
    await page.fill('textarea[placeholder="Your Message"]', 'Testing invalid email validation.');

    await page.click('text=Send Message');

    const emailField = page.locator('input[placeholder="Email Address"]');
    const isEmailInvalid = await emailField.evaluate((element) => !element.validity.valid);

    expect(isEmailInvalid).toBeTruthy();

    await page.screenshot({ path: 'screenshots/TC-04-invalid-email.png' });
  });

  test('TC-05 Valid form data should remain blocked until reCAPTCHA is completed', async ({ page }) => {
    await page.goto(CONTACT_URL);

    await page.fill('input[placeholder="Your Name"]', 'Imasha Kumarasinghe');
    await page.fill('input[placeholder="Email Address"]', 'imasha.test@example.com');
    await page.fill('input[placeholder="Phone Number"]', '0771234567');
    await page.fill('textarea[placeholder="Your Message"]', 'Hello, I would like to request more details about Safora.');

    await page.click('text=Send Message');

    await expect(page).toHaveURL(/contact/);
    await expect(page.locator('text=Send Message')).toBeVisible();

    await page.screenshot({ path: 'screenshots/TC-05-recaptcha-blocked.png' });
  });

});