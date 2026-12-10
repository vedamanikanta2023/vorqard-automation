import { Locator, Page } from "@playwright/test";

export class SignupLocators {
  constructor(private readonly page: Page) {}

  createAccountHeading(): Locator {
    return this.page.getByRole("heading", {
      name: "Create Account",
      exact: true,
    });
  }

  organizationNameInput(): Locator {
    return this.page.getByRole("textbox", {
      name: "Enter hospital or organization name",
    });
  }

  administratorNameInput(): Locator {
    return this.page.getByRole("textbox", { name: "Administrator name" });
  }

  organizationTypeButton(): Locator {
    return this.page.getByRole("button", { name: "Select Type", exact: true });
  }

  countrySelector(): Locator {
    return this.page.getByRole("combobox", { name: "Country selector" });
  }

  businessEmailInput(): Locator {
    return this.page.getByRole("textbox", { name: "admin@company.com" });
  }

  signUpButton(): Locator {
    return this.page.getByRole("button", { name: "Sign Up", exact: true });
  }

  loginLink(): Locator {
    return this.page.getByRole("link", { name: "Login", exact: true });
  }

  errorAlert(): Locator {
    return this.page.getByRole("alert");
  }
}
