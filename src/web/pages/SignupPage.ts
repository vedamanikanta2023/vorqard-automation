import { expect, Page } from "@playwright/test";
import { SignupLocators } from "../locators/SignupLocators";

export class SignupPage {
  private readonly locators: SignupLocators;

  constructor(private readonly page: Page) {
    this.locators = new SignupLocators(page);
  }

  async open(): Promise<void> {
    await this.page.goto("/signup");
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/signup$/);
    await expect(this.page).toHaveTitle(/Vorqard/i);
    await expect(this.locators.createAccountHeading()).toBeVisible();
    await expect(this.locators.organizationNameInput()).toBeVisible();
    await expect(this.locators.administratorNameInput()).toBeVisible();
    await expect(this.locators.organizationTypeButton()).toBeVisible();
    await expect(this.locators.countrySelector()).toBeVisible();
    await expect(this.locators.businessEmailInput()).toBeVisible();
    await expect(this.locators.signUpButton()).toBeVisible();
    await expect(this.locators.loginLink()).toBeVisible();
    await expect(this.locators.errorAlert()).toBeHidden();
  }
}
