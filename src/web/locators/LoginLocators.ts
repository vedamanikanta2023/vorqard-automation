import { Page } from "@playwright/test";

export const loginLocators = (page: Page) => ({
  login_logo: page.getByRole("img", { name: "Vorqard Logo" }),
  login_emailInput: page.getByRole("textbox", { name: "Email" }),
  login_passwordInput: page.getByRole("textbox", { name: "Password" }),
  login_passwordToggle: page
    .getByRole("textbox", { name: "Password" })
    .locator("..")
    .getByRole("button"),
  login_button: page.getByRole("button", { name: "Login", exact: true }),
  login_heading: page.getByRole("heading", { name: "Login", exact: true }),
  login_description: page.getByText("Enter your email to Login", {
    exact: true,
  }),
  login_welcomeHeading: page.getByRole("heading", {
    name: "Welcome Back !",
    exact: true,
  }),
  login_forgotPasswordLink: page.getByRole("link", {
    name: "Forgot Password?",
    exact: true,
  }),
  login_forgotPasswordHeading: page.getByRole("heading", {
    name: "Forgot Password",
    exact: true,
  }),
  login_signupLink: page.getByRole("link", { name: "Sign Up", exact: true }),
});
