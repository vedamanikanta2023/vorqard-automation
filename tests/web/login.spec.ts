import { expect, test } from "@playwright/test";
import { LoginPage } from "../../src/web/pages/LoginPage";
import { DashboardPage } from "../../src/web/pages/DashboardPage";
import { SignupPage } from "../../src/web/pages/SignupPage";
import { ScreenshotUtil } from "../../src/utils/ScreenshotUtil";
import { signInWithConfiguredCredentials } from "./auth";

test("TC_LOGIN_001-006: login page and form controls render and accept input", async (
  { page },
  testInfo,
) => {
  const loginPage = new LoginPage(page);

  await loginPage.open();
  await expect(page).toHaveTitle(/Vorqard/i);
  await expect(page).toHaveURL(/\/login$/);
  await expect(loginPage.getLogo()).toBeVisible();
  await expect(loginPage.getLoginHeading()).toBeVisible();
  await expect(loginPage.getDescription()).toBeVisible();
  await expect(loginPage.getWelcomeHeading()).toBeVisible();
  await expect(loginPage.getEmailInput()).toBeVisible();
  await expect(loginPage.getPasswordInput()).toBeVisible();
  await expect(loginPage.getLoginButton()).toBeVisible();

  await loginPage.getEmailInput().fill("test@example.com");
  await expect(loginPage.getEmailInput()).toHaveValue("test@example.com");
  await loginPage.getEmailInput().fill("8596412563");
  await expect(loginPage.getEmailInput()).toHaveValue("8596412563");
  await loginPage.getPasswordInput().fill("InputCheck123!");
  await expect(loginPage.getPasswordInput()).toHaveValue("InputCheck123!");

  await ScreenshotUtil.takeScreenshot(page, "vorqard-login-page", testInfo);
});

test("TC_LOGIN_007-009: password masks, toggles visible, and masks again", async (
  { page },
  testInfo,
) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.getPasswordInput().fill("MaskCheck123!");

  await expect(loginPage.getPasswordInput()).toHaveAttribute("type", "password");
  await loginPage.getPasswordToggle().click();
  await expect(loginPage.getPasswordInput()).toHaveAttribute("type", "text");
  await loginPage.getPasswordToggle().click();
  await expect(loginPage.getPasswordInput()).toHaveAttribute("type", "password");
  await loginPage.getPasswordInput().clear();

  await ScreenshotUtil.takeScreenshot(
    page,
    "vorqard-login-password-toggle",
    testInfo,
  );
});

test("TC_LOGIN_013: registered user can sign in with email", async (
  { page },
  testInfo,
) => {
  await signInWithConfiguredCredentials(page);

  await expect(new DashboardPage(page).getWelcomeHeading()).toBeVisible();
  await ScreenshotUtil.takeScreenshot(page, "vorqard-logged-in", testInfo);
});

test("TC_LOGIN_014: registered user can sign in with mobile number", async (
  { page },
  testInfo,
) => {
  const { MOBILE, MOBILE_PASSWORD, PASSWORD } = process.env;
  const password = MOBILE_PASSWORD || PASSWORD;
  if (!MOBILE || !password) {
    test.skip(
      true,
      "Set MOBILE and MOBILE_PASSWORD (or PASSWORD) for mobile-login verification.",
    );
    return;
  }

  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.signIn(MOBILE, password);
  await expect(new DashboardPage(page).getWelcomeHeading()).toBeVisible();
  await ScreenshotUtil.takeScreenshot(
    page,
    "vorqard-mobile-login-success",
    testInfo,
  );
});

test("TC_LOGIN_023-024: forgot-password and signup navigation", async (
  { page },
  testInfo,
) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();

  await loginPage.getForgotPasswordLink().click();
  await expect(page).toHaveURL(/\/forgot-password$/);
  await expect(loginPage.getForgotPasswordHeading()).toBeVisible();
  await ScreenshotUtil.takeScreenshot(
    page,
    "vorqard-forgot-password-page",
    testInfo,
  );

  await loginPage.open();
  await loginPage.getSignupLink().click();
  await expect(page).toHaveURL(/\/signup$/);
  await new SignupPage(page).expectLoaded();
  await ScreenshotUtil.takeScreenshot(
    page,
    "vorqard-signup-navigation",
    testInfo,
  );
});

test("TC_LOGIN_026: login page remains available after refresh", async (
  { page },
  testInfo,
) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await page.reload();

  await expect(page).toHaveURL(/\/login$/);
  await expect(loginPage.getLogo()).toBeVisible();
  await expect(loginPage.getLoginHeading()).toBeVisible();
  await expect(loginPage.getEmailInput()).toBeVisible();
  await expect(loginPage.getPasswordInput()).toBeVisible();
  await expect(loginPage.getLoginButton()).toBeVisible();

  await ScreenshotUtil.takeScreenshot(
    page,
    "vorqard-login-after-refresh",
    testInfo,
  );
});

test("TC_LOGIN_027-029: login page remains usable on desktop, tablet, and mobile", async ({
  page,
}) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();

  for (const viewport of [
    { width: 1440, height: 900 },
    { width: 768, height: 1024 },
    { width: 375, height: 812 },
  ]) {
    await page.setViewportSize(viewport);

    await expect(loginPage.getLogo()).toBeVisible();
    await expect(loginPage.getLoginHeading()).toBeVisible();
    await expect(loginPage.getEmailInput()).toBeVisible();
    await expect(loginPage.getPasswordInput()).toBeVisible();
    await expect(loginPage.getLoginButton()).toBeVisible();
    await expect(loginPage.getForgotPasswordLink()).toBeVisible();
    await expect(loginPage.getSignupLink()).toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);

    for (const locator of [
      loginPage.getEmailInput(),
      loginPage.getPasswordInput(),
      loginPage.getLoginButton(),
    ]) {
      const bounds = await locator.boundingBox();
      if (bounds === null) {
        throw new Error("Responsive login control should have a bounding box.");
      }

      expect(bounds.x).toBeGreaterThanOrEqual(0);
      expect(bounds.x + bounds.width).toBeLessThanOrEqual(viewport.width);
    }
  }
});
