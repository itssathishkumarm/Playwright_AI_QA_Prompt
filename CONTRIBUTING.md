# Contributing

Thank you for considering a contribution.

## Before you start

- Read the root README and the README inside the prompt folder you plan to change.
- Check open issues and existing pull requests to avoid duplicate work.
- For contributions to an external project or prompt directory, follow that project's own contribution rules first.
- Confirm that you have the right to publish the material. Do not include employer-owned, customer-confidential, proprietary, or personally identifiable information.

## What is useful

- Clearer instructions that improve correctness or reduce ambiguity.
- Realistic, sanitized examples with reproducible inputs and expected outputs.
- Better schemas and validation examples.
- Updated platform import mappings backed by current official documentation.
- Fixes for broken links, inconsistent paths, typos, and misleading claims.
- Explicit limitations where a prompt cannot verify a claim by itself.

## Prompt contribution format

For a new prompt, include:

1. A descriptive folder name under `prompts/`.
2. A `PROMPT-*.md` file with role, goals, inputs, constraints, workflow, output contract, and first-response behavior.
3. A `README.md` with purpose, usage, dependencies, examples, and limitations.
4. Example inputs/outputs when they materially improve usability.
5. A JSON Schema when machine-readable output is part of the prompt.
6. Version information and a short change note.

## Quality checklist

- [ ] Instructions are specific, testable, and internally consistent.
- [ ] No fabricated APIs, selectors, product behavior, or vendor requirements.
- [ ] Examples are clearly labeled as illustrative or synthetic where applicable.
- [ ] Secrets, credentials, customer data, and private URLs are removed.
- [ ] Links and platform-specific claims are verified.
- [ ] JSON and CSV examples parse successfully.
- [ ] Schema examples are validated when a schema is provided.
- [ ] Limitations and manual review requirements are stated.
- [ ] License and attribution status are understood before publication.

## Pull request process

1. Fork the repository and create a focused branch.
2. Make changes in the relevant prompt folder.
3. Run the checks described in that folder's README.
4. Update the root prompt catalog if adding or renaming a prompt.
5. Describe the problem, solution, validation performed, and any known limitations in the pull request.
6. Keep pull requests focused; avoid unrelated formatting changes.

## Suggested branch and commit names

- Branch: `docs/prompt-03-retry-analysis`
- Commit: `docs: clarify flaky test classification`

## Review expectations

Maintainers may request revisions, evidence for platform-specific claims, or removal of content whose ownership or licensing is unclear. A contribution is not considered accepted until it is merged by the repository maintainers.
