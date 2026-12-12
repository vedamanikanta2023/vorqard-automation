import { test } from "../../src/fixtures/authFixture";
import { BillingPage } from "../../src/web/pages/BillingPage";
import { ScreenshotUtil } from "../../src/utils/ScreenshotUtil";

test("billing page displays its stable customer, cart, and payment elements", async ({
  page,
}, testInfo) => {
  const billingPage = new BillingPage(page);
  await billingPage.open();
  await billingPage.expectLoaded();
  await ScreenshotUtil.takeScreenshot(page, "vorqard-billing-page", testInfo);
});
