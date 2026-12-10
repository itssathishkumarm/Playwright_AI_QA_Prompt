# Portfolio overview

## Why this collection exists

This portfolio demonstrates a practical QA engineering workflow that connects requirements, automation implementation, execution diagnostics, accessibility, and change-impact-based regression planning.

## Five building blocks

### 01 — AI Test Scenario Generator
Converts requirements and acceptance criteria into structured test cases. Includes a universal test-case structure and sample exports for common test-management workflows.

### 02 — Playwright TypeScript Automation Engineer
Guides implementation and review of maintainable Playwright tests, page objects, fixtures, API/UI flows, configuration, and CI integration.

### 03 — AI Playwright Failure Analyzer
Analyzes report evidence, preserves retry history, groups related failures, and produces hypotheses and investigation actions.

### 04 — Playwright Accessibility Testing Expert
Combines axe-core automation with explicit manual checks for keyboard, screen reader, responsive, and dynamic UI behavior.

### 05 — AI Regression Impact Analyzer
Uses Git changes, code relationships, requirements, and test inventories to propose a risk-based regression plan.

## How the prompts fit together

```text
Requirements
    |
    v
01 Test Scenario Generation
    |
    v
02 Playwright Test Implementation
    |
    +------> 04 Accessibility Validation
    |
    v
Test Execution / CI
    |
    v
03 Failure Analysis
    |
    v
Code Change / Pull Request
    |
    v
05 Regression Impact Analysis
```

This is a conceptual workflow. The prompts are standalone and require the user to provide relevant inputs. They do not form an automated agent pipeline.
