import { IGenerator } from "../interfaces/IGenerator";
import {generateContent} from '../ai/aiClient';
import {buildAPIPrompt} from '../prompts/regenerateCodePrompt';


class APITestsGenerator implements IGenerator{
    async generate(input:string):Promise<string>{
    const prompt = buildAPIPrompt(input);
    return await generateContent(prompt);

    }
}