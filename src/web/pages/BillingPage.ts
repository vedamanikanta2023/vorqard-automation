import { expect, Locator, Page } from "@playwright/test";
import { billingLocators } from "../locators/BillingLocators";

export class BillingPage {
  private readonly locators;

  constructor(private readonly page: Page) {
    this.locators = billingLocators(page);
  }

  async open(): Promise<void> {
    await this.page.goto("/billing");
  }

  getMedicineSearchInput(): Locator {
    return this.locators.pharma_billing_Input_medicineSearchInput;
  }

  getMedicineSearchResult(medicineName: string, batchNumber: string): Locator {
    return this.locators.pharma_billing_Card_medicineSearchResult(medicineName)
      .filter({ hasText: `BATCH: ${batchNumber}` })
      .first();
  }

  getCartRows(): Locator {
    return this.locators.pharma_billing_Row_cartRows;
  }

  getEmptyCartMessage(): Locator {
    return this.locators.pharma_billing_Text_emptyCartMessage;
  }

  getPatientNameInput(): Locator {
    return this.locators.pharma_billing_Input_patientNameInput;
  }

  getMobileNumberInput(): Locator {
    return this.locators.pharma_billing_Input_mobileNumberInput;
  }

  getGrandTotalValue(): Locator {
    return this.locators.pharma_billing_Text_grandTotalValue;
  }

  getAmountReceivedInput(): Locator {
    return this.locators.pharma_billing_Input_amountReceivedInput;
  }

  getCashPaymentButton(): Locator {
    return this.locators.pharma_billing_Button_cashPaymentButton;
  }

  getPrintCompleteButton(): Locator {
    return this.locators.pharma_billing_Button_printCompleteButton;
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/billing$/);
    await expect(this.locators.pharma_billing_Heading_customerHeading).toBeVisible();
    await expect(this.locators.pharma_billing_Heading_cartHeading).toBeVisible();
    await expect(this.locators.pharma_billing_Heading_summaryHeading).toBeVisible();
    await expect(this.locators.pharma_billing_Heading_paymentDetailsHeading).toBeVisible();
    await expect(this.getPatientNameInput()).toBeVisible();
    await expect(this.getMobileNumberInput()).toBeVisible();
    await expect(this.getMedicineSearchInput()).toBeVisible();
    await expect(this.locators.pharma_billing_Button_cashPaymentButton).toBeVisible();
  }
}
