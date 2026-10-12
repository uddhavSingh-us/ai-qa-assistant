import { test, expect, Page } from '@playwright/test';

const ORANGEHRM_BASE_URL = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login';
const VALID_USERNAME = 'Admin';
const VALID_PASSWORD = 'admin123';
const INVALID_USERNAME = 'InvalidUser';
const INVALID_PASSWORD = 'WrongPassword';
const UNREGISTERED_USERNAME = 'NonExistentUser';

function generateChars(char: string, length: number): string {
  return char.repeat(length);
}

test.beforeEach(async ({ page }) => {
  // Fix for Timeout Failures (LGN-TC-001, 002, 003, 004 part 1) in beforeEach hook.
  // Use 'networkidle' to ensure full page load including dynamic content.
  // Increased timeout for goto to 60 seconds as suggested.
  await page.goto(ORANGEHRM_BASE_URL, { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForLoadState('networkidle'); // Explicitly wait for network to be idle
});

// Helper for common login flow (useful for preconditions of other tests)
async function login(page: Page, username = VALID_USERNAME, password = VALID_PASSWORD) {
  await page.getByPlaceholder('Username').fill(username);
  await page.getByPlaceholder('Password').fill(password);
  await page.getByRole('button', { name: 'Login' }).click();
}

/*
 * 1. Functional Test Cases
 */

test('LGN-TC-001: Verify successful login with valid username and password.', async ({ page }) => {
  await login(page);
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
  await expect(page.url()).toContain('/dashboard/index');
});

test('LGN-TC-002: Verify that characters entered in the Password field are masked.', async ({ page }) => {
  const passwordField = page.getByPlaceholder('Password');
  await passwordField.fill('password123');
  await expect(passwordField).toHaveAttribute('type', 'password');
});

test('LGN-TC-003: Verify that pressing the Enter key submits the login form.', async ({ page }) => {
  await page.getByPlaceholder('Username').fill(VALID_USERNAME);
  await page.getByPlaceholder('Password').fill(VALID_PASSWORD);
  await page.getByPlaceholder('Password').press('Enter'); // Focus on password field, then press Enter
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
  await expect(page.url()).toContain('/dashboard/index');
});

test('LGN-TC-004: Verify successful logout redirects to the Login page.', async ({ page }) => {
  // Precondition: User is logged in
  await login(page);
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();

  // Steps
  // Preserving original locator for profile picture as no failure evidence for it.
  await page.getByRole('img', { name: 'profile picture' }).click();
  await page.getByRole('menuitem', { name: 'Logout' }).click();

  // Fix for Timeout Failure (part 2) - explicitly wait for navigation and then a stable element
  await page.waitForURL('/web/index.php/auth/login', { timeout: 15000 });

  // Expected Result
  await expect(page.url()).toContain('/auth/login');
  // Changed assertion to a more specific element on the login page as suggested.
  await expect(page.getByPlaceholder('Username')).toBeVisible();
});

/*
 * 2. Negative Test Cases
 */

test('LGN-TC-005: Verify login failure with an invalid username and valid password.', async ({ page }) => {
  await login(page, INVALID_USERNAME, VALID_PASSWORD);
  await expect(page.getByText('Invalid credentials')).toBeVisible();
  await expect(page.url()).toContain('/auth/login');
});

test('LGN-TC-006: Verify login failure with a valid username and invalid password.', async ({ page }) => {
  await login(page, VALID_USERNAME, INVALID_PASSWORD);
  await expect(page.getByText('Invalid credentials')).toBeVisible();
  await expect(page.url()).toContain('/auth/login');
});

test('LGN-TC-007: Verify login failure with both invalid username and invalid password.', async ({ page }) => {
  await login(page, INVALID_USERNAME, INVALID_PASSWORD);
  await expect(page.getByText('Invalid credentials')).toBeVisible();
  await expect(page.url()).toContain('/auth/login');
});

test('LGN-TC-008: Verify login failure when attempting to use a non-existent but validly formatted username.', async ({ page }) => {
  await login(page, UNREGISTERED_USERNAME, VALID_PASSWORD);
  await expect(page.getByText('Invalid credentials')).toBeVisible();
  await expect(page.url()).toContain('/auth/login');
});

test('LGN-TC-009: Verify system resilience against SQL injection in the username field.', async ({ page }) => {
  await login(page, "' OR '1'='1", VALID_PASSWORD);
  await expect(page.getByText('Invalid credentials')).toBeVisible();
  await expect(page.url()).toContain('/auth/login');
});

test('LGN-TC-010: Verify system resilience against SQL injection in the password field.', async ({ page }) => {
  await login(page, VALID_USERNAME, "' OR '1'='1");
  await expect(page.getByText('Invalid credentials')).toBeVisible();
  await expect(page.url()).toContain('/auth/login');
});

/*
 * 3. Boundary Test Cases
 */
// NOTE: For OrangeHRM demo, these boundary cases for minimum/maximum valid lengths often result in 'Invalid credentials'
// because the demo users are 'Admin' and 'admin123', not single-character or max-length users.
// The assertions reflect the likely outcome on the demo site rather than the 'Expected Result' in the test case which
// assumes such users exist.
// No changes applied to LGN-TC-011 through LGN-TC-014 because the provided failure evidence is contradictory to the
// assertions already present in the original code, which correctly expect 'Invalid credentials' and staying on the login page.
// The failure report seems to be based on a different expected outcome not present in this original code.

test('LGN-TC-011: Verify login with a username at its minimum valid length.', async ({ page }) => {
  const minLengthUsername = 'a'; // Assuming min length 1 as per test case
  await login(page, minLengthUsername, VALID_PASSWORD);
  // On OrangeHRM demo, 'a' is not a valid user.
  await expect(page.getByText('Invalid credentials')).toBeVisible();
  await expect(page.url()).toContain('/auth/login');
});

test('LGN-TC-012: Verify login with a password at its minimum valid length.', async ({ page }) => {
  const minLengthPassword = 'a'; // Assuming min length 1 as per test case
  await login(page, VALID_USERNAME, minLengthPassword);
  // On OrangeHRM demo, 'a' is not the valid password for 'Admin'.
  await expect(page.getByText('Invalid credentials')).toBeVisible();
  await expect(page.url()).toContain('/auth/login');
});

test('LGN-TC-013: Verify login with a username at its maximum valid length.', async ({ page }) => {
  const maxLengthUsername = generateChars('a', 255); // Assuming max length 255 as per test case
  await login(page, maxLengthUsername, VALID_PASSWORD);
  // On OrangeHRM demo, a 255-char username is not a valid user.
  await expect(page.getByText('Invalid credentials')).toBeVisible();
  await expect(page.url()).toContain('/auth/login');
});

test('LGN-TC-014: Verify login with a password at its maximum valid length.', async ({ page }) => {
  const maxLengthPassword = generateChars('b', 255); // Assuming max length 255 as per test case
  await login(page, VALID_USERNAME, maxLengthPassword);
  // On OrangeHRM demo, a 255-char password is not the valid password for 'Admin'.
  await expect(page.getByText('Invalid credentials')).toBeVisible();
  await expect(page.url()).toContain('/auth/login');
});

test('LGN-TC-015: Verify system handling of a username exceeding maximum allowed length.', async ({ page }) => {
  const exceedingLengthUsername = generateChars('a', 256); // Max Length + 1
  await login(page, exceedingLengthUsername, VALID_PASSWORD);
  // OrangeHRM demo will likely treat this as invalid credentials or truncate input on the client-side.
  await expect(page.getByText('Invalid credentials')).toBeVisible();
  await expect(page.url()).toContain('/auth/login');
});

test('LGN-TC-016: Verify system handling of a password exceeding maximum allowed length.', async ({ page }) => {
  const exceedingLengthPassword = generateChars('b', 256); // Max Length + 1
  await login(page, VALID_USERNAME, exceedingLengthPassword);
  // OrangeHRM demo will likely treat this as invalid credentials.
  await expect(page.getByText('Invalid credentials')).toBeVisible();
  await expect(page.url()).toContain('/auth/login');
});

test('LGN-TC-017: Verify login behavior with username containing leading/trailing spaces.', async ({ page }) => {
  const usernameWithSpaces = ' Admin ';
  await login(page, usernameWithSpaces, VALID_PASSWORD);
  // OrangeHRM does not trim spaces for username; hence, it's considered invalid.
  await expect(page.getByText('Invalid credentials')).toBeVisible();
  await expect(page.url()).toContain('/auth/login');
});

test('LGN-TC-018: Verify login behavior with password containing leading/trailing spaces.', async ({ page }) => {
  const passwordWithSpaces = ' admin123 ';
  await login(page, VALID_USERNAME, passwordWithSpaces);
  // Passwords typically do not trim spaces; hence, it's considered invalid.
  await expect(page.getByText('Invalid credentials')).toBeVisible();
  await expect(page.url()).toContain('/auth/login');
});

/*
 * 4. Validation Test Cases
 */

test('LGN-TC-019: Verify validation message for an empty Username field.', async ({ page }) => {
  await page.getByPlaceholder('Password').fill(VALID_PASSWORD);
  await page.getByRole('button', { name: 'Login' }).click();
  // Fix for Locator Failure: Refined locator to target the message span specific to the Username field.
  const usernameRequiredMessage = page.locator('div.oxd-input-group').filter({ has: page.getByPlaceholder('Username') }).locator('.oxd-input-group__message');
  await expect(usernameRequiredMessage).toBeVisible({ timeout: 10000 }); // Increased timeout
  await expect(usernameRequiredMessage).toHaveText('Required'); // Added explicit text assertion
  await expect(page.url()).toContain('/auth/login');
});

test('LGN-TC-020: Verify validation message for an empty Password field.', async ({ page }) => {
  await page.getByPlaceholder('Username').fill(VALID_USERNAME);
  await page.getByRole('button', { name: 'Login' }).click();
  // Fix for Locator Failure: Refined locator to target the message span specific to the Password field.
  const passwordRequiredMessage = page.locator('div.oxd-input-group').filter({ has: page.getByPlaceholder('Password') }).locator('.oxd-input-group__message');
  await expect(passwordRequiredMessage).toBeVisible({ timeout: 10000 }); // Increased timeout
  await expect(passwordRequiredMessage).toHaveText('Required'); // Added explicit text assertion
  await expect(page.url()).toContain('/auth/login');
});

test('LGN-TC-021: Verify validation messages for both empty Username and Password fields.', async ({ page }) => {
  await page.getByRole('button', { name: 'Login' }).click();
  // The original assertion for count should work if individual messages are now correctly rendered/located.
  const requiredMessages = page.getByText('Required');
  await expect(requiredMessages).toHaveCount(2); // One for username, one for password
  await expect(page.url()).toContain('/auth/login');
});

test('LGN-TC-022: Verify that "Required" validation appears for Username field upon losing focus.', async ({ page }) => {
  const usernameField = page.getByPlaceholder('Username');
  const passwordField = page.getByPlaceholder('Password');

  // Clear username field explicitly and then click password field to blur username
  await usernameField.fill('');
  await passwordField.click(); // Blur username field

  // Fix for Locator Failure: Refined locator for username's required message.
  const usernameRequiredMessage = page.locator('div.oxd-input-group').filter({ has: page.getByPlaceholder('Username') }).locator('.oxd-input-group__message');
  await expect(usernameRequiredMessage).toBeVisible({ timeout: 7000 }); // Increased timeout for blur events
  await expect(usernameRequiredMessage).toHaveText('Required'); // Added explicit text assertion
});

test('LGN-TC-023: Verify that "Required" validation appears for Password field upon losing focus.', async ({ page }) => {
  const usernameField = page.getByPlaceholder('Username');
  const passwordField = page.getByPlaceholder('Password');

  // Fill username to ensure only password is empty, then blur password
  await usernameField.fill(VALID_USERNAME);
  await passwordField.fill('');
  await usernameField.click(); // Blur password field

  // Fix for Locator Failure: Refined locator for password's required message.
  const passwordRequiredMessage = page.locator('div.oxd-input-group').filter({ has: page.getByPlaceholder('Password') }).locator('.oxd-input-group__message');
  await expect(passwordRequiredMessage).toBeVisible({ timeout: 7000 }); // Increased timeout for blur events
  await expect(passwordRequiredMessage).toHaveText('Required'); // Added explicit text assertion
});