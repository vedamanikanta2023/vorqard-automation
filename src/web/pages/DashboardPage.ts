import { expect, Locator, Page } from "@playwright/test";
import { dashboardLocators } from "../locators/DashboardLocators";

export class DashboardPage {
  private readonly locators;

  constructor(private readonly page: Page) {
    this.locators = dashboardLocators(page);
  }

  async open(): Promise<void> {
    await this.page.goto("/");
  }

  getDashboardLink(): Locator {
    return this.locators.pharma_dashboard_Link_sectionLink;
  }

  getWelcomeHeading(): Locator {
    return this.locators.pharma_dashboard_Heading_welcomeHeading;
  }

  getSalesOverviewHeading(): Locator {
    return this.locators.pharma_dashboard_Heading_salesOverviewHeading;
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/$/);
    await expect(this.getWelcomeHeading()).toBeVisible();
    await expect(this.getDashboardLink()).toBeVisible();
    await expect(this.getSalesOverviewHeading()).toBeVisible();
  }
}
