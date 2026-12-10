import { expect, Locator, Page } from "@playwright/test";
import { DashboardLocators } from "../locators/DashboardLocators";

export class DashboardPage {
  private readonly locators: DashboardLocators;

  constructor(private readonly page: Page) {
    this.locators = new DashboardLocators(page);
  }

  getDashboardLink(): Locator {
    return this.locators.dashboardLink();
  }

  getWelcomeHeading(): Locator {
    return this.locators.welcomeHeading();
  }

  getSalesOverviewHeading(): Locator {
    return this.locators.salesOverviewHeading();
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/$/);
    await expect(this.getWelcomeHeading()).toBeVisible();
    await expect(this.getDashboardLink()).toBeVisible();
    await expect(this.getSalesOverviewHeading()).toBeVisible();
  }
}
