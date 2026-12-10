import { Locator, Page } from "@playwright/test";

export class LoginPage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> {
    await this.page.goto("/login");
  }

  getEmailInput(): Locator {
    return this.page.getByRole("textbox", { name: "Email" });
  }

  getPasswordInput(): Locator {
    return this.page.getByRole("textbox", { name: "Password" });
  }

  getLoginButton(): Locator {
    return this.page.getByRole("button", { name: "Login", exact: true });
  }
}
