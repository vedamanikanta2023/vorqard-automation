import { Locator, Page } from "@playwright/test";

export class DashboardLocators {
  constructor(private readonly page: Page) {}

  dashboardLink(): Locator {
    return this.page.getByRole("link", { name: "Dashboard", exact: true });
  }

  welcomeHeading(): Locator {
    return this.page.getByRole("heading", { name: /^Welcome back,/i });
  }

  salesOverviewHeading(): Locator {
    return this.page.getByRole("heading", {
      name: "Sales Overview",
      exact: true,
    });
  }
}
