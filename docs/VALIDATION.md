# Repository validation

The repository includes a dependency-free validation script and a GitHub Actions workflow.

## Run locally

From the repository root, run:

```bash
python scripts/validate_assets.py
```

Python 3.10 or newer is recommended. The script uses only the Python standard library.

## What is checked

- Every tracked-discoverable `.json` file parses as JSON.
- Every `.csv` file can be read by Python's CSV parser.
- CSV data rows have the same number of columns as the header row.

The workflow runs on pushes to `main` and `chore/**`, pull requests targeting `main`, and manual dispatch.

## What is not checked

Passing these checks does not prove that:

- JSON examples conform to every schema or vendor-specific contract.
- TestRail, Azure DevOps, or Xray will accept an import file in a particular project.
- TypeScript examples compile or pass Playwright tests.
- Prompt outputs are factually correct for a real application.
- Automated accessibility checks establish complete WCAG conformance.

Run platform-specific imports, TypeScript checks, Playwright tests, and manual accessibility reviews in an appropriately configured test environment before relying on those results.
