import { test, expect } from '@playwright/test';

const VALID_USERNAME = 'Admin';
const VALID_PASSWORD = 'admin123';
const ORANGEHRM_LOGIN_URL = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login';
const ORANGEHRM_DASHBOARD_URL_PARTIAL = '/web/index.php/dashboard/index';

test.describe('OrangeHRM Login Feature', () => {

  // --- 1. Functional Test Cases ---

  test('LGN-TC-001: Verify successful login with valid username and password', async ({ page }) => {
    await page.goto(ORANGEHRM_LOGIN_URL);
    await page.getByPlaceholder('Username').fill(VALID_USERNAME);
    await page.getByPlaceholder('Password').fill(VALID_PASSWORD);
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
    await expect(page).toHaveURL(new RegExp(ORANGEHRM_DASHBOARD_URL_PARTIAL));
  });

  test('LGN-TC-002: Verify that characters entered in the Password field are masked', async ({ page }) => {
    await page.goto(ORANGEHRM_LOGIN_URL);
    const passwordField = page.getByPlaceholder('Password');
    await passwordField.fill('password123');
    await expect(passwordField).toHaveAttribute('type', 'password');
  });

  test('LGN-TC-003: Verify that pressing the Enter key submits the login form', async ({ page }) => {
    await page.goto(ORANGEHRM_LOGIN_URL);
    await page.getByPlaceholder('Username').fill(VALID_USERNAME);
    await page.getByPlaceholder('Password').fill(VALID_PASSWORD);
    await page.getByPlaceholder('Password').press('Enter');
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
    await expect(page).toHaveURL(new RegExp(ORANGEHRM_DASHBOARD_URL_PARTIAL));
  });

  test('LGN-TC-004: Verify successful logout redirects to the Login page', async ({ page }) => {
    // Precondition: Log in first
    await page.goto(ORANGEHRM_LOGIN_URL);
    await page.getByPlaceholder('Username').fill(VALID_USERNAME);
    await page.getByPlaceholder('Password').fill(VALID_PASSWORD);
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();

    // Steps: Click user dropdown and logout
    await page.locator('.oxd-userdropdown-name').click(); // Clicks on the user profile area
    await page.getByRole('menuitem', { name: 'Logout' }).click();

    // Expected Result: Redirected to Login page
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
    await expect(page).toHaveURL(ORANGEHRM_LOGIN_URL);
  });

  // --- 2. Negative Test Cases ---

  test('LGN-TC-005: Verify login failure with an invalid username and valid password', async ({ page }) => {
    await page.goto(ORANGEHRM_LOGIN_URL);
    await page.getByPlaceholder('Username').fill('InvalidUser');
    await page.getByPlaceholder('Password').fill(VALID_PASSWORD);
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByText('Invalid credentials')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible(); // User remains on login page
    await expect(page).toHaveURL(ORANGEHRM_LOGIN_URL);
  });

  test('LGN-TC-006: Verify login failure with a valid username and invalid password', async ({ page }) => {
    await page.goto(ORANGEHRM_LOGIN_URL);
    await page.getByPlaceholder('Username').fill(VALID_USERNAME);
    await page.getByPlaceholder('Password').fill('WrongPassword');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByText('Invalid credentials')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible(); // User remains on login page
    await expect(page).toHaveURL(ORANGEHRM_LOGIN_URL);
  });

  test('LGN-TC-007: Verify login failure with both invalid username and invalid password', async ({ page }) => {
    await page.goto(ORANGEHRM_LOGIN_URL);
    await page.getByPlaceholder('Username').fill('InvalidUser');
    await page.getByPlaceholder('Password').fill('WrongPassword');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByText('Invalid credentials')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible(); // User remains on login page
    await expect(page).toHaveURL(ORANGEHRM_LOGIN_URL);
  });

  test('LGN-TC-008: Verify login failure when attempting to use a non-existent but validly formatted username', async ({ page }) => {
    await page.goto(ORANGEHRM_LOGIN_URL);
    await page.getByPlaceholder('Username').fill('NonExistentUser');
    await page.getByPlaceholder('Password').fill(VALID_PASSWORD);
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByText('Invalid credentials')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible(); // User remains on login page
    await expect(page).toHaveURL(ORANGEHRM_LOGIN_URL);
  });

  test('LGN-TC-009: Verify system resilience against SQL injection in the username field', async ({ page }) => {
    await page.goto(ORANGEHRM_LOGIN_URL);
    await page.getByPlaceholder('Username').fill("' OR '1'='1");
    await page.getByPlaceholder('Password').fill(VALID_PASSWORD);
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByText('Invalid credentials')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible(); // User remains on login page
    await expect(page).toHaveURL(ORANGEHRM_LOGIN_URL);
  });

  test('LGN-TC-010: Verify system resilience against SQL injection in the password field', async ({ page }) => {
    await page.goto(ORANGEHRM_LOGIN_URL);
    await page.getByPlaceholder('Username').fill(VALID_USERNAME);
    await page.getByPlaceholder('Password').fill("' OR '1'='1");
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByText('Invalid credentials')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible(); // User remains on login page
    await expect(page).toHaveURL(ORANGEHRM_LOGIN_URL);
  });

  // --- 3. Boundary Test Cases ---
  // Note: These tests assume specific pre-configured user data ('a', 255-char users) which might not exist on a default OrangeHRM demo instance.
  // The assertions are based on the "Expected Result" provided in the test case document, even if they might fail against a live, default demo site.

  test('LGN-TC-011: Verify login with a username at its minimum valid length', async ({ page }) => {
    await page.goto(ORANGEHRM_LOGIN_URL);
    await page.getByPlaceholder('Username').fill('a'); // Assumes 'a' is a valid, existing user
    await page.getByPlaceholder('Password').fill(VALID_PASSWORD);
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
    await expect(page).toHaveURL(new RegExp(ORANGEHRM_DASHBOARD_URL_PARTIAL));
  });

  test('LGN-TC-012: Verify login with a password at its minimum valid length', async ({ page }) => {
    await page.goto(ORANGEHRM_LOGIN_URL);
    await page.getByPlaceholder('Username').fill(VALID_USERNAME);
    await page.getByPlaceholder('Password').fill('p'); // Assumes 'p' is a valid password for Admin user
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
    await expect(page).toHaveURL(new RegExp(ORANGEHRM_DASHBOARD_URL_PARTIAL));
  });

  test('LGN-TC-013: Verify login with a username at its maximum valid length', async ({ page }) => {
    const maxLenUsername = 'a'.repeat(255); // Assumes max length 255 for username
    await page.goto(ORANGEHRM_LOGIN_URL);
    await page.getByPlaceholder('Username').fill(maxLenUsername); // Assumes a user with this username exists
    await page.getByPlaceholder('Password').fill(VALID_PASSWORD);
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
    await expect(page).toHaveURL(new RegExp(ORANGEHRM_DASHBOARD_URL_PARTIAL));
  });

  test('LGN-TC-014: Verify login with a password at its maximum valid length', async ({ page }) => {
    const maxLenPassword = 'b'.repeat(255); // Assumes max length 255 for password
    await page.goto(ORANGEHRM_LOGIN_URL);
    await page.getByPlaceholder('Username').fill(VALID_USERNAME);
    await page.getByPlaceholder('Password').fill(maxLenPassword); // Assumes Admin user has this password
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
    await expect(page).toHaveURL(new RegExp(ORANGEHRM_DASHBOARD_URL_PARTIAL));
  });

  test('LGN-TC-015: Verify system handling of a username exceeding maximum allowed length', async ({ page }) => {
    const exceedingLenUsername = 'a'.repeat(256); // Max Length + 1
    await page.goto(ORANGEHRM_LOGIN_URL);
    const usernameField = page.getByPlaceholder('Username');
    await usernameField.fill(exceedingLenUsername);
    await page.getByPlaceholder('Password').fill(VALID_PASSWORD);
    await page.getByRole('button', { name: 'Login' }).click();
    // OrangeHRM generally shows "Invalid credentials" if the input is deemed invalid.
    await expect(page.getByText('Invalid credentials')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
    await expect(page).toHaveURL(ORANGEHRM_LOGIN_URL);
    // Optionally check if the input itself truncated, if it's client-side controlled
    // await expect(usernameField).toHaveValue(maxLenUsername); // If client-side truncates
  });

  test('LGN-TC-016: Verify system handling of a password exceeding maximum allowed length', async ({ page }) => {
    const exceedingLenPassword = 'b'.repeat(256); // Max Length + 1
    await page.goto(ORANGEHRM_LOGIN_URL);
    const passwordField = page.getByPlaceholder('Password');
    await page.getByPlaceholder('Username').fill(VALID_USERNAME);
    await passwordField.fill(exceedingLenPassword);
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByText('Invalid credentials')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
    await expect(page).toHaveURL(ORANGEHRM_LOGIN_URL);
    // Optionally check if the input itself truncated, if it's client-side controlled
    // await expect(passwordField).toHaveValue(maxLenPassword); // If client-side truncates
  });

  test('LGN-TC-017: Verify login behavior with username containing leading/trailing spaces', async ({ page }) => {
    await page.goto(ORANGEHRM_LOGIN_URL);
    await page.getByPlaceholder('Username').fill(' Admin '); // With leading/trailing spaces
    await page.getByPlaceholder('Password').fill(VALID_PASSWORD);
    await page.getByRole('button', { name: 'Login' }).click();
    // OrangeHRM usually treats " Admin " as different from "Admin".
    await expect(page.getByText('Invalid credentials')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
    await expect(page).toHaveURL(ORANGEHRM_LOGIN_URL);
  });

  test('LGN-TC-018: Verify login behavior with password containing leading/trailing spaces', async ({ page }) => {
    await page.goto(ORANGEHRM_LOGIN_URL);
    await page.getByPlaceholder('Username').fill(VALID_USERNAME);
    await page.getByPlaceholder('Password').fill(' admin123 '); // With leading/trailing spaces
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByText('Invalid credentials')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
    await expect(page).toHaveURL(ORANGEHRM_LOGIN_URL);
  });

  // --- 4. Validation Test Cases ---

  test('LGN-TC-019: Verify validation message for an empty Username field', async ({ page }) => {
    await page.goto(ORANGEHRM_LOGIN_URL);
    await page.getByPlaceholder('Password').fill(VALID_PASSWORD); // Fill password to trigger validation on username submit
    await page.getByRole('button', { name: 'Login' }).click();
    // Specific locator for 'Required' message next to username field
    await expect(page.locator('.oxd-input-group:nth-child(2) > .oxd-text').filter({ hasText: 'Required' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible(); // User remains on login page
    await expect(page).toHaveURL(ORANGEHRM_LOGIN_URL);
  });

  test('LGN-TC-020: Verify validation message for an empty Password field', async ({ page }) => {
    await page.goto(ORANGEHRM_LOGIN_URL);
    await page.getByPlaceholder('Username').fill(VALID_USERNAME); // Fill username to trigger validation on password submit
    await page.getByRole('button', { name: 'Login' }).click();
    // Specific locator for 'Required' message next to password field
    await expect(page.locator('.oxd-input-group:nth-child(3) > .oxd-text').filter({ hasText: 'Required' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible(); // User remains on login page
    await expect(page).toHaveURL(ORANGEHRM_LOGIN_URL);
  });

  test('LGN-TC-021: Verify validation messages for both empty Username and Password fields', async ({ page }) => {
    await page.goto(ORANGEHRM_LOGIN_URL);
    await page.getByRole('button', { name: 'Login' }).click();
    // Both 'Required' messages should be visible
    await expect(page.locator('.oxd-input-group:nth-child(2) > .oxd-text').filter({ hasText: 'Required' })).toBeVisible();
    await expect(page.locator('.oxd-input-group:nth-child(3) > .oxd-text').filter({ hasText: 'Required' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible(); // User remains on login page
    await expect(page).toHaveURL(ORANGEHRM_LOGIN_URL);
  });

  test('LGN-TC-022: Verify that "Required" validation appears for Username field upon losing focus', async ({ page }) => {
    await page.goto(ORANGEHRM_LOGIN_URL);
    await page.getByPlaceholder('Username').click(); // Click into Username field
    await page.getByPlaceholder('Password').click(); // Click into Password field to make Username lose focus
    // Specific locator for 'Required' message next to username field
    await expect(page.locator('.oxd-input-group:nth-child(2) > .oxd-text').filter({ hasText: 'Required' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible(); // User remains on login page
    await expect(page).toHaveURL(ORANGEHRM_LOGIN_URL);
  });

  test('LGN-TC-023: Verify that "Required" validation appears for Password field upon losing focus', async ({ page }) => {
    await page.goto(ORANGEHRM_LOGIN_URL);
    await page.getByPlaceholder('Password').click(); // Click into Password field
    await page.getByPlaceholder('Username').click(); // Click into Username field to make Password lose focus
    // Specific locator for 'Required' message next to password field
    await expect(page.locator('.oxd-input-group:nth-child(3) > .oxd-text').filter({ hasText: 'Required' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible(); // User remains on login page
    await expect(page).toHaveURL(ORANGEHRM_LOGIN_URL);
  });
});