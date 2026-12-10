# Prompt 01 — AI Test Scenario Generator (v1.3)

This is a contribution-ready draft package for review and adaptation.

## Contents
- `PROMPT-01-AI-Test-Scenario-Generator.md` — prompt instructions.
- `universal-test-case.schema.json` — canonical JSON Schema.
- `sample-test-cases.json` — three sample records.
- `EXPORT-ADAPTER-MAPPING.md` — vendor-specific export mapping notes and source links.
- `generic-test-cases.csv` — generic export sample.
- `testrail-test-case-steps-sample.csv` — TestRail multi-row Steps template sample.
- `azure-devops-services-test-cases-sample.csv` — Azure DevOps Services import layout sample.
- `xray-cloud-test-case-import-sample.csv` — Xray Cloud Test Case Importer sample.
- `Playwright_AI_Test_Scenario_Generator_Benchmark_v1.xlsx` — prior benchmark workbook, provided separately.

## Validation performed
- Three canonical JSON records validated against the included JSON Schema.
- CSV files parsed and checked for consistent row widths.
- Adapter structures cross-checked against current published vendor documentation.

## Important limitations
- No live import was performed into TestRail, Azure DevOps or Xray.
- TestRail fields, templates, custom fields and priority values vary by project.
- Azure DevOps sample contains placeholder Area Path and Assigned To values; replace them with valid values in the target organization. `Design` is a default example and must be valid for the project's process.
- Xray Cloud requires mapping Issue Id, Summary and Test Type. Test Type must exist in the target project. Manual step fields are configured in the target project and must be mapped in the importer.
- Xray Cloud and Data Center/Server are not interchangeable.
- Do not represent these samples as guaranteed upload-ready until target project mapping and an actual import preview have been completed.
