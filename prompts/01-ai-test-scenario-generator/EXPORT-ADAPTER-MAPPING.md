# Export Adapter Mapping Notes
Version 1.3 | Documentation-verified mappings; no live tenant imports performed

## Architecture
Generate one canonical test-case dataset, then map it through a format-specific adapter. The adapters must not independently regenerate test cases.

## Universal fields
`test_case_id`, `requirement_ids[]`, `title`, `preconditions[]`, `steps[{action,test_data,expected_result}]`, `category`, `priority`, `automation_type`, `component`, `tags[]`, `assumptions[]`, `open_questions[]`.

## TestRail — CSV import
Official documentation supports the default `Test Case (Text)` and `Test Case (Steps)` templates.
- Text template: one row per test case; put all steps and expected results into the relevant large text fields.
- Steps template: a multi-row layout; first row contains case-level fields and first step; subsequent steps use separate rows.
- Map CSV columns in the TestRail import wizard. Field names and custom fields depend on the project/template.
- Suggested mapping: Title → Title; Preconditions → Preconditions; Section → Sections or Sections Hierarchy; Priority → Priority; Step → Steps (Step); Expected Result → Steps (Expected Result); Test Data → Steps (Additional Info), if that field is available.
- Priority values may need value mapping to the project's configured options (default examples include Low, Medium, High, Critical).
- Requirements and automation metadata may need custom fields or a companion traceability file.
- CSV import supports a configurable template, field mapping and value mapping; preview before finalizing.

Official reference: https://support.testrail.com/hc/en-us/articles/7101779988372-Import-test-cases-from-CSV-or-Excel

## Azure DevOps Test Plans — CSV/XLSX bulk import
For Azure DevOps Services, Microsoft documents these nine required fields:
`ID`, `Work Item Type`, `Title`, `Test Step`, `Step Action`, `Step Expected`, `Area Path`, `Assigned To`, `State`.
- New cases: leave ID blank.
- Work Item Type: exact value `Test Case`.
- One row per step; repeat case title/field values for each row and increment Test Step.
- Area Path must exist in the organization.
- Assigned To must be a valid organization user.
- State must be in the process's Proposed state category for new test cases; `Design` is Microsoft's default example, not a universal guarantee.
- Azure DevOps Services supports a field-mapping review wizard and reusable mapping templates.
- Azure DevOps Server differs: Microsoft says Area Path is not required for its direct import workflow. Confirm edition and import wizard.
- Use UTF-8; quote values containing commas or line breaks.
- Never ship placeholder Area Path, Assigned To or State as if they were valid for the user's project.

Official reference: https://learn.microsoft.com/en-us/azure/devops/test/bulk-import-export-test-cases

## Xray Cloud — Test Case Importer
Use the Xray Cloud Test Case Importer, which accepts CSV or JSON for Tests, Preconditions and Test Sets.
- Source CSV headers may be named freely because columns are mapped in the importer.
- Mandatory mappings include Issue Id (unique grouping identifier), Summary and Test Type. The documentation uses both "Issue Id" and "Test ID" in different sections for this grouping field; choose the UI's required mapping label in the import wizard.
- Test Type must match a type configured in the target project (e.g. Manual only if configured).
- Issue Type may be mapped to `Test`; if omitted, Xray documents that it defaults to Test.
- Manual test-step columns are mapped under `Xray Test Step Fields`. The actual available/required fields are project-configured; do not assume a universal action/data/expected header contract.
- Existing issues can be updated by mapping Issue Key. Leave it empty/omit for new tests.
- Xray Cloud Test Case Importer is not interchangeable with Xray Data Center/Server import paths.
- Keep requirement IDs, priority, tags and automation type in project custom fields or a companion traceability file when not mapped.

Official reference: https://getxraydocs.atlassian.net/wiki/spaces/XRAYCLOUD/pages/44565062/Importing+Tests+using+Test+Case+Importer

## Sample adapter caveats
- TestRail sample is a generic multi-row `Test Case (Steps)` source; select/map the matching template and fields in the importer.
- Azure DevOps sample includes placeholders for Area Path and Assigned To; replace with valid organization-specific values. It is an Azure DevOps Services-style layout.
- Xray Cloud sample includes explicit grouping and type fields, but step-field mapping must be confirmed in the project's importer UI.
- These files are documentation-aligned samples, not import-tested deliverables.

## Import readiness states
- Draft: generated but not mapped to a target tool.
- Needs project mapping: target selected but tenant/project fields or custom fields missing.
- Validated against documentation/template: structure checked against published vendor instructions.
- Import-tested: successfully imported into the actual target project and verified.
