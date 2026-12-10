# Prompt 04 — Playwright Accessibility Testing Expert

## Package contents
- `PROMPT-04-Playwright-Accessibility-Testing-Expert.md` — full reusable prompt.
- `examples/accessibility-fixture.ts` — reusable axe fixture example.
- `examples/accessibility-smoke.spec.ts` — illustrative page and navigation-state scan.
- `MANUAL-ACCESSIBILITY-CHECKLIST.md` — keyboard, screen-reader, visual, and commerce checklist.
- `schemas/accessibility-finding.schema.json` — structured accessibility finding format.

## Setup example
Install in the existing Playwright project:
```bash
npm install --save-dev @axe-core/playwright
```
Use the package manager and lockfile already adopted by your repository. Do not upgrade Playwright/axe versions without checking compatibility.

## Key implementation notes
- The example fixture uses WCAG 2.0/2.1 A/AA axe tags shown in Playwright's documentation. Confirm available tags in the installed axe-core version before adopting them.
- The navigation example assumes a button named `Navigation Menu` and a navigation landmark. Replace these with verified app semantics.
- Automated checks cover only issues that tools can detect. Manual keyboard, screen-reader, zoom/reflow, and expert review remain necessary.
- The examples are illustrative and have not been run against a real application.

## Official references
- Playwright accessibility testing: https://playwright.dev/docs/accessibility-testing
- Playwright best practices: https://playwright.dev/docs/best-practices
- axe-core rule documentation: https://dequeuniversity.com/rules/axe/
- WCAG 2.2: https://www.w3.org/TR/WCAG22/
