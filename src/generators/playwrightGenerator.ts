import { IGenerator } from "../interfaces/IGenerator";
import {generateContent} from "../ai/aiClient";
import { buildPlaywrightPrompt } from "../prompts/playwrightPrompt";

export class PlaywrightGenerator implements IGenerator{



    async generate(input: string): Promise<string> {

        const testCases = input;
        const prompt =  buildPlaywrightPrompt(testCases);
        return await generateContent(prompt);
    }

}