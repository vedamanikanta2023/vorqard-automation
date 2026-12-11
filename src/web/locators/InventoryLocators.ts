import { Page } from "@playwright/test";

export const inventoryLocators = (page: Page) => ({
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
  pharma_inventory_Button_registryAllButton: page.getByRole("button", {
    name: /^All \(/,
  }),
  pharma_inventory_Button_registryInStockButton: page.getByRole("button", {
    name: /^In Stock \(/,
  }),
  pharma_inventory_Button_registryLowStockButton: page.getByRole("button", {
    name: /^Low Stock \(/,
  }),
  pharma_inventory_Button_registryOutOfStockButton: page.getByRole("button", {
    name: /^Out of Stock \(/,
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
});
