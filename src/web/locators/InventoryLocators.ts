import { Page } from "@playwright/test";

export const inventoryLocators = (page: Page) => {
  const addMedicineForm = page.locator("form");
  const addMedicineHeading = page.getByRole("heading", {
    name: "Add New Medicine",
    exact: true,
  });

  return {
    pharma_inventory_Heading_pageHeading: page.getByRole("heading", {
      name: "Medicine Inventory",
      exact: true,
    }),
    pharma_inventory_Input_searchInput: page.getByPlaceholder(
      "Search medicine, batch, brand, location...",
    ),
    pharma_inventory_Button_addMedicineButton: page.getByRole("button", {
      name: "Add Medicine",
      exact: true,
    }),
    pharma_inventory_Text_totalMedicinesValue: page.locator(
      `xpath=//button[.//span[normalize-space(.)='Total Medicines']]//span[contains(@class,'tabular-nums')]`,
    ),
    pharma_inventory_Text_inStockValue: page.locator(
      `xpath=//button[.//span[normalize-space(.)='In Stock']]//span[contains(@class,'tabular-nums')]`,
    ),
    pharma_inventory_Text_lowStockAlertValue: page.locator(
      `xpath=//button[.//span[normalize-space(.)='Low Stock Alert']]//span[contains(@class,'tabular-nums')]`,
    ),
    pharma_inventory_Text_outOfStockExpiredValue: page.locator(
      `xpath=//button[.//span[normalize-space(.)='Out of Stock / Expired']]//span[contains(@class,'tabular-nums')]`,
    ),
    pharma_inventory_Heading_stockRegistryHeading: page.getByRole("heading", {
      name: "Stock Registry",
      exact: true,
    }),
    pharma_inventory_Row_stockRegistryRows: page.locator("tbody tr"),
    pharma_inventory_Text_noMedicinesFound: page.getByText(
      /^No medicines found in inventory\.?$/,
    ),
    pharma_inventory_Button_registryAllButton: page.getByRole("button", {
      name: /^All \(/i,
    }),
    pharma_inventory_Button_registryInStockButton: page.getByRole("button", {
      name: /^In Stock \(/i,
    }),
    pharma_inventory_Button_registryLowStockButton: page.getByRole("button", {
      name: /^Low Stock \(/i,
    }),
    pharma_inventory_Button_registryOutOfStockButton: page.getByRole("button", {
      name: /^Out of Stock \(/i,
    }),
    pharma_inventory_Select_expiryFilter: page.locator(
      `xpath=//select[option[@value='all' and normalize-space(.)='Expiry: All Dates']]`,
    ),
    pharma_inventory_Select_typeFilter: page.locator(
      `xpath=//select[option[@value='all' and normalize-space(.)='Type: All']]`,
    ),
    pharma_inventory_Select_sortFilter: page.locator(
      `xpath=//select[option[@value='name_asc']]`,
    ),
    pharma_inventory_Button_resetFiltersButton: page.getByRole("button", {
      name: "Reset Filters",
      exact: true,
    }),
    pharma_inventory_Heading_addMedicineHeading: addMedicineHeading,
    pharma_inventory_Text_addMedicineDescription: page.getByText(
      "Enter new stock item details",
      { exact: true },
    ),
    pharma_inventory_Form_addMedicineForm: addMedicineForm,
    pharma_inventory_Input_medicineNameInput:
      page.getByPlaceholder("e.g. Paracetamol"),
    pharma_inventory_Input_dosageInput: page.getByPlaceholder("e.g. 500mg"),
    pharma_inventory_Select_medicineTypeSelect: addMedicineForm.getByRole(
      "button",
      {
        name: "Select Type",
        exact: true,
      },
    ),
    pharma_inventory_Input_manufacturerInput: page.getByPlaceholder("GSK"),
    pharma_inventory_Input_batchNumberInput: page.getByPlaceholder("BATCH123"),
    pharma_inventory_Input_shelfLocationInput:
      page.getByPlaceholder("Shelf A-12"),
    pharma_inventory_Input_fullStripsInput: addMedicineForm
      .locator('input[type="number"]')
      .nth(0),
    pharma_inventory_Input_tabsPerStripInput: addMedicineForm
      .locator('input[type="number"]')
      .nth(1),
    pharma_inventory_Input_looseTabsInput: addMedicineForm
      .locator('input[type="number"]')
      .nth(2),
    pharma_inventory_Input_sellingprice: addMedicineForm.locator(
      'xpath=.//label[contains(normalize-space(.), "Selling Price (₹) /")]/following-sibling::input',
    ),
    pharma_inventory_Input_expiryDateInput:
      addMedicineForm.locator('input[type="date"]'),
    pharma_inventory_Input_hsnCodeInput: page.getByPlaceholder("e.g. 3004"),
    pharma_inventory_Select_gstSelect: addMedicineForm.locator("select").nth(1),
    pharma_inventory_Input_cgstInput: addMedicineForm.locator(
      'xpath=.//label[normalize-space(.)="CGST (%)"]/following-sibling::input',
    ),
    pharma_inventory_Input_sgstInput: addMedicineForm.locator(
      'xpath=.//label[normalize-space(.)="SGST (%)"]/following-sibling::input',
    ),
    pharma_inventory_Checkbox_allowLooseSaleCheckbox: page.getByLabel(
      /Allow Loose Tablet Sale/,
    ),
    pharma_inventory_Button_addToInventoryButton: page.getByRole("button", {
      name: "Add to Inventory",
      exact: true,
    }),
    pharma_inventory_Button_cancelAddMedicineButton: page.getByRole("button", {
      name: "Cancel",
      exact: true,
    }),
    pharma_inventory_Button_closeAddMedicineButton: addMedicineHeading
      .locator("xpath=../..")
      .getByRole("button"),
    pharma_inventory_Text_medicineNameRequiredError: page.getByText(
      "Medicine name is required",
      { exact: true },
    ),
    pharma_inventory_Text_dosageRequiredError: page.getByText(
      "Dosage is required",
      { exact: true },
    ),
    pharma_inventory_Text_medicineTypeRequiredError: page.getByText(
      "Please select medicine type",
      { exact: true },
    ),
    pharma_inventory_Text_batchNumberRequiredError: page.getByText(
      "Batch number is required",
      { exact: true },
    ),
    pharma_inventory_Text_stockQuantityRequiredError: page.getByText(
      "Stock quantity is required",
      { exact: true },
    ),
    pharma_inventory_Text_tabsPerStripRequiredError: page.getByText(
      "Tabs per strip is required",
      { exact: true },
    ),
    pharma_inventory_Text_priceRequiredError: page.getByText(
      "Price must be greater than 0",
      { exact: true },
    ),
    pharma_inventory_Text_expiryDateRequiredError: page.getByText(
      "Expiry date is required",
      { exact: true },
    ),
    pharma_inventory_Text_gstRequiredError: page.getByText(
      "GST percentage is required",
      { exact: true },
    ),
    pharma_inventory_Text_sellingPriceRequiredError: page.getByText(
      "Selling price is required",
      { exact: true },
    ),
    pharma_inventory_Text_addMedicineSuccess: page.getByText(
      /medicine added successfully|added to inventory/i,
    ),
    pharma_inventory_Text_addMedicineFailure: page.getByText(
      /failed to add|unable to add|network error/i,
    ),
  };
};
