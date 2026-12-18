import { expect, Page } from "@playwright/test";
import { purchaseLocators } from "../locators/PurchaseLocators";

export interface SupplierData {
  name: string;
  taxId: string;
  mobile: string;
  alternatePhone: string;
  drugLicenseOne: string;
  drugLicenseTwo: string;
  contact: string;
  email: string;
  paymentTerms: string;
  coverage: string;
  address: string;
}

export interface SupplierEditData {
  paymentTerms: string;
  coverage: string;
  address: string;
}

export class SuppliersPage {
  private readonly locators;

  constructor(private readonly page: Page) {
    this.locators = purchaseLocators(page);
  }

  async open(): Promise<void> {
    await this.page.goto("/retailers");
    await this.locators.pharma_purchase_Button_purchaseManagementButton.click();
    await this.locators.pharma_purchase_Link_suppliersLink.click();
    await expect(this.locators.pharma_purchase_Button_addSupplierButton).toBeVisible();
  }

  async openAddSupplier(): Promise<void> {
    await this.locators.pharma_purchase_Button_addSupplierButton.click();
    await expect(
      this.locators.pharma_purchase_Heading_addSupplierDialogHeading,
    ).toBeVisible();
  }

  async fillSupplierForm(data: SupplierData): Promise<void> {
    await this.locators.pharma_purchase_Input_companyAgencyNameInput.fill(data.name);
    await this.locators.pharma_purchase_Input_supplierTaxIdInput.fill(data.taxId);
    await this.locators.pharma_purchase_Input_supplierMobileInput.fill(data.mobile);
    await this.locators.pharma_purchase_Input_supplierAlternatePhoneInput.fill(
      data.alternatePhone,
    );
    await this.locators.pharma_purchase_Input_supplierDrugLicenseOneInput.fill(
      data.drugLicenseOne,
    );
    await this.locators.pharma_purchase_Input_supplierDrugLicenseTwoInput.fill(
      data.drugLicenseTwo,
    );
    await this.locators.pharma_purchase_Input_supplierContactInput.fill(data.contact);
    await this.locators.pharma_purchase_Input_supplierEmailInput.fill(data.email);
    await this.locators.pharma_purchase_Select_supplierPaymentTerms.selectOption(
      data.paymentTerms,
    );
    await this.locators.pharma_purchase_Select_supplierCoverage.selectOption(
      data.coverage,
    );
    await this.locators.pharma_purchase_Input_supplierAddressInput.fill(data.address);
  }

  async addSupplier(): Promise<void> {
    await this.locators.pharma_purchase_Button_submitSupplier.click();
  }

  async search(name: string, coverage: string): Promise<void> {
    if (coverage === "INDIA_WIDE") {
      await this.locators.pharma_purchase_Button_indiaWideSuppliers.click();
    } else {
      await this.locators.pharma_purchase_Button_localSuppliers.click();
    }
    await this.locators.pharma_purchase_Textbox_supplierSearch.fill(name);
    await expect(
      this.locators.pharma_purchase_Table_suppliers.getByText(name, {
        exact: true,
      }),
    ).toBeVisible();
  }

  async editFirstVisibleSupplier(): Promise<void> {
    await this.locators.pharma_purchase_Table_suppliers
      .getByRole("button", { name: "Edit", exact: true })
      .first()
      .click();
    await expect(
      this.locators.pharma_purchase_Button_saveSupplierChanges,
    ).toBeVisible();
  }

  async fillSupplierEditForm(data: SupplierEditData): Promise<void> {
    await this.locators.pharma_purchase_Input_supplierAddressInput.fill(
      data.address,
    );
    await this.locators.pharma_purchase_Select_supplierPaymentTerms.selectOption(
      data.paymentTerms,
    );
    await this.locators.pharma_purchase_Select_supplierCoverage.selectOption(
      data.coverage,
    );
  }

  async saveSupplierChanges(): Promise<void> {
    await this.locators.pharma_purchase_Button_saveSupplierChanges.click();
  }

  async expectSupplierFormValues(data: SupplierData): Promise<void> {
    await expect(this.locators.pharma_purchase_Input_companyAgencyNameInput).toHaveValue(
      data.name,
    );
    await expect(this.locators.pharma_purchase_Input_supplierTaxIdInput).toHaveValue(
      data.taxId,
    );
    await expect(this.locators.pharma_purchase_Input_supplierMobileInput).toHaveValue(
      data.mobile,
    );
  }

  async expectSupplierUpdates(name: string, data: SupplierEditData): Promise<void> {
    await this.search(name, data.coverage);
    await this.editFirstVisibleSupplier();
    await expect(this.locators.pharma_purchase_Input_supplierAddressInput).toHaveValue(
      data.address,
    );
    await expect(
      this.locators.pharma_purchase_Select_supplierPaymentTerms,
    ).toHaveValue(data.paymentTerms);
    await expect(this.locators.pharma_purchase_Select_supplierCoverage).toHaveValue(
      data.coverage,
    );
  }

  async expectSupplierVisible(name: string): Promise<void> {
    await expect(
      this.locators.pharma_purchase_Table_suppliers.getByText(name, {
        exact: true,
      }),
    ).toBeVisible();
  }
}
