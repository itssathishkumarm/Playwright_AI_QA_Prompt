# Prompt 03 — AI Playwright Failure Analyzer

## Contents
- `PROMPT-03-AI-Playwright-Failure-Analyzer.md`: reusable analysis prompt.
- `schemas/failure-analysis.schema.json`: JSON Schema Draft 2020-12 for the analyzer's output.
- `examples/sample-failure-analysis.json`: synthetic output example.

## Suggested workflow
1. Configure Playwright JSON reporting.
2. Preprocess deterministically: retain failed/flaky attempts, useful error stacks, steps, and attachment metadata.
3. Redact secrets and personal/customer data before LLM processing.
4. Analyze in bounded batches (default target: 50 failure records; reduce for large records).
5. Consolidate duplicate clusters and reconcile test counts.
6. Generate human-readable summary and schema-conforming JSON.
7. Link findings to original report/trace artifacts for drill-down.

## Example Playwright configuration
```ts
import { defineConfig } from '@playwright/test';

export default defineConfig({
  reporter: [
    ['list'],
    ['json', { outputFile: 'test-results/playwright-report.json' }],
  ],
});
```

## Limitations
- Sample output is synthetic.
- The schema describes the AI analysis output, not every possible Playwright input/exporter shape.
- No LLM provider, API credentials, live CI integration, or dashboard implementation is included.
- No real Playwright report was analyzed during package creation.
- Root-cause categories remain hypotheses unless the supplied evidence supports them.

## Official references
- Reporters and JSON reporter: https://playwright.dev/docs/test-reporters
- Reporter API: https://playwright.dev/docs/api/class-reporter
- TestResult fields: https://playwright.dev/docs/api/class-testresult
- Retries and flaky categorization: https://playwright.dev/docs/test-retries
