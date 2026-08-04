// import { readRequirement } from "../utils/fileReader";
// import { buildPrompt } from "../ai/prompt";
// import {generateContent} from "../ai/aiClient";
// import { saveOutput } from "../utils/fileWriter";


// export async function generateTestCases(inputPath:string, outputPath:string){
//     console.log("Reading requirements...........");

//     const requirement = await readRequirement(inputPath);

//     console.log('Building Prompt...........');

//     const prompt =  buildPrompt(requirement);

//     console.log("Generating AI prompt...........");

//     const result = await generateContent(prompt);

//     console.log("Saving output...........");

//     await saveOutput(outputPath, result);

//     console.log("Done!");

    


 
// }

import { IGenerator } from "../interfaces/IGenerator";
import {generateContent} from '../ai/aiClient';
import { buildTestcasePrompt } from "../prompts/testcasePrompt";

export class TestCaseGenerator implements IGenerator{

    async generate(requirement:string):Promise<string>{
        const prompt = buildTestcasePrompt(requirement);
        return await generateContent(prompt);
    }
}