import { Locator, Page } from "@playwright/test";
import { loginLocators } from "../locators/LoginLocators";

export class LoginPage {
  private readonly locators;

  constructor(private readonly page: Page) {
    this.locators = loginLocators(page);
  }

  async open(): Promise<void> {
    await this.page.goto("/login");
  }

  getEmailInput(): Locator {
    return this.locators.login_emailInput;
  }

  getPasswordInput(): Locator {
    return this.locators.login_passwordInput;
  }

  getLoginButton(): Locator {
    return this.locators.login_button;
  }

  getLoginHeading(): Locator {
    return this.locators.login_heading;
  }

  getLogo(): Locator {
    return this.locators.login_logo;
  }

  getDescription(): Locator {
    return this.locators.login_description;
  }

  getWelcomeHeading(): Locator {
    return this.locators.login_welcomeHeading;
  }

  getPasswordToggle(): Locator {
    return this.locators.login_passwordToggle;
  }

  getForgotPasswordLink(): Locator {
    return this.locators.login_forgotPasswordLink;
  }

  getForgotPasswordHeading(): Locator {
    return this.locators.login_forgotPasswordHeading;
  }

  getSignupLink(): Locator {
    return this.locators.login_signupLink;
  }

  async signIn(identifier: string, password: string): Promise<void> {
    await this.getEmailInput().fill(identifier);
    await this.getPasswordInput().fill(password);
    await this.getLoginButton().click();
  }
}
