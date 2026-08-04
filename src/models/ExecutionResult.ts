import { Failure } from "./Failure";

export interface ExecutionResult {
    totalTests: number;
    failures: Failure[];
}