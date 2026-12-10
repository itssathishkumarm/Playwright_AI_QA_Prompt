# Prompt 05 — AI Regression Impact Analyzer

## Contents
- `PROMPT-05-AI-Regression-Impact-Analyzer.md` — full reusable prompt.
- `schemas/regression-impact.schema.json` — JSON Schema Draft 2020-12 for analysis output.
- `examples/sample-regression-impact.json` — synthetic example for a checkout shipping-threshold change.

## Intended workflow
1. Provide a PR/MR diff or base/head comparison.
2. Provide repository context for changed modules, imports/callers, API contracts, routes, and feature flags.
3. Provide a test inventory with IDs, titles, tags, steps, and requirement mappings where possible.
4. Analyze direct and indirect impact with evidence.
5. Produce P0–P3 regression plan and separate proposed new tests from existing tests.
6. Review assumptions and run the recommended suite in the real CI environment.

## Inputs that improve accuracy
- `git diff <base>...<head>` output or a PR/MR patch;
- changed-file manifest and relevant source files;
- test inventory/export from TestRail, Zephyr, Xray, or repository tests;
- requirement/acceptance criteria;
- dependency map, API specs, route map, feature flag configuration;
- recent defect history for the changed area.

## Limitations
- Sample analysis is synthetic and does not describe a real repository.
- The JSON Schema defines output, not a universal Git diff input format.
- No repository was connected and no tests were executed while creating this prompt.
- Impact analysis is evidence-based prioritization, not a guarantee that unselected tests cannot fail.

## Suggested Git evidence collection
```bash
git diff --stat <base>...<head>
git diff --name-status <base>...<head>
git diff --find-renames <base>...<head>
```
Use the exact base/head references from the PR/MR. Avoid sending secrets, generated output, dependency folders, or unrelated repository files.

## References
- Git diff documentation: https://git-scm.com/docs/git-diff
- GitHub pull request diffs: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests
- Playwright test organization and tags: https://playwright.dev/docs/test-annotations
