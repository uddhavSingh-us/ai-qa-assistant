# Feature: Login

## User Story

As an HR Administrator,
I want to log in to the OrangeHRM application,
So that I can securely access the HR dashboard.

---

## Business Rules

- Only registered users can log in.
- Username and Password are mandatory.
- Password must be masked.
- Login should redirect to the Dashboard.
- Invalid credentials should display an error message.
- Users should be able to log out successfully.

---

## Acceptance Criteria

### AC-001
Given the user enters a valid username and password,
When the Login button is clicked,
Then the Dashboard should be displayed.

### AC-002
Given the user enters an invalid username,
When the Login button is clicked,
Then an "Invalid credentials" message should be displayed.

### AC-003
Given the user enters an invalid password,
When the Login button is clicked,
Then an "Invalid credentials" message should be displayed.

### AC-004
Given the Username field is empty,
When the Login button is clicked,
Then a validation message "Required" should appear.

### AC-005
Given the Password field is empty,
When the Login button is clicked,
Then a validation message "Required" should appear.

### AC-006
The Password field should always display masked characters.

### AC-007
Pressing the Enter key should submit the login form.

### AC-008
After a successful logout,
The Login page should be displayed.

---

## Test Data

### Valid Credentials

Username: Admin
Password: admin123

### Invalid Credentials

Username: InvalidUser
Password: admin123

Username: Admin
Password: WrongPassword

Username: InvalidUser
Password: WrongPassword

Empty Username

Empty Password

Empty Username and Password

---

## Priority

High