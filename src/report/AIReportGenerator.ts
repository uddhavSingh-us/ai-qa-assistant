import * as fs from "fs";
import { Failure } from "../models/Failure";

export class AIReportGenerator {
  public generate(failures: Failure[], outputPath: string): void {
    const report = this.buildReport(failures);
    fs.writeFileSync(outputPath, report);
    console.log(`AI Report generated at ${outputPath}`);
  }

  private buildReport(failures: Failure[]): string {
    let report = "";
    report += "=========================================\n";
    report += "        AI TEST EXECUTION REPORT\n";
    report += "=========================================\n\n";

    report += this.buildSummary(failures);

    report += this.buildFailureStatistics(failures);

    report += this.buildFailureDetails(failures);

    return report;
  }

  private buildSummary(failures: Failure[]): string {
    const total = failures.length;

    const timeout = failures.filter(
      (f) => f.category === "Timeout Failure",
    ).length;

    const locator = failures.filter(
      (f) => f.category === "Locator Failure",
    ).length;

    const assertion = failures.filter(
      (f) => f.category === "Assertion Failure",
    ).length;

    const navigation = failures.filter(
      (f) => f.category === "Navigation Failure",
    ).length;

    return `
                Execution Summary
                -----------------
                Total Failures : ${total}

                `;
  }

  private buildFailureStatistics(failures: Failure[]): string {
    const categories = new Map<string, number>();

    failures.forEach((f) => {
      const count = categories.get(f.category ?? "Unknown") ?? 0;

      categories.set(f.category ?? "Unknown", count + 1);
    });

    let text = "Failure Distribution\n";
    text += "--------------------\n";

    categories.forEach((count, category) => {
      text += `${category} : ${count}\n`;
    });

    text += "\n";

    return text;
  }

  private buildFailureDetails(failures: Failure[]): string {
    let text = "";

    failures.forEach((failure, index) => {
      text += "=========================================\n";

      text += `Failure #${index + 1}\n\n`;

      text += `Test Name      : ${failure.testName}\n`;

      text += `Category       : ${failure.category}\n`;

      text += `Confidence     : ${failure.confidence}\n`;

      text += `Probable Cause : ${failure.probableCause}\n`;

      text += `Failed Action  : ${failure.failedAction}\n`;

      text += `Locator        : ${failure.locator}\n`;

      text += `Duration       : ${failure.duration} ms\n`;

      text += `Location       : ${failure.file}:${failure.line}\n`;

      text += "\n";
    });

    return text;
  }
}
