import { Page } from "@playwright/test";

export const forgotPasswordLocators = (page: Page) => ({
  pharma_forgotPassword_Image_logo: page.getByRole("img", { name: "Vorqard Logo" }),
  pharma_forgotPassword_Heading_heading: page.getByRole("heading", {
    name: "Forgot Password",
    exact: true,
  }),
  pharma_forgotPassword_Text_description: page.getByText(
    "Enter your registered email address to receive password recovery instructions.",
    { exact: true },
  ),
  pharma_forgotPassword_Input_emailInput: page.getByRole("textbox", { name: "Email" }),
  pharma_forgotPassword_Button_sendInstructionsButton: page.getByRole("button", {
    name: "Send Reset Instructions",
    exact: true,
  }),
  pharma_forgotPassword_Link_backToSignInLink: page.getByRole("link", {
    name: "Back to Sign In",
    exact: true,
  }),
  pharma_forgotPassword_Text_recoveryConfirmation: page.getByText(
    /check your email|email.*sent|instructions.*sent|if.*(account|email).*(exist|registered)/i,
  ),
});
