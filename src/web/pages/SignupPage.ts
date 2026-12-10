import { expect, Page } from "@playwright/test";
import { signupLocators } from "../locators/SignupLocators";

export class SignupPage {
  private readonly locators;

  constructor(private readonly page: Page) {
    this.locators = signupLocators(page);
  }

  async open(): Promise<void> {
    await this.page.goto("/signup");
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/signup$/);
    await expect(this.page).toHaveTitle(/Vorqard/i);
    await expect(this.locators.signup_createAccountHeading).toBeVisible();
    await expect(this.locators.signup_organizationNameInput).toBeVisible();
    await expect(this.locators.signup_administratorNameInput).toBeVisible();
    await expect(this.locators.signup_organizationTypeButton).toBeVisible();
    await expect(this.locators.signup_countrySelector).toBeVisible();
    await expect(this.locators.signup_businessEmailInput).toBeVisible();
    await expect(this.locators.signup_button).toBeVisible();
    await expect(this.locators.signup_loginLink).toBeVisible();
    await expect(this.locators.signup_errorAlert).toBeHidden();
  }
}
