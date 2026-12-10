import { Page } from "@playwright/test";

export const signupLocators = (page: Page) => ({
  signup_createAccountHeading: page.getByRole("heading", {
    name: "Create Account",
    exact: true,
  }),
  signup_organizationNameInput: page.getByRole("textbox", {
    name: "Enter hospital or organization name",
  }),
  signup_administratorNameInput: page.getByRole("textbox", {
    name: "Administrator name",
  }),
  signup_contactNumberInput: page.locator('input[type="tel"]'),
  signup_organizationTypeButton: page.getByRole("button", {
    name: "Select Type",
    exact: true,
  }),
  signup_countrySelector: page.getByRole("combobox", {
    name: "Country selector",
  }),
  signup_businessEmailInput: page.getByRole("textbox", {
    name: "admin@company.com",
  }),
  signup_button: page.getByRole("button", { name: "Sign Up", exact: true }),
  signup_loginLink: page.getByRole("link", { name: "Login", exact: true }),
  signup_errorAlert: page.getByRole("alert"),
  signup_organizationNameRequiredError: page
    .getByText("Organization / Hospital name is required.", { exact: true })
    .last(),
  signup_administratorNameRequiredError: page.getByText(
    "Full name is required.",
    { exact: true },
  ),
  signup_organizationTypeRequiredError: page.getByText(
    "Please select an organization type.",
    { exact: true },
  ),
  signup_contactNumberRequiredError: page.getByText(
    "Contact number is required.",
    { exact: true },
  ),
  signup_businessEmailRequiredError: page.getByText(
    "Business email is required.",
    { exact: true },
  ),
  signup_hospitalOption: page.getByText("Hospital", { exact: true }),
  signup_clinicOption: page.getByText("Clinic", { exact: true }),
  signup_pharmacyOption: page.getByText("Pharmacy", { exact: true }),
  signup_laboratoryOption: page.getByText("Laboratory", { exact: true }),
  signup_verificationHeading: page.getByRole("heading", {
    name: "Verify Your Account",
    exact: true,
  }),
  signup_verificationMessage: page.getByText(
    "We have sent a verification email to",
    { exact: false },
  ),
  signup_verificationEmail: (email: string) =>
    page.getByText(email, { exact: true }),
});
