import { expect, test } from "@playwright/test";
import { SignupPage } from "../../src/web/pages/SignupPage";
import { ScreenshotUtil } from "../../src/utils/ScreenshotUtil";

test("TC_SIGNUP_001: signup page loads without UI errors", async (
  { page },
  testInfo,
) => {
  const runtimeErrors: string[] = [];
  page.on("pageerror", (error) => runtimeErrors.push(error.message));

  const signupPage = new SignupPage(page);
  await signupPage.open();
  await signupPage.expectLoaded();

  expect(
    runtimeErrors,
    "Signup page should not have uncaught runtime errors",
  ).toEqual([]);
  await ScreenshotUtil.takeScreenshot(page, "vorqard-signup-page", testInfo);
});
