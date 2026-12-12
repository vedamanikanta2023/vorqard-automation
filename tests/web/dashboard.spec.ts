import { test } from "../../src/fixtures/authFixture";
import { DashboardPage } from "../../src/web/pages/DashboardPage";
import { ScreenshotUtil } from "../../src/utils/ScreenshotUtil";

test("dashboard displays its stable navigation and overview elements", async ({
  page,
}, testInfo) => {
  const dashboardPage = new DashboardPage(page);
  await dashboardPage.open();
  await dashboardPage.expectLoaded();
  await ScreenshotUtil.takeScreenshot(page, "vorqard-dashboard", testInfo);
});
