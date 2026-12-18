import { expect, Locator, Page } from "@playwright/test";
import { inventoryLocators } from "../locators/InventoryLocators";

export interface InventoryMedicineData {
  medicineName: string;
  dosage: string;
  type: string;
  manufacturer?: string;
  batchNumber: string;
  shelfLocation?: string;
  fullStrips: string;
  tabsPerStrip: string;
  looseTabs: string;
  sellingPrice: string;
  expiryDate: string;
  hsnCode?: string;
  gst: string;
  allowLooseSale: boolean;
}

export class InventoryPage {
  private readonly locators;

  constructor(private readonly page: Page) {
    this.locators = inventoryLocators(page);
  }

  async open(): Promise<void> {
    await this.page.goto("/inventory");
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/inventory$/);
    await expect(this.locators.pharma_inventory_Heading_pageHeading).toBeVisible();
    await expect(this.locators.pharma_inventory_Button_addMedicineButton).toBeVisible();
    await expect(this.locators.pharma_inventory_Heading_stockRegistryHeading).toBeVisible();
    await expect(this.locators.pharma_inventory_Input_searchInput).toBeVisible();
  }

  async openAddMedicine(): Promise<void> {
    await this.locators.pharma_inventory_Button_addMedicineButton.click();
    await expect(this.locators.pharma_inventory_Heading_addMedicineHeading).toBeVisible();
  }

  async expectAddMedicineFormLoaded(): Promise<void> {
    await expect(this.locators.pharma_inventory_Heading_addMedicineHeading).toBeVisible();
    await expect(this.locators.pharma_inventory_Text_addMedicineDescription).toBeVisible();
    await expect(this.locators.pharma_inventory_Input_medicineNameInput).toBeVisible();
    await expect(this.locators.pharma_inventory_Input_dosageInput).toBeVisible();
    await expect(this.locators.pharma_inventory_Select_medicineTypeSelect).toBeVisible();
    await expect(this.locators.pharma_inventory_Input_batchNumberInput).toBeVisible();
    await expect(this.locators.pharma_inventory_Button_addToInventoryButton).toBeVisible();
  }

  async fillAddMedicineForm(data: InventoryMedicineData): Promise<void> {
    await this.locators.pharma_inventory_Input_medicineNameInput.fill(data.medicineName);
    await this.locators.pharma_inventory_Input_dosageInput.fill(data.dosage);
    await this.locators.pharma_inventory_Select_medicineTypeSelect.click();
    const medicineTypeSearch = this.page.getByRole("textbox", {
      name: "Search medicine type...",
    });
    await medicineTypeSearch.fill(data.type);
    const medicineTypeOptionName = new RegExp(
      `^${data.type.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?:\\s+\\d+)?$`,
    );
    await this.page
      .getByRole("option", { name: medicineTypeOptionName })
      .click();
    if (data.manufacturer !== undefined) {
      await this.locators.pharma_inventory_Input_manufacturerInput.fill(data.manufacturer);
    }
    await this.locators.pharma_inventory_Input_batchNumberInput.fill(data.batchNumber);
    if (data.shelfLocation !== undefined) {
      await this.locators.pharma_inventory_Input_shelfLocationInput.fill(data.shelfLocation);
    }
    await this.locators.pharma_inventory_Input_fullStripsInput.fill(data.fullStrips);
    await this.locators.pharma_inventory_Input_tabsPerStripInput.fill(data.tabsPerStrip);
    await this.locators.pharma_inventory_Input_looseTabsInput.fill(data.looseTabs);
    await this.locators.pharma_inventory_Input_sellingprice.fill(data.sellingPrice);
    await this.locators.pharma_inventory_Input_expiryDateInput.fill(data.expiryDate);
    // if (data.hsnCode !== undefined) {
    //   await this.locators.pharma_inventory_Input_hsnCodeInput.fill(data.hsnCode);
    // }
    await this.locators.pharma_inventory_Select_gstSelect.selectOption(data.gst);
    if (data.allowLooseSale) {
      await this.locators.pharma_inventory_Checkbox_allowLooseSaleCheckbox.check();
    } else {
      await this.locators.pharma_inventory_Checkbox_allowLooseSaleCheckbox.uncheck();
    }
  }

  getSearchInput(): Locator {
    return this.locators.pharma_inventory_Input_searchInput;
  }

  getRegistryRows(): Locator {
    return this.locators.pharma_inventory_Row_stockRegistryRows;
  }

  getPageHeading(): Locator {
    return this.locators.pharma_inventory_Heading_pageHeading;
  }

  getAddMedicineButton(): Locator {
    return this.locators.pharma_inventory_Button_addMedicineButton;
  }

  getSummaryMetricValues(): Locator[] {
    return [
      this.locators.pharma_inventory_Text_totalMedicinesValue,
      this.locators.pharma_inventory_Text_inStockValue,
      this.locators.pharma_inventory_Text_lowStockAlertValue,
      this.locators.pharma_inventory_Text_outOfStockExpiredValue,
    ];
  }

  getRegistryHeading(): Locator {
    return this.locators.pharma_inventory_Heading_stockRegistryHeading;
  }

  getNoMedicinesFoundMessage(): Locator {
    return this.locators.pharma_inventory_Text_noMedicinesFound;
  }

  getRegistryFilterButtons(): Locator[] {
    return [
      this.locators.pharma_inventory_Button_registryAllButton,
      this.locators.pharma_inventory_Button_registryInStockButton,
      this.locators.pharma_inventory_Button_registryLowStockButton,
      this.locators.pharma_inventory_Button_registryOutOfStockButton,
    ];
  }

  getExpiryFilter(): Locator {
    return this.locators.pharma_inventory_Select_expiryFilter;
  }

  getTypeFilter(): Locator {
    return this.locators.pharma_inventory_Select_typeFilter;
  }

  getSortFilter(): Locator {
    return this.locators.pharma_inventory_Select_sortFilter;
  }

  getResetFiltersButton(): Locator {
    return this.locators.pharma_inventory_Button_resetFiltersButton;
  }

  getAddMedicineHeading(): Locator {
    return this.locators.pharma_inventory_Heading_addMedicineHeading;
  }

  getAddMedicineDescription(): Locator {
    return this.locators.pharma_inventory_Text_addMedicineDescription;
  }

  getMedicineNameInput(): Locator {
    return this.locators.pharma_inventory_Input_medicineNameInput;
  }

  getDosageInput(): Locator {
    return this.locators.pharma_inventory_Input_dosageInput;
  }

  getMedicineTypeSelect(): Locator {
    return this.locators.pharma_inventory_Select_medicineTypeSelect;
  }

  getManufacturerInput(): Locator {
    return this.locators.pharma_inventory_Input_manufacturerInput;
  }

  getBatchNumberInput(): Locator {
    return this.locators.pharma_inventory_Input_batchNumberInput;
  }

  getShelfLocationInput(): Locator {
    return this.locators.pharma_inventory_Input_shelfLocationInput;
  }

  getFullStripsInput(): Locator {
    return this.locators.pharma_inventory_Input_fullStripsInput;
  }

  getTabsPerStripInput(): Locator {
    return this.locators.pharma_inventory_Input_tabsPerStripInput;
  }

  getLooseTabsInput(): Locator {
    return this.locators.pharma_inventory_Input_looseTabsInput;
  }

  getSellingPriceInput(): Locator {
    return this.locators.pharma_inventory_Input_sellingprice;
  }

  getExpiryDateInput(): Locator {
    return this.locators.pharma_inventory_Input_expiryDateInput;
  }

  getHsnCodeInput(): Locator {
    return this.locators.pharma_inventory_Input_hsnCodeInput;
  }

  getGstSelect(): Locator {
    return this.locators.pharma_inventory_Select_gstSelect;
  }

  getCgstInput(): Locator {
    return this.locators.pharma_inventory_Input_cgstInput;
  }

  getSgstInput(): Locator {
    return this.locators.pharma_inventory_Input_sgstInput;
  }

  getAllowLooseSaleCheckbox(): Locator {
    return this.locators.pharma_inventory_Checkbox_allowLooseSaleCheckbox;
  }

  getAddToInventoryButton(): Locator {
    return this.locators.pharma_inventory_Button_addToInventoryButton;
  }

  getCancelButton(): Locator {
    return this.locators.pharma_inventory_Button_cancelAddMedicineButton;
  }

  getCloseModalButton(): Locator {
    return this.locators.pharma_inventory_Button_closeAddMedicineButton;
  }

  getRequiredErrorMessages(): Locator[] {
    return [
      this.locators.pharma_inventory_Text_medicineNameRequiredError,
      this.locators.pharma_inventory_Text_dosageRequiredError,
      this.locators.pharma_inventory_Text_medicineTypeRequiredError,
      this.locators.pharma_inventory_Text_batchNumberRequiredError,
      this.locators.pharma_inventory_Text_stockQuantityRequiredError,
      this.locators.pharma_inventory_Text_tabsPerStripRequiredError,
      this.locators.pharma_inventory_Text_sellingPriceRequiredError,
      this.locators.pharma_inventory_Text_expiryDateRequiredError,
      this.locators.pharma_inventory_Text_gstRequiredError,
    ];
  }
}
