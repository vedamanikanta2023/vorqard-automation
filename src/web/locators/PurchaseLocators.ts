import { Page } from "@playwright/test";

export const purchaseLocators = (page: Page) => ({
  pharma_purchase_Button_purchaseManagementButton: page.getByRole("button", {
    name: "Purchase Management",
    exact: true,
  }),
  pharma_purchase_Link_suppliersLink: page.getByRole("link", {
    name: "Suppliers",
    exact: true,
  }),
  pharma_purchase_Textbox_supplierSearch: page.getByRole("textbox", {
    name: "Search by name or contact...",
  }),
  pharma_purchase_Button_localSuppliers: page.getByRole("button", {
    name: /^Local Suppliers/i,
  }),
  pharma_purchase_Button_indiaWideSuppliers: page.getByRole("button", {
    name: /^India Wide Suppliers/i,
  }),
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
    name: "Register Supplier",
    exact: true,
  }),
  pharma_purchase_Button_addSupplierDialogCloseButton: page.locator(
    `xpath=//button[.//*[local-name()='svg' and contains(@class,'lucide-x')]]`,
  ),
  pharma_purchase_Label_companyAgencyNameLabel: page.getByText(
    "Company / Agency Name *",
    { exact: true },
  ),
  pharma_purchase_Input_companyAgencyNameInput: page.getByRole("textbox").nth(1),
  pharma_purchase_Input_supplierTaxIdInput: page.getByRole("textbox").nth(2),
  pharma_purchase_Input_supplierMobileInput: page.getByRole("textbox", {
    name: "9876543210",
  }),
  pharma_purchase_Input_supplierAlternatePhoneInput: page.getByRole("textbox", {
    name: "Alternate mobile or landline",
  }),
  pharma_purchase_Input_supplierDrugLicenseOneInput: page.getByRole("textbox", {
    name: "e.g. TG/MED/2021-12345",
  }),
  pharma_purchase_Input_supplierDrugLicenseTwoInput: page.getByRole("textbox", {
    name: "e.g. TG/MED/2021-12346",
  }),
  pharma_purchase_Input_supplierContactInput: page.getByRole("textbox").nth(7),
  pharma_purchase_Input_supplierEmailInput: page.getByRole("textbox").nth(8),
  pharma_purchase_Select_supplierPaymentTerms: page.getByRole("combobox").first(),
  pharma_purchase_Select_supplierCoverage: page.getByRole("combobox").nth(1),
  pharma_purchase_Input_supplierAddressInput: page.locator(
    ".md\\:col-span-2 > .w-full",
  ),
  pharma_purchase_Button_submitSupplier: page.getByRole("button", {
    name: "Add to Partners",
    exact: true,
  }),
  pharma_purchase_Button_saveSupplierChanges: page.getByRole("button", {
    name: "Save Changes",
    exact: true,
  }),
  pharma_purchase_Button_editSupplier: page.getByRole("button", {
    name: "Edit",
    exact: true,
  }),
  pharma_purchase_Table_suppliers: page.getByRole("table"),
});
