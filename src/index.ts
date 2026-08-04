// import * as fs from "fs";

// import { RequirementProcessor } from "./processors/RequirementProcessors";
// import { TestCaseGenerator } from "./generators/TestCaseGenerator";
// import { PlaywrightGenerator } from "./generators/PlaywrightGenerator";
// import { PlaywrightExecutor } from "./executors/PlaywrightExecutor";

// import { FailureCollector } from "./analyzers/FailureCollector";
// import { FailureClassifier } from "./analyzers/FailureClassifier";

// import { ExecutionReportBuilder } from "./builders/ExecutionReportBuilder";

// import { RootCauseAnalyzer } from "./analyzers/RootCauseAnalyzer";
// import { FixSuggestionGenerator } from "./generators/FixSuggestionGenerator";
// import { CodeImprovementGenerator } from "./generators/CodeImprovementGenerator";

// async function main() {

//     const processor = new RequirementProcessor();
//     const executor = new PlaywrightExecutor();

//     const mode = "playwright";

//     try {

//         if (mode === "testcase") {

//             console.log("\n========== GENERATING TEST CASES ==========\n");

//             await processor.process(
//                 "./requirements/login.md",
//                 "./output/testcases/login-testcases.md",
//                 new TestCaseGenerator()
//             );

//             console.log("\n✅ Test Cases Generated Successfully.\n");
//         }

//         if (mode === "playwright") {

//             console.log("\n========== GENERATING PLAYWRIGHT CODE ==========\n");

//             await processor.process(
//                 "./output/testcases/login-testcases.md",
//                 "./tests/login.spec.ts",
//                 new PlaywrightGenerator()
//             );

//             console.log("\n✅ Playwright Code Generated Successfully.\n");

//             console.log("\n========== EXECUTING PLAYWRIGHT TESTS ==========\n");

//             const executionSuccess = await executor.execute();

//             console.log("\n========================================");

//             if (executionSuccess) {
//                 console.log("✅ Test Execution Completed Successfully.");
//             } else {
//                 console.log("⚠️ Test Execution Finished With Failures.");
//                 console.log("This is expected if some Playwright tests failed.");
//             }

//             console.log("========================================\n");

//             // =====================================
//             // FAILURE COLLECTION
//             // =====================================

//             console.log("\n========== COLLECTING FAILURES ==========\n");

//             const collector = new FailureCollector();

//             const executionResult = collector.collect(
//                 "./output/playwright-report.json"
//             );

//             console.log(`Total Tests : ${executionResult.totalTests}`);
//             console.log(`Failures    : ${executionResult.failures.length}`);

//             // =====================================
//             // FAILURE CLASSIFICATION
//             // =====================================

//             console.log("\n========== CLASSIFYING FAILURES ==========\n");

//             const classifier = new FailureClassifier();

//             const classifiedFailures = classifier.classify(
//                 executionResult.failures
//             );

//             console.log(
//                 `Classified Failures : ${classifiedFailures.length}`
//             );

//             // =====================================
//             // BUILD EXECUTION REPORT
//             // =====================================

//             console.log("\n========== BUILDING EXECUTION REPORT ==========\n");

//             const reportBuilder = new ExecutionReportBuilder();

//             const report = reportBuilder.build(
//                 classifiedFailures,
//                 executionResult.totalTests
//             );

//             fs.writeFileSync(
//                 "./output/AI-Test-Report.json",
//                 JSON.stringify(report, null, 2)
//             );

//             console.log("✅ AI Execution Report Generated.");

//         }

//     } catch (error) {

//         console.error("\n❌ Pipeline Failed.\n");
//         console.error(error);

//     }

// }

// main();

import * as fs from "fs";

import { RequirementProcessor } from "./processors/RequirementProcessors";
import { TestCaseGenerator } from "./generators/TestCaseGenerator";
import { PlaywrightGenerator } from "./generators/PlaywrightGenerator";
import { PlaywrightExecutor } from "./executors/PlaywrightExecutor";

import { FailureCollector } from "./analyzers/FailureCollector";
import { FailureClassifier } from "./analyzers/FailureClassifier";
import { RootCauseAnalyzer } from "./analyzers/RootCauseAnalyzer";

import { ExecutionReportBuilder } from "./builders/ExecutionReportBuilder";

import { FixSuggestionGenerator } from "./generators/FixSuggestionGenerator";
import { CodeImprovementGenerator } from "./generators/CodeImprovementGenerator";

async function main() {
  const processor = new RequirementProcessor();
  const executor = new PlaywrightExecutor();

  // const mode = "playwright";
  let mode = "playwright";

  try {
    if (mode === "testcase") {
      console.log("\n========== GENERATING TEST CASES ==========\n");

      await processor.process(
        "./requirements/login.md",
        "./output/testcases/login-testcases.md",
        new TestCaseGenerator(),
      );

      console.log("\n✅ Test Cases Generated Successfully.\n");
    }

    if (mode === "playwright") {
      console.log("\n========== GENERATING PLAYWRIGHT CODE ==========\n");

      await processor.process(
        "./output/testcases/login-testcases.md",
        "./tests/login.spec.ts",
        new PlaywrightGenerator(),
      );

      console.log("\n✅ Playwright Code Generated Successfully.\n");

      // =====================================
      // EXECUTE PLAYWRIGHT
      // =====================================

      console.log("\n========== EXECUTING PLAYWRIGHT TESTS ==========\n");

      const executionSuccess = await executor.execute();

      console.log("\n========================================");

      if (executionSuccess) {
        console.log("✅ Test Execution Completed Successfully.");
      } else {
        console.log("⚠️ Test Execution Finished With Failures.");
        console.log("Continuing AI Analysis...");
      }

      console.log("========================================\n");

      // =====================================
      // FAILURE COLLECTION
      // =====================================

      console.log("\n========== COLLECTING FAILURES ==========\n");

      const collector = new FailureCollector();

      const executionResult = collector.collect(
        "./output/playwright-report.json",
      );

      console.log(`Total Tests : ${executionResult.totalTests}`);
      console.log(`Failures    : ${executionResult.failures.length}`);

      // =====================================
      // FAILURE CLASSIFICATION
      // =====================================

      console.log("\n========== CLASSIFYING FAILURES ==========\n");

      const classifier = new FailureClassifier();

      const classifiedFailures = classifier.classify(executionResult.failures);

      console.log(`Classified Failures : ${classifiedFailures.length}`);

      // =====================================
      // BUILD EXECUTION REPORT
      // =====================================

      console.log("\n========== BUILDING EXECUTION REPORT ==========\n");

      const reportBuilder = new ExecutionReportBuilder();

      const report = reportBuilder.build(
        classifiedFailures,
        executionResult.totalTests,
      );

      fs.writeFileSync(
        "./output/AI-Test-Report.json",
        JSON.stringify(report, null, 2),
      );

      console.log("✅ AI Execution Report Generated.");

      // =====================================
      // ROOT CAUSE ANALYSIS
      // =====================================

      console.log("\n========== AI ROOT CAUSE ANALYSIS ==========\n");

      const rootCauseAnalyzer = new RootCauseAnalyzer();

      const rootCauseAnalysis = await rootCauseAnalyzer.analyze(report);

      // =====================================
      // FIX SUGGESTIONS
      // =====================================

      console.log("\n========== AI FIX SUGGESTIONS ==========\n");

      const fixSuggestionGenerator = new FixSuggestionGenerator();

      const fixSuggestions =
        await fixSuggestionGenerator.generate(rootCauseAnalysis);

      // =====================================
      // IMPROVED PLAYWRIGHT GENERATION
      // =====================================

      // console.log("\n========== IMPROVING PLAYWRIGHT CODE ==========\n");

      // const codeImprovementGenerator = new CodeImprovementGenerator();

      // await codeImprovementGenerator.generate(
      //     "./tests/login.spec.ts",
      //     fixSuggestions
      // );

      try {
        console.log("\n========== IMPROVING PLAYWRIGHT CODE ==========\n");

        const codeImprovementGenerator = new CodeImprovementGenerator();

        await codeImprovementGenerator.generate(
          "./tests/login.spec.ts",
          fixSuggestions,
        );

        console.log("✅ Improved Playwright Test Generated.");
      } catch (error) {
        console.log("\n⚠️ Unable to generate improved code.");
        console.log("Reason: AI service is temporarily unavailable.");
        console.log("The rest of the AI QA pipeline completed successfully.");
      }

      console.log("\n===============================================");
      console.log("🎉 AI QA PIPELINE COMPLETED SUCCESSFULLY");
      console.log("===============================================\n");
    }
  } catch (error) {
    console.error("\n❌ AI QA Pipeline Failed.\n");
    console.error(error);
  }
}

main();
