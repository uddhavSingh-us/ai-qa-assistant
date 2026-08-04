import fs from 'fs';
import path from 'path';

import {generateContent} from '../ai/aiClient';
import {buildFixSuggestionPrompt} from '../ai/prompt';

export class FixSuggestionGenerator {

    public async generate(
        rootCausePath: string,
        outputPath: string
    ): Promise<void> {

        console.log("\nGenerating AI Fix Suggestions...\n");

        const rootCauseReport = fs.readFileSync(rootCausePath, "utf-8");

        const prompt = buildFixSuggestionPrompt(rootCauseReport);

        const suggestions = await generateContent(prompt);

        const outputDir = path.dirname(outputPath);

        if (!fs.existsSync(outputDir)) {
            fs.mkdirSync(outputDir, { recursive: true });
        }

        fs.writeFileSync(outputPath, suggestions);

        console.log(`✅ AI Fix Suggestions saved to ${outputPath}`);
    }
}