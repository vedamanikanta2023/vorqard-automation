import { test } from "@playwright/test";
import { DashboardPage } from "../../src/web/pages/DashboardPage";
import { ScreenshotUtil } from "../../src/utils/ScreenshotUtil";
import { signInWithConfiguredCredentials } from "./auth";

test("dashboard displays its stable navigation and overview elements", async ({
  page,
}, testInfo) => {
  await signInWithConfiguredCredentials(page);

  const dashboardPage = new DashboardPage(page);
  await dashboardPage.expectLoaded();
  await ScreenshotUtil.takeScreenshot(page, "vorqard-dashboard", testInfo);
});
