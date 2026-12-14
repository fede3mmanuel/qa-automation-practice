# QA Automation Portfolio

End-to-end test automation practice project built with Playwright and TypeScript. It demonstrates UI automation, authenticated API testing, accessibility checks, reporting, browser coverage, and CI execution with GitHub Actions.

[![Playwright Tests](https://github.com/fede3mmanuel/qa-automation-practice/actions/workflows/playwright.yml/badge.svg)](https://github.com/fede3mmanuel/qa-automation-practice/actions/workflows/playwright.yml)

## Current Scope

- **15 test definitions**: 8 UI + 4 API + 3 accessibility.
- **45 potential executions per full run** across three Playwright projects: Chromium, Firefox, and WebKit.
- Page Object Model for reusable login and cart interactions.
- Positive and negative UI scenarios.
- Public and authenticated API testing through Playwright's `APIRequestContext`.
- Test-data creation and cleanup in the Notes API lifecycle test.
- Automated WCAG A/AA scans with axe-core.
- Monocart HTML reports, attachments, traces, and SauceDemo JS/CSS coverage.
- GitHub Actions on every push and pull request to `main` or `master`.

> The 45 executions are not 45 distinct test cases. Each of the 15 test definitions runs once per configured Playwright project, including the API tests. A successful full run currently executes the suite in all three projects.

### Test Inventory

| Area | Application / API | Tests | Main coverage |
|---|---|---:|---|
| UI | SauceDemo login | 5 | Valid login, locked-out user, required fields, and random invalid credentials |
| UI | SauceDemo cart and checkout | 3 | Add to cart, remove from cart, and complete purchase flow |
| API | JSONPlaceholder | 3 | GET 200, GET 404, and POST 201 |
| API | Expand Testing Notes API | 1 | Authenticated creation, dynamic ID handling, deletion, and post-deletion verification |
| Accessibility | SauceDemo | 3 | Axe scans of home, inventory, and cart states |
| **Total** |  | **15** | **45 potential executions across three projects** |

## Tech Stack

- **Playwright Test** — browser automation and API requests.
- **TypeScript** — tests, Page Objects, and configuration.
- **GitHub Actions** — continuous integration and report artifacts.
- **axe-core** — automated accessibility scans.
- **Monocart Reporter** — test reports, trends, attachments, and browser coverage.
- **dotenv** — local environment-variable loading.
- **SauceDemo**, **JSONPlaceholder**, and **Expand Testing Notes API** — practice applications and APIs.

## Project Structure

```text
.github/workflows/
└── playwright.yml                 # CI workflow
tests/
├── swag-labs-login.spec.ts        # 5 login tests
├── swag-labs-cart.spec.ts         # 3 cart and checkout tests
├── api/
│   ├── notes-api.spec.ts          # Authenticated create/delete lifecycle
│   └── jsonplaceholder-api.spec.ts # 3 JSONPlaceholder HTTP tests
├── accessibility/
│   ├── a11y.spec.ts               # 3 accessibility scans
│   └── fixtures.ts                # Custom fixture and coverage collection
├── pages/
│   ├── LoginPage.ts
│   └── CartPage.ts
└── utils/
    └── fake-data.ts
monocart-report/                   # Committed historical report snapshot
playwright.config.ts
package.json
```

## Environment Setup

### Prerequisites

- Node.js LTS.
- npm.

Install dependencies and Playwright browsers:

```bash
npm ci
npx playwright install --with-deps
```

### Local Notes API Credentials

The Notes API test requires an authentication token. Create a local `.env` file in the repository root:

```dotenv
API_TOKEN=your_notes_api_token
```

`.env` is excluded by `.gitignore`. Do not commit the file or print the token in test output.

For API documentation and authentication details, see the [Notes API Swagger documentation](https://practice.expandtesting.com/notes/api/api-docs/).

## Running Tests

Run the complete suite:

```bash
npx playwright test
```

Run a specific file:

```bash
npx playwright test tests/swag-labs-login.spec.ts
npx playwright test tests/api/notes-api.spec.ts --reporter=line
```

Run only one configured browser project:

```bash
npx playwright test --project=chromium
```

## CI/CD

The workflow runs on pushes and pull requests targeting `main` or `master`.

It performs the following steps:

1. Checks out the repository.
2. Sets up Node.js LTS.
3. Installs dependencies with `npm ci`.
4. Installs Playwright browsers and system dependencies.
5. Runs the complete test suite on **Ubuntu 24.04**.
6. Uploads the Monocart report as the `playwright-report` artifact, including failed runs unless the job is cancelled.

The runner is pinned to `ubuntu-24.04` instead of `ubuntu-latest` to keep the environment compatible with the Playwright version used by the project.

### GitHub Actions Secret

The repository does not contain the local `.env` file. CI reads the Notes token from a repository Actions secret named `API_TOKEN` and exposes it only to the test step:

```yaml
- name: Run Playwright tests
  run: npx playwright test
  env:
    API_TOKEN: ${{ secrets.API_TOKEN }}
```

Only the secret reference is committed to the workflow; the token value is not.

### Verified CI Result

A full run for commit [`f3e44e3`](https://github.com/fede3mmanuel/qa-automation-practice/commit/f3e44e32ff5c62e4d83625ffe660802b92e50f6b) completed successfully on **December 13, 2026**. Current status is available through the workflow badge and [Actions history](https://github.com/fede3mmanuel/qa-automation-practice/actions).

## Reporting, Traces, and Coverage

Monocart generates an HTML report with test results, retries, attachments, and execution trends.

- Playwright collects a trace on the first retry.
- Accessibility tests attach scan results, selected screenshots, and captured console messages.
- Coverage collection uses Chrome DevTools Protocol through the custom accessibility fixture.
- Coverage is filtered to SauceDemo resources and represents **browser JS/CSS coverage**, not backend or API code coverage.

Fresh CI reports and coverage output are available under:

**Actions → select a run → Artifacts → `playwright-report`**

Artifacts are retained for 30 days.

The files committed under `monocart-report/` are a **historical local snapshot**, not the latest CI result. The previous local snapshot documented 42 executions: 39 passed and 3 failed on September 6, 2026. Refer to the latest CI artifact for current results.

## Accessibility Testing

The suite runs axe-core scans using these tags:

```text
wcag2a, wcag2aa, wcag21a, wcag21aa
```

The scanned states are:

- Home/login.
- Inventory after authentication.
- Cart after adding a product.

The home-page test uses a strict assertion. Inventory and cart use soft assertions so the suite can report the collected accessibility findings.

### Historical Finding

A local scan verified on September 2, 2026 found a critical `select-name` violation on the SauceDemo inventory page. This is retained as dated historical evidence, not as the explanation for the current CI status. SauceDemo is a third-party application and its behavior or markup may change; current results should be checked in the latest report.

## Design Notes

- Page Objects centralize reusable login and cart operations.
- API tests use Playwright's built-in request fixture rather than a browser page.
- The Notes test creates its own resource, stores the returned ID locally, deletes that exact resource, and checks that its ID is absent from the subsequent list response.
- Secrets are handled differently by environment: `.env` locally and GitHub Actions Secrets in CI.
- CI uses two retries and one worker; local execution does not enable retries by default.
- External practice sites can change or become unavailable, so report dates and run evidence matter.

## Next Improvements

- Complete Notes response assertions for `title`, `description`, and `category`.
- Add GET-by-ID before deletion.
- Replace the remaining debug-only logging and first-note lookup with cleanup-focused code.
- Add dynamic login to obtain the Notes token.
- Cover PUT/PATCH, negative authentication and validation cases, and response-schema validation.
- Continue improving test independence and cleanup behavior.
- Expand the portfolio with SQL applied to QA as a separate learning exercise.

## Version History

The repository is tagged by learning phase, so the progress over time is visible without reading the full commit log:

| Tag | Phase | What it added |
|---|---|---|
| [`v0.1-first-test`](https://github.com/fede3mmanuel/qa-automation-practice/tree/v0.1-first-test) | June 2026 | First raw Playwright tests against the SauceDemo login |
| [`v0.2-page-objects`](https://github.com/fede3mmanuel/qa-automation-practice/tree/v0.2-page-objects) | June–July 2026 | `LoginPage` and `CartPage` extraction, refactors across the suite |
| [`v0.3-api-tests`](https://github.com/fede3mmanuel/qa-automation-practice/tree/v0.3-api-tests) | July 2026 | First API tests, initially against Reqres and later retargeted to JSONPlaceholder |
| [`v0.4-accessibility`](https://github.com/fede3mmanuel/qa-automation-practice/tree/v0.4-accessibility) | September 2026 | axe-core scans, coverage collection, Monocart reporting |
| [`v0.5-auth-api-ci`](https://github.com/fede3mmanuel/qa-automation-practice/tree/v0.5-auth-api-ci) | December 2026 | Authenticated Notes API lifecycle, dotenv, token handling in CI |

## Scope

This is a learning and portfolio project built against public practice applications. It is not presented as a production-ready framework or as complete coverage of the tested applications.
