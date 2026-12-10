import { Page } from "@playwright/test";

export const dashboardLocators = (page: Page) => ({
  dashboard_sectionLink: page.getByRole("link", {
    name: "Dashboard",
    exact: true,
  }),
  dashboard_welcomeHeading: page.getByRole("heading", {
    name: /^Welcome back,/i,
  }),
  dashboard_salesOverviewHeading: page.getByRole("heading", {
    name: "Sales Overview",
    exact: true,
  }),
});
