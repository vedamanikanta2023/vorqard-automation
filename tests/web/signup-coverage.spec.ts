import { expect, Page, test, TestInfo } from "@playwright/test";
import { ScreenshotUtil } from "../../src/utils/ScreenshotUtil";
import {
  SignupPage,
  SignupTestData,
} from "../../src/web/pages/SignupPage";

const sampleSignupData: SignupTestData = {
  organizationName: "Sai Hospital",
  fullName: "Swaroop Kumar",
  organizationType: "Hospital",
  countryCode: "+91",
  contactNumber: "9876543210",
  businessEmail: "admin@example.com",
};

async function fillValidForm(
  signupPage: SignupPage,
  overrides: Partial<SignupTestData> = {},
): Promise<void> {
  await signupPage.fillForm({ ...sampleSignupData, ...overrides });
}

async function captureScreenshot(
  page: Page,
  testInfo: TestInfo,
  screenshotName: string,
): Promise<void> {
  await ScreenshotUtil.takeScreenshot(page, screenshotName, testInfo);
}

test("TC_SIGNUP_002-006, TC_SIGNUP_008: signup branding, promotional content, and form layout", async ({
  page,
}, testInfo) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const signupPage = new SignupPage(page);
  await signupPage.open();
  await signupPage.expectLoaded();

  await expect(signupPage.getLogo()).toBeVisible();
  await expect(signupPage.getDescription()).toBeVisible();
  await expect(signupPage.getPromotionalHeading()).toBeVisible();
  await expect(signupPage.getPromotionalDescription()).toBeVisible();

  for (const heading of signupPage.getHealthcareFeatureHeadings()) {
    await expect(heading).toBeVisible();
  }
  for (const description of [
    "Enterprise-grade security",
    "Streamline your operations",
    "Data-driven insights",
    "Always here for you",
  ]) {
    await expect(page.getByText(description, { exact: true })).toBeVisible();
  }
  expect(await page.getByRole("img").count()).toBeGreaterThanOrEqual(5);

  const controls = [
    signupPage.getOrganizationNameInput(),
    signupPage.getFullNameInput(),
    signupPage.getOrganizationTypeButton(),
    signupPage.getContactNumberInput(),
    signupPage.getBusinessEmailInput(),
    signupPage.getSignUpButton(),
  ];
  const controlBounds: {
    x: number;
    y: number;
    width: number;
    height: number;
  }[] = [];
  for (const control of controls) {
    const bounds = await control.boundingBox();
    expect(bounds).not.toBeNull();
    if (bounds === null) {
      throw new Error("Signup form control should have a bounding box.");
    }
    expect(bounds.x).toBeGreaterThanOrEqual(0);
    expect(bounds.x + bounds.width).toBeLessThanOrEqual(1440);
    controlBounds.push(bounds);
  }
  for (let left = 0; left < controlBounds.length; left += 1) {
    for (let right = left + 1; right < controlBounds.length; right += 1) {
      const first = controlBounds[left];
      const second = controlBounds[right];
      const overlapX =
        first.x < second.x + second.width &&
        first.x + first.width > second.x;
      const overlapY =
        first.y < second.y + second.height &&
        first.y + first.height > second.y;
      expect(overlapX && overlapY).toBe(false);
    }
  }
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  await captureScreenshot(
    page,
    testInfo,
    "vorqard-signup-TC_SIGNUP_002-006_008",
  );
});

test("TC_SIGNUP_007: Explore Platform opens the information site", async ({
  page,
}, testInfo) => {
  const signupPage = new SignupPage(page);
  await signupPage.open();

  const popupPromise = page.waitForEvent("popup");
  await signupPage.getExplorePlatformLink().click();
  const popup = await popupPromise;
  await expect(popup).toHaveURL("https://www.vorqard.com/");
  await captureScreenshot(
    popup,
    testInfo,
    "vorqard-signup-TC_SIGNUP_007-explore-platform",
  );
  await popup.close();
});

test("TC_SIGNUP_009-010: organization name field accepts valid text", async ({
  page,
}, testInfo) => {
  const signupPage = new SignupPage(page);
  await signupPage.open();
  const organizationName = signupPage.getOrganizationNameInput();

  await expect(organizationName).toBeVisible();
  await organizationName.fill("Careplus");
  await expect(organizationName).toHaveValue("Careplus");
  await captureScreenshot(
    page,
    testInfo,
    "vorqard-signup-TC_SIGNUP_009-organization-name",
  );
  await organizationName.fill("Sai Hospital");
  await expect(organizationName).toHaveValue("Sai Hospital");
  await captureScreenshot(
    page,
    testInfo,
    "vorqard-signup-TC_SIGNUP_010-valid-organization-name",
  );
});

test("TC_SIGNUP_012-013: organization name rejects numeric-only and handles special characters", async ({
  page,
}, testInfo) => {
  const signupPage = new SignupPage(page);
  await signupPage.open();
  const organizationName = signupPage.getOrganizationNameInput();

  await organizationName.fill("123456");
  await signupPage.getSignUpButton().click();
  await expect(
    page.getByText("Cannot consist only of numbers.", { exact: true }).last(),
  ).toBeVisible();
  await captureScreenshot(
    page,
    testInfo,
    "vorqard-signup-TC_SIGNUP_012-numeric-organization-name",
  );

  await organizationName.fill("@#$%^&*");
  await expect(organizationName).not.toHaveValue("@#$%^&*");
  await captureScreenshot(
    page,
    testInfo,
    "vorqard-signup-TC_SIGNUP_013-special-organization-name",
  );
});

test("TC_SIGNUP_014: organization name accepts surrounding spaces without required validation", async ({
  page,
}, testInfo) => {
  const signupPage = new SignupPage(page);
  await signupPage.open();
  const organizationName = signupPage.getOrganizationNameInput();

  await organizationName.fill(" Sai Hospital ");
  await expect(organizationName).toHaveValue(/Sai Hospital/);
  await signupPage.getSignUpButton().click();
  await expect(
    page.getByText("Organization / Hospital name is required.", {
      exact: true,
    }),
  ).toBeHidden();
  await captureScreenshot(
    page,
    testInfo,
    "vorqard-signup-TC_SIGNUP_014-organization-name-spaces",
  );
});

test("TC_SIGNUP_015: organization name enforces the 100-character limit", async ({
  page,
}, testInfo) => {
  const signupPage = new SignupPage(page);
  await signupPage.open();
  const organizationName = signupPage.getOrganizationNameInput();

  await expect(organizationName).toHaveAttribute("maxlength", "100");
  await organizationName.fill("x".repeat(250));
  await expect(organizationName).toHaveValue("x".repeat(100));
  await captureScreenshot(
    page,
    testInfo,
    "vorqard-signup-TC_SIGNUP_015-organization-name-limit",
  );
});

test("TC_SIGNUP_016-017, TC_SIGNUP_019-020, TC_SIGNUP_022: full name input and validation", async ({
  page,
}, testInfo) => {
  const signupPage = new SignupPage(page);
  await signupPage.open();
  const fullName = signupPage.getFullNameInput();

  await expect(fullName).toBeVisible();
  await fullName.fill("Swaroop Kumar");
  await expect(fullName).toHaveValue("Swaroop Kumar");
  await captureScreenshot(
    page,
    testInfo,
    "vorqard-signup-TC_SIGNUP_016-017-valid-full-name",
  );
  await fullName.fill("123456");
  await expect(fullName).toHaveValue("");
  await captureScreenshot(
    page,
    testInfo,
    "vorqard-signup-TC_SIGNUP_019-numeric-full-name",
  );
  await fullName.fill("@#$%");
  await expect(fullName).not.toHaveValue("@#$%");
  await captureScreenshot(
    page,
    testInfo,
    "vorqard-signup-TC_SIGNUP_020-special-full-name",
  );
  await expect(fullName).toHaveAttribute("maxlength", "100");
  await fullName.fill("x".repeat(250));
  await expect(fullName).toHaveValue("x".repeat(100));
  await captureScreenshot(
    page,
    testInfo,
    "vorqard-signup-TC_SIGNUP_022-full-name-limit",
  );
});

test("TC_SIGNUP_021: full name trims leading, trailing, and repeated spaces", async ({
  page,
}, testInfo) => {
  const signupPage = new SignupPage(page);
  await signupPage.open();
  const fullName = signupPage.getFullNameInput();

  await fullName.fill(" Swaroop   Kumar  ");
  await captureScreenshot(
    page,
    testInfo,
    "vorqard-signup-TC_SIGNUP_021-full-name-spaces",
  );
  await expect(fullName).toHaveValue("Swaroop Kumar");
});

test("TC_SIGNUP_025-027, TC_SIGNUP_029-030: organization types can be selected and changed", async ({
  page,
}, testInfo) => {
  const signupPage = new SignupPage(page);
  await signupPage.open();

  for (const organizationType of ["Hospital", "Pharmacy", "Laboratory"] as const) {
    const trigger = signupPage.getOrganizationTypeButton();
    await trigger.click();
    const option = signupPage.getOrganizationTypeOption(organizationType);
    await expect(option).toBeVisible();
    await option.click();
    await expect(trigger).toHaveText(organizationType);
    await captureScreenshot(
      page,
      testInfo,
      `vorqard-signup-TC_SIGNUP_${organizationType.toLowerCase()}-selected`,
    );

    await page.getByRole("heading", { name: "Create Account" }).click();
    await expect(trigger).toHaveText(organizationType);
    await trigger.click();
    await expect(signupPage.getOrganizationTypeOption("Clinic")).toBeVisible();
    await page.getByRole("heading", { name: "Create Account" }).click();
  }
});

test("TC_SIGNUP_031-035, TC_SIGNUP_037-041: country selector and contact number input", async ({
  page,
}, testInfo) => {
  const signupPage = new SignupPage(page);
  await signupPage.open();
  const contactNumber = signupPage.getContactNumberInput();
  const countrySelector = signupPage.getCountrySelector();

  await expect(contactNumber).toBeVisible();
  await expect(countrySelector).toBeVisible();
  await expect(contactNumber).toHaveValue(/^\+91/);
  await captureScreenshot(
    page,
    testInfo,
    "vorqard-signup-TC_SIGNUP_031-032-contact-default",
  );

  await countrySelector.click();
  await expect(page.getByText("India+91", { exact: true })).toBeVisible();
  const unitedStates = page.getByText("United States+1", { exact: true });
  await expect(unitedStates).toBeVisible();
  expect(await page.locator('[role="option"]').count()).toBeGreaterThan(200);
  await unitedStates.click();
  await expect(contactNumber).toHaveValue(/^\+1/);
  await captureScreenshot(
    page,
    testInfo,
    "vorqard-signup-TC_SIGNUP_033-034-country-selection",
  );

  await countrySelector.click();
  await page.getByText("India+91", { exact: true }).click();
  await contactNumber.fill("9876543210");
  await expect(contactNumber).toHaveValue(/98765-43210/);
  await captureScreenshot(
    page,
    testInfo,
    "vorqard-signup-TC_SIGNUP_035-valid-contact-number",
  );

  await contactNumber.fill("987654321");
  await signupPage.getSignUpButton().click();
  await expect(
    page.getByText("Must be exactly 10 digits.", { exact: true }),
  ).toBeVisible();
  await captureScreenshot(
    page,
    testInfo,
    "vorqard-signup-TC_SIGNUP_037-short-contact-number",
  );

  await contactNumber.fill("987654321012");
  const longNumber = await contactNumber.inputValue();
  expect(longNumber.replace(/\D/g, "")).toBe("919876543210");
  await captureScreenshot(
    page,
    testInfo,
    "vorqard-signup-TC_SIGNUP_038-long-contact-number",
  );

  await contactNumber.fill("ABCDEFGHIJ");
  expect(await contactNumber.inputValue()).not.toMatch(/[A-Za-z]/);
  await captureScreenshot(
    page,
    testInfo,
    "vorqard-signup-TC_SIGNUP_039-alphabetic-contact-number",
  );
  await contactNumber.fill("@#$%^&*");
  expect(await contactNumber.inputValue()).toMatch(/^[+0-9 -]*$/);
  await captureScreenshot(
    page,
    testInfo,
    "vorqard-signup-TC_SIGNUP_040-special-contact-number",
  );
  await contactNumber.fill("98765 43210");
  await expect(contactNumber).toHaveValue(/98765-43210/);
  await captureScreenshot(
    page,
    testInfo,
    "vorqard-signup-TC_SIGNUP_041-contact-number-spaces",
  );
});

test("TC_SIGNUP_042-049: business email accepts valid addresses and rejects invalid formats", async ({
  page,
}, testInfo) => {
  const signupPage = new SignupPage(page);
  await signupPage.open();
  const businessEmail = signupPage.getBusinessEmailInput();

  await expect(businessEmail).toBeVisible();
  await businessEmail.fill("admin@company.com");
  await expect(businessEmail).toHaveValue("admin@company.com");
  await captureScreenshot(
    page,
    testInfo,
    "vorqard-signup-TC_SIGNUP_042-043-valid-business-email",
  );

  for (const [tcId, invalidEmail] of [
    ["045", "admincompany.com"],
    ["046", "admin@company"],
    ["047", "admin@@company.com"],
  ]) {
    await businessEmail.fill(invalidEmail);
    await signupPage.getSignUpButton().click();
    await expect(
      page.getByText("Please enter a valid business email address.", {
        exact: true,
      }),
    ).toBeVisible();
    await captureScreenshot(
      page,
      testInfo,
      `vorqard-signup-TC_SIGNUP_${tcId}-invalid-business-email`,
    );
  }

  await businessEmail.fill(" admin@company.com ");
  await expect(businessEmail).toHaveValue("admin@company.com");
  await captureScreenshot(
    page,
    testInfo,
    "vorqard-signup-TC_SIGNUP_048-business-email-spaces",
  );
  await businessEmail.fill("ADMIN@COMPANY.COM");
  await signupPage.getSignUpButton().click();
  await expect(
    page.getByText("Please enter a valid business email address.", {
      exact: true,
    }),
  ).toBeHidden();
  await captureScreenshot(
    page,
    testInfo,
    "vorqard-signup-TC_SIGNUP_049-uppercase-business-email",
  );
});

test("TC_SIGNUP_050: duplicate business email is rejected", async (
  { page },
  testInfo,
) => {
  const duplicateEmail = process.env.SIGNUP_DUPLICATE_TEST_EMAIL;
  if (!duplicateEmail) {
    test.skip(
      true,
      "Set SIGNUP_DUPLICATE_TEST_EMAIL to a registered mailbox you control to run duplicate-email verification.",
    );
    return;
  }

  const signupPage = new SignupPage(page);
  await signupPage.open();
  await fillValidForm(signupPage, { businessEmail: duplicateEmail });
  await signupPage.submitForm();
  await expect(
    page.getByText("An account with this business email already exists.", {
      exact: true,
    }),
  ).toBeVisible();
  await captureScreenshot(
    page,
    testInfo,
    "vorqard-signup-TC_SIGNUP_050-duplicate-business-email",
  );
});

test("TC_SIGNUP_052: signup is blocked when only the full name is missing", async ({
  page,
}, testInfo) => {
  const signupPage = new SignupPage(page);
  await signupPage.open();
  await fillValidForm(signupPage, { fullName: "" });
  await signupPage.submitForm();
  await expect(
    page.getByText("Full name is required.", { exact: true }).last(),
  ).toBeVisible();
  await captureScreenshot(
    page,
    testInfo,
    "vorqard-signup-TC_SIGNUP_052-full-name-required",
  );
});

test("TC_SIGNUP_054-056: duplicate clicks are blocked and API failure is shown", async ({
  page,
}, testInfo) => {
  const signupPage = new SignupPage(page);
  await signupPage.open();
  let postCount = 0;
  let signalRequestStarted: () => void = () => {};
  let releaseResponse: () => void = () => {};
  const requestStarted = new Promise<void>((resolve) => {
    signalRequestStarted = resolve;
  });
  const responseReleased = new Promise<void>((resolve) => {
    releaseResponse = resolve;
  });

  await page.route("**/*", async (route) => {
    if (route.request().method() === "POST") {
      postCount += 1;
      signalRequestStarted();
      await responseReleased;
      await route.fulfill({
        status: 500,
        contentType: "application/json",
        body: JSON.stringify({}),
      });
      return;
    }
    await route.continue();
  });

  await fillValidForm(signupPage);
  await signupPage.getSignUpButton().click();
  await requestStarted;
  const button = page.locator("form button").last();
  await expect(button).toBeDisabled();
  await captureScreenshot(
    page,
    testInfo,
    "vorqard-signup-TC_SIGNUP_054-055-submitting",
  );
  await button.click({ force: true });
  releaseResponse();

  await expect(
    page.getByText("Failed to submit onboarding request.", { exact: true }).last(),
  ).toBeVisible();
  expect(postCount).toBe(1);
  await captureScreenshot(
    page,
    testInfo,
    "vorqard-signup-TC_SIGNUP_056-api-failure",
  );
});

test("TC_SIGNUP_057: network interruption shows an error and retains entered values", async ({
  page,
}, testInfo) => {
  const signupPage = new SignupPage(page);
  await signupPage.open();
  await page.route("**/*", async (route) => {
    if (route.request().method() === "POST") {
      await route.abort("failed");
      return;
    }
    await route.continue();
  });

  await fillValidForm(signupPage);
  await signupPage.submitForm();

  await expect(
    page.getByText("Failed to submit onboarding request.", { exact: true }).last(),
  ).toBeVisible();
  await expect(signupPage.getOrganizationNameInput()).toHaveValue("Sai Hospital");
  await expect(signupPage.getFullNameInput()).toHaveValue("Swaroop Kumar");
  await expect(signupPage.getBusinessEmailInput()).toHaveValue(
    "admin@example.com",
  );
  await captureScreenshot(
    page,
    testInfo,
    "vorqard-signup-TC_SIGNUP_057-network-interruption",
  );
});

test("TC_SIGNUP_058: Login link returns to the login page", async (
  { page },
  testInfo,
) => {
  const signupPage = new SignupPage(page);
  await signupPage.open();
  await signupPage.getLoginLink().click();

  await expect(page).toHaveURL(/\/login$/);
  await expect(
    page.getByRole("heading", { name: "Login", exact: true }),
  ).toBeVisible();
  await captureScreenshot(
    page,
    testInfo,
    "vorqard-signup-TC_SIGNUP_058-login-navigation",
  );
});

test("TC_SIGNUP_059: signup submission exposes no password or OTP fields", async ({
  page,
}, testInfo) => {
  const signupPage = new SignupPage(page);
  await signupPage.open();
  await expect(page.locator('input[type="password"]')).toHaveCount(0);

  let requestProtocol: string | null = null;
  let requestContainsCredentialFields = false;
  await page.route("**/*", async (route) => {
    if (route.request().method() === "POST") {
      requestProtocol = new URL(route.request().url()).protocol;
      requestContainsCredentialFields = /password|otp|verification.?code/i.test(
        route.request().postData() ?? "",
      );
      await route.abort();
      return;
    }
    await route.continue();
  });

  await fillValidForm(signupPage);
  await signupPage.submitForm();
  await expect(page.getByRole("status")).toContainText(
    "Failed to submit onboarding request.",
  );
  expect(requestProtocol).toBe("https:");
  expect(requestContainsCredentialFields).toBe(false);

  const storageContainsCredentialFields = await page.evaluate(() => {
    const sensitiveName = /password|otp|verification.?code/i;
    for (const storage of [localStorage, sessionStorage]) {
      for (let index = 0; index < storage.length; index += 1) {
        const key = storage.key(index) ?? "";
        const value = storage.getItem(key) ?? "";
        if (sensitiveName.test(key) || sensitiveName.test(value)) {
          return true;
        }
      }
    }
    return false;
  });
  expect(storageContainsCredentialFields).toBe(false);
  expect(
    (await page.context().cookies()).some((cookie) =>
      /password|otp|verification.?code/i.test(cookie.name),
    ),
  ).toBe(false);
  await captureScreenshot(
    page,
    testInfo,
    "vorqard-signup-TC_SIGNUP_059-sensitive-field-check",
  );
});

test("TC_SIGNUP_060: signup organization field does not execute markup input", async ({
  page,
}, testInfo) => {
  const signupPage = new SignupPage(page);
  await signupPage.open();
  let dialogOpened = false;
  const runtimeErrors: string[] = [];
  page.on("dialog", async (dialog) => {
    dialogOpened = true;
    await dialog.dismiss();
  });
  page.on("pageerror", (error) => runtimeErrors.push(error.message));

  const organizationName = signupPage.getOrganizationNameInput();
  await organizationName.fill("<script>alert(1)</script>");
  await expect(organizationName).not.toHaveValue(/<|>/);
  await page.getByRole("heading", { name: "Create Account" }).click();

  expect(dialogOpened).toBe(false);
  expect(runtimeErrors).toEqual([]);
  await captureScreenshot(
    page,
    testInfo,
    "vorqard-signup-TC_SIGNUP_060-markup-input",
  );
});

test("TC_SIGNUP_062-064: signup page fits desktop, tablet, and mobile viewports", async ({
  page,
}, testInfo) => {
  const signupPage = new SignupPage(page);
  await signupPage.open();

  for (const viewport of [
    { width: 1440, height: 900 },
    { width: 768, height: 1024 },
    { width: 375, height: 812 },
  ]) {
    await page.setViewportSize(viewport);
    await expect(signupPage.getOrganizationNameInput()).toBeVisible();
    await expect(signupPage.getFullNameInput()).toBeVisible();
    await expect(signupPage.getOrganizationTypeButton()).toBeVisible();
    await expect(signupPage.getContactNumberInput()).toBeVisible();
    await expect(signupPage.getBusinessEmailInput()).toBeVisible();
    await expect(signupPage.getSignUpButton()).toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
    await captureScreenshot(
      page,
      testInfo,
      `vorqard-signup-${viewport.width === 1440 ? "desktop" : viewport.width === 768 ? "tablet" : "mobile"}`,
    );
  }

  await page.setViewportSize({ width: 768, height: 1024 });
  await page.evaluate(() => {
    document.documentElement.style.zoom = "200%";
  });
  await expect(signupPage.getSignUpButton()).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  await captureScreenshot(
    page,
    testInfo,
    "vorqard-signup-tablet-200-percent-scale",
  );
});

test("TC_SIGNUP_065: organization dropdown remains visible within the viewport", async ({
  page,
}, testInfo) => {
  const signupPage = new SignupPage(page);
  await signupPage.open();
  await signupPage.getOrganizationTypeButton().click();

  for (const option of ["Hospital", "Clinic", "Pharmacy", "Laboratory"] as const) {
    const locator = signupPage.getOrganizationTypeOption(option);
    await expect(locator).toBeVisible();
    const bounds = await locator.boundingBox();
    expect(bounds).not.toBeNull();
    if (bounds === null) {
      throw new Error("Organization option should have a visible bounding box.");
    }
    expect(bounds.x).toBeGreaterThanOrEqual(0);
    expect(bounds.x + bounds.width).toBeLessThanOrEqual(
      await page.evaluate(() => window.innerWidth),
    );
  }
  await captureScreenshot(
    page,
    testInfo,
    "vorqard-signup-TC_SIGNUP_065-dropdown",
  );
});

test("TC_SIGNUP_066: signup page refreshes safely after form data is entered", async ({
  page,
}, testInfo) => {
  const signupPage = new SignupPage(page);
  let postCount = 0;
  page.on("request", (request) => {
    if (
      request.method() === "POST" &&
      !/\/auth\/refresh(?:\?|$)/.test(request.url())
    ) {
      postCount += 1;
    }
  });
  await signupPage.open();
  await fillValidForm(signupPage);
  await page.reload();

  await signupPage.expectLoaded();
  expect(postCount).toBe(0);
  await expect(signupPage.getSignUpButton()).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Verify Your Account", exact: true }),
  ).toBeHidden();
  await captureScreenshot(
    page,
    testInfo,
    "vorqard-signup-TC_SIGNUP_066-after-refresh",
  );
});
