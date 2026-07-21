import { FailureCollector } from "./analyzers/FailureCollector";
import {FailureClassifier} from "./analyzers/FailureClassifier";

const collector = new FailureCollector();
const classifier = new FailureClassifier();

const failures = collector.collect(
    "output/playwright-report.json"
);

console.log("Failures collected:", failures.length);
console.log(failures);

const classifiedFailure = classifier.classify(failures);

console.log(classifiedFailure);