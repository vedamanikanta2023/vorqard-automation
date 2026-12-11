
# Vorqard Web Automation Project Instructions

## Technology Stack
- Playwright with TypeScript
- Playwright Test Runner
- Page Object Model (POM)
- Allure reporting

## Automation Standards
- Follow industry-standard automation practices.
- Use reusable page objects and utility methods.
- Avoid duplicate code.
- Use meaningful test names and descriptions.
- Use stable locators such as getByRole, getByLabel and test IDs.
- Avoid hardcoded waits.
- Use Playwright auto-waiting and web-first assertions.
- Keep test data separate from test implementation.
- Use fixtures for reusable setup.
- Keep tests independent wherever possible.

## Test Scope
- Focus on Web UI automation.
- Prioritize successful user journeys.
- Include UI verification and positive functional testing.
- Do not introduce negative scenarios unless requested.

## Code Quality
- Use TypeScript types.
- Follow consistent naming conventions.
- Handle asynchronous operations correctly.
- Do not use force clicks without justification.
- Do not suppress test failures.

## Project Safety
- Never expose credentials, tokens or secrets.
- Never overwrite existing files without reviewing them.
- Review changes before execution.
- Do not change application source code when the task is only test automation.
