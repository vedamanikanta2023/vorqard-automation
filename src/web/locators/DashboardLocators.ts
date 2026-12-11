import { Page } from "@playwright/test";

export const dashboardLocators = (page: Page) => ({
  pharma_dashboard_Link_sectionLink: page.getByRole("link", {
    name: "Dashboard",
    exact: true,
  }),
  pharma_dashboard_Heading_welcomeHeading: page.getByRole("heading", {
    name: /^Welcome back,/i,
  }),
  pharma_dashboard_Heading_salesOverviewHeading: page.getByRole("heading", {
    name: "Sales Overview",
    exact: true,
  }),
  pharma_dashboard_Text_todaySalesValue: page.locator(
    `xpath=//button[.//span[normalize-space(.)="Today sales"]]/div[2]/span`,
  ),
  pharma_dashboard_Button_startBillingButton: page.getByRole("button", {
    name: "Start Billing",
  }),
  pharma_dashboard_Text_totalOrdersValue: page.locator(
    `xpath=//button[.//span[normalize-space(.)="Total Orders"]]/div[2]/span`,
  ),
  pharma_dashboard_Text_lowStockItemsValue: page.locator(
    `xpath=//button[.//span[normalize-space(.)="Low Stock Items"]]/div[2]/span`,
  ),
  pharma_dashboard_Text_expiringSoonValue: page.locator(
    `xpath=//button[.//span[normalize-space(.)="Expiring Soon"]]/div[2]/span`,
  ),
  pharma_dashboard_Button_thisWeekButton: page.getByRole("button", {
    name: "This Week",
    exact: true,
  }),
});
