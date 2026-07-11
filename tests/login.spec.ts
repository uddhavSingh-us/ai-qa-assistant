import { test, expect, Page } from '@playwright/test';

const BASE_URL = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login';
const VALID_USERNAME = 'Admin';
const VALID_PASSWORD = 'admin123';
const INVALID_USERNAME = 'InvalidUser';
const INVALID_PASSWORD = 'WrongPassword';
const NON_EXISTENT_USER = 'NonExistentUser';
const SQL_INJECTION_USERNAME = `' OR '1'='1`;
const SQL_INJECTION_PASSWORD = `' OR '1'='1`;

const MAX_LENGTH_255_USERNAME = 'a'.repeat(255);
const MAX_LENGTH_255_PASSWORD = 'b'.repeat(255);
const EXCEEDING_MAX_LENGTH_256_USERNAME = 'a'.repeat(256);
const EXCEEDING_MAX_LENGTH_256_PASSWORD = 'b'.repeat(256);

test.beforeEach(async ({ page }) => {
  await page.goto(BASE_URL);
});

async function login(page: Page, username?: string, password?: string) {
  if (username !== undefined) {
    await page.getByPlaceholder('Username').fill(username);
  }
  if (password !== undefined) {
    await page.getByPlaceholder('Password').fill(password);
  }
  await page.getByRole('button', { name: 'Login' }).click();
}

test('LGN-TC-001: Verify successful login with valid username and password.', async ({ page }) => {
  await login(page, VALID_USERNAME, VALID_PASSWORD);
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
  await expect(page).toHaveURL(/dashboard/);
});

test('LGN-TC-002: Verify that characters entered in the Password field are masked.', async ({ page }) => {
  const passwordField = page.getByPlaceholder('Password');
  await passwordField.fill('password123');
  await expect(passwordField).toHaveAttribute('type', 'password');
});

test('LGN-TC-003: Verify that pressing the Enter key submits the login form.', async ({ page }) => {
  await page.getByPlaceholder('Username').fill(VALID_USERNAME);
  await page.getByPlaceholder('Password').fill(VALID_PASSWORD);
  await page.getByPlaceholder('Password').press('Enter');
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
  await expect(page).toHaveURL(/dashboard/);
});

test('LGN-TC-004: Verify successful logout redirects to the Login page.', async ({ page }) => {
  await login(page, VALID_USERNAME, VALID_PASSWORD);
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();

  await page.getByRole('img', { name: 'profile picture' }).click();
  await page.getByRole('menuitem', { name: 'Logout' }).click();

  await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible();
  await expect(page).toHaveURL(BASE_URL);
});

test('LGN-TC-005: Verify login failure with an invalid username and valid password.', async ({ page }) => {
  await login(page, INVALID_USERNAME, VALID_PASSWORD);
  await expect(page.getByText('Invalid credentials')).toBeVisible();
  await expect(page).toHaveURL(BASE_URL);
});

test('LGN-TC-006: Verify login failure with a valid username and invalid password.', async ({ page }) => {
  await login(page, VALID_USERNAME, INVALID_PASSWORD);
  await expect(page.getByText('Invalid credentials')).toBeVisible();
  await expect(page).toHaveURL(BASE_URL);
});

test('LGN-TC-007: Verify login failure with both invalid username and invalid password.', async ({ page }) => {
  await login(page, INVALID_USERNAME, INVALID_PASSWORD);
  await expect(page.getByText('Invalid credentials')).toBeVisible();
  await expect(page).toHaveURL(BASE_URL);
});

test('LGN-TC-008: Verify login failure when attempting to use a non-existent but validly formatted username.', async ({ page }) => {
  await login(page, NON_EXISTENT_USER, VALID_PASSWORD);
  await expect(page.getByText('Invalid credentials')).toBeVisible();
  await expect(page).toHaveURL(BASE_URL);
});

test('LGN-TC-009: Verify system resilience against SQL injection in the username field.', async ({ page }) => {
  await login(page, SQL_INJECTION_USERNAME, VALID_PASSWORD);
  await expect(page.getByText('Invalid credentials')).toBeVisible();
  await expect(page).toHaveURL(BASE_URL);
});

test('LGN-TC-010: Verify system resilience against SQL injection in the password field.', async ({ page }) => {
  await login(page, VALID_USERNAME, SQL_INJECTION_PASSWORD);
  await expect(page.getByText('Invalid credentials')).toBeVisible();
  await expect(page).toHaveURL(BASE_URL);
});

test('LGN-TC-011: Verify login with a username at its minimum valid length.', async ({ page }) => {
  // OrangeHRM by default does not have a 1-character username.
  // This test assumes such a user 'a' exists as per the test case description.
  // In a real scenario, this would require pre-configuration of test data.
  // Expecting failure against a default OrangeHRM setup, but adhering to the test case's expected result.
  await login(page, 'a', VALID_PASSWORD);
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
  await expect(page).toHaveURL(/dashboard/);
});

test('LGN-TC-012: Verify login with a password at its minimum valid length.', async ({ page }) => {
  // OrangeHRM by default does not have a 1-character password for 'Admin'.
  // This test assumes such a user 'Admin' with password 'p' exists as per the test case description.
  // Expecting failure against a default OrangeHRM setup, but adhering to the test case's expected result.
  await login(page, VALID_USERNAME, 'p');
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
  await expect(page).toHaveURL(/dashboard/);
});

test('LGN-TC-013: Verify login with a username at its maximum valid length.', async ({ page }) => {
  // This test assumes a 255-character username exists as per the test case description.
  // Expecting failure against a default OrangeHRM setup, but adhering to the test case's expected result.
  await login(page, MAX_LENGTH_255_USERNAME, VALID_PASSWORD);
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
  await expect(page).toHaveURL(/dashboard/);
});

test('LGN-TC-014: Verify login with a password at its maximum valid length.', async ({ page }) => {
  // This test assumes a 255-character password for 'Admin' exists as per the test case description.
  // Expecting failure against a default OrangeHRM setup, but adhering to the test case's expected result.
  await login(page, VALID_USERNAME, MAX_LENGTH_255_PASSWORD);
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
  await expect(page).toHaveURL(/dashboard/);
});

test('LGN-TC-015: Verify system handling of a username exceeding maximum allowed length.', async ({ page }) => {
  await login(page, EXCEEDING_MAX_LENGTH_256_USERNAME, VALID_PASSWORD);
  // OrangeHRM typically truncates the input on the client side or treats as invalid on server-side.
  await expect(page.getByText('Invalid credentials')).toBeVisible();
  await expect(page).toHaveURL(BASE_URL);
});

test('LGN-TC-016: Verify system handling of a password exceeding maximum allowed length.', async ({ page }) => {
  await login(page, VALID_USERNAME, EXCEEDING_MAX_LENGTH_256_PASSWORD);
  // OrangeHRM typically truncates the input on the client side or treats as invalid on server-side.
  await expect(page.getByText('Invalid credentials')).toBeVisible();
  await expect(page).toHaveURL(BASE_URL);
});

test('LGN-TC-017: Verify login behavior with username containing leading/trailing spaces.', async ({ page }) => {
  // OrangeHRM login system usually trims spaces for username.
  await login(page, ` ${VALID_USERNAME} `, VALID_PASSWORD);
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
  await expect(page).toHaveURL(/dashboard/);
});

test('LGN-TC-018: Verify login behavior with password containing leading/trailing spaces.', async ({ page }) => {
  // Passwords are typically case-sensitive and space-sensitive.
  await login(page, VALID_USERNAME, ` ${VALID_PASSWORD} `);
  await expect(page.getByText('Invalid credentials')).toBeVisible();
  await expect(page).toHaveURL(BASE_URL);
});

test('LGN-TC-019: Verify validation message for an empty Username field.', async ({ page }) => {
  await login(page, '', VALID_PASSWORD);
  await expect(page.locator('.oxd-input-group > .oxd-text:has-text("Required")')).toBeVisible();
  await expect(page).toHaveURL(BASE_URL);
});

test('LGN-TC-020: Verify validation message for an empty Password field.', async ({ page }) => {
  await login(page, VALID_USERNAME, '');
  await expect(page.locator('.oxd-input-group > .oxd-text:has-text("Required")')).toBeVisible();
  await expect(page).toHaveURL(BASE_URL);
});

test('LGN-TC-021: Verify validation messages for both empty Username and Password fields.', async ({ page }) => {
  await login(page, '', '');
  await expect(page.locator('.oxd-form-row:nth-child(2) .oxd-input-group > .oxd-text:has-text("Required")')).toBeVisible();
  await expect(page.locator('.oxd-form-row:nth-child(3) .oxd-input-group > .oxd-text:has-text("Required")')).toBeVisible();
  await expect(page).toHaveURL(BASE_URL);
});

test('LGN-TC-022: Verify that \'Required\' validation appears for Username field upon losing focus.', async ({ page }) => {
  await page.getByPlaceholder('Username').click();
  await page.getByPlaceholder('Password').click(); // Blur username field
  await expect(page.locator('.oxd-form-row:nth-child(2) .oxd-input-group > .oxd-text:has-text("Required")')).toBeVisible();
});

test('LGN-TC-023: Verify that \'Required\' validation appears for Password field upon losing focus.', async ({ page }) => {
  await page.getByPlaceholder('Password').click();
  await page.getByPlaceholder('Username').click(); // Blur password field
  await expect(page.locator('.oxd-form-row:nth-child(3) .oxd-input-group > .oxd-text:has-text("Required")')).toBeVisible();
});