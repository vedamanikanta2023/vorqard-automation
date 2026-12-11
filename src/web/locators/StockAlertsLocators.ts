import { Page } from "@playwright/test";

export const stockAlertsLocators = (page: Page) => ({
  pharma_stockAlerts_Text_expiredItemsValue: page.locator(
    `xpath=//div[.//span[normalize-space(.)='Expired Items']]/div[2]/span`,
  ),
  pharma_stockAlerts_Text_nearExpiryValue: page.locator(
    `xpath=//div[.//span[normalize-space(.)='Near Expiry']]/div[2]/span`,
  ),
  pharma_stockAlerts_Text_outOfStockValue: page.locator(
    `xpath=//div[.//span[normalize-space(.)='Out of Stock']]/div[2]/span`,
  ),
  pharma_stockAlerts_Text_lowInventoryValue: page.locator(
    `xpath=//div[.//span[normalize-space(.)='Low Inventory']]/div[2]/span`,
  ),
  pharma_stockAlerts_Button_expiryButton: page.getByRole("button", {
    name: "Expiry",
    exact: true,
  }),
  pharma_stockAlerts_Button_levelsButton: page.getByRole("button", {
    name: "Levels",
    exact: true,
  }),
});
