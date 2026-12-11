import { Page } from "@playwright/test";

export const billingLocators = (page: Page) => ({
  pharma_billing_Heading_customerHeading: page.getByRole("heading", {
    name: "Walk-in / Search",
    exact: true,
  }),
  pharma_billing_Heading_cartHeading: page.getByRole("heading", {
    name: "Billing / Cart",
    exact: true,
  }),
  pharma_billing_Heading_summaryHeading: page.getByRole("heading", {
    name: "Bill Summary",
    exact: true,
  }),
  pharma_billing_Heading_paymentDetailsHeading: page.getByRole("heading", {
    name: "Payment Details",
    exact: true,
  }),
  pharma_billing_Input_patientNameInput: page.getByRole("textbox", {
    name: "Patient Name",
  }),
  pharma_billing_Input_mobileNumberInput: page.getByRole("textbox", {
    name: "10-digit Mobile No.",
  }),
  pharma_billing_Button_saveButton: page.getByRole("button", {
    name: "Save F4",
    exact: true,
  }),
  pharma_billing_Input_medicineSearchInput: page.getByRole("textbox", {
    name: "Search Medicine (Name, Batch, Barcode) (F2)...",
  }),
  pharma_billing_Card_medicineSearchResult: (medicineName: string) =>
    page.getByText(medicineName, { exact: true }).locator("xpath=../../../../"),
  pharma_billing_Row_cartRows: page.locator("tbody tr"),
  pharma_billing_Text_emptyCartMessage: page.getByText("YOUR CART IS EMPTY", {
    exact: true,
  }),
  pharma_billing_Button_clearCartButton: page.getByRole("button", {
    name: "Clear Cart",
    exact: true,
  }),
  pharma_billing_Text_subtotalValue: page.locator(
    `xpath=//div[.//span[normalize-space(.)='Sub Total']]/span[2]`,
  ),
  pharma_billing_Text_totalGstValue: page.locator(
    `xpath=//div[.//span[normalize-space(.)='Total GST']]/span[2]`,
  ),
  pharma_billing_Input_discountInput: page.locator(
    `xpath=//div[.//span[normalize-space(.)='Discount']]//input[@type='number']`,
  ),
  pharma_billing_Text_grandTotalValue: page.locator(
    `xpath=//div[.//p[normalize-space(.)='Grand Total']]/p[2]`,
  ),
  pharma_billing_Button_cashPaymentButton: page.getByRole("button", {
    name: "Cash",
    exact: true,
  }),
  pharma_billing_Button_upiPaymentButton: page.getByRole("button", {
    name: "UPI",
    exact: true,
  }),
  pharma_billing_Button_cardPaymentButton: page.getByRole("button", {
    name: "Card",
    exact: true,
  }),
  pharma_billing_Button_otherPaymentButton: page.getByRole("button", {
    name: "Other",
    exact: true,
  }),
  pharma_billing_Input_amountReceivedInput: page.getByPlaceholder("₹ 0.00"),
  pharma_billing_Text_returnAmountValue: page.locator(
    `xpath=//div[.//span[normalize-space(.)='Return:']]/span[2]`,
  ),
  pharma_billing_Button_holdBillButton: page.getByRole("button", {
    name: "Hold Bill",
    exact: true,
  }),
  pharma_billing_Button_previewButton: page.getByRole("button", {
    name: "Preview",
    exact: true,
  }),
  pharma_billing_Button_printCompleteButton: page.getByRole("button", {
    name: /Print & Complete/,
  }),
});
