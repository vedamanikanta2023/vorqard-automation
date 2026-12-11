import { Page } from "@playwright/test";

export const signupLocators = (page: Page) => ({
  signup_logo: page.getByRole("img", { name: "Vorqard Logo" }),
  signup_createAccountHeading: page.getByRole("heading", {
    name: "Create Account",
    exact: true,
  }),
  signup_description: page.getByText(
    "Complete registration to continue to clinical dashboard",
    { exact: true },
  ),
  signup_promotionalHeading: page.getByRole("heading", {
    name: "Empowering Healthcare. Enhancing Lives.",
    exact: true,
  }),
  signup_promotionalDescription: page.getByText(
    "Join thousands of healthcare providers who trust Vorqard to deliver exceptional patient care.",
    { exact: true },
  ),
  signup_hipaaFeature: page.getByRole("heading", {
    name: "HIPAA Compliant",
    exact: true,
  }),
  signup_patientManagementFeature: page.getByRole("heading", {
    name: "Smart Patient Management",
    exact: true,
  }),
  signup_analyticsFeature: page.getByRole("heading", {
    name: "Real-time Analytics",
    exact: true,
  }),
  signup_availabilityFeature: page.getByRole("heading", {
    name: "24/7 Availability",
    exact: true,
  }),
  signup_explorePlatformLink: page.getByRole("link", {
    name: /Explore Platform/i,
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
  signup_organizationTypeTrigger: page.getByRole("button", {
    name: /^(Select Type|Hospital|Clinic|Pharmacy|Laboratory)$/,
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
  signup_businessEmailInvalidError: page.getByText(
    "Please enter a valid business email address.",
    { exact: true },
  ),
  signup_hospitalOption: page.getByText("Hospital", { exact: true }),
  signup_clinicOption: page.getByText("Clinic", { exact: true }),
  signup_pharmacyOption: page.getByText("Pharmacy", { exact: true }),
  signup_laboratoryOption: page.getByText("Laboratory", { exact: true }),
  signup_organizationNameNumberError: page.getByText(
    "Cannot consist only of numbers.",
    { exact: true },
  ).last(),
  signup_fullNameNumberError: page.getByText(
    "Cannot consist only of numbers.",
    { exact: true },
  ).last(),
  signup_fullNameRequiredError: page.getByText("Full name is required.", {
    exact: true,
  }),
  signup_contactNumberInvalidError: page.getByText(
    "Must be exactly 10 digits.",
    { exact: true },
  ),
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
