import { expect, test } from "@playwright/test";
import { LoginPage } from "../../src/web/pages/LoginPage";
import { DashboardPage } from "../../src/web/pages/DashboardPage";
import { ScreenshotUtil } from "../../src/utils/ScreenshotUtil";
import { signInWithConfiguredCredentials } from "./auth";

test("Vorqard login page displays its log-in form", async (
  { page },
  testInfo,
) => {
  const loginPage = new LoginPage(page);

  await test.step("Open the Vorqard login page", async () => {
    await loginPage.open();
    await expect(page).toHaveTitle(/Vorqard/i);
  });
  await test.step("Verify the email and password fields and login button", async () => {
    await expect(loginPage.getLoginHeading()).toBeVisible();
    await expect(loginPage.getEmailInput()).toBeVisible();
    await expect(loginPage.getPasswordInput()).toBeVisible();
    await expect(loginPage.getLoginButton()).toBeVisible();
    await expect(loginPage.getLoginHeading()).toBeVisible();
  });
  await test.step("Capture the login form for Allure", async () => {
    await ScreenshotUtil.takeScreenshot(page, "vorqard-login-page", testInfo);
  });
});

test("configured user can sign in to Vorqard", async ({ page },testInfo) => {
  await signInWithConfiguredCredentials(page);

  await expect(new DashboardPage(page).getWelcomeHeading()).toBeVisible();
  await ScreenshotUtil.takeScreenshot(page, "vorqard-logged-in", testInfo);

});
