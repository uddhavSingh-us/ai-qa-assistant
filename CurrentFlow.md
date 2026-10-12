Project Root
│
├── requirements/
│      └── login.md
│
│
└── src/
       │
       ├── index.ts
       │      │
       │      │  (Pipeline Starts)
       │      ▼
       │
       ├── processors/
       │      └── RequirementProcessor.ts
       │             │
       │             ▼
       │
       ├── generators/
       │      └── TestCaseGenerator.ts
       │             │
       │             ▼
       │
       │      Output
       │      output/testcases/login-testcases.md
       │
       │
       ├── generators/
       │      └── PlaywrightGenerator.ts
       │             │
       │             ▼
       │
       │      Output
       │      tests/login.spec.ts
       │
       │
       ├── executors/
       │      └── PlaywrightExecutor.ts
       │             │
       │             ▼
       │
       │      Executes
       │      npx playwright test
       │             │
       │             ▼
       │
       │      Output
       │      output/playwright-report.json
       │
       │
       ├── analyzers/
       │      └── FailureCollector.ts
       │             │
       │             ▼
       │
       │      Reads
       │      output/playwright-report.json
       │             │
       │             ▼
       │
       │      Creates
       │      ExecutionResult
       │
       │
       ├── analyzers/
       │      └── FailureClassifier.ts
       │             │
       │             ▼
       │
       │      Classifies
       │
       │      • Locator
       │      • Timeout
       │      • Assertion
       │      • Navigation
       │      • Unknown
       │
       │
       ├── builders/
       │      └── ExecutionReportBuilder.ts
       │             │
       │             ▼
       │
       │      Generates
       │      output/AI-Test-Report.json
       │
       │
       ├── analyzers/
       │      └── RootCauseAnalyzer.ts
       │             │
       │             ▼
       │
       ├── prompts/
       │      └── rootCausePrompt.ts
       │             │
       │             ▼
       │
       ├── ai/
       │      └── aiClient.ts
       │             │
       │             ▼
       │
       │      Gemini API
       │             │
       │             ▼
       │
       │      Output
       │      output/AI-RootCause.md
       │
       │
       ├── generators/
       │      └── FixSuggestionGenerator.ts
       │             │
       │             ▼
       │
       ├── prompts/
       │      └── fixSuggestionPrompt.ts
       │             │
       │             ▼
       │
       ├── ai/
       │      └── aiClient.ts
       │             │
       │             ▼
       │
       │      Gemini API
       │             │
       │             ▼
       │
       │      Output
       │      output/AI-FixSuggestions.md
       │
       │
       ├── generators/
       │      └── CodeImprovementGenerator.ts
       │             │
       │             ▼
       │
       ├── ai/
       │      └── aiClient.ts
       │             │
       │             ▼
       │
       │      Gemini API
       │             │
       │             ▼
       │
       │      Output
       │      tests/improved-login.spec.ts
       │
       ▼
Pipeline Ends