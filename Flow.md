========================== FLOW OF THE PROJECT =================================

┌────────────────────────────────────────────────────────────┐
│                    REQUIREMENT PHASE                       │
└────────────────────────────────────────────────────────────┘

Requirement.md
        │
        ▼
RequirementProcessor
        │
        ▼
Requirement Analyzer
        │
        ▼
TestCaseGenerator
        │
        ▼
Structured Test Cases
        │
        ▼
PlaywrightGenerator
        │
        ▼
Generated login.spec.ts

──────────────────────────────────────────────────────────────

Playwright Execution
        │
        ▼
playwright-report.json

──────────────────────────────────────────────────────────────

FailureCollector
        │
        ▼
ExecutionResult

──────────────────────────────────────────────────────────────

FailureClassifier
        │
        ▼
ExecutionReportBuilder
        │
        ▼
ExecutionReport

──────────────────────────────────────────────────────────────

RootCauseAnalyzer
        │
        ▼
RootCauseReport

──────────────────────────────────────────────────────────────

ImprovementPlanner
        │
        ▼
ImprovementPlan

──────────────────────────────────────────────────────────────

PromptBuilder
        │
        ▼
LLM

──────────────────────────────────────────────────────────────

Improved Playwright Code

──────────────────────────────────────────────────────────────

RegressionRunner

        │
        ▼

Run Again

        │

All Tests Pass?
        │
   ┌────┴────┐
   │         │
  YES        NO
   │         │
   ▼         │
 Finish      │
             │
             └──────────────► Repeat



========================================= FOLDER STRUCTURE ======================================


AI-QA-Assistant
│
├── requirements/
│   ├── login.md
│   ├── addEmployee.md
│   ├── applyLeave.md
│   └── searchEmployee.md
│
├── output/
│   ├── testcases/
│   ├── generated-tests/
│   ├── improved-tests/
│   ├── reports/
│   └── execution/
│
├── tests/
│   ├── login.spec.ts
│   └── ...
│
├── src/
│
│   ├── analyzers/
│   │
│   │   ├── FailureCollector.ts                  ← MOVE
│   │   ├── FailureClassifier.ts                 ← MOVE
│   │   ├── RootCauseAnalyzer.ts
│   │   ├── LocatorRootCauseAnalyzer.ts
│   │   ├── TimeoutRootCauseAnalyzer.ts
│   │   ├── AssertionRootCauseAnalyzer.ts
│   │   ├── NavigationRootCauseAnalyzer.ts
│   │   ├── AuthenticationRootCauseAnalyzer.ts
│   │   ├── NetworkRootCauseAnalyzer.ts
│   │   ├── FlakyTestAnalyzer.ts
│   │   └── PerformanceAnalyzer.ts
│   │
│   ├── builders/
│   │
│   │   ├── ExecutionReportBuilder.ts            ← MOVE
│   │   ├── ImprovementPlanBuilder.ts
│   │   └── PromptBuilder.ts
│   │
│   ├── config/
│   │
│   │   ├── ai.config.ts
│   │   ├── pipeline.config.ts
│   │   └── playwright.config.ts
│   │
│   ├── executors/
│   │
│   │   ├── PlaywrightExecutor.ts
│   │   └── RegressionRunner.ts
│   │
│   ├── generators/
│   │
│   │   ├── TestCaseGenerator.ts
│   │   ├── PlaywrightGenerator.ts
│   │   └── CodeImprovementGenerator.ts
│   │
│   ├── interfaces/
│   │
│   │   ├── IGenerator.ts
│   │   ├── IRequirementProcessor.ts
│   │   ├── IFailureCollector.ts
│   │   ├── IFailureClassifier.ts
│   │   ├── IRootCauseAnalyzer.ts
│   │   ├── IImprovementPlanner.ts
│   │   ├── ICodeImprovementGenerator.ts
│   │   ├── IExecutor.ts
│   │   └── IPipeline.ts
│   │
│   ├── models/
│   │
│   │   ├── RequirementModel.ts
│   │   ├── TestCaseModel.ts
│   │   ├── GeneratedTest.ts
│   │   ├── ExecutionResult.ts
│   │   ├── ClassifiedFailure.ts
│   │   ├── FailureCategory.ts
│   │   ├── RootCauseAnalysis.ts
│   │   ├── ImprovementPlan.ts
│   │   ├── CodeImprovementRequest.ts
│   │   ├── ImprovedTest.ts
│   │   ├── ExecutionReport.ts
│   │   └── PipelineResult.ts
│   │
│   ├── planners/
│   │
│   │   └── ImprovementPlanner.ts
│   │
│   ├── processors/
│   │
│   │   └── RequirementProcessor.ts
│   │
│   ├── prompts/
│   │
│   │   ├── testcasePrompt.ts
│   │   ├── playwrightPrompt.ts
│   │   ├── rootCausePrompt.ts
│   │   ├── improvementPrompt.ts
│   │   └── regenerateCodePrompt.ts
│   │
│   ├── runners/
│   │
│   │   ├── generationRunner.ts
│   │   ├── reportRunner.ts                     ← MOVE
│   │   └── pipelineRunner.ts
│   │
│   ├── services/
│   │
│   │   ├── aiClient.ts
│   │   ├── FileService.ts
│   │   ├── ReportLoader.ts
│   │   └── Logger.ts
│   │
│   ├── utils/
│   │
│   │   ├── FileUtils.ts
│   │   ├── JsonUtils.ts
│   │   ├── MarkdownUtils.ts
│   │   └── ReportUtils.ts
│   │
│   ├── pipeline/
│   │
│   │   ├── PipelineRunner.ts
│   │   ├── PipelineContext.ts
│   │   └── PipelineStep.ts
│   │
│   ├── index.ts
│   │
│   └── types/
│       └── common.ts
│
├── playwright-report/
├── package.json
├── tsconfig.json
└── README.md



================================= COMPLETE PIPELINE ===================================

Requirement (.md)
        │
        ▼
RequirementProcessor
        │
        ▼
RequirementModel
        │
        ▼
TestCaseGenerator
        │
        ▼
TestCaseModel
        │
        ▼
PlaywrightGenerator
        │
        ▼
Generated Playwright Code
        │
        ▼
PlaywrightExecutor
        │
        ▼
ExecutionResult
        │
        ▼
FailureCollector
        │
        ▼
FailureClassifier
        │
        ▼
RootCauseAnalyzer
        │
        ▼
ImprovementPlanner
        │
        ▼
CodeImprovementGenerator
        │
        ▼
Improved Playwright Code
        │
        ▼
RegressionRunner
        │
        ▼
Pipeline Complete