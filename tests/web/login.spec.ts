import { expect, test } from "@playwright/test";
import { LoginPage } from "../../src/web/pages/LoginPage";
import { ScreenshotUtil } from "../../src/utils/ScreenshotUtil";

test("Vorqard login page displays its sign-in form", async (
  { page },
  testInfo,
) => {
  const loginPage = new LoginPage(page);

  await test.step("Open the Vorqard login page", async () => {
    await loginPage.open();
    await expect(page).toHaveTitle(/Vorqard/i);
  });

  await test.step("Verify the email and password fields and login button", async () => {
    await expect(
      page.getByRole("heading", { name: "Login", exact: true }),
    ).toBeVisible();
    await expect(loginPage.getEmailInput()).toBeVisible();
    await expect(loginPage.getPasswordInput()).toBeVisible();
    await expect(loginPage.getLoginButton()).toBeVisible();
  });

  await test.step("Capture the login form for Allure", async () => {
    await ScreenshotUtil.takeScreenshot(page, "vorqard-login-page", testInfo);
  });
});
