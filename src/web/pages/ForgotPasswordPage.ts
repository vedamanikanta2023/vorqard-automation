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
    return this.locators.logo;
  }

  getHeading(): Locator {
    return this.locators.heading;
  }

  getDescription(): Locator {
    return this.locators.description;
  }

  getEmailInput(): Locator {
    return this.locators.emailInput;
  }

  getSendInstructionsButton(): Locator {
    return this.locators.sendInstructionsButton;
  }

  getBackToSignInLink(): Locator {
    return this.locators.backToSignInLink;
  }

  getRecoveryConfirmation(): Locator {
    return this.locators.recoveryConfirmation;
  }
}
