import { expect, test } from "@playwright/test";
import { ForgotPasswordPage } from "../../src/web/pages/ForgotPasswordPage";
import { LoginPage } from "../../src/web/pages/LoginPage";
import { ScreenshotUtil } from "../../src/utils/ScreenshotUtil";

test("TC_FP_001-006: forgot-password page and controls are available", async (
  { page },
  testInfo,
) => {
  const forgotPasswordPage = new ForgotPasswordPage(page);

  await forgotPasswordPage.open();

  await expect(page).toHaveURL(/\/forgot-password$/);
  await expect(page).toHaveTitle(/Vorqard/i);
  await expect(forgotPasswordPage.getLogo()).toBeVisible();
  await expect(forgotPasswordPage.getHeading()).toBeVisible();
  await expect(forgotPasswordPage.getDescription()).toBeVisible();

  const emailInput = forgotPasswordPage.getEmailInput();
  await expect(emailInput).toBeVisible();
  await emailInput.fill("registered.user@example.com");
  await expect(emailInput).toHaveValue("registered.user@example.com");
  await emailInput.fill("8596412563");
  await expect(emailInput).toHaveValue("8596412563");

  const sendButton = forgotPasswordPage.getSendInstructionsButton();
  await expect(sendButton).toBeVisible();
  await expect(sendButton).toBeEnabled();
  await expect(sendButton).toHaveAccessibleName("Send Reset Instructions");
  await sendButton.focus();
  await expect(sendButton).toBeFocused();

  await ScreenshotUtil.takeScreenshot(
    page,
    "vorqard-forgot-password-page",
    testInfo,
  );
});

test("TC_FP_008, TC_FP_012, TC_FP_014, TC_FP_018: recovery accepts a registered email with surrounding spaces and confirms submission", async (
  { page },
  testInfo,
) => {
  const email = process.env.FORGOT_PASSWORD_EMAIL;
  if (
    process.env.RUN_FORGOT_PASSWORD_SUBMISSION !== "true" ||
    !email
  ) {
    test.skip(
      true,
      "Set RUN_FORGOT_PASSWORD_SUBMISSION=true and FORGOT_PASSWORD_EMAIL to a registered mailbox you control; this test sends a recovery email.",
    );
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("FORGOT_PASSWORD_EMAIL must be a valid email address.");
  }

  const forgotPasswordPage = new ForgotPasswordPage(page);
  await forgotPasswordPage.open();
  await forgotPasswordPage.getEmailInput().fill(` ${email} `);
  await expect(forgotPasswordPage.getEmailInput()).toHaveValue(` ${email} `);
  await forgotPasswordPage.getSendInstructionsButton().click();

  await expect(forgotPasswordPage.getRecoveryConfirmation()).toBeVisible();
  await ScreenshotUtil.takeScreenshot(
    page,
    "vorqard-forgot-password-confirmation",
    testInfo,
  );
});

test("TC_FP_016: Back to Sign In returns to the login page", async ({ page }) => {
  const forgotPasswordPage = new ForgotPasswordPage(page);
  await forgotPasswordPage.open();
  await forgotPasswordPage.getBackToSignInLink().click();

  await expect(page).toHaveURL(/\/login$/);
  await expect(new LoginPage(page).getLoginHeading()).toBeVisible();
});

test("TC_FP_020: forgot-password page fits desktop, tablet, and mobile viewports", async ({
  page,
}) => {
  const forgotPasswordPage = new ForgotPasswordPage(page);
  await forgotPasswordPage.open();

  for (const viewport of [
    { width: 1440, height: 900 },
    { width: 768, height: 1024 },
    { width: 375, height: 812 },
  ]) {
    await page.setViewportSize(viewport);
    await expect(forgotPasswordPage.getHeading()).toBeVisible();
    await expect(forgotPasswordPage.getEmailInput()).toBeVisible();
    await expect(forgotPasswordPage.getSendInstructionsButton()).toBeVisible();
    await expect(
      page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).resolves.toBe(true);

    for (const locator of [
      forgotPasswordPage.getEmailInput(),
      forgotPasswordPage.getSendInstructionsButton(),
    ]) {
      const bounds = await locator.boundingBox();
      if (bounds === null) {
        throw new Error("Responsive control should have a visible bounding box.");
      }

      expect(bounds.x).toBeGreaterThanOrEqual(0);
      expect(bounds.x + bounds.width).toBeLessThanOrEqual(viewport.width);
    }
  }
});
