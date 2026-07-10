// import { readRequirement } from "./utils/fileReader";
// import { buildPrompt } from "./ai/prompt";
// import {generateContent } from "./ai/aiClient"

// async function main(){
//     const requirement = await readRequirement('./requirements/login.md');

//     /*
//         NOTE:==========================================================
//         Node.js does NOT resolve ./requirements/login.md relative to index.ts.
//          It resolves it relative to the Current Working Directory (CWD).
 
//     */

//     // console.log(requirement);
//     const prompt = buildPrompt(requirement);
//     console.log(prompt);

//     //========== OR ======================
//     // console.log(buildPrompt(requirement));

//     const result = await generateContent(prompt);

//     console.log(result);
// };


// main();


// import { generateTestCases } from "./generators/testCaseGenerator";

// async function main(){
//     await generateTestCases(
//         './requirements/login.md',
//         './output/login-testcases.md'
//     );
// };

// main();


import { RequirementProcessor } from "./processors/requirementProcessors";
import {TestCaseGenerator} from "./generators/testCaseGenerator";
import { PlaywrightGenerator } from "./generators/playwrightGenerator";

async function main(){
    const processor = new RequirementProcessor();

    let mode = "playwright";

    if(mode === "testcase"){
        await processor.process(
        "./requirements/login.md",

        "./output/testcases/login-testcases.md",

        new TestCaseGenerator()
    )
    };
    if(mode === "playwright"){
        await processor.process(
            './output/testcases/login-testcases.md',
            './tests/login.spec.ts',
            new PlaywrightGenerator()
        )
    }
    
};

main();