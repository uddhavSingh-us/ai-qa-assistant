import * as fs from "fs";
import { generateContent } from "../ai/aiClient";
import { buildRootCausePrompt } from "../prompts/rootCausePrompt";
import { ExecutionReport } from "../models/ExecutionReport";

export class RootCauseAnalyzer {

    public async analyze(report: ExecutionReport): Promise<string> {

        console.log("\n========== AI ROOT CAUSE ANALYSIS ==========\n");

        const prompt = buildRootCausePrompt(
            JSON.stringify(report, null, 2)
        );

        const analysis = await generateContent(prompt);

        fs.writeFileSync(
            "./output/AI-RootCause.md",
            analysis
        );

        console.log("✅ AI Root Cause Analysis Generated.");

        return analysis;
    }

}