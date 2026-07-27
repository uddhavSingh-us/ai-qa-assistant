=========================================
        AI TEST EXECUTION REPORT
=========================================


                Execution Summary
                -----------------
                Total Failures : 18

                Failure Distribution
--------------------
Timeout Failure : 13
Locator Failure : 5

=========================================
Failure #1

Test Name      : LGN-TC-001: Verify successful login with valid username and password
Category       : Timeout Failure
Confidence     : 0.9
Probable Cause : execution exeeded the configured timeout.
Failed Action  : 
Locator        : 
Duration       : 30089 ms
Location       : :0

=========================================
Failure #2

Test Name      : LGN-TC-002: Verify that characters entered in the Password field are masked
Category       : Timeout Failure
Confidence     : 0.9
Probable Cause : execution exeeded the configured timeout.
Failed Action  : 
Locator        : 
Duration       : 30142 ms
Location       : :0

=========================================
Failure #3

Test Name      : LGN-TC-003: Verify that pressing the Enter key submits the login form
Category       : Timeout Failure
Confidence     : 0.9
Probable Cause : execution exeeded the configured timeout.
Failed Action  : 
Locator        : 
Duration       : 30140 ms
Location       : :0

=========================================
Failure #4

Test Name      : LGN-TC-004: Verify successful logout redirects to the Login page
Category       : Timeout Failure
Confidence     : 0.9
Probable Cause : execution exeeded the configured timeout.
Failed Action  : 
Locator        : 
Duration       : 30091 ms
Location       : :0

=========================================
Failure #5

Test Name      : LGN-TC-005: Verify login failure with an invalid username and valid password
Category       : Timeout Failure
Confidence     : 0.9
Probable Cause : execution exeeded the configured timeout.
Failed Action  : 
Locator        : 
Duration       : 30132 ms
Location       : :0

=========================================
Failure #6

Test Name      : LGN-TC-006: Verify login failure with a valid username and invalid password
Category       : Timeout Failure
Confidence     : 0.9
Probable Cause : execution exeeded the configured timeout.
Failed Action  : 
Locator        : 
Duration       : 31168 ms
Location       : :0

=========================================
Failure #7

Test Name      : LGN-TC-008: Verify login failure when attempting to use a non-existent but validly formatted username
Category       : Timeout Failure
Confidence     : 0.9
Probable Cause : execution exeeded the configured timeout.
Failed Action  : 
Locator        : 
Duration       : 31846 ms
Location       : :0

=========================================
Failure #8

Test Name      : LGN-TC-011: Verify login with a username at its minimum valid length
Category       : Timeout Failure
Confidence     : 0.9
Probable Cause : execution exeeded the configured timeout.
Failed Action  : 
Locator        : 
Duration       : 30045 ms
Location       : :0

=========================================
Failure #9

Test Name      : LGN-TC-012: Verify login with a password at its minimum valid length
Category       : Timeout Failure
Confidence     : 0.9
Probable Cause : execution exeeded the configured timeout.
Failed Action  : 
Locator        : 
Duration       : 30037 ms
Location       : :0

=========================================
Failure #10

Test Name      : LGN-TC-013: Verify login with a username at its maximum valid length
Category       : Timeout Failure
Confidence     : 0.9
Probable Cause : execution exeeded the configured timeout.
Failed Action  : 
Locator        : 
Duration       : 30057 ms
Location       : :0

=========================================
Failure #11

Test Name      : LGN-TC-014: Verify login with a password at its maximum valid length
Category       : Timeout Failure
Confidence     : 0.9
Probable Cause : execution exeeded the configured timeout.
Failed Action  : 
Locator        : 
Duration       : 30095 ms
Location       : :0

=========================================
Failure #12

Test Name      : LGN-TC-015: Verify system handling of a username exceeding maximum allowed length
Category       : Locator Failure
Confidence     : 0.98
Probable Cause : Element locator could not be found.
Failed Action  : expect(
Locator        : getByText('Invalid credentials')
Duration       : 20200 ms
Location       : C:\Users\Uddhav\Desktop\AI-powerd testing\tests\login.spec.ts:166

=========================================
Failure #13

Test Name      : LGN-TC-017: Verify login behavior with username containing leading/trailing spaces
Category       : Timeout Failure
Confidence     : 0.9
Probable Cause : execution exeeded the configured timeout.
Failed Action  : 
Locator        : 
Duration       : 30099 ms
Location       : :0

=========================================
Failure #14

Test Name      : LGN-TC-019: Verify validation message for an empty Username field
Category       : Locator Failure
Confidence     : 0.98
Probable Cause : Element locator could not be found.
Failed Action  : expect(
Locator        : locator('.oxd-input-group:nth-child(2) > .oxd-text').filter({ hasText: 'Required' })
Duration       : 24483 ms
Location       : C:\Users\Uddhav\Desktop\AI-powerd testing\tests\login.spec.ts:215

=========================================
Failure #15

Test Name      : LGN-TC-020: Verify validation message for an empty Password field
Category       : Locator Failure
Confidence     : 0.98
Probable Cause : Element locator could not be found.
Failed Action  : expect(
Locator        : locator('.oxd-input-group:nth-child(3) > .oxd-text').filter({ hasText: 'Required' })
Duration       : 27703 ms
Location       : C:\Users\Uddhav\Desktop\AI-powerd testing\tests\login.spec.ts:225

=========================================
Failure #16

Test Name      : LGN-TC-021: Verify validation messages for both empty Username and Password fields
Category       : Locator Failure
Confidence     : 0.98
Probable Cause : Element locator could not be found.
Failed Action  : expect(
Locator        : locator('.oxd-input-group:nth-child(2) > .oxd-text').filter({ hasText: 'Required' })
Duration       : 25801 ms
Location       : C:\Users\Uddhav\Desktop\AI-powerd testing\tests\login.spec.ts:234

=========================================
Failure #17

Test Name      : LGN-TC-022: Verify that "Required" validation appears for Username field upon losing focus
Category       : Locator Failure
Confidence     : 0.98
Probable Cause : Element locator could not be found.
Failed Action  : expect(
Locator        : locator('.oxd-input-group:nth-child(2) > .oxd-text').filter({ hasText: 'Required' })
Duration       : 25664 ms
Location       : C:\Users\Uddhav\Desktop\AI-powerd testing\tests\login.spec.ts:245

=========================================
Failure #18

Test Name      : LGN-TC-023: Verify that "Required" validation appears for Password field upon losing focus
Category       : Timeout Failure
Confidence     : 0.9
Probable Cause : execution exeeded the configured timeout.
Failed Action  : 
Locator        : 
Duration       : 30117 ms
Location       : :0

