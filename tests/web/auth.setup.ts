import { test as setup } from "@playwright/test";
import { ensureAuthenticatedSession } from "./auth";

setup("authenticate once and save session", async ({ browser, page }, testInfo) => {
  setup.setTimeout(120_000);
  await ensureAuthenticatedSession(
    browser,
    testInfo.project.use.baseURL,
    page,
  );
});
