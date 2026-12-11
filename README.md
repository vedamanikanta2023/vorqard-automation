# Vorqard Automation

Independent Playwright suite for smoke-testing the Vorqard API and web signup, login, dashboard, and billing pages. It uses its own `src`, `tests`, configuration, and package manifest; it does not modify the Amazon suite.

## Setup

From this directory:

```bash
npm install
npx playwright install chromium
```

Set `EMAIL` and `PASSWORD` in `.env` for the authenticated web tests. Optionally set `VORQARD_BASE_URL` to override the default URL.

The Forgot Password UI, navigation, and responsive checks run with the web suite. The recovery submission check is skipped by default because it sends an email. To run it intentionally, set `RUN_FORGOT_PASSWORD_SUBMISSION=true` and `FORGOT_PASSWORD_EMAIL` to a registered mailbox you control.

The live signup submission test is skipped by default because it creates an account. To run it intentionally, set `RUN_SIGNUP_SUBMISSION=true`, `SIGNUP_TEST_EMAIL` to a mailbox you control (Gmail plus-addressing is used to make each run unique), and `SIGNUP_TEST_CONTACT_NUMBER` to the phone number for the test account. The test generates a unique pharmacy name, administrator name, and email alias on each run; it uses the supplied contact number, verifies the app's account-verification confirmation screen and email address, and captures a screenshot. It does not open or verify delivery of the email itself. The duplicate-email test requires `SIGNUP_DUPLICATE_TEST_EMAIL` to be set to a registered mailbox you control. Signup API failure scenarios are intercepted by Playwright and do not submit test data to the server.

## Run

```bash
npm run test:api
npm run test:web
npm run test:flow
npm run typecheck
```

The web project depends on the API project, so `test:flow` runs the HTTP health check before the web checks. The web tests use accessible roles and names to verify stable signup, login, dashboard, and billing elements. Authenticated email login uses `EMAIL` and `PASSWORD` from `.env`; optional mobile-login coverage uses `MOBILE` and `MOBILE_PASSWORD` (or `PASSWORD`). Keep credentials out of test source code. Login UI, password masking/toggle, navigation, and refresh checks attach screenshots to their test results. The signup test also checks for visible accessibility alerts and uncaught page runtime errors. The supplied URL currently serves the Vorqard single-page application rather than a JSON API; the API-directory test checks that the configured host responds with HTTP 200 and HTML. Replace or extend the health check once the application's actual API endpoint is available.

Android directory structure is present as a scaffold only; no Android driver, page objects, locators, or tests are implemented or run yet.

## Allure

Screenshots are saved under `screenshots/` and attached to the matching Allure test result.

```bash
npm run report:allure
npm run report:open
```
