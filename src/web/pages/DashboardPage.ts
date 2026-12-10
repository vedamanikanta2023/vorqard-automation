import { expect, Locator, Page } from "@playwright/test";
import { dashboardLocators } from "../locators/DashboardLocators";

export class DashboardPage {
  private readonly locators;

  constructor(private readonly page: Page) {
    this.locators = dashboardLocators(page);
  }

  getDashboardLink(): Locator {
    return this.locators.dashboard_sectionLink;
  }

  getWelcomeHeading(): Locator {
    return this.locators.dashboard_welcomeHeading;
  }

  getSalesOverviewHeading(): Locator {
    return this.locators.dashboard_salesOverviewHeading;
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/$/);
    await expect(this.getWelcomeHeading()).toBeVisible();
    await expect(this.getDashboardLink()).toBeVisible();
    await expect(this.getSalesOverviewHeading()).toBeVisible();
  }
}
