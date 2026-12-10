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
});
