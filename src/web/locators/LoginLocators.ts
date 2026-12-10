import { Locator, Page } from "@playwright/test";

export class LoginLocators {
  constructor(private readonly page: Page) {}

  emailInput(): Locator {
    return this.page.getByRole("textbox", { name: "Email" });
  }

  passwordInput(): Locator {
    return this.page.getByRole("textbox", { name: "Password" });
  }

  loginButton(): Locator {
    return this.page.getByRole("button", { name: "Login", exact: true });
  }

  loginHeading(): Locator {
    return this.page.getByRole("heading", { name: "Login", exact: true });
  }
}
