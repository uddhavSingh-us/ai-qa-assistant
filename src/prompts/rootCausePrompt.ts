import { OUTPUT_RULES, SYSTEM_PROMPT } from "./systemPrompt";

export function buildRootCausePrompt(report: string): string {

    return `

${SYSTEM_PROMPT}

You are a Senior QA Architect with 15+ years of experience in Playwright, Test Automation, Software Testing and Root Cause Analysis.

Analyze the following Playwright execution report.

For EVERY failed test case identify:

## Test Name

## Failure Category

## Root Cause

Explain WHY the failure happened.

## Technical Reasoning

Explain the technical reason behind the failure.

## Recommended Fix

Explain how to permanently fix the issue.

## Better Locator (if applicable)

Suggest a more stable Playwright locator.

## Better Wait Strategy (if applicable)

Suggest a better synchronization strategy.

## Better Assertion (if applicable)

Suggest a stronger assertion.

## Confidence (0-100%)

Mention how confident you are in your analysis.

${OUTPUT_RULES}

Execution Report

${report}

`;

}