import { test, expect, Page } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible(); // Ensure login page is loaded
});

// Helper function to log in
async function login(page: Page, username: string, password: string) {
  await page.getByPlaceholder('Username').fill(username);
  await page.getByPlaceholder('Password').fill(password);
  await page.getByRole('button', { name: 'Login' }).click();
}

// Helper function to logout
async function logout(page: Page) {
  // OrangeHRM user dropdown can be clicked by text content or role.
  // Using partial text 'Paul Collings' as it's common for the default admin.
  // A more robust locator might be 'data-qa="header-profile-pic"' if available, or 'role="button"' with accessible name for the dropdown.
  await page.getByText('Paul Collings').click();
  await page.getByRole('menuitem', { name: 'Logout' }).click();
}

// 1. Functional Test Cases

test('LGN-TC-001: Verify successful login with valid username and password.', async ({ page }) => {
  await login(page, 'Admin', 'admin123');
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
  await expect(page).toHaveURL(/.*dashboard/);
});

test('LGN-TC-002: Verify that characters entered in the Password field are masked.', async ({ page }) => {
  const passwordField = page.getByPlaceholder('Password');
  await passwordField.fill('password123');
  await expect(passwordField).toHaveAttribute('type', 'password');
});

test('LGN-TC-003: Verify that pressing the Enter key submits the login form.', async ({ page }) => {
  await page.getByPlaceholder('Username').fill('Admin');
  await page.getByPlaceholder('Password').fill('admin123');
  await page.getByPlaceholder('Password').press('Enter'); // Press Enter while focus is on password field
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
  await expect(page).toHaveURL(/.*dashboard/);
});

test('LGN-TC-004: Verify successful logout redirects to the Login page.', async ({ page }) => {
  // Precondition: Log in first
  await login(page, 'Admin', 'admin123');
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();

  await logout(page);

  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
  await expect(page).toHaveURL(/.*login/);
});

// 2. Negative Test Cases

test('LGN-TC-005: Verify login failure with an invalid username and valid password.', async ({ page }) => {
  await login(page, 'InvalidUser', 'admin123');
  const invalidCredentialsMessage = page.getByText('Invalid credentials');
  await expect(invalidCredentialsMessage).toBeVisible();
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible(); // Still on login page
  await expect(page).toHaveURL(/.*login/);
});

test('LGN-TC-006: Verify login failure with a valid username and invalid password.', async ({ page }) => {
  await login(page, 'Admin', 'WrongPassword');
  const invalidCredentialsMessage = page.getByText('Invalid credentials');
  await expect(invalidCredentialsMessage).toBeVisible();
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible(); // Still on login page
  await expect(page).toHaveURL(/.*login/);
});

test('LGN-TC-007: Verify login failure with both invalid username and invalid password.', async ({ page }) => {
  await login(page, 'InvalidUser', 'WrongPassword');
  const invalidCredentialsMessage = page.getByText('Invalid credentials');
  await expect(invalidCredentialsMessage).toBeVisible();
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible(); // Still on login page
  await expect(page).toHaveURL(/.*login/);
});

test('LGN-TC-008: Verify login failure when attempting to use a non-existent but validly formatted username.', async ({ page }) => {
  await login(page, 'NonExistentUser', 'admin123');
  const invalidCredentialsMessage = page.getByText('Invalid credentials');
  await expect(invalidCredentialsMessage).toBeVisible();
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible(); // Still on login page
  await expect(page).toHaveURL(/.*login/);
});

test('LGN-TC-009: Verify system resilience against SQL injection in the username field.', async ({ page }) => {
  const sqlInjectionUsername = "' OR '1'='1";
  await login(page, sqlInjectionUsername, 'admin123');
  const invalidCredentialsMessage = page.getByText('Invalid credentials');
  await expect(invalidCredentialsMessage).toBeVisible();
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible(); // Still on login page
  await expect(page).toHaveURL(/.*login/);
});

test('LGN-TC-010: Verify system resilience against SQL injection in the password field.', async ({ page }) => {
  const sqlInjectionPassword = "' OR '1'='1";
  await login(page, 'Admin', sqlInjectionPassword);
  const invalidCredentialsMessage = page.getByText('Invalid credentials');
  await expect(invalidCredentialsMessage).toBeVisible();
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible(); // Still on login page
  await expect(page).toHaveURL(/.*login/);
});

// 3. Boundary Test Cases
// Note: These tests assume specific pre-configured users for min/max length as per test case descriptions.
// On a default OrangeHRM demo instance, these will likely result in "Invalid credentials" errors,
// as such users (e.g., 'a' as username) do not exist.
// The automation below reflects the *expected outcome* as stated in the test cases,
// but actual execution on a default OrangeHRM might yield a different result.

test('LGN-TC-011: Verify login with a username at its minimum valid length.', async ({ page }) => {
  // Precondition: A user with username 'a' and password 'admin123' exists.
  // On a default OrangeHRM, this will fail. We assert the expected successful outcome.
  await login(page, 'a', 'admin123');
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
  await expect(page).toHaveURL(/.*dashboard/);
});

test('LGN-TC-012: Verify login with a password at its minimum valid length.', async ({ page }) => {
  // Precondition: A user with username 'Admin' and password 'a' exists.
  // On a default OrangeHRM, this will fail. We assert the expected successful outcome.
  await login(page, 'Admin', 'a');
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
  await expect(page).toHaveURL(/.*dashboard/);
});

test('LGN-TC-013: Verify login with a username at its maximum valid length.', async ({ page }) => {
  // Precondition: A user with a 255-character username and password 'admin123' exists.
  // The username input field on OrangeHRM demo has a maxlength of 50.
  // Playwright's fill() respects maxlength. So, only the first 50 chars will be entered.
  // This test case's expected result relies on specific server-side configuration.
  const maxLenUsername = 'a'.repeat(255);
  await login(page, maxLenUsername, 'admin123');
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible(); // Expected outcome per test case
  await expect(page).toHaveURL(/.*dashboard/);
});

test('LGN-TC-014: Verify login with a password at its maximum valid length.', async ({ page }) => {
  // Precondition: A user with username 'Admin' and a 255-character password exists.
  // The password input field on OrangeHRM demo has a maxlength of 50.
  // Playwright's fill() respects maxlength. So, only the first 50 chars will be entered.
  // This test case's expected result relies on specific server-side configuration.
  const maxLenPassword = 'b'.repeat(255);
  await login(page, 'Admin', maxLenPassword);
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible(); // Expected outcome per test case
  await expect(page).toHaveURL(/.*dashboard/);
});

test('LGN-TC-015: Verify system handling of a username exceeding maximum allowed length.', async ({ page }) => {
  // Max username length assumed 255, entering 256.
  // OrangeHRM's username field has client-side maxlength of 50.
  // Playwright's fill() will only input the first 50 characters.
  // The system will then process a 50-character username, which is unlikely to be valid 'Admin'.
  const exceedingMaxLenUsername = 'a'.repeat(256);
  await login(page, exceedingMaxLenUsername, 'admin123');
  const invalidCredentialsMessage = page.getByText('Invalid credentials');
  await expect(invalidCredentialsMessage).toBeVisible(); // Most common outcome for non-existent users
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
});

test('LGN-TC-016: Verify system handling of a password exceeding maximum allowed length.', async ({ page }) => {
  // Max password length assumed 255, entering 256.
  // OrangeHRM's password field has client-side maxlength of 50.
  // Playwright's fill() will only input the first 50 characters.
  const exceedingMaxLenPassword = 'b'.repeat(256);
  await login(page, 'Admin', exceedingMaxLenPassword);
  const invalidCredentialsMessage = page.getByText('Invalid credentials');
  await expect(invalidCredentialsMessage).toBeVisible(); // Most common outcome for incorrect passwords
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
});

test('LGN-TC-017: Verify login behavior with username containing leading/trailing spaces.', async ({ page }) => {
  await login(page, ' Admin ', 'admin123');
  const invalidCredentialsMessage = page.getByText('Invalid credentials');
  // OrangeHRM typically does not trim spaces from username, so ' Admin ' is not 'Admin'.
  await expect(invalidCredentialsMessage).toBeVisible();
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
});

test('LGN-TC-018: Verify login behavior with password containing leading/trailing spaces.', async ({ page }) => {
  await login(page, 'Admin', ' admin123 ');
  const invalidCredentialsMessage = page.getByText('Invalid credentials');
  // Passwords are not usually trimmed, so ' admin123 ' is not 'admin123'.
  await expect(invalidCredentialsMessage).toBeVisible();
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
});

// 4. Validation Test Cases

test('LGN-TC-019: Verify validation message for an empty Username field.', async ({ page }) => {
  await page.getByPlaceholder('Password').fill('admin123'); // Fill password to ensure it's not empty
  await page.getByRole('button', { name: 'Login' }).click();

  const usernameRequiredMessage = page.locator('div.oxd-form-row').filter({ has: page.getByPlaceholder('Username') }).getByText('Required');
  await expect(usernameRequiredMessage).toBeVisible();
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
  await expect(page).toHaveURL(/.*login/);
});

test('LGN-TC-020: Verify validation message for an empty Password field.', async ({ page }) => {
  await page.getByPlaceholder('Username').fill('Admin'); // Fill username to ensure it's not empty
  await page.getByRole('button', { name: 'Login' }).click();

  const passwordRequiredMessage = page.locator('div.oxd-form-row').filter({ has: page.getByPlaceholder('Password') }).getByText('Required');
  await expect(passwordRequiredMessage).toBeVisible();
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
  await expect(page).toHaveURL(/.*login/);
});

test('LGN-TC-021: Verify validation messages for both empty Username and Password fields.', async ({ page }) => {
  await page.getByRole('button', { name: 'Login' }).click();

  // Expect two 'Required' messages to be visible for both fields
  await expect(page.locator('div.oxd-form-row').filter({ has: page.getByPlaceholder('Username') }).getByText('Required')).toBeVisible();
  await expect(page.locator('div.oxd-form-row').filter({ has: page.getByPlaceholder('Password') }).getByText('Required')).toBeVisible();

  // Alternative, less specific but might work if only 'Required' messages are from these fields
  await expect(page.getByText('Required')).toHaveCount(2);

  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
  await expect(page).toHaveURL(/.*login/);
});

test('LGN-TC-022: Verify that "Required" validation appears for Username field upon losing focus.', async ({ page }) => {
  await page.getByPlaceholder('Username').focus();
  await page.getByPlaceholder('Password').click(); // Make Username field lose focus

  const usernameRequiredMessage = page.locator('div.oxd-form-row').filter({ has: page.getByPlaceholder('Username') }).getByText('Required');
  await expect(usernameRequiredMessage).toBeVisible();
});

test('LGN-TC-023: Verify that "Required" validation appears for Password field upon losing focus.', async ({ page }) => {
  await page.getByPlaceholder('Password').focus();
  await page.getByPlaceholder('Username').click(); // Make Password field lose focus

  const passwordRequiredMessage = page.locator('div.oxd-form-row').filter({ has: page.getByPlaceholder('Password') }).getByText('Required');
  await expect(passwordRequiredMessage).toBeVisible();
});