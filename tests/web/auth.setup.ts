import { test as setup } from "@playwright/test";
import { ensureAuthenticatedSession } from "./auth";

setup("authenticate once and save session", async ({ page, browser }, testInfo) => {
  await ensureAuthenticatedSession(
    page,
    browser,
    testInfo.project.use.baseURL,
  );
});
