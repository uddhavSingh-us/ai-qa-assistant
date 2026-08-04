import * as fs from "fs";
import { Failure } from "../models/Failure";
import { ExecutionResult } from "../models/ExecutionResult";

export class FailureCollector {
  public collect(reportPath: string): ExecutionResult {
    const report = JSON.parse(fs.readFileSync(reportPath, "utf-8"));

    const failures: Failure[] = [];

    this.processSuites(report.suites ?? [], failures);

    const totalTests = this.countTests(report.suites ?? []);

    return {
    totalTests,
    failures
};
  }

  private processSuites(suites: any[], failures: Failure[]) {
    for (const suite of suites) {
      // Process specs in current suite
      if (suite.specs) {
        for (const spec of suite.specs) {
          this.processSpec(spec, failures);
        }
      }

      // Recursively process nested suites
      if (suite.suites) {
        this.processSuites(suite.suites, failures);
      }
    }
  }

  private processSpec(spec: any, failures: Failure[]) {
    if (!spec.tests) return;

    for (const test of spec.tests) {
      this.processTest(spec.title, test, failures);
    }
  }

  private processTest(testName: string, test: any, failures: Failure[]) {
    if (!test.results) return;

    for (const result of test.results) {
      this.processResult(testName, result, failures);
    }
  }

  private processResult(testName: string, result: any, failures: Failure[]) {
    const status = result.status ?? "";

    const failedStatuses = ["failed", "timedOut", "interrupted", "unexpected"];

    if (!failedStatuses.includes(status)) {
      return;
    }

    const fullMessage = `${result.error?.message ?? ""}
${result.error?.stack ?? ""}`;

    const failedAction = this.extractFailedAction(fullMessage);

    const locator = this.extractLocator(fullMessage);

    const callLog = this.extractCallLog(fullMessage);

    failures.push({
      testName,
      status,
      errorMessage: `${result.error?.message ?? ""}\n${result.error?.stack ?? ""}`,
      stackTrace: result.error?.stack ?? "",
      file: result.error?.location?.file ?? "",
      line: result.error?.location?.line ?? 0,
      column: result.error?.location?.column ?? 0,
      duration: result.duration ?? 0,
      browser: result.projectName ?? "",
      failedAction,
      locator,
      callLog,
    });
  }

  private countTests(suites: any[]): number {

    let count = 0;

    for (const suite of suites) {

        if (suite.specs) {
            count += suite.specs.length;
        }

        if (suite.suites) {
            count += this.countTests(suite.suites);
        }
    }

    return count;
}

  private extractFailedAction(message: string): string {

    const actions = [
        "page.goto",
        "locator.click",
        "locator.fill",
        "locator.press",
        "expect("
    ];

    for (const action of actions) {

        if (message.includes(action)) {
            return action;
        }
    }

    return "";
}


// private extractLocator(message: string): string {

//     const match =
//         message.match(
//             /(getByRole|getByText|getByLabel|getByPlaceholder|locator)\([^)]+\)/
//         );

//     return match?.[0] ?? "";
// }
private extractLocator(message: string): string {

    const locatorLine = message
        .split("\n")
        .find(line => line.trim().startsWith("Locator:"));

    if (!locatorLine) {
        return "";
    }

    return locatorLine.replace("Locator:", "").trim();
}

private extractCallLog(message: string): string {

    const index = message.indexOf("Call log:");

    if (index === -1) {
        return "";
    }

    return message.substring(index).trim();
}
}
