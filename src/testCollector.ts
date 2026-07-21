import { FailureCollector } from "./analyzers/FailureCollector";

const collector = new FailureCollector();

const failures = collector.collect(
    "output/playwright-report.json"
);

console.log(failures);