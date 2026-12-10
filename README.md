# Vorqard Automation

Independent Playwright suite for smoke-testing the Vorqard API and web signup, login, dashboard, and billing pages. It uses its own `src`, `tests`, configuration, and package manifest; it does not modify the Amazon suite.

## Setup

From this directory:

```bash
npm install
npx playwright install chromium
```

Set `EMAIL` and `PASSWORD` in `.env` for the authenticated web tests. Optionally set `VORQARD_BASE_URL` to override the default URL.

## Run

```bash
npm run test:api
npm run test:web
npm run test:flow
npm run typecheck
```

The web project depends on the API project, so `test:flow` runs the HTTP health check before the web checks. The web tests use accessible roles and names to verify stable signup, login, dashboard, and billing elements. Authenticated tests sign in with `EMAIL` and `PASSWORD` from `.env`; keep credentials out of test source code. The signup test also checks for visible accessibility alerts and uncaught page runtime errors. The supplied URL currently serves the Vorqard single-page application rather than a JSON API; the API-directory test checks that the configured host responds with HTTP 200 and HTML. Replace or extend the health check once the application's actual API endpoint is available.

Android directory structure is present as a scaffold only; no Android driver, page objects, locators, or tests are implemented or run yet.

## Allure

Screenshots are saved under `screenshots/` and attached to the matching Allure test result.

```bash
npm run report:allure
npm run report:open
```
