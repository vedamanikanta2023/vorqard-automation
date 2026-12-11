import { Locator, Page } from "@playwright/test";
import { forgotPasswordLocators } from "../locators/ForgotPasswordLocators";

export class ForgotPasswordPage {
  private readonly locators;

  constructor(private readonly page: Page) {
    this.locators = forgotPasswordLocators(page);
  }

  async open(): Promise<void> {
    await this.page.goto("/forgot-password");
  }

  getLogo(): Locator {
    return this.locators.pharma_forgotPassword_Image_logo;
  }

  getHeading(): Locator {
    return this.locators.pharma_forgotPassword_Heading_heading;
  }

  getDescription(): Locator {
    return this.locators.pharma_forgotPassword_Text_description;
  }

  getEmailInput(): Locator {
    return this.locators.pharma_forgotPassword_Input_emailInput;
  }

  getSendInstructionsButton(): Locator {
    return this.locators.pharma_forgotPassword_Button_sendInstructionsButton;
  }

  getBackToSignInLink(): Locator {
    return this.locators.pharma_forgotPassword_Link_backToSignInLink;
  }

  getRecoveryConfirmation(): Locator {
    return this.locators.pharma_forgotPassword_Text_recoveryConfirmation;
  }
}
