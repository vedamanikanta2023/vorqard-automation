import { randomUUID } from "crypto";
import { mkdirSync, readFileSync, writeFileSync } from "fs";
import { dirname, join } from "path";
import { expect, Page, test, TestInfo } from "../../src/fixtures/authFixture";
import { ScreenshotUtil } from "../../src/utils/ScreenshotUtil";
import {
  InventoryMedicineData,
  InventoryPage,
} from "../../src/web/pages/InventoryPage";
import { BillingPage } from "../../src/web/pages/BillingPage";

type InventoryMedicineTemplate = Omit<
  InventoryMedicineData,
  "medicineName" | "batchNumber" | "expiryDate"
> & {
  medicineNamePrefix: string;
  batchNumberPrefix: string;
  expiryMonthsFromNow: number;
};

function dateInputValue(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function futureDate(years = 2): string {
  const date = new Date();
  date.setFullYear(date.getFullYear() + years);
  return dateInputValue(date);
}

function uniqueMedicineData(
  overrides: Partial<InventoryMedicineData> = {},
): InventoryMedicineData {
  const id = randomUUID().replace(/-/g, "").slice(0, 10);
  return {
    medicineName: `Automation Medicine ${id}`,
    dosage: "500mg",
    type: "Tablet",
    manufacturer: "Automation QA",
    batchNumber: `QA${id}`,
    shelfLocation: "QA-A1",
    fullStrips: "10",
    tabsPerStrip: "10",
    looseTabs: "111",
    sellingPrice: "120",
    expiryDate: futureDate(),
    hsnCode: "3004",
    gst: "18",
    allowLooseSale: true,
    ...overrides,
  };
}

async function openInventory(page: Page): Promise<InventoryPage> {
  const inventoryPage = new InventoryPage(page);
  await inventoryPage.open();
  await inventoryPage.expectLoaded();
  return inventoryPage;
}

async function capture(
  page: Page,
  testInfo: TestInfo,
  screenshotName: string,
): Promise<void> {
  await ScreenshotUtil.takeScreenshot(page, screenshotName, testInfo);
}

async function fillValidAddMedicineForm(
  inventoryPage: InventoryPage,
  overrides: Partial<InventoryMedicineData> = {},
): Promise<InventoryMedicineData> {
  const data = uniqueMedicineData(overrides);
  await inventoryPage.fillAddMedicineForm(data);
  return data;
}

async function mutationOptIn(): Promise<void> {
  if (process.env.RUN_INVENTORY_MUTATIONS !== "true") {
    test.skip(
      true,
      "Set RUN_INVENTORY_MUTATIONS=true to run tests that add or dispense live inventory.",
    );
  }
}

test("TC_INV_001-008, TC_INV_021-022: inventory page, metrics, registry, and add form load", async ({
  page,
}, testInfo) => {
  const inventoryPage = await openInventory(page);

  await expect(inventoryPage.getPageHeading()).toBeVisible();
  for (const metric of inventoryPage.getSummaryMetricValues()) {
    await expect(metric).toHaveText(/^\d+$/);
  }
  await expect(inventoryPage.getRegistryHeading()).toBeVisible();
  await expect(inventoryPage.getRegistryRows().first()).toBeVisible();
  await capture(
    page,
    testInfo,
    "vorqard-inventory-TC_INV_001-006-page-and-metrics",
  );

  await inventoryPage.openAddMedicine();
  await inventoryPage.expectAddMedicineFormLoaded();
  await expect(inventoryPage.getAddMedicineDescription()).toBeVisible();
  await capture(
    page,
    testInfo,
    "vorqard-inventory-TC_INV_007_021_022-add-medicine-form",
  );
});

test("TC_INV_009-019: registry search, filters, and sorting", async ({
  page,
}, testInfo) => {
  const inventoryPage = await openInventory(page);
  const search = inventoryPage.getSearchInput();
  const rows = inventoryPage.getRegistryRows();

  await search.fill(`missing-medicine-${randomUUID()}`);
  await expect(inventoryPage.getNoMedicinesFoundMessage()).toBeVisible();
  await capture(
    page,
    testInfo,
    "vorqard-inventory-TC_INV_009_017-empty-search",
  );
  await search.clear();
  await expect(rows.first()).toBeVisible();

  const firstRow = rows.first();
  const medicineName = (await firstRow.locator("td").nth(0).innerText()).trim();
  await search.fill(medicineName);
  await expect(rows.first()).toContainText(medicineName);
  await capture(page, testInfo, "vorqard-inventory-TC_INV_014-medicine-search");

  await search.clear();
  const batchNumber = (
    await rows.first().locator("td").nth(4).innerText()
  ).trim();
  await search.fill(batchNumber);
  await expect(rows.first()).toBeVisible();
  await capture(page, testInfo, "vorqard-inventory-TC_INV_015-batch-search");

  await search.clear();
  const editButton = rows.first().getByRole("button", {
    name: "Edit",
    exact: true,
  });
  await editButton.click();
  const manufacturer = await inventoryPage.getManufacturerInput().inputValue();
  await inventoryPage.getCancelButton().click();
  expect(manufacturer.trim()).not.toBe("");
  await search.fill(manufacturer);
  await expect(rows.first()).toBeVisible();
  await capture(
    page,
    testInfo,
    "vorqard-inventory-TC_INV_016-manufacturer-search",
  );
  await search.clear();

  for (const filter of inventoryPage.getRegistryFilterButtons()) {
    await filter.click();
    await expect(rows.first()).toBeVisible();
    await capture(
      page,
      testInfo,
      `vorqard-inventory-filter-${(await filter.innerText()).replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`,
    );
  }

  await inventoryPage.getExpiryFilter().selectOption("expired");
  await expect(rows.first()).toContainText(/EXPIRED/i);
  await capture(page, testInfo, "vorqard-inventory-TC_INV_018-expiry-filter");
  await inventoryPage.getExpiryFilter().selectOption("all");

  const existingType = (
    await rows.first().locator("td").nth(2).innerText()
  ).trim();
  await inventoryPage.getTypeFilter().selectOption(existingType);
  await expect(rows.first()).toContainText(existingType);
  await inventoryPage.getTypeFilter().selectOption("all");

  await inventoryPage.getSortFilter().selectOption("name_asc");
  const names = await rows.locator("td:first-child").allTextContents();
  const normalizedNames = names.map((name) => name.trim().toLowerCase());
  expect(normalizedNames).toEqual(
    [...normalizedNames].sort((left, right) => left.localeCompare(right)),
  );
  await capture(page, testInfo, "vorqard-inventory-TC_INV_019-name-sort");
});

test("TC_INV_023-038, TC_INV_059: add medicine fields, options, and GST calculation", async ({
  page,
}, testInfo) => {
  const inventoryPage = await openInventory(page);
  await inventoryPage.openAddMedicine();
  const data = await fillValidAddMedicineForm(inventoryPage);

  await expect(inventoryPage.getMedicineNameInput()).toHaveValue(
    data.medicineName,
  );
  await expect(inventoryPage.getDosageInput()).toHaveValue(data.dosage);
  await expect(inventoryPage.getManufacturerInput()).toHaveValue(
    data.manufacturer!,
  );
  await expect(inventoryPage.getBatchNumberInput()).toHaveValue(
    data.batchNumber.toUpperCase(),
  );
  await expect(inventoryPage.getShelfLocationInput()).toHaveValue(
    data.shelfLocation!,
  );
  await expect(inventoryPage.getFullStripsInput()).toHaveValue(data.fullStrips);
  await expect(inventoryPage.getTabsPerStripInput()).toHaveValue(
    data.tabsPerStrip,
  );
  await expect(inventoryPage.getLooseTabsInput()).toHaveValue(data.looseTabs);
  await expect(inventoryPage.getSellingPriceInput()).toHaveValue(
    data.sellingPrice,
  );
  await expect(inventoryPage.getExpiryDateInput()).toHaveValue(data.expiryDate);
  await expect(inventoryPage.getHsnCodeInput()).toHaveValue(data.hsnCode!);

  await expect(inventoryPage.getMedicineTypeSelect()).toHaveValue("Tablet");
  await expect(inventoryPage.getGstSelect()).toHaveValue("18");
  await expect(inventoryPage.getCgstInput()).toHaveValue("9");
  await expect(inventoryPage.getSgstInput()).toHaveValue("9");

  for (const option of [
    "Tablet",
    "Syrup",
    "Injection",
    "Capsule",
    "Cream",
    "Drops",
    "Inhaler",
    "Other",
  ]) {
    await expect(
      inventoryPage
        .getMedicineTypeSelect()
        .locator("option", { hasText: option }),
    ).toHaveCount(1);
  }
  for (const gst of ["0", "5", "12", "18", "28"]) {
    await expect(
      inventoryPage.getGstSelect().locator(`option[value="${gst}"]`),
    ).toHaveCount(1);
  }
  await expect(inventoryPage.getAllowLooseSaleCheckbox()).toBeChecked();
  await inventoryPage.getAllowLooseSaleCheckbox().uncheck();
  await expect(inventoryPage.getAllowLooseSaleCheckbox()).not.toBeChecked();
  await inventoryPage.getAllowLooseSaleCheckbox().check();
  await expect(inventoryPage.getCgstInput()).toHaveAttribute("readonly", "");
  await expect(inventoryPage.getSgstInput()).toHaveAttribute("readonly", "");

  await capture(
    page,
    testInfo,
    "vorqard-inventory-TC_INV_023-038_059-add-form-fields",
  );
});

test("TC_INV_039-040: add form closes by close icon and cancel without saving", async ({
  page,
}, testInfo) => {
  const inventoryPage = await openInventory(page);
  const beforeCount = await inventoryPage
    .getSummaryMetricValues()[0]
    .innerText();
  await inventoryPage.openAddMedicine();
  await fillValidAddMedicineForm(inventoryPage);
  await inventoryPage.getCloseModalButton().click();
  await expect(inventoryPage.getAddMedicineHeading()).toBeHidden();
  await capture(page, testInfo, "vorqard-inventory-TC_INV_039-close-add-form");

  await inventoryPage.openAddMedicine();
  await inventoryPage.getMedicineNameInput().fill("Unsubmitted QA Medicine");
  await inventoryPage.getCancelButton().click();
  await expect(inventoryPage.getAddMedicineHeading()).toBeHidden();
  await expect(inventoryPage.getSummaryMetricValues()[0]).toHaveText(
    beforeCount,
  );
  await capture(page, testInfo, "vorqard-inventory-TC_INV_040-cancel-add-form");
});

test("TC_INV_041-050, TC_INV_074: required fields report validation without clearing entered values", async ({
  page,
}, testInfo) => {
  test.setTimeout(120_000);
  const inventoryPage = await openInventory(page);
  await inventoryPage.openAddMedicine();
  await inventoryPage.getFullStripsInput().clear();
  await inventoryPage.getTabsPerStripInput().clear();
  await inventoryPage.getSellingPriceInput().clear();
  await inventoryPage.getGstSelect().selectOption("");
  await capture(page, testInfo, "vorqard-inventory-TC_INV_041-before-submit");
  await inventoryPage.getAddToInventoryButton().click();
  for (const message of inventoryPage.getRequiredErrorMessages()) {
    await expect(message).toBeVisible();
  }
  await capture(page, testInfo, "vorqard-inventory-TC_INV_041-required-fields");

  const values = await fillValidAddMedicineForm(inventoryPage);
  const requiredCases = [
    {
      id: "042",
      error: page.getByText("Medicine name is required", { exact: true }),
      clear: () => inventoryPage.getMedicineNameInput().clear(),
      restore: () =>
        inventoryPage.getMedicineNameInput().fill(values.medicineName),
    },
    {
      id: "043",
      error: page.getByText("Dosage is required", { exact: true }),
      clear: () => inventoryPage.getDosageInput().clear(),
      restore: () => inventoryPage.getDosageInput().fill(values.dosage),
    },
    {
      id: "044",
      error: page.getByText("Please select medicine type", { exact: true }),
      clear: () => inventoryPage.getMedicineTypeSelect().selectOption(""),
      restore: () =>
        inventoryPage.getMedicineTypeSelect().selectOption(values.type),
    },
    {
      id: "045",
      error: page.getByText("Batch number is required", { exact: true }),
      clear: () => inventoryPage.getBatchNumberInput().clear(),
      restore: () =>
        inventoryPage.getBatchNumberInput().fill(values.batchNumber),
    },
    {
      id: "046",
      error: page.getByText("Stock quantity is required", { exact: true }),
      clear: () => inventoryPage.getFullStripsInput().clear(),
      restore: () => inventoryPage.getFullStripsInput().fill(values.fullStrips),
    },
    {
      id: "047",
      error: page.getByText("Tabs per strip is required", { exact: true }),
      clear: () => inventoryPage.getTabsPerStripInput().clear(),
      restore: () =>
        inventoryPage.getTabsPerStripInput().fill(values.tabsPerStrip),
    },
    {
      id: "048",
      error: page.getByText("Selling price is required", { exact: true }),
      clear: () => inventoryPage.getSellingPriceInput().clear(),
      restore: () =>
        inventoryPage.getSellingPriceInput().fill(values.sellingPrice),
    },
    {
      id: "049",
      error: page.getByText("Expiry date is required", { exact: true }),
      clear: () => inventoryPage.getExpiryDateInput().clear(),
      restore: () => inventoryPage.getExpiryDateInput().fill(values.expiryDate),
    },
    {
      id: "050",
      error: page.getByText("GST percentage is required", { exact: true }),
      clear: () => inventoryPage.getGstSelect().selectOption(""),
      restore: () => inventoryPage.getGstSelect().selectOption(values.gst),
    },
  ];

  for (const scenario of requiredCases) {
    await scenario.clear();
    await capture(
      page,
      testInfo,
      `vorqard-inventory-TC_INV_${scenario.id}-before-submit`,
    );
    await inventoryPage.getAddToInventoryButton().click();
    await expect(scenario.error).toBeVisible();
    await capture(
      page,
      testInfo,
      `vorqard-inventory-TC_INV_${scenario.id}-required-validation`,
    );
    await scenario.restore();
  }

  await inventoryPage.getBatchNumberInput().clear();
  await capture(page, testInfo, "vorqard-inventory-TC_INV_074-before-submit");
  await inventoryPage.getAddToInventoryButton().click();
  await expect(
    page.getByText("Batch number is required", { exact: true }),
  ).toBeVisible();
  await expect(inventoryPage.getMedicineNameInput()).toHaveValue(
    values.medicineName,
  );
  await expect(inventoryPage.getDosageInput()).toHaveValue(values.dosage);
  await capture(
    page,
    testInfo,
    "vorqard-inventory-TC_INV_074-retained-form-data",
  );
});

test("TC_INV_051-056: invalid quantity, price, expiry, and medicine-name input", async ({
  page,
}, testInfo) => {
  test.setTimeout(120_000);
  const inventoryPage = await openInventory(page);
  await inventoryPage.openAddMedicine();
  await fillValidAddMedicineForm(inventoryPage);

  await inventoryPage.getFullStripsInput().fill("-5");
  await expect(inventoryPage.getFullStripsInput()).toHaveValue("5");
  await capture(
    page,
    testInfo,
    "vorqard-inventory-TC_INV_051-negative-quantity",
  );

  await inventoryPage.getFullStripsInput().fill("2.5");
  await expect(inventoryPage.getFullStripsInput()).toHaveValue("25");
  await capture(
    page,
    testInfo,
    "vorqard-inventory-TC_INV_052-decimal-quantity",
  );

  await inventoryPage.getSellingPriceInput().fill("-100");
  await expect(inventoryPage.getSellingPriceInput()).toHaveValue("100");
  await capture(page, testInfo, "vorqard-inventory-TC_INV_053-negative-price");

  await inventoryPage.getSellingPriceInput().clear();
  await inventoryPage.getSellingPriceInput().pressSequentially("ABC");
  await expect(inventoryPage.getSellingPriceInput()).toHaveValue("");
  await capture(
    page,
    testInfo,
    "vorqard-inventory-TC_INV_054-invalid-price-input",
  );

  const today = new Date().toISOString().slice(0, 10);
  await expect(inventoryPage.getExpiryDateInput()).toHaveAttribute(
    "min",
    today,
  );
  await capture(
    page,
    testInfo,
    "vorqard-inventory-TC_INV_055-expiry-date-minimum",
  );

  await inventoryPage.getMedicineNameInput().fill("@@@###");
  await expect(inventoryPage.getMedicineNameInput()).toHaveValue("");
  await inventoryPage.getMedicineNameInput().fill("Para123!@#");
  await expect(inventoryPage.getMedicineNameInput()).toHaveValue("Para123");
  await capture(
    page,
    testInfo,
    "vorqard-inventory-TC_INV_056-special-medicine-name",
  );
});

test("TC_INV_057: leading and trailing spaces are trimmed after saving (opt-in)", async ({
  page,
}, testInfo) => {
  await mutationOptIn();
  const inventoryPage = await openInventory(page);
  const normalizedName = `Automation Medicine ${randomUUID().slice(0, 8)}`;
  const inputName = `  ${normalizedName}  `;
  const medicine = uniqueMedicineData({ medicineName: inputName });

  await inventoryPage.openAddMedicine();
  await inventoryPage.fillAddMedicineForm(medicine);
  await expect(inventoryPage.getMedicineNameInput()).toHaveValue(inputName);
  await capture(page, testInfo, "vorqard-inventory-TC_INV_057-before-submit");
  await inventoryPage.getAddToInventoryButton().click();

  await expect(inventoryPage.getAddMedicineHeading()).toBeHidden();
  await inventoryPage.getSearchInput().fill(normalizedName);
  const savedRow = inventoryPage
    .getRegistryRows()
    .filter({
      hasText: normalizedName,
    })
    .first();
  await expect(savedRow).toBeVisible();
  const savedName = await savedRow
    .locator("td")
    .nth(0)
    .evaluate((cell) => cell.textContent ?? "");
  expect(savedName).toBe(normalizedName);
  await capture(
    page,
    testInfo,
    "vorqard-inventory-TC_INV_057-after-verification",
  );
});

test("TC_INV_058: duplicate batch behavior can be checked with an explicit live-data opt-in", async ({
  page,
}, testInfo) => {
  await mutationOptIn();
  const duplicateMedicine = process.env.INVENTORY_DUPLICATE_MEDICINE;
  const duplicateBatch = process.env.INVENTORY_DUPLICATE_BATCH;
  if (!duplicateMedicine || !duplicateBatch) {
    test.skip(
      true,
      "Set INVENTORY_DUPLICATE_MEDICINE and INVENTORY_DUPLICATE_BATCH to an existing pair before running this live-data check.",
    );
  }

  const inventoryPage = await openInventory(page);
  await inventoryPage.openAddMedicine();
  const current = await fillValidAddMedicineForm(inventoryPage, {
    medicineName: duplicateMedicine!,
    batchNumber: duplicateBatch!,
  });
  await capture(page, testInfo, "vorqard-inventory-TC_INV_058-before-submit");
  await inventoryPage.getAddToInventoryButton().click();
  await expect(page.getByText(/duplicate|already exists/i)).toBeVisible();
  await capture(page, testInfo, "vorqard-inventory-TC_INV_058-duplicate-batch");
  await inventoryPage.getCancelButton().click();
  expect(current.batchNumber).toBe(duplicateBatch);
});
function futureDateByMonths(months: number, startDate: Date = new Date()): string {
  const targetMonth = startDate.getMonth() + months;
  const targetYear = startDate.getFullYear() + Math.floor(targetMonth / 12);
  const normalizedMonth = targetMonth % 12;
  const daysInTargetMonth = new Date(targetYear, normalizedMonth + 1, 0).getDate();
  const targetDay = Math.min(startDate.getDate(), daysInTargetMonth);

  return dateInputValue(new Date(targetYear, normalizedMonth, targetDay));
}

function createInventoryMedicineData(testInfo: TestInfo): InventoryMedicineData {
  const templatePath = join(__dirname, "data", "inventory.json");
  const template = JSON.parse(
    readFileSync(templatePath, "utf-8"),
  ) as InventoryMedicineTemplate;
  const { medicineNamePrefix, batchNumberPrefix, expiryMonthsFromNow, ...fields } =
    template;
  const uniqueId = randomUUID().replace(/-/g, "").slice(0, 8).toUpperCase();
  const generatedData: InventoryMedicineData = {
    ...fields,
    medicineName: `${medicineNamePrefix} ${uniqueId}`,
    batchNumber: `${batchNumberPrefix}${uniqueId}`,
    expiryDate: futureDateByMonths(expiryMonthsFromNow),
  };
  const generatedDataPath = testInfo.outputPath("inventory-test-data.json");

  mkdirSync(dirname(generatedDataPath), { recursive: true });
  writeFileSync(generatedDataPath, JSON.stringify(generatedData, null, 2), "utf-8");

  return JSON.parse(
    readFileSync(generatedDataPath, "utf-8"),
  ) as InventoryMedicineData;
}
test("TC_INV_020, TC_INV_060-071: add inventory, update counts, persistence, fields, and loose-sale settings", async ({
  page,
}, testInfo) => {
  const inventoryPage = await openInventory(page);
  const totalCount = Number(
    await inventoryPage.getSummaryMetricValues()[0].innerText(),
  );
  const medicine = createInventoryMedicineData(testInfo);
  await testInfo.attach("inventory-test-data", {
    path: testInfo.outputPath("inventory-test-data.json"),
    contentType: "application/json",
  });
  await inventoryPage.openAddMedicine();
  await inventoryPage.fillAddMedicineForm(medicine);
  const expectedSplitTax = String(Number(medicine.gst) / 2);
  await expect(inventoryPage.getCgstInput()).toHaveValue(expectedSplitTax);
  await expect(inventoryPage.getSgstInput()).toHaveValue(expectedSplitTax);
  await capture(page, testInfo, "vorqard-inventory-TC_INV_060-before-submit");
  await inventoryPage.getAddToInventoryButton().click();

  // await expect(inventoryPage.getAddMedicineHeading()).toBeHidden();
  await expect(inventoryPage.getSummaryMetricValues()[0]).toHaveText(
    String(totalCount + 1),
  );
  await inventoryPage.getSearchInput().fill(medicine.batchNumber);
  await expect(inventoryPage.getRegistryRows().first()).toContainText(
    medicine.medicineName,
  );
  await capture(
    page,
    testInfo,
    "vorqard-inventory-TC_INV_061-063-added-and-listed",
  );

  await page.reload();
  await inventoryPage.expectLoaded();
  await inventoryPage.getSearchInput().fill(medicine.batchNumber);
  const savedRow = inventoryPage.getRegistryRows().first();
  await expect(savedRow).toContainText(medicine.medicineName);
  await expect(savedRow).toContainText(medicine.batchNumber);
  await expect(savedRow).toContainText(
    Number(medicine.sellingPrice).toFixed(2),
  );
  await expect(savedRow).toContainText(`${medicine.gst}%`);
  await capture(
    page,
    testInfo,
    "vorqard-inventory-TC_INV_064-065_079-080-persistence",
  );

  await expect(savedRow).toContainText(
    new RegExp(`${medicine.fullStrips} left`, "i"),
  );
  // await expect(savedRow).toContainText(medicine.hsnCode!);
  await expect(savedRow).toContainText(medicine.shelfLocation!);
  await savedRow.getByRole("button", { name: "Edit", exact: true }).click();
  await expect(inventoryPage.getManufacturerInput()).toHaveValue(
    medicine.manufacturer!,
  );
  await expect(inventoryPage.getShelfLocationInput()).toHaveValue(
    medicine.shelfLocation!,
  );
  await expect(inventoryPage.getFullStripsInput()).toHaveValue(
    medicine.fullStrips,
  );
  await expect(inventoryPage.getTabsPerStripInput()).toHaveValue(
    medicine.tabsPerStrip,
  );
  await expect(inventoryPage.getLooseTabsInput()).toHaveValue(
    medicine.looseTabs,
  );
  await expect(inventoryPage.getAllowLooseSaleCheckbox()).toBeChecked({
    checked: medicine.allowLooseSale,
  });
  await expect(inventoryPage.getGstSelect()).toHaveValue(medicine.gst);
  await expect(inventoryPage.getCgstInput()).toHaveValue(expectedSplitTax);
  await expect(inventoryPage.getSgstInput()).toHaveValue(expectedSplitTax);
  await capture(
    page,
    testInfo,
    "vorqard-inventory-TC_INV_060_067-071-optional-and-stock",
  );
  await inventoryPage.getCancelButton().click();
});

test("TC_INV_066: add two distinct medicines and verify independent registry rows", async ({
  page,
}, testInfo) => {
  await mutationOptIn();
  const inventoryPage = await openInventory(page);
  const first = uniqueMedicineData({
    medicineName: `QA Paracetamol ${randomUUID().slice(0, 6)}`,
  });
  const second = uniqueMedicineData({
    medicineName: `QA Dolo ${randomUUID().slice(0, 6)}`,
  });

  for (const [index, medicine] of [first, second].entries()) {
    await inventoryPage.openAddMedicine();
    await inventoryPage.fillAddMedicineForm(medicine);
    await capture(
      page,
      testInfo,
      `vorqard-inventory-TC_INV_066-${index + 1}-before-submit`,
    );
    await inventoryPage.getAddToInventoryButton().click();
    await expect(inventoryPage.getAddMedicineHeading()).toBeHidden();
    await inventoryPage.getSearchInput().fill(medicine.medicineName);
    await expect(inventoryPage.getRegistryRows().first()).toContainText(
      medicine.medicineName,
    );
    await capture(
      page,
      testInfo,
      `vorqard-inventory-TC_INV_066-${index + 1}-after-verification`,
    );
  }

  await inventoryPage.getSearchInput().fill("QA ");
  await expect(inventoryPage.getRegistryRows()).toContainText(
    first.medicineName,
  );
  await expect(inventoryPage.getRegistryRows()).toContainText(
    second.medicineName,
  );
  await capture(
    page,
    testInfo,
    "vorqard-inventory-TC_INV_066-multiple-medicines",
  );
});

test("TC_INV_072-073: repeated submit and network interruption are handled without live inventory writes", async ({
  page,
}, testInfo) => {
  const inventoryPage = await openInventory(page);
  await inventoryPage.openAddMedicine();
  const data = await fillValidAddMedicineForm(inventoryPage);
  let inventoryPostCount = 0;
  let releaseRequest: () => void = () => {};
  let signalRequest: () => void = () => {};
  const requestStarted = new Promise<void>((resolve) => {
    signalRequest = resolve;
  });
  const responseGate = new Promise<void>((resolve) => {
    releaseRequest = resolve;
  });

  await page.route("**/*", async (route) => {
    const request = route.request();
    if (
      request.method() === "POST" &&
      !/\/auth\/refresh(?:\?|$)/.test(request.url())
    ) {
      inventoryPostCount += 1;
      signalRequest();
      await responseGate;
      await route.abort("failed");
      return;
    }
    await route.continue();
  });

  const submitButton = inventoryPage.getAddToInventoryButton();
  await capture(page, testInfo, "vorqard-inventory-TC_INV_072-before-submit");
  await submitButton.click();
  await requestStarted;
  await capture(
    page,
    testInfo,
    "vorqard-inventory-TC_INV_072-submit-in-progress",
  );
  if (await submitButton.isEnabled()) {
    await submitButton.click();
  }
  releaseRequest();
  await expect(inventoryPage.getAddMedicineHeading()).toBeVisible();
  await expect(inventoryPage.getMedicineNameInput()).toHaveValue(
    data.medicineName,
  );
  await capture(
    page,
    testInfo,
    "vorqard-inventory-TC_INV_073-network-interruption",
  );
  expect(inventoryPostCount).toBe(1);
});

test("TC_INV_075-077: inventory identifies low-stock, out-of-stock, and expired medicines", async ({
  page,
}, testInfo) => {
  const inventoryPage = await openInventory(page);
  const rows = inventoryPage.getRegistryRows();

  await inventoryPage.getRegistryFilterButtons()[2].click();
  await expect(rows.first()).toContainText(/LOW STOCK/i);
  await capture(page, testInfo, "vorqard-inventory-TC_INV_075-low-stock");

  await inventoryPage.getRegistryFilterButtons()[3].click();
  await expect(rows.first()).toContainText(/OUT OF STOCK/i);
  await capture(page, testInfo, "vorqard-inventory-TC_INV_076-out-of-stock");

  await inventoryPage.getExpiryFilter().selectOption("expired");
  await expect(rows.first()).toContainText(/EXPIRED/i);
  await capture(page, testInfo, "vorqard-inventory-TC_INV_077-expired-stock");
});

test("TC_INV_078: billing a medicine reduces its inventory quantity (opt-in)", async ({
  page,
}, testInfo) => {
  test.setTimeout(120_000);
  await mutationOptIn();
  const medicineName = process.env.INVENTORY_DISPENSE_TEST_MEDICINE;
  const patientName = process.env.INVENTORY_DISPENSE_PATIENT_NAME;
  const patientMobile = process.env.INVENTORY_DISPENSE_PATIENT_MOBILE;
  if (!medicineName || !patientName || !patientMobile) {
    test.skip(
      true,
      "Set INVENTORY_DISPENSE_TEST_MEDICINE, INVENTORY_DISPENSE_PATIENT_NAME, and INVENTORY_DISPENSE_PATIENT_MOBILE to test-only data before running a live sale.",
    );
  }
  if (!/^\d{10}$/.test(patientMobile!)) {
    throw new Error(
      "INVENTORY_DISPENSE_PATIENT_MOBILE must contain 10 digits.",
    );
  }

  const inventoryPage = await openInventory(page);
  await inventoryPage.getSearchInput().fill(medicineName!);
  const matchingRows = inventoryPage.getRegistryRows().filter({
    hasText: medicineName!,
  });
  let stockRowIndex = -1;
  let beforeQuantity = "";
  let batchNumber = "";
  for (let index = 0; index < (await matchingRows.count()); index += 1) {
    const candidate = matchingRows.nth(index);
    const rowText = await candidate.innerText();
    const quantityText = await candidate.locator("td").nth(5).innerText();
    const quantity = Number(quantityText.match(/\d+/)?.[0]);
    if (
      !/OUT OF STOCK|EXPIRED/i.test(rowText) &&
      Number.isFinite(quantity) &&
      quantity > 0
    ) {
      stockRowIndex = index;
      beforeQuantity = quantityText;
      batchNumber = (await candidate.locator("td").nth(4).innerText()).trim();
      break;
    }
  }
  if (stockRowIndex < 0) {
    throw new Error(
      "INVENTORY_DISPENSE_TEST_MEDICINE must match an in-stock, non-expired inventory row.",
    );
  }
  await capture(
    page,
    testInfo,
    "vorqard-inventory-TC_INV_078-stock-before-dispensing",
  );

  const billingPage = new BillingPage(page);
  await billingPage.open();
  await billingPage.expectLoaded();
  await billingPage.getPatientNameInput().fill(patientName!);
  await billingPage.getMobileNumberInput().fill(patientMobile!);
  await billingPage.getMedicineSearchInput().fill(batchNumber);
  const medicineCard = billingPage.getMedicineSearchResult(
    medicineName!,
    batchNumber,
  );
  await expect(medicineCard).toBeVisible();
  await medicineCard.click();

  const cartRow = billingPage
    .getCartRows()
    .filter({
      hasText: medicineName!,
    })
    .first();
  await expect(cartRow).toBeVisible();
  await expect(billingPage.getCashPaymentButton()).toBeVisible();
  await billingPage.getCashPaymentButton().click();
  const grandTotalText = await billingPage.getGrandTotalValue().innerText();
  const grandTotal = Number(grandTotalText.replace(/[^\d.]/g, ""));
  if (!Number.isFinite(grandTotal) || grandTotal <= 0) {
    throw new Error("Billing grand total must be greater than zero.");
  }
  await billingPage.getAmountReceivedInput().fill(grandTotal.toFixed(2));
  await expect(billingPage.getPrintCompleteButton()).toBeEnabled();
  await capture(
    page,
    testInfo,
    "vorqard-inventory-TC_INV_078-before-sale-submit",
  );
  await billingPage.getPrintCompleteButton().click();

  await expect(billingPage.getEmptyCartMessage()).toBeVisible();
  await inventoryPage.open();
  await inventoryPage.expectLoaded();
  await inventoryPage.getSearchInput().fill(batchNumber);
  const updatedStockRow = inventoryPage
    .getRegistryRows()
    .filter({
      hasText: medicineName!,
    })
    .first();
  await expect(updatedStockRow).toBeVisible();
  await expect
    .poll(async () => updatedStockRow.locator("td").nth(5).innerText())
    .not.toBe(beforeQuantity);
  const afterQuantityText = await updatedStockRow
    .locator("td")
    .nth(5)
    .innerText();
  const afterQuantity = Number(afterQuantityText.match(/\d+/)?.[0] ?? "0");
  const beforeCount = Number(beforeQuantity.match(/\d+/)?.[0]);
  expect(afterQuantity).toBeLessThan(beforeCount);
  await capture(
    page,
    testInfo,
    "vorqard-inventory-TC_INV_078-after-sale-verification",
  );
});
