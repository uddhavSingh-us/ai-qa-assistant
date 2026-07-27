import { FailureCollector } from "./analyzers/FailureCollector";
import { FailureClassifier } from "./analyzers/FailureClassifier";

import { AIReportGenerator } from "./report/AIReportGenerator";
import { RootCauseAnalyzer } from "./report/RootCauseAnalyzer";

async function main() {
  const collector = new FailureCollector();
  const classifier = new FailureClassifier();

  const failures = collector.collect("output/playwright-report.json");

  console.log("Failures collected:", failures.length);
  console.log(failures);

  const classifiedFailure = classifier.classify(failures);

  console.log(classifiedFailure);

  //======================for  AIReportGenerator====================================

  const generator = new AIReportGenerator();

  generator.generate(classifiedFailure, "reports/AI-Test-Report.md");

  const rootCauseAnalyzer = new RootCauseAnalyzer();

  await rootCauseAnalyzer.analyze(
    "reports/AI-Test-Report.md",
    "reports/AI-RootCause.md",
  );
}

main().catch(console.error);
