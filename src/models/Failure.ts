// This is the standard object shared across all analyzers.

export interface Failure {
  testName: string;
  status: string;
  errorMessage: string;
  stackTrace: string;
  file: string;
  line: number;
  column: number;
  duration: number;
  browser: string;
  failedAction: string;
  locator: string;
  callLog: string;
  category?: string;
  confidence?: number;
  probableCause?: string;


  //AI Analysis
  rootCause?: string;
  recommendedFix?: string;
  betterLocator?: string;
  betterWaitStrategy?: string;
  betterAssertion?: string;
  sampleCode?: string;
};
