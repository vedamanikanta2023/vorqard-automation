import { expect, Locator, Page } from "@playwright/test";
import { signupLocators } from "../locators/SignupLocators";

export interface SignupTestData {
  organizationName: string;
  fullName: string;
  organizationType: "Hospital" | "Clinic" | "Pharmacy" | "Laboratory";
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
    await this.getOrganizationTypeOption(data.organizationType).click();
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
    await expect(this.locators.signup_logo).toBeVisible();
    await expect(this.locators.signup_createAccountHeading).toBeVisible();
    await expect(this.locators.signup_description).toBeVisible();
    await expect(this.locators.signup_organizationNameInput).toBeVisible();
    await expect(this.locators.signup_administratorNameInput).toBeVisible();
    await expect(this.locators.signup_organizationTypeButton).toBeVisible();
    await expect(this.locators.signup_countrySelector).toBeVisible();
    await expect(this.locators.signup_businessEmailInput).toBeVisible();
    await expect(this.locators.signup_button).toBeVisible();
    await expect(this.locators.signup_loginLink).toBeVisible();
    await expect(this.locators.signup_errorAlert).toBeHidden();
  }

  getLogo(): Locator {
    return this.locators.signup_logo;
  }

  getDescription(): Locator {
    return this.locators.signup_description;
  }

  getPromotionalHeading(): Locator {
    return this.locators.signup_promotionalHeading;
  }

  getPromotionalDescription(): Locator {
    return this.locators.signup_promotionalDescription;
  }

  getHealthcareFeatureHeadings(): Locator[] {
    return [
      this.locators.signup_hipaaFeature,
      this.locators.signup_patientManagementFeature,
      this.locators.signup_analyticsFeature,
      this.locators.signup_availabilityFeature,
    ];
  }

  getExplorePlatformLink(): Locator {
    return this.locators.signup_explorePlatformLink;
  }

  getOrganizationNameInput(): Locator {
    return this.locators.signup_organizationNameInput;
  }

  getFullNameInput(): Locator {
    return this.locators.signup_administratorNameInput;
  }

  getOrganizationTypeButton(): Locator {
    return this.locators.signup_organizationTypeTrigger;
  }

  getOrganizationTypeOption(
    organizationType: SignupTestData["organizationType"],
  ): Locator {
    return this.page.getByText(organizationType, { exact: true });
  }

  getContactNumberInput(): Locator {
    return this.locators.signup_contactNumberInput;
  }

  getCountrySelector(): Locator {
    return this.locators.signup_countrySelector;
  }

  getBusinessEmailInput(): Locator {
    return this.locators.signup_businessEmailInput;
  }

  getSignUpButton(): Locator {
    return this.locators.signup_button;
  }

  getLoginLink(): Locator {
    return this.locators.signup_loginLink;
  }
}
