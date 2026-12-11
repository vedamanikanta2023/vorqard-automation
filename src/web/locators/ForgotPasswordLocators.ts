import { Page } from "@playwright/test";

export const forgotPasswordLocators = (page: Page) => ({
  logo: page.getByRole("img", { name: "Vorqard Logo" }),
  heading: page.getByRole("heading", {
    name: "Forgot Password",
    exact: true,
  }),
  description: page.getByText(
    "Enter your registered email address to receive password recovery instructions.",
    { exact: true },
  ),
  emailInput: page.getByRole("textbox", { name: "Email" }),
  sendInstructionsButton: page.getByRole("button", {
    name: "Send Reset Instructions",
    exact: true,
  }),
  backToSignInLink: page.getByRole("link", {
    name: "Back to Sign In",
    exact: true,
  }),
  recoveryConfirmation: page.getByText(
    /check your email|email.*sent|instructions.*sent|if.*(account|email).*(exist|registered)/i,
  ),
});
