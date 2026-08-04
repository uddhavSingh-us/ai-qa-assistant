import { FailureCollector } from "../analyzers/FailureCollector";
import { FailureClassifier } from "../analyzers/FailureClassifier";
import { ExecutionReportBuilder } from "../builders/ExecutionReportBuilder";

async function main() {

    const collector = new FailureCollector();
    const classifier = new FailureClassifier();
    const builder = new ExecutionReportBuilder();

    const executionResult = collector.collect("output/playwright-report.json");

    const classifiedFailures =
        classifier.classify(executionResult.failures);

    const executionReport = builder.build(
        classifiedFailures,
        executionResult.totalTests
    );

    console.log(JSON.stringify(executionReport, null, 2));
}

main().catch(console.error);