
import { expect, test } from "@playwright/test";
import { SignupPage } from "../../src/web/pages/SignupPage";
import { ScreenshotUtil } from "../../src/utils/ScreenshotUtil";
import { createSignupTestData } from "./utils/signupTestData";

test("TC_SIGNUP_001: Verify signup page, form validations and successful submission", async (
  { page },
  testInfo,
) => {
  const runtimeErrors: string[] = [];

  // Capture uncaught browser JavaScript errors.
  page.on("pageerror", (error) => {
    runtimeErrors.push(error.message);
  });

  const signupPage = new SignupPage(page);

  await test.step("1. Verify signup page loads successfully", async () => {
    await signupPage.open();
    await signupPage.expectLoaded();

    expect(
      runtimeErrors,
      "Signup page should not have uncaught runtime errors",
    ).toEqual([]);

    await ScreenshotUtil.takeScreenshot(
      page,
      "vorqard-signup-page",
      testInfo,
    );
  });

  await test.step("2. Verify required field validations", async () => {
    await signupPage.submitEmptyForm();

    await signupPage.expectRequiredFieldErrors();

    await ScreenshotUtil.takeScreenshot(
      page,
      "vorqard-signup-required-validation",
      testInfo,
    );
  });

  await test.step("3. Verify organization type options", async () => {
    await signupPage.expectOrganizationTypeOptions();
  });

  // Live account creation is optional.
  if (process.env.RUN_SIGNUP_SUBMISSION === "true") {
    await test.step("4. Complete signup form with valid pharmacy details", async () => {
      const signupData = createSignupTestData();

      await signupPage.fillForm(signupData);
      await signupPage.submitForm();

      await signupPage.expectSubmissionAccepted(
        signupData.businessEmail,
      );

      await ScreenshotUtil.takeScreenshot(
        page,
        "vorqard-signup-success",
        testInfo,
      );
    });
  } else {
    console.log(
      "Live signup submission skipped. Set RUN_SIGNUP_SUBMISSION=true to enable it.",
    );
  }

  await test.step("5. Verify no uncaught runtime errors occurred", async () => {
    expect(
      runtimeErrors,
      "Signup flow should not have uncaught runtime errors",
    ).toEqual([]);
  });
});
