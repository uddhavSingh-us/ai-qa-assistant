export function buildPlaywrightPrompt(testCases:string):string{
 return `
 You are a Senior SDET specializing in Playwright and TypeScript.

The application under test is OrangeHRM.

Convert the following approved test cases into production-ready Playwright automation.

Rules:

- Use @playwright/test
- Use TypeScript
- Generate one test() per test case
- Use meaningful test names
- Use Playwright expect assertions
- Prefer getByRole() and getByLabel() locators
- Avoid XPath unless necessary
- Do not generate Page Object classes
- Do not explain the code
- Do not return Markdown
- Return only valid TypeScript code that compiles

Approved Test Cases:

${testCases}
 `;
}