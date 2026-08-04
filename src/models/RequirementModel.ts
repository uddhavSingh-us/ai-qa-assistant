export interface RequirementModel{
    id:string;
    featureName:string;
    scenarios:string;
    acceptanceCriteria:string[];
    assumptions:string[];
    metadata:{
        sourceFile:string;
        generatedAt:string; // ISO(International Organization for Standardization)
    };

}

// I didn't include below given field but we can include it in enterprise systems

// Priority
// Author
// Module
// Tags
// Preconditions
// Business Rules
// Risk Level