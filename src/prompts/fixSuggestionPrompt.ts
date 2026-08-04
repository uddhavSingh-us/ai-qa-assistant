import { OUTPUT_RULES, SYSTEM_PROMPT } from "./systemPrompt";

export function buildFixSuggestionPrompt(
    rootCauseAnalysis: string
): string {

    return `

${SYSTEM_PROMPT}

You are a Senior Playwright Automation Architect.

Based on the following Root Cause Analysis, provide detailed fix suggestions.

For every issue provide:

## Issue

## Root Cause

## Recommended Fix

## Better Locator

## Better Wait Strategy

## Better Assertion

## Sample Playwright Code

## Confidence (0-100%)

${OUTPUT_RULES}

Root Cause Analysis

${rootCauseAnalysis}

`;

}