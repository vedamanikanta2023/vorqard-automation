import { expect, Locator, Page } from "@playwright/test";
import { BillingLocators } from "../locators/BillingLocators";

export class BillingPage {
  private readonly locators: BillingLocators;

  constructor(private readonly page: Page) {
    this.locators = new BillingLocators(page);
  }

  async open(): Promise<void> {
    await this.page.goto("/billing");
  }

  getMedicineSearchInput(): Locator {
    return this.locators.medicineSearchInput();
  }

  getPatientNameInput(): Locator {
    return this.locators.patientNameInput();
  }

  getMobileNumberInput(): Locator {
    return this.locators.mobileNumberInput();
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/billing$/);
    await expect(this.locators.customerHeading()).toBeVisible();
    await expect(this.locators.billingCartHeading()).toBeVisible();
    await expect(this.locators.billSummaryHeading()).toBeVisible();
    await expect(this.locators.paymentDetailsHeading()).toBeVisible();
    await expect(this.getPatientNameInput()).toBeVisible();
    await expect(this.getMobileNumberInput()).toBeVisible();
    await expect(this.getMedicineSearchInput()).toBeVisible();
    await expect(this.locators.cashPaymentButton()).toBeVisible();
  }
}
