// import * as fs from "fs";
// import {Failure } from "../models/Failure";

// export class FailureCollector{
//     collect(reportPath: string): Failure[]{
//         const report = JSON.parse(
//             fs.readFileSync(reportPath, "utf-8")
//         );

//         const failures:Failure[]= [];

//         // We'll implement the parsing logic after seeing
//         // the actual Playwright JSON structure.
//         if(!report.suites){
//             return failures;
//         }

//         report.suites.forEach((suite:any) => {
//             this.processSuite(suite, failures);
//         });
//         return failures;

//     }

//     private processSuite(suite:any,failures:Failure[]){
//         if(!suite.specs) return;

//         suite.specs.forEach((spec:any)=>{
//             this.processSpec(spec, failures);
//         })
//     }

//     private processSpec(spec:any, failures:Failure[]){
//         if(!spec.tests) return;

//         spec.tests.forEach((test:any) => {
//             this.processTest(spec.title, test, failures);

//         });
//     }

//     private processTest(
//         testName:string,
//         test:any,
//         failures:Failure[]
//     ){
//         if(!test.results) return;

//         test.results.forEach((result:any) => {
//             this.processResult(testName, result, failures);
//         });
//     };

//     // private processResult(
//     //     testName:string,
//     //     result:any,
//     //     failures:Failure[]
//     // ){
//     //     if(result.status !== "failed"){
//     //         return;
//     //     }

//     //     failures.push({
//     //        testName,
//     //        status: "failed",
//     //        errorMessage:result.error?.message ?? "",
//     //        stackTrace: result.error?.stack ?? "",
//     //        file:result.error?.location?.file ?? "",
//     //        line: result.error?.location?.line ?? 0,
//     //        column: result.error?.location?.column ?? 0
//     //     })
//     // }

//     private processResult(
//     testName: string,
//     result: any,
//     failures: Failure[]
// ) {
//     console.log("STATUS =>", result.status);

//     if (result.status !== "failed") {
//         return;
//     }

//     failures.push({
//         testName,
//         status: result.status,
//         errorMessage: result.error?.message ?? "",
//         stackTrace: result.error?.stack ?? "",
//         file: result.error?.location?.file ?? "",
//         line: result.error?.location?.line ?? 0,
//         column: result.error?.location?.column ?? 0
//     });
// }

// }

import * as fs from "fs";
import { Failure } from "../models/Failure";

export class FailureCollector {
  public collect(reportPath: string): Failure[] {
    const report = JSON.parse(fs.readFileSync(reportPath, "utf-8"));

    const failures: Failure[] = [];

    this.processSuites(report.suites ?? [], failures);

    return failures;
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
