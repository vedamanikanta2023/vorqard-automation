import { join } from "path";
import { test } from "../../src/fixtures/authFixture";
import { SuppliersPage } from "../../src/web/pages/SuppliersPage";
import { ScreenshotUtil } from "../../src/utils/ScreenshotUtil";
import type {
  SupplierData,
} from "../../src/web/pages/SuppliersPage";
import {
  createSupplierTestData,
  loadSupplierEditTestData,
} from "./utils/supplierTestData";

test.describe.serial("Supplier management", () => {
  let createdSupplier: SupplierData | undefined;

  test("SUP_001: create supplier from supplier-create.json", async ({ page }, testInfo) => {
    createdSupplier = createSupplierTestData(testInfo);
    await testInfo.attach("supplier-create-test-data", {
      path: testInfo.outputPath("supplier-create-test-data.json"),
      contentType: "application/json",
    });

    const supplierPage = new SuppliersPage(page);
    await supplierPage.open();
    await supplierPage.openAddSupplier();
    await supplierPage.fillSupplierForm(createdSupplier);
    await ScreenshotUtil.takeScreenshot(
      page,
      `supplier-SUP_001-before-submit-${testInfo.workerIndex}`,
      testInfo,
    );
    await supplierPage.addSupplier();
    await supplierPage.search(createdSupplier.name, createdSupplier.coverage);
    await supplierPage.expectSupplierVisible(createdSupplier.name);
    await ScreenshotUtil.takeScreenshot(
      page,
      `supplier-SUP_001-created-${testInfo.workerIndex}`,
      testInfo,
    );
  });

  test("SUP_002: edit the created supplier from supplier-edit.json", async ({ page }, testInfo) => {
    const supplier = createdSupplier;
    if (!supplier) {
      throw new Error("SUP_001 must create a supplier before SUP_002 can edit it.");
    }

    const editData = loadSupplierEditTestData();
    await testInfo.attach("supplier-edit-test-data", {
      path: join(__dirname, "data", "supplier-edit.json"),
      contentType: "application/json",
    });

    const supplierPage = new SuppliersPage(page);
    await supplierPage.open();
    await supplierPage.search(supplier.name, supplier.coverage);
    await supplierPage.editFirstVisibleSupplier();
    await supplierPage.expectSupplierFormValues(supplier);
    await supplierPage.fillSupplierEditForm(editData);
    await ScreenshotUtil.takeScreenshot(
      page,
      `supplier-SUP_002-before-save-${testInfo.workerIndex}`,
      testInfo,
    );
    await supplierPage.saveSupplierChanges();
    await supplierPage.expectSupplierVisible(supplier.name);
    await supplierPage.expectSupplierUpdates(supplier.name, editData);
    await ScreenshotUtil.takeScreenshot(
      page,
      `supplier-SUP_002-edited-${testInfo.workerIndex}`,
      testInfo,
    );
  });
});
