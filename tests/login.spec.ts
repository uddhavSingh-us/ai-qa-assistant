import { test, expect, Page } from '@playwright/test';

// Constants for OrangeHRM credentials and URLs
const ORANGEHRM_BASE_URL = 'https://opensource-demo.orangehrmlive.com/web/index.php';
const ORANGEHRM_LOGIN_URL = `${ORANGEHRM_BASE_URL}/auth/login`;
const VALID_USERNAME = 'Admin';
const VALID_PASSWORD = 'admin123';

/**
 * Helper function to perform a login action.
 * @param page Playwright Page object.
 * @param username Username to enter.
 * @param password Password to enter.
 */
async function login(page: Page, username: string, password: string) {
    await page.getByPlaceholder('Username').fill(username);
    await page.getByPlaceholder('Password').fill(password);
    await page.getByRole('button', { name: 'Login' }).click();
}

test.describe('OrangeHRM Login Feature', () => {

    test.beforeEach(async ({ page }) => {
        // Navigate to the Login page before each test
        await page.goto(ORANGEHRM_LOGIN_URL);
        // Assert that we are on the login page
        await expect(page).toHaveURL(ORANGEHRM_LOGIN_URL);
        await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible();
    });

    // --- 1. Functional Test Cases ---

    test('LGN-TC-001: Verify successful login with valid username and password', async ({ page }) => {
        await test.step('Enter "Admin" into the \'Username\' field', async () => {
            await page.getByPlaceholder('Username').fill(VALID_USERNAME);
        });
        await test.step('Enter "admin123" into the \'Password\' field', async () => {
            await page.getByPlaceholder('Password').fill(VALID_PASSWORD);
        });
        await test.step('Click the \'Login\' button', async () => {
            await page.getByRole('button', { name: 'Login' }).click();
        });
        await test.step('Expected Result: The user is successfully redirected to the HR Dashboard', async () => {
            await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
            await expect(page).toHaveURL(/dashboard/); // URL should contain 'dashboard'
        });
    });

    test('LGN-TC-002: Verify that characters entered in the Password field are masked', async ({ page }) => {
        await test.step('Type any characters (e.g., "password123") into the \'Password\' field', async () => {
            const passwordField = page.getByPlaceholder('Password');
            await passwordField.fill('password123');
            // Expected Result: The characters entered in the 'Password' field are displayed as masked
            await expect(passwordField).toHaveAttribute('type', 'password');
        });
    });

    test('LGN-TC-003: Verify that pressing the Enter key submits the login form', async ({ page }) => {
        await test.step('Enter "Admin" into the \'Username\' field', async () => {
            await page.getByPlaceholder('Username').fill(VALID_USERNAME);
        });
        await test.step('Enter "admin123" into the \'Password\' field', async () => {
            await page.getByPlaceholder('Password').fill(VALID_PASSWORD);
        });
        await test.step('With the focus still on the \'Password\' field, press the \'Enter\' key', async () => {
            await page.getByPlaceholder('Password').press('Enter');
        });
        await test.step('Expected Result: The user is successfully redirected to the HR Dashboard', async () => {
            await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
            await expect(page).toHaveURL(/dashboard/);
        });
    });

    test('LGN-TC-004: Verify successful logout redirects to the Login page', async ({ page }) => {
        await test.step('Precondition: Log in to the HR Dashboard', async () => {
            await login(page, VALID_USERNAME, VALID_PASSWORD);
            await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
        });
        await test.step('Click on the user dropdown/profile icon', async () => {
            // OrangeHRM user dropdown is often triggered by the username or a specific icon.
            // Using a common locator for the clickable user dropdown element.
            await page.locator('.oxd-userdropdown-name').click();
        });
        await test.step('Select the \'Logout\' option', async () => {
            await page.getByRole('menuitem', { name: 'Logout' }).click();
        });
        await test.step('Expected Result: The user is redirected back to the OrangeHRM Login page', async () => {
            await expect(page).toHaveURL(ORANGEHRM_LOGIN_URL);
            await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible();
        });
    });

    // --- 2. Negative Test Cases ---

    test('LGN-TC-005: Verify login failure with an invalid username and valid password', async ({ page }) => {
        await test.step('Enter "InvalidUser" into the \'Username\' field', async () => {
            await page.getByPlaceholder('Username').fill('InvalidUser');
        });
        await test.step('Enter "admin123" into the \'Password\' field', async () => {
            await page.getByPlaceholder('Password').fill(VALID_PASSWORD);
        });
        await test.step('Click the \'Login\' button', async () => {
            await page.getByRole('button', { name: 'Login' }).click();
        });
        await test.step('Expected Result: An "Invalid credentials" error message is displayed. The user remains on the Login page.', async () => {
            await expect(page.getByText('Invalid credentials')).toBeVisible();
            await expect(page).toHaveURL(ORANGEHRM_LOGIN_URL);
        });
    });

    test('LGN-TC-006: Verify login failure with a valid username and invalid password', async ({ page }) => {
        await test.step('Enter "Admin" into the \'Username\' field', async () => {
            await page.getByPlaceholder('Username').fill(VALID_USERNAME);
        });
        await test.step('Enter "WrongPassword" into the \'Password\' field', async () => {
            await page.getByPlaceholder('Password').fill('WrongPassword');
        });
        await test.step('Click the \'Login\' button', async () => {
            await page.getByRole('button', { name: 'Login' }).click();
        });
        await test.step('Expected Result: An "Invalid credentials" error message is displayed. The user remains on the Login page.', async () => {
            await expect(page.getByText('Invalid credentials')).toBeVisible();
            await expect(page).toHaveURL(ORANGEHRM_LOGIN_URL);
        });
    });

    test('LGN-TC-007: Verify login failure with both invalid username and invalid password', async ({ page }) => {
        await test.step('Enter "InvalidUser" into the \'Username\' field', async () => {
            await page.getByPlaceholder('Username').fill('InvalidUser');
        });
        await test.step('Enter "WrongPassword" into the \'Password\' field', async () => {
            await page.getByPlaceholder('Password').fill('WrongPassword');
        });
        await test.step('Click the \'Login\' button', async () => {
            await page.getByRole('button', { name: 'Login' }).click();
        });
        await test.step('Expected Result: An "Invalid credentials" error message is displayed. The user remains on the Login page.', async () => {
            await expect(page.getByText('Invalid credentials')).toBeVisible();
            await expect(page).toHaveURL(ORANGEHRM_LOGIN_URL);
        });
    });

    test('LGN-TC-008: Verify login failure when attempting to use a non-existent but validly formatted username', async ({ page }) => {
        await test.step('Enter "NonExistentUser" into the \'Username\' field', async () => {
            await page.getByPlaceholder('Username').fill('NonExistentUser');
        });
        await test.step('Enter "admin123" into the \'Password\' field', async () => {
            await page.getByPlaceholder('Password').fill(VALID_PASSWORD);
        });
        await test.step('Click the \'Login\' button', async () => {
            await page.getByRole('button', { name: 'Login' }).click();
        });
        await test.step('Expected Result: An "Invalid credentials" error message is displayed. The user remains on the Login page.', async () => {
            await expect(page.getByText('Invalid credentials')).toBeVisible();
            await expect(page).toHaveURL(ORANGEHRM_LOGIN_URL);
        });
    });

    test('LGN-TC-009: Verify system resilience against SQL injection in the username field', async ({ page }) => {
        await test.step('Enter "\' OR \'1\'=\'1" into the \'Username\' field', async () => {
            await page.getByPlaceholder('Username').fill(`' OR '1'='1`);
        });
        await test.step('Enter "admin123" into the \'Password\' field', async () => {
            await page.getByPlaceholder('Password').fill(VALID_PASSWORD);
        });
        await test.step('Click the \'Login\' button', async () => {
            await page.getByRole('button', { name: 'Login' }).click();
        });
        await test.step('Expected Result: Login fails. An "Invalid credentials" message is displayed, and no unauthorized access is granted.', async () => {
            await expect(page.getByText('Invalid credentials')).toBeVisible();
            await expect(page).toHaveURL(ORANGEHRM_LOGIN_URL);
        });
    });

    test('LGN-TC-010: Verify system resilience against SQL injection in the password field', async ({ page }) => {
        await test.step('Enter "Admin" into the \'Username\' field', async () => {
            await page.getByPlaceholder('Username').fill(VALID_USERNAME);
        });
        await test.step('Enter "\' OR \'1\'=\'1" into the \'Password\' field', async () => {
            await page.getByPlaceholder('Password').fill(`' OR '1'='1`);
        });
        await test.step('Click the \'Login\' button', async () => {
            await page.getByRole('button', { name: 'Login' }).click();
        });
        await test.step('Expected Result: Login fails. An "Invalid credentials" message is displayed, and no unauthorized access is granted.', async () => {
            await expect(page.getByText('Invalid credentials')).toBeVisible();
            await expect(page).toHaveURL(ORANGEHRM_LOGIN_URL);
        });
    });

    // --- 3. Boundary Test Cases ---
    // Note: The OrangeHRM demo site typically does not have pre-configured users
    // with 1-character or 255-character usernames/passwords.
    // Therefore, the expected results for "successful login" based on these
    // assumed users will likely be "Invalid credentials" on the demo site.
    // The assertions reflect the actual behavior of the public demo system.

    test('LGN-TC-011: Verify login with a username at its minimum valid length (assumed 1 char)', async ({ page }) => {
        await test.step('Enter "a" into the \'Username\' field', async () => {
            await page.getByPlaceholder('Username').fill('a');
        });
        await test.step('Enter "admin123" into the \'Password\' field', async () => {
            await page.getByPlaceholder('Password').fill(VALID_PASSWORD);
        });
        await test.step('Click the \'Login\' button', async () => {
            await page.getByRole('button', { name: 'Login' }).click();
        });
        // Actual Expected Result on demo site: "Invalid credentials" as 'a' is not a registered user.
        await test.step('Expected Result: "Invalid credentials" error message is displayed', async () => {
            await expect(page.getByText('Invalid credentials')).toBeVisible();
            await expect(page).toHaveURL(ORANGEHRM_LOGIN_URL);
        });
    });

    test('LGN-TC-012: Verify login with a password at its minimum valid length (assumed 1 char)', async ({ page }) => {
        await test.step('Enter "Admin" into the \'Username\' field', async () => {
            await page.getByPlaceholder('Username').fill(VALID_USERNAME);
        });
        await test.step('Enter "a" into the \'Password\' field', async () => {
            await page.getByPlaceholder('Password').fill('a');
        });
        await test.step('Click the \'Login\' button', async () => {
            await page.getByRole('button', { name: 'Login' }).click();
        });
        // Actual Expected Result on demo site: "Invalid credentials" as 'a' is not the correct password for Admin.
        await test.step('Expected Result: "Invalid credentials" error message is displayed', async () => {
            await expect(page.getByText('Invalid credentials')).toBeVisible();
            await expect(page).toHaveURL(ORANGEHRM_LOGIN_URL);
        });
    });

    test('LGN-TC-013: Verify login with a username at its maximum valid length (assumed 255 chars)', async ({ page }) => {
        const longUsername = 'a'.repeat(255);
        await test.step(`Enter "${longUsername}" (255 chars) into the 'Username' field`, async () => {
            await page.getByPlaceholder('Username').fill(longUsername);
        });
        await test.step('Enter "admin123" into the \'Password\' field', async () => {
            await page.getByPlaceholder('Password').fill(VALID_PASSWORD);
        });
        await test.step('Click the \'Login\' button', async () => {
            await page.getByRole('button', { name: 'Login' }).click();
        });
        // Actual Expected Result on demo site: "Invalid credentials" as this long username is not a registered user.
        await test.step('Expected Result: "Invalid credentials" error message is displayed', async () => {
            await expect(page.getByText('Invalid credentials')).toBeVisible();
            await expect(page).toHaveURL(ORANGEHRM_LOGIN_URL);
        });
    });

    test('LGN-TC-014: Verify login with a password at its maximum valid length (assumed 255 chars)', async ({ page }) => {
        const longPassword = 'b'.repeat(255);
        await test.step('Enter "Admin" into the \'Username\' field', async () => {
            await page.getByPlaceholder('Username').fill(VALID_USERNAME);
        });
        await test.step(`Enter "${longPassword}" (255 chars) into the 'Password' field`, async () => {
            await page.getByPlaceholder('Password').fill(longPassword);
        });
        await test.step('Click the \'Login\' button', async () => {
            await page.getByRole('button', { name: 'Login' }).click();
        });
        // Actual Expected Result on demo site: "Invalid credentials" as this long password is not the correct password for Admin.
        await test.step('Expected Result: "Invalid credentials" error message is displayed', async () => {
            await expect(page.getByText('Invalid credentials')).toBeVisible();
            await expect(page).toHaveURL(ORANGEHRM_LOGIN_URL);
        });
    });

    test('LGN-TC-015: Verify system handling of a username exceeding maximum allowed length', async ({ page }) => {
        const exceedingUsername = 'a'.repeat(256); // Max Length + 1
        await test.step(`Enter "${exceedingUsername}" (256 chars) into the 'Username' field`, async () => {
            await page.getByPlaceholder('Username').fill(exceedingUsername);
            // Verify that Playwright successfully filled the long string (client-side HTML maxLength might truncate visually)
            // but the underlying value for submission should be the full string.
            await expect(page.getByPlaceholder('Username')).toHaveValue(exceedingUsername);
        });
        await test.step('Enter "admin123" into the \'Password\' field', async () => {
            await page.getByPlaceholder('Password').fill(VALID_PASSWORD);
        });
        await test.step('Click the \'Login\' button', async () => {
            await page.getByRole('button', { name: 'Login' }).click();
        });
        // Expected Result: The system should treat it as "Invalid credentials" or a validation error.
        await test.step('Expected Result: System displays "Invalid credentials" error', async () => {
            await expect(page.getByText('Invalid credentials')).toBeVisible();
            await expect(page).toHaveURL(ORANGEHRM_LOGIN_URL);
        });
    });

    test('LGN-TC-016: Verify system handling of a password exceeding maximum allowed length', async ({ page }) => {
        const exceedingPassword = 'b'.repeat(256); // Max Length + 1
        await test.step('Enter "Admin" into the \'Username\' field', async () => {
            await page.getByPlaceholder('Username').fill(VALID_USERNAME);
        });
        await test.step(`Enter "${exceedingPassword}" (256 chars) into the 'Password' field`, async () => {
            await page.getByPlaceholder('Password').fill(exceedingPassword);
            // Verify that Playwright successfully filled the long string.
            await expect(page.getByPlaceholder('Password')).toHaveValue(exceedingPassword);
        });
        await test.step('Click the \'Login\' button', async () => {
            await page.getByRole('button', { name: 'Login' }).click();
        });
        // Expected Result: The system should treat it as "Invalid credentials" or a validation error.
        await test.step('Expected Result: System displays "Invalid credentials" error', async () => {
            await expect(page.getByText('Invalid credentials')).toBeVisible();
            await expect(page).toHaveURL(ORANGEHRM_LOGIN_URL);
        });
    });

    test('LGN-TC-017: Verify login behavior with username containing leading/trailing spaces', async ({ page }) => {
        await test.step('Enter " Admin " (with leading and trailing spaces) into the \'Username\' field', async () => {
            await page.getByPlaceholder('Username').fill(' Admin ');
        });
        await test.step('Enter "admin123" into the \'Password\' field', async () => {
            await page.getByPlaceholder('Password').fill(VALID_PASSWORD);
        });
        await test.step('Click the \'Login\' button', async () => {
            await page.getByRole('button', { name: 'Login' }).click();
        });
        // Expected Result: The system should trim the spaces and allow successful login to the Dashboard.
        await test.step('Expected Result: Successful login to the Dashboard after trimming spaces', async () => {
            await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
            await expect(page).toHaveURL(/dashboard/);
        });
    });

    test('LGN-TC-018: Verify login behavior with password containing leading/trailing spaces', async ({ page }) => {
        await test.step('Enter "Admin" into the \'Username\' field', async () => {
            await page.getByPlaceholder('Username').fill(VALID_USERNAME);
        });
        await test.step('Enter " admin123 " (with leading and trailing spaces) into the \'Password\' field', async () => {
            await page.getByPlaceholder('Password').fill(' admin123 ');
        });
        await test.step('Click the \'Login\' button', async () => {
            await page.getByRole('button', { name: 'Login' }).click();
        });
        // Expected Result: An "Invalid credentials" error message is displayed. Passwords typically do not trim spaces.
        await test.step('Expected Result: An "Invalid credentials" error message is displayed', async () => {
            await expect(page.getByText('Invalid credentials')).toBeVisible();
            await expect(page).toHaveURL(ORANGEHRM_LOGIN_URL);
        });
    });

    // --- 4. Validation Test Cases ---

    test('LGN-TC-019: Verify validation message for an empty Username field', async ({ page }) => {
        await test.step('Leave the \'Username\' field empty', async () => {
            // Field is empty from beforeEach setup
        });
        await test.step('Enter "admin123" into the \'Password\' field', async () => {
            await page.getByPlaceholder('Password').fill(VALID_PASSWORD);
        });
        await test.step('Click the \'Login\' button', async () => {
            await page.getByRole('button', { name: 'Login' }).click();
        });
        await test.step('Expected Result: A validation message "Required" is displayed next to the \'Username\' field', async () => {
            // Locate the specific validation message for the username field
            const usernameFieldContainer = page.locator('form > div:nth-child(2) > div > span');
            await expect(usernameFieldContainer).toHaveText('Required');
            await expect(page).toHaveURL(ORANGEHRM_LOGIN_URL);
        });
    });

    test('LGN-TC-020: Verify validation message for an empty Password field', async ({ page }) => {
        await test.step('Enter "Admin" into the \'Username\' field', async () => {
            await page.getByPlaceholder('Username').fill(VALID_USERNAME);
        });
        await test.step('Leave the \'Password\' field empty', async () => {
            // Field is empty from beforeEach setup
        });
        await test.step('Click the \'Login\' button', async () => {
            await page.getByRole('button', { name: 'Login' }).click();
        });
        await test.step('Expected Result: A validation message "Required" is displayed next to the \'Password\' field', async () => {
            // Locate the specific validation message for the password field
            const passwordFieldContainer = page.locator('form > div:nth-child(3) > div > span');
            await expect(passwordFieldContainer).toHaveText('Required');
            await expect(page).toHaveURL(ORANGEHRM_LOGIN_URL);
        });
    });

    test('LGN-TC-021: Verify validation messages for both empty Username and Password fields', async ({ page }) => {
        await test.step('Leave both the \'Username\' and \'Password\' fields empty', async () => {
            // Both fields are empty from beforeEach setup
        });
        await test.step('Click the \'Login\' button', async () => {
            await page.getByRole('button', { name: 'Login' }).click();
        });
        await test.step('Expected Result: "Required" validation messages are displayed next to both fields', async () => {
            const usernameFieldValidation = page.locator('form > div:nth-child(2) > div > span');
            await expect(usernameFieldValidation).toHaveText('Required');

            const passwordFieldValidation = page.locator('form > div:nth-child(3) > div > span');
            await expect(passwordFieldValidation).toHaveText('Required');
            await expect(page).toHaveURL(ORANGEHRM_LOGIN_URL);
        });
    });

    test('LGN-TC-022: Verify that \'Required\' validation appears for Username field upon losing focus', async ({ page }) => {
        await test.step('Click into the \'Username\' field', async () => {
            await page.getByPlaceholder('Username').click();
        });
        await test.step('Without entering any text, click into the \'Password\' field to make the \'Username\' field lose focus', async () => {
            await page.getByPlaceholder('Password').click();
        });
        await test.step('Expected Result: A "Required" validation message appears next to the \'Username\' field', async () => {
            const usernameFieldValidation = page.locator('form > div:nth-child(2) > div > span');
            await expect(usernameFieldValidation).toHaveText('Required');
        });
    });

    test('LGN-TC-023: Verify that \'Required\' validation appears for Password field upon losing focus', async ({ page }) => {
        await test.step('Click into the \'Password\' field', async () => {
            await page.getByPlaceholder('Password').click();
        });
        await test.step('Without entering any text, click into the \'Username\' field to make the \'Password\' field lose focus', async () => {
            await page.getByPlaceholder('Username').click();
        });
        await test.step('Expected Result: A "Required" validation message appears next to the \'Password\' field', async () => {
            const passwordFieldValidation = page.locator('form > div:nth-child(3) > div > span');
            await expect(passwordFieldValidation).toHaveText('Required');
        });
    });
});