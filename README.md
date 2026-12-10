# Vorqard Automation

Independent Playwright suite for smoke-testing the Vorqard API and web login page. It uses its own `src`, `tests`, configuration, and package manifest; it does not modify the Amazon suite.

## Setup

From this directory:

```bash
npm install
npx playwright install chromium
```

Copy `.env.example` to `.env` to override `VORQARD_BASE_URL`.

## Run

```bash
npm run test:api
npm run test:web
npm run test:flow
npm run typecheck
```

The web project depends on the API project, so `test:flow` runs the HTTP health check before the web check. The supplied URL currently serves the Vorqard single-page application rather than a JSON API; the API-directory test checks that the configured host responds with HTTP 200 and HTML. The web test verifies that the login form renders; it does not attempt sign-in or require credentials. Replace or extend the health check once the application's actual API endpoint is available.

Android directory structure is present as a scaffold only; no Android driver, page objects, locators, or tests are implemented or run yet.

## Allure

Screenshots are saved under `screenshots/` and attached to the matching Allure test result.

```bash
npm run report:allure
npm run report:open
```
