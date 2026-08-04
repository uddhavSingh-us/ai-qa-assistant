import * as fs from "fs";
import { generateContent } from "../ai/aiClient";

export class CodeImprovementGenerator {

    public async generate(
        originalTestPath: string,
        fixSuggestions: string
    ): Promise<string> {

        console.log("\n========== GENERATING IMPROVED PLAYWRIGHT CODE ==========\n");

        const originalCode = fs.readFileSync(
            originalTestPath,
            "utf-8"
        );

        const prompt = `
You are a Senior Playwright Automation Architect.

Below is an existing Playwright test.

Your task is to improve it using the provided AI fix suggestions.

Requirements:

- Fix all identified issues.
- Improve locator strategy.
- Improve wait strategy.
- Improve assertions.
- Do not remove any test scenarios.
- Return ONLY valid Playwright TypeScript code.
- Do not wrap the response in markdown.

=========================
ORIGINAL PLAYWRIGHT CODE
=========================

${originalCode}

=========================
AI FIX SUGGESTIONS
=========================

${fixSuggestions}
`;

        const improvedCode = await generateContent(prompt);

        const outputPath = "./tests/improved-login.spec.ts";

        fs.writeFileSync(
            outputPath,
            improvedCode
        );

        console.log("✅ Improved Playwright Test Generated.");
        console.log(`Saved To : ${outputPath}`);

        return improvedCode;
    }
}