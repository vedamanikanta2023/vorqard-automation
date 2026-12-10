import { Locator, Page } from "@playwright/test";
import { LoginLocators } from "../locators/LoginLocators";

export class LoginPage {
  private readonly locators: LoginLocators;

  constructor(private readonly page: Page) {
    this.locators = new LoginLocators(page);
  }

  async open(): Promise<void> {
    await this.page.goto("/login");
  }

  getEmailInput(): Locator {
    return this.locators.emailInput();
  }

  getPasswordInput(): Locator {
    return this.locators.passwordInput();
  }

  getLoginButton(): Locator {
    return this.locators.loginButton();
  }

  getLoginHeading(): Locator {
    return this.locators.loginHeading();
  }

  async signIn(email: string, password: string): Promise<void> {
    await this.getEmailInput().fill(email);
    await this.getPasswordInput().fill(password);
    await this.getLoginButton().click();
  }
}
