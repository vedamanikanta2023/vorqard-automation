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
    await this.locators.pharma_signup_Button_submitButton.click();
  }

  async fillForm(data: SignupTestData): Promise<void> {
    await this.locators.pharma_signup_Input_organizationNameInput.fill(data.organizationName);
    await this.locators.pharma_signup_Input_administratorNameInput.fill(data.fullName);
    await this.locators.pharma_signup_Button_organizationTypeButton.click();
    await this.getOrganizationTypeOption(data.organizationType).click();
    await this.locators.pharma_signup_Input_contactNumberInput.fill(data.contactNumber);
    await this.locators.pharma_signup_Input_businessEmailInput.fill(data.businessEmail);
  }

  async submitForm(): Promise<void> {
    await this.locators.pharma_signup_Button_submitButton.click();
  }

  async expectSubmissionAccepted(email: string): Promise<void> {
    await expect(this.locators.pharma_signup_Heading_verificationHeading).toBeVisible();
    await expect(this.locators.pharma_signup_Text_verificationMessage).toBeVisible();
    await expect(this.locators.pharma_signup_Text_verificationEmail(email)).toBeVisible();
  }

  async expectRequiredFieldErrors(): Promise<void> {
    await expect(this.locators.pharma_signup_Text_organizationNameRequiredError).toBeVisible();
    await expect(this.locators.pharma_signup_Text_administratorNameRequiredError).toBeVisible();
    await expect(this.locators.pharma_signup_Text_organizationTypeRequiredError).toBeVisible();
    await expect(this.locators.pharma_signup_Text_contactNumberRequiredError).toBeVisible();
    await expect(this.locators.pharma_signup_Text_businessEmailRequiredError).toBeVisible();
  }

  async expectOrganizationTypeOptions(): Promise<void> {
    await this.locators.pharma_signup_Button_organizationTypeButton.click();
    await expect(this.locators.pharma_signup_Option_hospitalOption).toBeVisible();
    await expect(this.locators.pharma_signup_Option_clinicOption).toBeVisible();
    await expect(this.locators.pharma_signup_Option_pharmacyOption).toBeVisible();
    await expect(this.locators.pharma_signup_Option_laboratoryOption).toBeVisible();
    await this.locators.pharma_signup_Button_organizationTypeButton.click();
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/signup$/);
    await expect(this.page).toHaveTitle(/Vorqard/i);
    await expect(this.locators.pharma_signup_Image_logo).toBeVisible();
    await expect(this.locators.pharma_signup_Heading_createAccountHeading).toBeVisible();
    await expect(this.locators.pharma_signup_Text_description).toBeVisible();
    await expect(this.locators.pharma_signup_Input_organizationNameInput).toBeVisible();
    await expect(this.locators.pharma_signup_Input_administratorNameInput).toBeVisible();
    await expect(this.locators.pharma_signup_Button_organizationTypeButton).toBeVisible();
    await expect(this.locators.pharma_signup_Select_countrySelector).toBeVisible();
    await expect(this.locators.pharma_signup_Input_businessEmailInput).toBeVisible();
    await expect(this.locators.pharma_signup_Button_submitButton).toBeVisible();
    await expect(this.locators.pharma_signup_Link_loginLink).toBeVisible();
    await expect(this.locators.pharma_signup_Alert_errorAlert).toBeHidden();
  }

  getLogo(): Locator {
    return this.locators.pharma_signup_Image_logo;
  }

  getDescription(): Locator {
    return this.locators.pharma_signup_Text_description;
  }

  getPromotionalHeading(): Locator {
    return this.locators.pharma_signup_Heading_promotionalHeading;
  }

  getPromotionalDescription(): Locator {
    return this.locators.pharma_signup_Text_promotionalDescription;
  }

  getHealthcareFeatureHeadings(): Locator[] {
    return [
      this.locators.pharma_signup_Heading_hipaaFeature,
      this.locators.pharma_signup_Heading_patientManagementFeature,
      this.locators.pharma_signup_Heading_analyticsFeature,
      this.locators.pharma_signup_Heading_availabilityFeature,
    ];
  }

  getExplorePlatformLink(): Locator {
    return this.locators.pharma_signup_Link_explorePlatformLink;
  }

  getOrganizationNameInput(): Locator {
    return this.locators.pharma_signup_Input_organizationNameInput;
  }

  getFullNameInput(): Locator {
    return this.locators.pharma_signup_Input_administratorNameInput;
  }

  getOrganizationTypeButton(): Locator {
    return this.locators.pharma_signup_Button_organizationTypeTrigger;
  }

  getOrganizationTypeOption(
    organizationType: SignupTestData["organizationType"],
  ): Locator {
    return this.page.getByText(organizationType, { exact: true });
  }

  getContactNumberInput(): Locator {
    return this.locators.pharma_signup_Input_contactNumberInput;
  }

  getCountrySelector(): Locator {
    return this.locators.pharma_signup_Select_countrySelector;
  }

  getBusinessEmailInput(): Locator {
    return this.locators.pharma_signup_Input_businessEmailInput;
  }

  getSignUpButton(): Locator {
    return this.locators.pharma_signup_Button_submitButton;
  }

  getLoginLink(): Locator {
    return this.locators.pharma_signup_Link_loginLink;
  }
}
