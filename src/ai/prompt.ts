// export function buildPrompt(requirement: string): string {
//   return `
//     You are a Senior QA Automation Engineer with over 10 years of experience in manual testing, automation testing, and API testing.

//     Your task is to analyze the following software requirement and generate comprehensive test cases.
    
//     Generate:

//     1. Functional Test Cases
//     2. Negative Test Cases
//     3. Boundary Test Cases
//     4. Validation Test Cases
//     5. Suggested Test Data

//     For every test case include:

//     - Test Case ID
//     - Title
//     - Preconditions
//     - Steps
//     - Expected Result
//     - Priority

//     Return the response in Markdown format.

//     Requirement:

//     ${requirement}
//     `;
// }

// src/ai/prompt.ts

const SYSTEM_PROMPT = `
You are a Principal Software Development Engineer in Test (SDET)
with 15+ years of experience in test automation, Playwright,
TypeScript, API testing, test architecture and quality engineering.

Always provide technically accurate, production-ready responses.

Return Markdown unless explicitly instructed otherwise.
`;

const OUTPUT_RULES = `
General Rules:

- Be concise and technically correct.
- Do not hallucinate missing information.
- If information is unavailable, clearly mention it.
- Use markdown headings and bullet points.
- Prefer Playwright best practices.
`;


export function buildTestCasePrompt(requirements:string):string{
  return `
    ${SYSTEM_PROMPT}

    You are generating software test cases.

    Generate:

    - Positive scenarios
    - Negative scenarios
    - Boundary conditions
    - Validation scenarios

    ${OUTPUT_RULES}

    Requirements

    ${requirements}
  `;
};

export function buildPlaywrightPrompt(testCases:string):string{
  return `
    ${SYSTEM_PROMPT}

    Generate Playwright TypeScript tests.

    Requirements:

    - Use Playwright Test
    - Follow Page Object Model
    - Use readable locators
    - Avoid hardcoded waits
    - Use assertions appropriately

    ${OUTPUT_RULES}

    Test Cases

    ${testCases}
  `;
};



export function buildRootCausePrompt(report:string):string{
  return `
    ${SYSTEM_PROMPT}

    You are a Principal Software Development Engineer in Test (SDET) with expertise in Playwright, TypeScript, web automation, and debugging flaky tests.

    Analyze the following Playwright execution report.

    For every failed test provide:

    ## Test Name

    ## Failure Category

    ## Root Cause

    ## Technical Explanation

    ## Why the failure occurred

    ## Confidence (0-100%)

    ${OUTPUT_RULES}

    Execution Report

    ${report}
  `;
};



export function buildFixSuggestionPrompt(report: string): string {
  return `
    ${SYSTEM_PROMPT}

    You are a Senior Playwright Automation Architect.

    Based on the following Root Cause Analysis Report, provide practical fixes for every failed test.

    For each failure provide:

    ## Test Name

    ## Root Cause Summary

    ## Recommended Fix

    ## Better Locator (if applicable)

    ## Better Wait Strategy (if applicable)

    ## Better Assertion (if applicable)

    ## Sample Playwright Code

    ## Playwright Best Practice

    ## Confidence (0-100%)

    ${OUTPUT_RULES}

    Root Cause Analysis Report

    ${report}
  `;
}


//========================= Future Implements =================
/*
export function buildLocatorHealingPrompt(dom: string): string {
    return `
${SYSTEM_PROMPT}

Suggest robust Playwright locators.

${OUTPUT_RULES}

DOM

${dom}
`;
}

export function buildRequirementSummaryPrompt(requirements: string): string {
    return `
${SYSTEM_PROMPT}

Summarize the following software requirements.

${OUTPUT_RULES}

Requirements

${requirements}
`;
}

*/