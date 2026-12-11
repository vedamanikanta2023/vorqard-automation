import { Page } from "@playwright/test";

export const loginLocators = (page: Page) => ({
  pharma_login_Image_logo: page.getByRole("img", { name: "Vorqard Logo" }),
  pharma_login_Input_emailInput: page.getByRole("textbox", { name: "Email" }),
  pharma_login_Input_passwordInput: page.getByRole("textbox", { name: "Password" }),
  pharma_login_Button_passwordToggle: page
    .getByRole("textbox", { name: "Password" })
    .locator("..")
    .getByRole("button"),
  pharma_login_Button_submitButton: page.getByRole("button", {
    name: "Login",
    exact: true,
  }),
  pharma_login_Heading_heading: page.getByRole("heading", { name: "Login", exact: true }),
  pharma_login_Text_description: page.getByText("Enter your email to Login", {
    exact: true,
  }),
  pharma_login_Heading_welcomeHeading: page.getByRole("heading", {
    name: "Welcome Back !",
    exact: true,
  }),
  pharma_login_Link_forgotPasswordLink: page.getByRole("link", {
    name: "Forgot Password?",
    exact: true,
  }),
  pharma_login_Heading_forgotPasswordHeading: page.getByRole("heading", {
    name: "Forgot Password",
    exact: true,
  }),
  pharma_login_Link_signupLink: page.getByRole("link", { name: "Sign Up", exact: true }),
});
