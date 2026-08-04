import { FailureCollector } from "./analyzers/FailureCollector";
import { FailureClassifier } from "./analyzers/FailureClassifier";

import { AIReportGenerator } from "./report/AIReportGenerator";
import { RootCauseAnalyzer } from "./report/RootCauseAnalyzer";

import { FixSuggestionGenerator } from "./report/FixSuggestionGenerator";

async function main() {
  const collector = new FailureCollector();
  const classifier = new FailureClassifier();

  // const failures = collector.collect("output/playwright-report.json");

  // console.log("Failures collected:", failures.length);
  // console.log(failures);

  // const classifiedFailure = classifier.classify(failures);

  const executionResult = collector.collect("output/playwright-report.json");

  console.log("Total Tests:", executionResult.totalTests);
  console.log("Failures collected:", executionResult.failures.length);

  const classifiedFailure = classifier.classify(executionResult.failures);

  console.log(classifiedFailure);

  //======================for  AIReportGenerator====================================

  const generator = new AIReportGenerator();

  generator.generate(classifiedFailure, "reports/AI-Test-Report.md");

  const rootCauseAnalyzer = new RootCauseAnalyzer();

  await rootCauseAnalyzer.analyze(
    "reports/AI-Test-Report.md",
    "reports/AI-RootCause.md",
  );

  const fixSuggestionGenerator = new FixSuggestionGenerator();

  await fixSuggestionGenerator.generate(
    "reports/AI-RootCause.md",
    "reports/AI-FixSuggestions.md",
  );
}

main().catch(console.error);
