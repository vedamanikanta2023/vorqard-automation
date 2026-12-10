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

  async signIn(email: string, password: string): Promise<void> {
    await this.getEmailInput().fill(email);
    await this.getPasswordInput().fill(password);
    await this.getLoginButton().click();
  }
}
