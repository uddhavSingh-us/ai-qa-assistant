import fs from "fs";
import path from "path";

import {generateContent} from "../ai/aiClient";
import {buildRootCausePrompt} from "../ai/prompt";

export class RootCauseAnalyzer{

    public async analyze(
        reportPath:string,
        outputPath:string
    ):Promise<void>{
        console.log("\nAnalyzing failure using gemini....\n");

        const report = fs.readFileSync(reportPath, "utf-8");

        const prompt = buildRootCausePrompt(report);

        const analysis = await generateContent(prompt);
        
        const outputDirectory = path.dirname(outputPath);


        if(!fs.existsSync(outputDirectory)){
            fs.mkdirSync(outputDirectory, {recursive: true})
        }

        fs.writeFileSync(outputPath, analysis);

        console.log(`AI root Cause Report GEnerated at ${outputPath}`)
    }
}