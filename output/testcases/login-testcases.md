As a Senior QA Automation Engineer, I have analyzed the provided software requirement for the Login feature. Below is a comprehensive set of test cases, categorized as requested, incorporating the business rules and acceptance criteria.

---

# Test Cases for OrangeHRM Login Feature

## 1. Functional Test Cases

These test cases verify that the core functionality of the login feature works as expected under normal circumstances.

### LGN-TC-001: Successful Login with Valid Credentials
*   **Test Case ID:** LGN-TC-001
*   **Title:** Verify successful login with valid username and password.
*   **Preconditions:**
    *   The user is on the OrangeHRM Login page.
    *   A valid user account with username "Admin" and password "admin123" exists and is active.
*   **Steps:**
    1.  Navigate to the Login page.
    2.  Enter "Admin" into the 'Username' field.
    3.  Enter "admin123" into the 'Password' field.
    4.  Click the 'Login' button.
*   **Expected Result:** The user is successfully redirected to the HR Dashboard.
*   **Priority:** High

### LGN-TC-002: Password Field Masking
*   **Test Case ID:** LGN-TC-002
*   **Title:** Verify that characters entered in the Password field are masked.
*   **Preconditions:**
    *   The user is on the OrangeHRM Login page.
*   **Steps:**
    1.  Navigate to the Login page.
    2.  Type any characters (e.g., "password123") into the 'Password' field.
*   **Expected Result:** The characters entered in the 'Password' field are displayed as masked (e.g., asterisks `*` or dots `●`).
*   **Priority:** High

### LGN-TC-003: Login Form Submission via Enter Key
*   **Test Case ID:** LGN-TC-003
*   **Title:** Verify that pressing the Enter key submits the login form.
*   **Preconditions:**
    *   The user is on the OrangeHRM Login page.
    *   A valid user account with username "Admin" and password "admin123" exists and is active.
*   **Steps:**
    1.  Navigate to the Login page.
    2.  Enter "Admin" into the 'Username' field.
    3.  Enter "admin123" into the 'Password' field.
    4.  With the focus still on the 'Password' field or 'Login' button, press the 'Enter' key.
*   **Expected Result:** The user is successfully redirected to the HR Dashboard.
*   **Priority:** High

### LGN-TC-004: Successful Logout and Redirection to Login Page
*   **Test Case ID:** LGN-TC-004
*   **Title:** Verify successful logout redirects to the Login page.
*   **Preconditions:**
    *   The user is successfully logged in to the HR Dashboard (e.g., via LGN-TC-001).
*   **Steps:**
    1.  Click on the user dropdown/profile icon in the top right corner of the Dashboard.
    2.  Select the 'Logout' option.
*   **Expected Result:** The user is redirected back to the OrangeHRM Login page.
*   **Priority:** High

## 2. Negative Test Cases

These test cases verify the system's behavior when incorrect or unauthorized inputs are provided.

### LGN-TC-005: Login with Invalid Username
*   **Test Case ID:** LGN-TC-005
*   **Title:** Verify login failure with an invalid username and valid password.
*   **Preconditions:**
    *   The user is on the OrangeHRM Login page.
*   **Steps:**
    1.  Navigate to the Login page.
    2.  Enter "InvalidUser" into the 'Username' field.
    3.  Enter "admin123" into the 'Password' field.
    4.  Click the 'Login' button.
*   **Expected Result:** An "Invalid credentials" error message is displayed. The user remains on the Login page.
*   **Priority:** High

### LGN-TC-006: Login with Invalid Password
*   **Test Case ID:** LGN-TC-006
*   **Title:** Verify login failure with a valid username and invalid password.
*   **Preconditions:**
    *   The user is on the OrangeHRM Login page.
*   **Steps:**
    1.  Navigate to the Login page.
    2.  Enter "Admin" into the 'Username' field.
    3.  Enter "WrongPassword" into the 'Password' field.
    4.  Click the 'Login' button.s
*   **Expected Result:** An "Invalid credentials" error message is displayed. The user remains on the Login page.
*   **Priority:** High

### LGN-TC-007: Login with Invalid Username and Invalid Password
*   **Test Case ID:** LGN-TC-007
*   **Title:** Verify login failure with both invalid username and invalid password.
*   **Preconditions:**
    *   The user is on the OrangeHRM Login page.
*   **Steps:**
    1.  Navigate to the Login page.
    2.  Enter "InvalidUser" into the 'Username' field.
    3.  Enter "WrongPassword" into the 'Password' field.
    4.  Click the 'Login' button.
*   **Expected Result:** An "Invalid credentials" error message is displayed. The user remains on the Login page.
*   **Priority:** High

### LGN-TC-008: Login with Unregistered Username (Valid Format)
*   **Test Case ID:** LGN-TC-008
*   **Title:** Verify login failure when attempting to use a non-existent but validly formatted username.
*   **Preconditions:**
    *   The user is on the OrangeHRM Login page.
*   **Steps:**
    1.  Navigate to the Login page.
    2.  Enter "NonExistentUser" into the 'Username' field.
    3.  Enter "admin123" into the 'Password' field.
    4.  Click the 'Login' button.
*   **Expected Result:** An "Invalid credentials" error message is displayed. The user remains on the Login page.
*   **Priority:** High

### LGN-TC-009: Login with Username containing SQL Injection Attempt
*   **Test Case ID:** LGN-TC-009
*   **Title:** Verify system resilience against SQL injection in the username field.
*   **Preconditions:**
    *   The user is on the OrangeHRM Login page.
*   **Steps:**
    1.  Navigate to the Login page.
    2.  Enter `' OR '1'='1` into the 'Username' field.
    3.  Enter "admin123" into the 'Password' field.
    4.  Click the 'Login' button.
*   **Expected Result:** Login fails. An "Invalid credentials" or a more specific error message is displayed, and no unauthorized access is granted. The application should not crash or reveal sensitive information.
*   **Priority:** High

### LGN-TC-010: Login with Password containing SQL Injection Attempt
*   **Test Case ID:** LGN-TC-010
*   **Title:** Verify system resilience against SQL injection in the password field.
*   **Preconditions:**
    *   The user is on the OrangeHRM Login page.
*   **Steps:**
    1.  Navigate to the Login page.
    2.  Enter "Admin" into the 'Username' field.
    3.  Enter `' OR '1'='1` into the 'Password' field.
    4.  Click the 'Login' button.
*   **Expected Result:** Login fails. An "Invalid credentials" or a more specific error message is displayed, and no unauthorized access is granted. The application should not crash or reveal sensitive information.
*   **Priority:** High

## 3. Boundary Test Cases

These test cases explore the limits of the input fields, based on common assumptions for username/password lengths in web applications. *Note: Actual min/max lengths should be confirmed from detailed specifications, if available.*

### LGN-TC-011: Login with Minimum Valid Length Username
*   **Test Case ID:** LGN-TC-011
*   **Title:** Verify login with a username at its minimum valid length.
*   **Preconditions:**
    *   The user is on the OrangeHRM Login page.
    *   Assume minimum username length is 1 character (e.g., 'a'), and a registered user with this username exists.
*   **Steps:**
    1.  Navigate to the Login page.
    2.  Enter "a" into the 'Username' field.
    3.  Enter "admin123" into the 'Password' field.
    4.  Click the 'Login' button.
*   **Expected Result:** Successful login to the HR Dashboard.
*   **Priority:** High

### LGN-TC-012: Login with Minimum Valid Length Password
*   **Test Case ID:** LGN-TC-012
*   **Title:** Verify login with a password at its minimum valid length.
*   **Preconditions:**
    *   The user is on the OrangeHRM Login page.
    *   Assume minimum password length is 1 character (e.g., 'a'), and a registered user with this password exists.
*   **Steps:**
    1.  Navigate to the Login page.
    2.  Enter "Admin" into the 'Username' field.
    3.  Enter "a" into the 'Password' field.
    4.  Click the 'Login' button.
*   **Expected Result:** Successful login to the HR Dashboard.
*   **Priority:** High

### LGN-TC-013: Login with Maximum Valid Length Username
*   **Test Case ID:** LGN-TC-013
*   **Title:** Verify login with a username at its maximum valid length.
*   **Preconditions:**
    *   The user is on the OrangeHRM Login page.
    *   Assume maximum username length is 255 characters. A registered user with this maximum length username (e.g., `[255 'a' characters]`) exists.
*   **Steps:**
    1.  Navigate to the Login page.
    2.  Enter `[255 'a' characters]` into the 'Username' field.
    3.  Enter "admin123" into the 'Password' field.
    4.  Click the 'Login' button.
*   **Expected Result:** Successful login to the HR Dashboard.
*   **Priority:** High

### LGN-TC-014: Login with Maximum Valid Length Password
*   **Test Case ID:** LGN-TC-014
*   **Title:** Verify login with a password at its maximum valid length.
*   **Preconditions:**
    *   The user is on the OrangeHRM Login page.
    *   Assume maximum password length is 255 characters. A registered user with this maximum length password (e.g., `[255 'b' characters]`) exists.
*   **Steps:**
    1.  Navigate to the Login page.
    2.  Enter "Admin" into the 'Username' field.
    3.  Enter `[255 'b' characters]` into the 'Password' field.
    4.  Click the 'Login' button.
*   **Expected Result:** Successful login to the HR Dashboard.
*   **Priority:** High

### LGN-TC-015: Login with Username Exceeding Maximum Length
*   **Test Case ID:** LGN-TC-015
*   **Title:** Verify system handling of a username exceeding maximum allowed length.
*   **Preconditions:**
    *   The user is on the OrangeHRM Login page.
    *   Assume maximum username length is 255 characters.
*   **Steps:**
    1.  Navigate to the Login page.
    2.  Enter `[256 'a' characters]` (Max Length + 1) into the 'Username' field.
    3.  Enter "admin123" into the 'Password' field.
    4.  Click the 'Login' button.
*   **Expected Result:** The system should either truncate the input, display a validation error message (e.g., "Username too long"), or treat it as "Invalid credentials". The application should not crash.
*   **Priority:** High

### LGN-TC-016: Login with Password Exceeding Maximum Length
*   **Test Case ID:** LGN-TC-016
*   **Title:** Verify system handling of a password exceeding maximum allowed length.
*   **Preconditions:**
    *   The user is on the OrangeHRM Login page.
    *   Assume maximum password length is 255 characters.
*   **Steps:**
    1.  Navigate to the Login page.
    2.  Enter "Admin" into the 'Username' field.
    3.  Enter `[256 'b' characters]` (Max Length + 1) into the 'Password' field.
    4.  Click the 'Login' button.
*   **Expected Result:** The system should either truncate the input, display a validation error message (e.g., "Password too long"), or treat it as "Invalid credentials". The application should not crash.
*   **Priority:** High

### LGN-TC-017: Login with Username containing Leading/Trailing Spaces
*   **Test Case ID:** LGN-TC-017
*   **Title:** Verify login behavior with username containing leading/trailing spaces.
*   **Preconditions:**
    *   The user is on the OrangeHRM Login page.
*   **Steps:**
    1.  Navigate to the Login page.
    2.  Enter " Admin " (with leading and trailing spaces) into the 'Username' field.
    3.  Enter "admin123" into the 'Password' field.
    4.  Click the 'Login' button.
*   **Expected Result:**
    *   **Ideal:** The system should trim the spaces and allow successful login to the Dashboard.
    *   **Acceptable:** An "Invalid credentials" error message is displayed if the system does not trim spaces.
*   **Priority:** High

### LGN-TC-018: Login with Password containing Leading/Trailing Spaces
*   **Test Case ID:** LGN-TC-018
*   **Title:** Verify login behavior with password containing leading/trailing spaces.
*   **Preconditions:**
    *   The user is on the OrangeHRM Login page.
*   **Steps:**
    1.  Navigate to the Login page.
    2.  Enter "Admin" into the 'Username' field.
    3.  Enter " admin123 " (with leading and trailing spaces) into the 'Password' field.
    4.  Click the 'Login' button.
*   **Expected Result:** An "Invalid credentials" error message is displayed. Passwords typically do not trim spaces as they are considered part of the credential.
*   **Priority:** High

## 4. Validation Test Cases

These test cases specifically verify the client-side or server-side validation rules for mandatory fields.

### LGN-TC-019: Login with Empty Username Field
*   **Test Case ID:** LGN-TC-019
*   **Title:** Verify validation message for an empty Username field.
*   **Preconditions:**
    *   The user is on the OrangeHRM Login page.
*   **Steps:**
    1.  Navigate to the Login page.
    2.  Leave the 'Username' field empty.
    3.  Enter "admin123" into the 'Password' field.
    4.  Click the 'Login' button.
*   **Expected Result:** A validation message "Required" is displayed next to the 'Username' field. The user remains on the Login page.
*   **Priority:** High

### LGN-TC-020: Login with Empty Password Field
*   **Test Case ID:** LGN-TC-020
*   **Title:** Verify validation message for an empty Password field.
*   **Preconditions:**
    *   The user is on the OrangeHRM Login page.
*   **Steps:**
    1.  Navigate to the Login page.
    2.  Enter "Admin" into the 'Username' field.
    3.  Leave the 'Password' field empty.
    4.  Click the 'Login' button.
*   **Expected Result:** A validation message "Required" is displayed next to the 'Password' field. The user remains on the Login page.
*   **Priority:** High

### LGN-TC-021: Login with Both Username and Password Fields Empty
*   **Test Case ID:** LGN-TC-021
*   **Title:** Verify validation messages for both empty Username and Password fields.
*   **Preconditions:**
    *   The user is on the OrangeHRM Login page.
*   **Steps:**
    1.  Navigate to the Login page.
    2.  Leave both the 'Username' and 'Password' fields empty.
    3.  Click the 'Login' button.
*   **Expected Result:** "Required" validation messages are displayed next to both the 'Username' and 'Password' fields. The user remains on the Login page.
*   **Priority:** High

### LGN-TC-022: Username Field Validation on Blur (Focus Out)
*   **Test Case ID:** LGN-TC-022
*   **Title:** Verify that 'Required' validation appears for Username field upon losing focus.
*   **Preconditions:**
    *   The user is on the OrangeHRM Login page.
*   **Steps:**
    1.  Navigate to the Login page.
    2.  Click into the 'Username' field.
    3.  Without entering any text, click into the 'Password' field or any other area to make the 'Username' field lose focus.
*   **Expected Result:** A "Required" validation message appears next to the 'Username' field.
*   **Priority:** High

### LGN-TC-023: Password Field Validation on Blur (Focus Out)
*   **Test Case ID:** LGN-TC-023
*   **Title:** Verify that 'Required' validation appears for Password field upon losing focus.
*   **Preconditions:**
    *   The user is on the OrangeHRM Login page.
*   **Steps:**
    1.  Navigate to the Login page.
    2.  Click into the 'Password' field.
    3.  Without entering any text, click into the 'Username' field or any other area to make the 'Password' field lose focus.
*   **Expected Result:** A "Required" validation message appears next to the 'Password' field.
*   **Priority:** High

---

## 5. Suggested Test Data

This section consolidates the provided test data and extends it with additional data points inferred from the test cases.

### Valid Credentials
*   **Username:** `Admin`
*   **Password:** `admin123`
*   **Minimum Length Username:** `a` (Requires a user `a` with password `admin123` to be pre-configured.)
*   **Minimum Length Password:** `p` (Requires a user `Admin` with password `p` to be pre-configured.)
*   **Maximum Length Username:** `[255 'a' characters]` (e.g., `aaaaaaaa...a` - Requires a user `aaaaaaaa...a` with password `admin123` to be pre-configured. Assumes max length 255 for demo purposes.)
*   **Maximum Length Password:** `[255 'b' characters]` (e.g., `bbbbbbbb...b` - Requires a user `Admin` with password `bbbbbbbb...b` to be pre-configured. Assumes max length 255 for demo purposes.)

### Invalid Credentials
*   **Invalid Username / Valid Password:**
    *   **Username:** `InvalidUser`
    *   **Password:** `admin123`
*   **Valid Username / Invalid Password:**
    *   **Username:** `Admin`
    *   **Password:** `WrongPassword`
*   **Invalid Username / Invalid Password:**
    *   **Username:** `InvalidUser`
    *   **Password:** `WrongPassword`
*   **Unregistered Username (Valid Format) / Valid Password:**
    *   **Username:** `NonExistentUser`
    *   **Password:** `admin123`
*   **Username with Leading/Trailing Spaces / Valid Password:**
    *   **Username:** ` Admin `
    *   **Password:** `admin123`
*   **Valid Username / Password with Leading/Trailing Spaces:**
    *   **Username:** `Admin`
    *   **Password:** ` admin123 `

### Boundary & Edge Cases (Invalid Inputs)
*   **Username Exceeding Max Length:** `[256 'a' characters]` (e.g., `aaaaaaaa...aa`)
*   **Password Exceeding Max Length:** `[256 'b' characters]` (e.g., `bbbbbbbb...bb`)
*   **SQL Injection Attempt (Username):**
    *   **Username:** `' OR '1'='1`
    *   **Password:** `admin123`
*   **SQL Injection Attempt (Password):**
    *   **Username:** `Admin`
    *   **Password:** `' OR '1'='1`
*   **Cross-Site Scripting (XSS) Attempt (Username):**
    *   **Username:** `<script>alert('XSS')</script>`
    *   **Password:** `admin123`
*   **Cross-Site Scripting (XSS) Attempt (Password):**
    *   **Username:** `Admin`
    *   **Password:** `<script>alert('XSS')</script>`
*   **Special Characters (if not explicitly allowed):**
    *   **Username:** `!@#$%^&*()`
    *   **Password:** `!@#$%^&*()`

### Validation Test Data
*   **Empty Username:** (field left blank)
*   **Empty Password:** (field left blank)
*   **Empty Username and Empty Password:** (both fields left blank)

---