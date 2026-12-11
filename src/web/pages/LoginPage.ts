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
    return this.locators.pharma_login_Input_emailInput;
  }

  getPasswordInput(): Locator {
    return this.locators.pharma_login_Input_passwordInput;
  }

  getLoginButton(): Locator {
    return this.locators.pharma_login_Button_submitButton;
  }

  getLoginHeading(): Locator {
    return this.locators.pharma_login_Heading_heading;
  }

  getLogo(): Locator {
    return this.locators.pharma_login_Image_logo;
  }

  getDescription(): Locator {
    return this.locators.pharma_login_Text_description;
  }

  getWelcomeHeading(): Locator {
    return this.locators.pharma_login_Heading_welcomeHeading;
  }

  getPasswordToggle(): Locator {
    return this.locators.pharma_login_Button_passwordToggle;
  }

  getForgotPasswordLink(): Locator {
    return this.locators.pharma_login_Link_forgotPasswordLink;
  }

  getForgotPasswordHeading(): Locator {
    return this.locators.pharma_login_Heading_forgotPasswordHeading;
  }

  getSignupLink(): Locator {
    return this.locators.pharma_login_Link_signupLink;
  }

  async signIn(identifier: string, password: string): Promise<void> {
    await this.getEmailInput().fill(identifier);
    await this.getPasswordInput().fill(password);
    await this.getLoginButton().click();
  }
}
