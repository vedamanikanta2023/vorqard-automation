import { Page } from "@playwright/test";

export const purchaseLocators = (page: Page) => ({
  pharma_purchase_Button_addSupplierButton: page.getByRole("button", {
    name: "Add Supplier",
    exact: true,
  }),
  pharma_purchase_Button_newPoButton: page.getByRole("button", {
    name: "New PO",
    exact: true,
  }),
  pharma_purchase_Button_logDeliveryButton: page.getByRole("button", {
    name: "Log Delivery (GRN)",
    exact: true,
  }),
  pharma_purchase_Button_recordPaymentButton: page.getByRole("button", {
    name: "Record Payment",
    exact: true,
  }),
  pharma_purchase_Text_ordersFilter: page.getByText("Purchase Orders", {
    exact: true,
  }),
  pharma_purchase_Text_goodsReceiptsFilter: page.getByText("Goods Receipts (GRN)", {
    exact: true,
  }),
  pharma_purchase_Text_supplierLedgerFilter: page.getByText(
    "Supplier Ledger Accounts",
    { exact: true },
  ),
  pharma_purchase_Heading_addSupplierDialogHeading: page.getByRole("heading", {
    name: "Add Pharmacy Supplier",
    exact: true,
  }),
  pharma_purchase_Button_addSupplierDialogCloseButton: page.locator(
    `xpath=//button[.//*[local-name()='svg' and contains(@class,'lucide-x')]]`,
  ),
  pharma_purchase_Label_companyAgencyNameLabel: page.getByText(
    "Company / Agency Name *",
    { exact: true },
  ),
  pharma_purchase_Input_companyAgencyNameInput: page.getByPlaceholder(
    "e.g. Apollo MedSource Ltd",
  ),
});
