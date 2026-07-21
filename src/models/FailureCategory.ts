// Using an enum avoids hardcoded strings throughout the project.

export enum FailureCategory {
    LOCATION="Locator Failure",
    TIMEOUT="Timeout Failure", 
    ASSERTION="Assertion Failure",
    NAVIGATION="Navigation Failure",
    AUTHENTICATION="Authentication Failure",
    NETWORK="Network Failure",
    UNKNOWN="Unknown Failure"

}