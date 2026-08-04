// import { ClassifiedFailure } from './ClassifiedFailure';

// export interface ExecutionReport {
//     summary: ExecutionSummary;
//     failures: ClassifiedFailure[];
// }

// export interface ExecutionSummary {
//     totalTests: number;
//     passed: number;
//     failed: number;
//     passRate: number;
// }


import { ClassifiedFailure } from "./ClassifiedFailure";

export interface ExecutionReport {

    summary: {
        totalTests: number;
        passed: number;
        failed: number;
        passRate: number;
    };

    failureSummary: {
        timeoutFailures: number;
        locatorFailures: number;
        assertionFailures: number;
        navigationFailures: number;
        authenticationFailures: number;
        networkFailures: number;
        unknownFailures: number;
    };

    failures: ClassifiedFailure[];
}