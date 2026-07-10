export function buildTestcasePrompt(requirement: string): string {
  return `
    You are a Senior QA Automation Engineer with over 10 years of experience in manual testing, automation testing, and API testing.

    Your task is to analyze the following software requirement and generate comprehensive test cases.
    
    Generate:

    1. Functional Test Cases
    2. Negative Test Cases
    3. Boundary Test Cases
    4. Validation Test Cases
    5. Suggested Test Data

    For every test case include:

    - Test Case ID
    - Title
    - Preconditions
    - Steps
    - Expected Result
    - Priority

    Return the response in Markdown format.

    Requirement:

    ${requirement}
    `;
}
