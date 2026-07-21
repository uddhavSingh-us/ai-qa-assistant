// This is the standard object shared across all analyzers.


export interface Failure {
    testName: string;
    status: "passed" | "failed";
    errorMessage: string;
    stackTrace: string;
    file: string;
    line: number;
    column: number;
}