import { IGenerator } from "./IGenerator";
import {generateContent} from '../ai/aiClient';
import {buildAPIPrompt} from '../prompts/APIPromt';


class APITestsGenerator implements IGenerator{
    async generate(input:string):Promise<string>{
    const prompt = buildAPIPrompt(input);
    return await generateContent(prompt);

    }
}