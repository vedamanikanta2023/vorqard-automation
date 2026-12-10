import { Page } from "@playwright/test";

export const loginLocators = (page: Page) => ({
  login_emailInput: page.getByRole("textbox", { name: "Email" }),
  login_passwordInput: page.getByRole("textbox", { name: "Password" }),
  login_button: page.getByRole("button", { name: "Login", exact: true }),
  login_heading: page.getByRole("heading", { name: "Login", exact: true }),
});
