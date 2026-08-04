// import { RequirementProcessor } from "./processors/RequirementProcessors";
// import {TestCaseGenerator} from "./generators/TestCaseGenerator";
// import { PlaywrightGenerator } from "./generators/PlaywrightGenerator";

// import { ExecutionReportBuilder } from "./builders/ExecutionReportBuilder";

// async function main(){
//     const processor = new RequirementProcessor();

//     let mode = "playwright";

//     if(mode === "testcase"){
//         await processor.process(
//         "./requirements/login.md",

//         "./output/testcases/login-testcases.md",

//         new TestCaseGenerator()
//     )
//     };
//     if(mode === "playwright"){
//         await processor.process(
//             './output/testcases/login-testcases.md',
//             './tests/login.spec.ts',
//             new PlaywrightGenerator()
//         )
//     }
    
// };

// main();