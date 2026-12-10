import { Page } from "@playwright/test";

export const billingLocators = (page: Page) => ({
  billing_customerHeading: page.getByRole("heading", {
    name: "Walk-in / Search",
    exact: true,
  }),
  billing_cartHeading: page.getByRole("heading", {
    name: "Billing / Cart",
    exact: true,
  }),
  billing_summaryHeading: page.getByRole("heading", {
    name: "Bill Summary",
    exact: true,
  }),
  billing_paymentDetailsHeading: page.getByRole("heading", {
    name: "Payment Details",
    exact: true,
  }),
  billing_patientNameInput: page.getByRole("textbox", {
    name: "Patient Name",
  }),
  billing_mobileNumberInput: page.getByRole("textbox", {
    name: "10-digit Mobile No.",
  }),
  billing_medicineSearchInput: page.getByRole("textbox", {
    name: "Search Medicine (Name, Batch, Barcode) (F2)...",
  }),
  billing_cashPaymentButton: page.getByRole("button", {
    name: "Cash",
    exact: true,
  }),
});
