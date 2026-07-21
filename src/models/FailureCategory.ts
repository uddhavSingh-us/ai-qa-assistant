// Using an enum avoids hardcoded strings throughout the project.

export enum FailureCategory {
    LOCATOR="Locator Failure",
    TIMEOUT="Timeout Failure", 
    ASSERTION="Assertion Failure",
    NAVIGATION="Navigation Failure",
    AUTHENTICATION="Authentication Failure",
    NETWORK="Network Failure",
    DATA="Test Data Failure",
    UNKNOWN="Unknown Failure"

}