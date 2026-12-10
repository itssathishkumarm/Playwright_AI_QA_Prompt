# Playwright & AI-Powered QA Prompt Portfolio

A practical collection of five reusable prompts for QA engineers, SDETs, and test automation teams working with Playwright, TypeScript, and AI-assisted quality engineering.

This repository contains prompt instructions, examples, schemas, and benchmark/export assets where available. It is intended as a learning and contribution portfolio—not a production test framework or a claim that included examples have been executed against a live application.

## Prompt catalog

| # | Prompt | What it helps with | Main assets |
|---|---|---|---|
| 01 | [AI Test Scenario Generator](prompts/01-ai-test-scenario-generator/) | Turn requirements into structured test scenarios and test cases | Prompt, universal schema, sample JSON/CSV, TestRail/Azure DevOps/Xray CSV examples, Excel benchmark |
| 02 | [Playwright TypeScript Automation Engineer](prompts/02-playwright-typescript-automation-engineer/) | Design, generate, review, and debug maintainable Playwright automation | Prompt, TypeScript eCommerce example |
| 03 | [AI Playwright Failure Analyzer](prompts/03-ai-playwright-failure-analyzer/) | Cluster failures, preserve retries, assess evidence, and recommend triage | Prompt, analysis schema, synthetic sample JSON |
| 04 | [Playwright Accessibility Testing Expert](prompts/04-playwright-accessibility-testing-expert/) | Build axe-core scans and complementary manual accessibility checks | Prompt, fixtures/spec examples, finding schema, manual checklist |
| 05 | [AI Regression Impact Analyzer](prompts/05-ai-regression-impact-analyzer/) | Map code changes to impacted areas and risk-based regression tests | Prompt, impact schema, synthetic sample JSON |

## Quick start

1. Open the folder for the prompt you want to use.
2. Read that prompt's `README.md` and the full `PROMPT-*.md`.
3. Provide the AI assistant with the task-specific inputs requested by the prompt (requirements, repository files, Git diff, Playwright report, etc.).
4. Review assumptions and evidence. Replace illustrative selectors, routes, data, and requirements with details verified in your application.
5. Validate generated artifacts in your own repository and environment before relying on them.

## Suggested workflow

- **Planning:** Prompt 01 generates structured test scenarios from requirements.
- **Implementation:** Prompt 02 helps design and maintain Playwright TypeScript automation.
- **Execution analysis:** Prompt 03 analyzes failed and flaky Playwright runs.
- **Accessibility:** Prompt 04 supports automated scans plus manual accessibility planning.
- **Change validation:** Prompt 05 identifies likely regression impact from code changes.

These prompts can be used independently or as stages in a QA workflow. They do not automatically call one another or connect to your CI pipeline.

## Repository validation

The repository includes a lightweight GitHub Actions workflow that helps catch malformed structured assets before changes are merged.

- The **Validate portfolio assets** workflow runs on pull requests targeting `main`, pushes to `main` and `chore/**` branches, and manual dispatch.
- The Python validation script checks JSON syntax and CSV readability/row-width consistency.
- The workflow uses Python's standard library; no third-party Python dependencies are required.
- See [docs/VALIDATION.md](docs/VALIDATION.md) for the checks, triggers, and limitations.

These checks validate file structure only. They do not verify vendor-specific test-management imports, TypeScript compilation, Playwright test execution, or full WCAG conformance.

## Contribution templates

Use the GitHub issue forms to report a defect or propose an improvement:

- **Bug report:** describe the affected prompt or asset, expected behavior, and reproducible details.
- **Feature request:** explain the use case, proposed improvement, and expected benefit.

See [CONTRIBUTING.md](CONTRIBUTING.md) for contribution guidance. Pull requests should explain the motivation, list changed assets, and include relevant validation results.

## Repository structure

```text
.
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.yml
│   │   ├── config.yml
│   │   └── feature_request.yml
│   ├── workflows/
│   │   └── validate-assets.yml
│   └── PULL_REQUEST_TEMPLATE.md
├── docs/
│   ├── PORTFOLIO-OVERVIEW.md
│   └── VALIDATION.md
├── prompts/
│   ├── 01-ai-test-scenario-generator/
│   ├── 02-playwright-typescript-automation-engineer/
│   ├── 03-ai-playwright-failure-analyzer/
│   ├── 04-playwright-accessibility-testing-expert/
│   └── 05-ai-regression-impact-analyzer/
├── scripts/
│   └── validate_assets.py
├── CODE_OF_CONDUCT.md
├── CONTRIBUTING.md
├── LICENSE-DECISION-REQUIRED.md
├── README.md
└── RELEASE-CHECKLIST.md
```

## Quality and limitations

- Example data in Prompts 03 and 05 is synthetic.
- TypeScript examples are illustrative and may require adaptation to the target application's selectors, routes, fixtures, package versions, and conventions.
- Prompt 01 export examples are platform-oriented samples. Validate mappings against your own TestRail, Azure DevOps, or Xray project configuration before importing.
- AI-generated test selection and root-cause classifications are recommendations that require engineering review.
- Automated axe-core scans do not establish complete WCAG conformance.
- No live application, repository, CI pipeline, test-management project, or LLM provider is connected by these prompts.

## Licensing

No license has been selected or included in this starter package. Review [LICENSE-DECISION-REQUIRED.md](LICENSE-DECISION-REQUIRED.md) before making or maintaining the repository public. Do not assume that public visibility alone grants reuse rights.

## Disclaimer

This is an independent community learning portfolio. It is not affiliated with or endorsed by Playwright, Microsoft, GitHub, Deque, TestRail, Xray, Azure DevOps, or any other referenced product or service.
