import { test, expect } from '@playwright/test';

const BASE_URL = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login';
const VALID_USERNAME = 'Admin';
const VALID_PASSWORD = 'admin123';

// Helper function for login to reuse in tests that require being logged in
async function login(page: any, username = VALID_USERNAME, password = VALID_PASSWORD) {
  await page.goto(BASE_URL);
  await page.getByPlaceholder('Username').fill(username);
  await page.getByPlaceholder('Password').fill(password);
  await page.getByRole('button', { name: 'Login' }).click();
}

test.describe('OrangeHRM Login Feature', () => {

  // 1. Functional Test Cases

  test('LGN-TC-001: Verify successful login with valid username and password.', async ({ page }) => {
    await login(page);
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
    await expect(page).toHaveURL(/web\/index.php\/dashboard/);
  });

  test('LGN-TC-002: Verify that characters entered in the Password field are masked.', async ({ page }) => {
    await page.goto(BASE_URL);
    const passwordField = page.getByPlaceholder('Password');
    await passwordField.fill('password123');
    await expect(passwordField).toHaveAttribute('type', 'password');
  });

  test('LGN-TC-003: Verify that pressing the Enter key submits the login form.', async ({ page }) => {
    await page.goto(BASE_URL);
    await page.getByPlaceholder('Username').fill(VALID_USERNAME);
    const passwordField = page.getByPlaceholder('Password');
    await passwordField.fill(VALID_PASSWORD);
    await passwordField.press('Enter');
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
    await expect(page).toHaveURL(/web\/index.php\/dashboard/);
  });

  test('LGN-TC-004: Verify successful logout redirects to the Login page.', async ({ page }) => {
    await login(page);
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();

    await page.getByRole('img', { name: 'profile picture' }).click();
    await page.getByRole('menuitem', { name: 'Logout' }).click();

    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
    await expect(page).toHaveURL(/web\/index.php\/auth\/login/);
  });

  // 2. Negative Test Cases

  test('LGN-TC-005: Verify login failure with an invalid username and valid password.', async ({ page }) => {
    await login(page, 'InvalidUser', VALID_PASSWORD);
    await expect(page.getByText('Invalid credentials')).toBeVisible();
    await expect(page).toHaveURL(/web\/index.php\/auth\/login/);
  });

  test('LGN-TC-006: Verify login failure with a valid username and invalid password.', async ({ page }) => {
    await login(page, VALID_USERNAME, 'WrongPassword');
    await expect(page.getByText('Invalid credentials')).toBeVisible();
    await expect(page).toHaveURL(/web\/index.php\/auth\/login/);
  });

  test('LGN-TC-007: Verify login failure with both invalid username and invalid password.', async ({ page }) => {
    await login(page, 'InvalidUser', 'WrongPassword');
    await expect(page.getByText('Invalid credentials')).toBeVisible();
    await expect(page).toHaveURL(/web\/index.php\/auth\/login/);
  });

  test('LGN-TC-008: Verify login failure when attempting to use a non-existent but validly formatted username.', async ({ page }) => {
    await login(page, 'NonExistentUser', VALID_PASSWORD);
    await expect(page.getByText('Invalid credentials')).toBeVisible();
    await expect(page).toHaveURL(/web\/index.php\/auth\/login/);
  });

  test('LGN-TC-009: Verify system resilience against SQL injection in the username field.', async ({ page }) => {
    const SQL_INJECT_PAYLOAD = `' OR '1'='1`;
    await login(page, SQL_INJECT_PAYLOAD, VALID_PASSWORD);
    await expect(page.getByText('Invalid credentials')).toBeVisible();
    await expect(page).toHaveURL(/web\/index.php\/auth\/login/);
  });

  test('LGN-TC-010: Verify system resilience against SQL injection in the password field.', async ({ page }) => {
    const SQL_INJECT_PAYLOAD = `' OR '1'='1`;
    await login(page, VALID_USERNAME, SQL_INJECT_PAYLOAD);
    await expect(page.getByText('Invalid credentials')).toBeVisible();
    await expect(page).toHaveURL(/web\/index.php\/auth\/login/);
  });

  // 3. Boundary Test Cases

  test('LGN-TC-011: Verify login with a username at its minimum valid length.', async ({ page }) => {
    // NOTE: This test assumes a user 'a' with password 'admin123' exists.
    // Default OrangeHRM 'Admin' is 5 chars. This test case will likely fail
    // against a default setup if 'a' is not a valid or existing user.
    await login(page, 'a', VALID_PASSWORD);
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
    await expect(page).toHaveURL(/web\/index.php\/dashboard/);
  });

  test('LGN-TC-012: Verify login with a password at its minimum valid length.', async ({ page }) => {
    // NOTE: This test assumes a user 'Admin' with password 'a' exists.
    // Default OrangeHRM password 'admin123' is 8 chars. This test case will likely fail
    // against a default setup if 'a' is not a valid password for Admin.
    await login(page, VALID_USERNAME, 'a');
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
    await expect(page).toHaveURL(/web\/index.php\/dashboard/);
  });

  test('LGN-TC-013: Verify login with a username at its maximum valid length.', async ({ page }) => {
    // NOTE: This test assumes a user with a 255-char username exists.
    // This is highly unlikely for a default OrangeHRM setup. Will likely result in "Invalid credentials".
    const MAX_LENGTH_USERNAME = 'a'.repeat(255);
    await login(page, MAX_LENGTH_USERNAME, VALID_PASSWORD);
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
    await expect(page).toHaveURL(/web\/index.php\/dashboard/);
  });

  test('LGN-TC-014: Verify login with a password at its maximum valid length.', async ({ page }) => {
    // NOTE: This test assumes a user with a 255-char password exists.
    // This is highly unlikely for a default OrangeHRM setup. Will likely result in "Invalid credentials".
    const MAX_LENGTH_PASSWORD = 'b'.repeat(255);
    await login(page, VALID_USERNAME, MAX_LENGTH_PASSWORD);
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
    await expect(page).toHaveURL(/web\/index.php\/dashboard/);
  });

  test('LGN-TC-015: Verify system handling of a username exceeding maximum allowed length.', async ({ page }) => {
    const EXCEED_MAX_LENGTH_USERNAME = 'a'.repeat(256);
    await login(page, EXCEED_MAX_LENGTH_USERNAME, VALID_PASSWORD);
    // OrangeHRM typically handles this as "Invalid credentials" rather than a specific length error.
    await expect(page.getByText('Invalid credentials')).toBeVisible();
    await expect(page).toHaveURL(/web\/index.php\/auth\/login/);
  });

  test('LGN-TC-016: Verify system handling of a password exceeding maximum allowed length.', async ({ page }) => {
    const EXCEED_MAX_LENGTH_PASSWORD = 'b'.repeat(256);
    await login(page, VALID_USERNAME, EXCEED_MAX_LENGTH_PASSWORD);
    // OrangeHRM typically handles this as "Invalid credentials".
    await expect(page.getByText('Invalid credentials')).toBeVisible();
    await expect(page).toHaveURL(/web\/index.php\/auth\/login/);
  });

  test('LGN-TC-017: Verify login behavior with username containing leading/trailing spaces.', async ({ page }) => {
    // Expected Result: The system should trim the spaces and allow successful login to the Dashboard (Ideal).
    // Acceptable: An "Invalid credentials" error message is displayed if the system does not trim spaces.
    // Based on actual OrangeHRM behavior, it typically does NOT trim username spaces, leading to "Invalid credentials".
    await login(page, ` ${VALID_USERNAME} `, VALID_PASSWORD);
    await expect(page.getByText('Invalid credentials')).toBeVisible();
    await expect(page).toHaveURL(/web\/index.php\/auth\/login/);
  });

  test('LGN-TC-018: Verify login behavior with password containing leading/trailing spaces.', async ({ page }) => {
    await login(page, VALID_USERNAME, ` ${VALID_PASSWORD} `);
    await expect(page.getByText('Invalid credentials')).toBeVisible();
    await expect(page).toHaveURL(/web\/index.php\/auth\/login/);
  });

  // 4. Validation Test Cases

  test('LGN-TC-019: Verify validation message for an empty Username field.', async ({ page }) => {
    await page.goto(BASE_URL);
    await page.getByPlaceholder('Password').fill(VALID_PASSWORD);
    await page.getByRole('button', { name: 'Login' }).click();

    // Locator for the 'Required' message specifically for the username field
    const usernameRequiredMessage = page.locator('.oxd-input-field-bottom-space').filter({ has: page.getByPlaceholder('Username') }).getByText('Required');
    await expect(usernameRequiredMessage).toBeVisible();
    await expect(page).toHaveURL(/web\/index.php\/auth\/login/);
  });

  test('LGN-TC-020: Verify validation message for an empty Password field.', async ({ page }) => {
    await page.goto(BASE_URL);
    await page.getByPlaceholder('Username').fill(VALID_USERNAME);
    await page.getByRole('button', { name: 'Login' }).click();

    // Locator for the 'Required' message specifically for the password field
    const passwordRequiredMessage = page.locator('.oxd-input-field-bottom-space').filter({ has: page.getByPlaceholder('Password') }).getByText('Required');
    await expect(passwordRequiredMessage).toBeVisible();
    await expect(page).toHaveURL(/web\/index.php\/auth\/login/);
  });

  test('LGN-TC-021: Verify validation messages for both empty Username and Password fields.', async ({ page }) => {
    await page.goto(BASE_URL);
    await page.getByRole('button', { name: 'Login' }).click();

    const usernameRequiredMessage = page.locator('.oxd-input-field-bottom-space').filter({ has: page.getByPlaceholder('Username') }).getByText('Required');
    const passwordRequiredMessage = page.locator('.oxd-input-field-bottom-space').filter({ has: page.getByPlaceholder('Password') }).getByText('Required');

    await expect(usernameRequiredMessage).toBeVisible();
    await expect(passwordRequiredMessage).toBeVisible();
    await expect(page).toHaveURL(/web\/index.php\/auth\/login/);
  });

  test('LGN-TC-022: Verify that \'Required\' validation appears for Username field upon losing focus.', async ({ page }) => {
    await page.goto(BASE_URL);
    await page.getByPlaceholder('Username').focus();
    await page.getByPlaceholder('Password').focus(); // Makes username field lose focus

    const usernameRequiredMessage = page.locator('.oxd-input-field-bottom-space').filter({ has: page.getByPlaceholder('Username') }).getByText('Required');
    await expect(usernameRequiredMessage).toBeVisible();
    await expect(page).toHaveURL(/web\/index.php\/auth\/login/);
  });

  test('LGN-TC-023: Verify that \'Required\' validation appears for Password field upon losing focus.', async ({ page }) => {
    await page.goto(BASE_URL);
    await page.getByPlaceholder('Password').focus();
    await page.getByPlaceholder('Username').focus(); // Makes password field lose focus

    const passwordRequiredMessage = page.locator('.oxd-input-field-bottom-space').filter({ has: page.getByPlaceholder('Password') }).getByText('Required');
    await expect(passwordRequiredMessage).toBeVisible();
    await expect(page).toHaveURL(/web\/index.php\/auth\/login/);
  });
});