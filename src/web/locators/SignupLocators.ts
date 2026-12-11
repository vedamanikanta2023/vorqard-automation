import { Page } from "@playwright/test";

export const signupLocators = (page: Page) => ({
  pharma_signup_Image_logo: page.getByRole("img", { name: "Vorqard Logo" }),
  pharma_signup_Heading_createAccountHeading: page.getByRole("heading", {
    name: "Create Account",
    exact: true,
  }),
  pharma_signup_Text_description: page.getByText(
    "Complete registration to continue to clinical dashboard",
    { exact: true },
  ),
  pharma_signup_Heading_promotionalHeading: page.getByRole("heading", {
    name: "Empowering Healthcare. Enhancing Lives.",
    exact: true,
  }),
  pharma_signup_Text_promotionalDescription: page.getByText(
    "Join thousands of healthcare providers who trust Vorqard to deliver exceptional patient care.",
    { exact: true },
  ),
  pharma_signup_Heading_hipaaFeature: page.getByRole("heading", {
    name: "HIPAA Compliant",
    exact: true,
  }),
  pharma_signup_Heading_patientManagementFeature: page.getByRole("heading", {
    name: "Smart Patient Management",
    exact: true,
  }),
  pharma_signup_Heading_analyticsFeature: page.getByRole("heading", {
    name: "Real-time Analytics",
    exact: true,
  }),
  pharma_signup_Heading_availabilityFeature: page.getByRole("heading", {
    name: "24/7 Availability",
    exact: true,
  }),
  pharma_signup_Link_explorePlatformLink: page.getByRole("link", {
    name: /Explore Platform/i,
  }),
  pharma_signup_Input_organizationNameInput: page.getByRole("textbox", {
    name: "Enter hospital or organization name",
  }),
  pharma_signup_Input_administratorNameInput: page.getByRole("textbox", {
    name: "Administrator name",
  }),
  pharma_signup_Input_contactNumberInput: page.locator('input[type="tel"]'),
  pharma_signup_Button_organizationTypeButton: page.getByRole("button", {
    name: "Select Type",
    exact: true,
  }),
  pharma_signup_Button_organizationTypeTrigger: page.getByRole("button", {
    name: /^(Select Type|Hospital|Clinic|Pharmacy|Laboratory)$/,
  }),
  pharma_signup_Select_countrySelector: page.getByRole("combobox", {
    name: "Country selector",
  }),
  pharma_signup_Input_businessEmailInput: page.getByRole("textbox", {
    name: "admin@company.com",
  }),
  pharma_signup_Button_submitButton: page.getByRole("button", {
    name: "Sign Up",
    exact: true,
  }),
  pharma_signup_Link_loginLink: page.getByRole("link", { name: "Login", exact: true }),
  pharma_signup_Alert_errorAlert: page.getByRole("alert"),
  pharma_signup_Text_organizationNameRequiredError: page
    .getByText("Organization / Hospital name is required.", { exact: true })
    .last(),
  pharma_signup_Text_administratorNameRequiredError: page.getByText(
    "Full name is required.",
    { exact: true },
  ),
  pharma_signup_Text_organizationTypeRequiredError: page.getByText(
    "Please select an organization type.",
    { exact: true },
  ),
  pharma_signup_Text_contactNumberRequiredError: page.getByText(
    "Contact number is required.",
    { exact: true },
  ),
  pharma_signup_Text_businessEmailRequiredError: page.getByText(
    "Business email is required.",
    { exact: true },
  ),
  pharma_signup_Text_businessEmailInvalidError: page.getByText(
    "Please enter a valid business email address.",
    { exact: true },
  ),
  pharma_signup_Option_hospitalOption: page.getByText("Hospital", { exact: true }),
  pharma_signup_Option_clinicOption: page.getByText("Clinic", { exact: true }),
  pharma_signup_Option_pharmacyOption: page.getByText("Pharmacy", { exact: true }),
  pharma_signup_Option_laboratoryOption: page.getByText("Laboratory", { exact: true }),
  pharma_signup_Text_organizationNameNumberError: page.getByText(
    "Cannot consist only of numbers.",
    { exact: true },
  ).last(),
  pharma_signup_Text_fullNameNumberError: page.getByText(
    "Cannot consist only of numbers.",
    { exact: true },
  ).last(),
  pharma_signup_Text_fullNameRequiredError: page.getByText("Full name is required.", {
    exact: true,
  }),
  pharma_signup_Text_contactNumberInvalidError: page.getByText(
    "Must be exactly 10 digits.",
    { exact: true },
  ),
  pharma_signup_Heading_verificationHeading: page.getByRole("heading", {
    name: "Verify Your Account",
    exact: true,
  }),
  pharma_signup_Text_verificationMessage: page.getByText(
    "We have sent a verification email to",
    { exact: false },
  ),
  pharma_signup_Text_verificationEmail: (email: string) =>
    page.getByText(email, { exact: true }),
});
