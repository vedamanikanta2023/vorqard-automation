import { expect, Page } from "@playwright/test";
import { signupLocators } from "../locators/SignupLocators";

export interface SignupTestData {
  organizationName: string;
  fullName: string;
  organizationType: "Pharmacy";
  countryCode: string;
  contactNumber: string;
  businessEmail: string;
}

export class SignupPage {
  private readonly locators;

  constructor(private readonly page: Page) {
    this.locators = signupLocators(page);
  }

  async open(): Promise<void> {
    await this.page.goto("/signup");
  }

  async submitEmptyForm(): Promise<void> {
    await this.locators.signup_button.click();
  }

  async fillForm(data: SignupTestData): Promise<void> {
    await this.locators.signup_organizationNameInput.fill(data.organizationName);
    await this.locators.signup_administratorNameInput.fill(data.fullName);
    await this.locators.signup_organizationTypeButton.click();
    await this.locators.signup_pharmacyOption.click();
    await this.locators.signup_contactNumberInput.fill(data.contactNumber);
    await this.locators.signup_businessEmailInput.fill(data.businessEmail);
  }

  async submitForm(): Promise<void> {
    await this.locators.signup_button.click();
  }

  async expectSubmissionAccepted(email: string): Promise<void> {
    await expect(this.locators.signup_verificationHeading).toBeVisible();
    await expect(this.locators.signup_verificationMessage).toBeVisible();
    await expect(this.locators.signup_verificationEmail(email)).toBeVisible();
  }

  async expectRequiredFieldErrors(): Promise<void> {
    await expect(this.locators.signup_organizationNameRequiredError).toBeVisible();
    await expect(this.locators.signup_administratorNameRequiredError).toBeVisible();
    await expect(this.locators.signup_organizationTypeRequiredError).toBeVisible();
    await expect(this.locators.signup_contactNumberRequiredError).toBeVisible();
    await expect(this.locators.signup_businessEmailRequiredError).toBeVisible();
  }

  async expectOrganizationTypeOptions(): Promise<void> {
    await this.locators.signup_organizationTypeButton.click();
    await expect(this.locators.signup_hospitalOption).toBeVisible();
    await expect(this.locators.signup_clinicOption).toBeVisible();
    await expect(this.locators.signup_pharmacyOption).toBeVisible();
    await expect(this.locators.signup_laboratoryOption).toBeVisible();
    await this.locators.signup_organizationTypeButton.click();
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
