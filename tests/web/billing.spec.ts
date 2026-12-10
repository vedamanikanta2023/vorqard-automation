import { test } from "@playwright/test";
import { BillingPage } from "../../src/web/pages/BillingPage";
import { ScreenshotUtil } from "../../src/utils/ScreenshotUtil";
import { signInWithConfiguredCredentials } from "./auth";

test("billing page displays its stable customer, cart, and payment elements", async ({
  page,
}, testInfo) => {
  await signInWithConfiguredCredentials(page);

  const billingPage = new BillingPage(page);
  await billingPage.open();
  await billingPage.expectLoaded();
  await ScreenshotUtil.takeScreenshot(page, "vorqard-billing-page", testInfo);
});
