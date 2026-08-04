export interface TestCaseModel{
    id:string;
    title:string;
    description:string;
    preconditions:string[];
    steps:TestStep[];
    expectedResult:string;
    priority: TestPriority;
    tags:string[];
};


export interface TestStep{
    stepNumber:number;
    action:string;
    expectedResult?:string;
};

export enum TestPriority {
    HIGH = "High",
    MEDIUM = "Medium",
    LOW = "Low"
}