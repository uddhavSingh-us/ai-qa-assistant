// import { ClassifiedFailure } from "../models/ClassifiedFailure";
// import { ExecutionReport } from "../models/ExecutionReport";

// export class ExecutionReportBuilder {

//     public build(
//         failures: ClassifiedFailure[],
//         totalTests: number
//     ): ExecutionReport {

//         const failed = failures.length;
//         const passed = totalTests - failed;

//         const passRate =
//             totalTests === 0
//                 ? 0
//                 : Number(((passed / totalTests) * 100).toFixed(2));

//         return {
//             summary: {
//                 totalTests,
//                 passed,
//                 failed,
//                 passRate
//             },
//             failures
//         };
//     }
// }

import { ClassifiedFailure } from "../models/ClassifiedFailure";
import { ExecutionReport } from "../models/ExecutionReport";
import { FailureCategory } from "../models/FailureCategory";

export class ExecutionReportBuilder {

    public build(
        failures: ClassifiedFailure[],
        totalTests: number
    ): ExecutionReport {

        const failed = failures.length;
        const passed = totalTests - failed;

        const passRate =
            totalTests === 0
                ? 0
                : Number(((passed / totalTests) * 100).toFixed(2));

        const failureSummary = {
            timeoutFailures: 0,
            locatorFailures: 0,
            assertionFailures: 0,
            navigationFailures: 0,
            authenticationFailures: 0,
            networkFailures: 0,
            unknownFailures: 0
        };

        for (const failure of failures) {

            switch (failure.category) {

                case FailureCategory.TIMEOUT:
                    failureSummary.timeoutFailures++;
                    break;

                case FailureCategory.LOCATOR:
                    failureSummary.locatorFailures++;
                    break;

                case FailureCategory.ASSERTION:
                    failureSummary.assertionFailures++;
                    break;

                case FailureCategory.NAVIGATION:
                    failureSummary.navigationFailures++;
                    break;

                case FailureCategory.AUTHENTICATION:
                    failureSummary.authenticationFailures++;
                    break;

                case FailureCategory.NETWORK:
                    failureSummary.networkFailures++;
                    break;

                default:
                    failureSummary.unknownFailures++;
                    break;
            }
        }

        return {

            summary: {
                totalTests,
                passed,
                failed,
                passRate
            },

            failureSummary,

            failures
        };
    }
}