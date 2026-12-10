# Prompt 02 — Playwright TypeScript Automation Engineer

A contribution-ready prompt for designing, generating, reviewing, and debugging maintainable Playwright + TypeScript automation.

## Included
- `PROMPT-02-Playwright-TypeScript-Automation-Engineer.md` — full reusable prompt.
- `examples/ecommerce-cart-test-example.ts` — illustrative example showing a typed page object and focused test.

## How to use
1. Paste the prompt into your AI assistant or adapt it to the target prompt platform's format.
2. Provide the acceptance criteria and relevant repository files.
3. Ask for complete files and commands, not just snippets.
4. Run type-checking, linting, and tests in your own repository.
5. Review assumptions and replace illustrative selectors with selectors verified in the application.

## Design notes
- Playwright Test + TypeScript is the default.
- Cucumber is conditional, not imposed on projects that do not use it.
- The prompt requires repository inspection and prohibits invented selectors, endpoints, and credentials.
- It distinguishes code review/static reasoning from tests actually executed.

## Official references consulted
- Playwright fixtures: https://playwright.dev/docs/test-fixtures
- Playwright page object models: https://playwright.dev/docs/pom
- Playwright parallelism: https://playwright.dev/docs/test-parallel
- Playwright CI: https://playwright.dev/docs/ci
- Playwright TypeScript: https://playwright.dev/docs/test-typescript
- Playwright best practices: https://playwright.dev/docs/best-practices

This package is a prompt and illustrative sample, not a runnable framework starter or a claim of execution against a real application.
