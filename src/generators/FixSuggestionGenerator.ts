import * as fs from "fs";
import { generateContent } from "../ai/aiClient";
import { buildFixSuggestionPrompt } from "../prompts/fixSuggestionPrompt";

export class FixSuggestionGenerator {

    public async generate(rootCauseAnalysis: string): Promise<string> {

        console.log("\n========== AI FIX SUGGESTIONS ==========\n");

        const prompt = buildFixSuggestionPrompt(rootCauseAnalysis);

        const suggestions = await generateContent(prompt);

        fs.writeFileSync(
            "./output/AI-FixSuggestions.md",
            suggestions
        );

        console.log("✅ AI Fix Suggestions Generated.");

        return suggestions;
    }

}