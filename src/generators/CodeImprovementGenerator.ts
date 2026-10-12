// import * as fs from "fs";
// import { generateContent } from "../ai/aiClient";

// export class CodeImprovementGenerator {

//     public async generate(
//         originalTestPath: string,
//         fixSuggestions: string
//     ): Promise<string> {

//         console.log("\n========== GENERATING IMPROVED PLAYWRIGHT CODE ==========\n");

//         const originalCode = fs.readFileSync(
//             originalTestPath,
//             "utf-8"
//         );

//         const prompt = `
// You are a Senior Playwright Automation Architect.

// Below is an existing Playwright test.

// Your task is to improve it using the provided AI fix suggestions.

// Requirements:

// - Fix all identified issues.
// - Improve locator strategy.
// - Improve wait strategy.
// - Improve assertions.
// - Do not remove any test scenarios.
// - Return ONLY valid Playwright TypeScript code.
// - Do not wrap the response in markdown.

// =========================
// ORIGINAL PLAYWRIGHT CODE
// =========================

// ${originalCode}

// =========================
// AI FIX SUGGESTIONS
// =========================

// ${fixSuggestions}
// `;

//         const improvedCode = await generateContent(prompt);

//         const outputPath = "./tests/improved-login.spec.ts";

//         fs.writeFileSync(
//             outputPath,
//             improvedCode
//         );

//         console.log("✅ Improved Playwright Test Generated.");
//         console.log(`Saved To : ${outputPath}`);

//         return improvedCode;
//     }
// }


import * as fs from "fs";
import { generateContent } from "../ai/aiClient";

export class CodeImprovementGenerator {

    public async generate(
        originalTestPath: string,
        fixSuggestions: string
    ): Promise<string> {

        console.log(
            "\n========== GENERATING IMPROVED PLAYWRIGHT CODE ==========\n"
        );

        const originalCode = fs.readFileSync(
            originalTestPath,
            "utf-8"
        );

        /*
         * Read the actual execution report and AI root-cause analysis.
         * This gives Gemini evidence about what actually failed instead
         * of asking it to blindly modify the test.
         */

        let executionReport = "";
        let rootCauseAnalysis = "";

        const reportPath = "./output/AI-Test-Report.json";
        const rootCausePath = "./output/AI-RootCause.md";

        if (fs.existsSync(reportPath)) {
            executionReport = fs.readFileSync(
                reportPath,
                "utf-8"
            );
        }

        if (fs.existsSync(rootCausePath)) {
            rootCauseAnalysis = fs.readFileSync(
                rootCausePath,
                "utf-8"
            );
        }

        const prompt = `
You are a Senior Playwright Automation Architect with extensive
experience building reliable TypeScript automation frameworks.

Your task is to improve an existing Playwright test based ONLY on
the actual failure evidence, root cause analysis, and fix suggestions
provided below.

IMPORTANT RULES:

1. Do NOT rewrite the entire test unnecessarily.

2. Do NOT remove any existing test scenarios.

3. Do NOT change the application URL unless the failure evidence
   explicitly proves that the URL is incorrect.

4. Do NOT invent locators.

5. Do NOT invent page elements.

6. Do NOT invent expected application behavior.

7. Preserve existing working locators unless the failure evidence
   demonstrates that they are incorrect.

8. Only change a locator when there is evidence that the current
   locator is causing the failure.

9. Prefer stable Playwright locators:
   - getByRole()
   - getByLabel()
   - getByPlaceholder()
   - getByTestId()
   - locator()

10. Do NOT add arbitrary waits such as:
    page.waitForTimeout()

11. Prefer Playwright auto-waiting and web-first assertions.

12. Do not add assertions merely because they look useful.
    Every new assertion must be related to an identified failure.

13. Do not change test data unless the failure evidence requires it.

14. Do not change authentication credentials unless the failure
    evidence explicitly indicates an authentication problem.

15. Preserve the existing Page Object Model structure.

16. Fix only the problems identified in the failure evidence.

17. If there is insufficient evidence to safely change something,
    KEEP THE ORIGINAL CODE.

18. The improved test must remain executable Playwright TypeScript.

19. Return ONLY valid TypeScript code.

20. Do NOT return markdown fences.

==================================================
ORIGINAL PLAYWRIGHT CODE
==================================================

${originalCode}

==================================================
ACTUAL EXECUTION REPORT
==================================================

${executionReport}

==================================================
AI ROOT CAUSE ANALYSIS
==================================================

${rootCauseAnalysis}

==================================================
AI FIX SUGGESTIONS
==================================================

${fixSuggestions}

==================================================
FINAL INSTRUCTION
==================================================

Create a conservative improved version of the original Playwright
test.

The goal is NOT to make the code look different.

The goal is to make the smallest evidence-based changes necessary
to address the actual failures.

If the evidence does not justify a change, preserve the original
implementation.

Return ONLY the complete Playwright TypeScript code.
`;

        const improvedCode = await generateContent(prompt);

        /*
         * Gemini may occasionally return markdown fences even when
         * instructed not to. Remove them before saving the file.
         */

        const cleanedCode = improvedCode
            .replace(/^```typescript\s*/i, "")
            .replace(/^```ts\s*/i, "")
            .replace(/^```\s*/i, "")
            .replace(/\s*```$/i, "")
            .trim();

        const outputPath = "./tests/improved-login.spec.ts";

        fs.writeFileSync(
            outputPath,
            cleanedCode
        );

        console.log(
            "✅ Improved Playwright Test Generated."
        );

        console.log(
            `Saved To : ${outputPath}`
        );

        return cleanedCode;
    }
}
