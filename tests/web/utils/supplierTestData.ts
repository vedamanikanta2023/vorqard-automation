import { randomUUID } from "crypto";
import { mkdirSync, readFileSync, writeFileSync } from "fs";
import { dirname, join } from "path";
import type { TestInfo } from "@playwright/test";
import type {
  SupplierData,
  SupplierEditData,
} from "../../../src/web/pages/SuppliersPage";

type SupplierCreateTemplate = {
  supplierNamePrefix: string;
  taxIdPrefix: string;
  taxIdSuffix: string;
  alternatePhone: string;
  drugLicenseOnePrefix: string;
  drugLicenseTwoPrefix: string;
  emailPrefix: string;
  emailDomain: string;
  contactName: string;
  paymentTerms: string;
  coverage: string;
  address: string;
};

export function createSupplierTestData(testInfo: TestInfo): SupplierData {
  const templatePath = join(__dirname, "..", "data", "supplier-create.json");
  const template = JSON.parse(
    readFileSync(templatePath, "utf-8"),
  ) as SupplierCreateTemplate;
  const id = randomUUID().replace(/-/g, "").slice(0, 8).toUpperCase();
  const phoneDigits = Date.now().toString().slice(-9);
  const generatedData: SupplierData = {
    name: `${template.supplierNamePrefix} ${id}`,
    taxId: `${template.taxIdPrefix}${Date.now().toString().slice(-4)}${template.taxIdSuffix}`,
    mobile: `9${phoneDigits}`,
    alternatePhone: template.alternatePhone,
    drugLicenseOne: `${template.drugLicenseOnePrefix}${id}`,
    drugLicenseTwo: `${template.drugLicenseTwoPrefix}${id}`,
    contact: template.contactName,
    email: `${template.emailPrefix}${id.toLowerCase()}@${template.emailDomain}`,
    paymentTerms: template.paymentTerms,
    coverage: template.coverage,
    address: template.address,
  };
  const generatedDataPath = testInfo.outputPath("supplier-create-test-data.json");

  mkdirSync(dirname(generatedDataPath), { recursive: true });
  writeFileSync(generatedDataPath, JSON.stringify(generatedData, null, 2), "utf-8");
  return JSON.parse(readFileSync(generatedDataPath, "utf-8")) as SupplierData;
}

export function loadSupplierEditTestData(): SupplierEditData {
  const templatePath = join(__dirname, "..", "data", "supplier-edit.json");
  return JSON.parse(readFileSync(templatePath, "utf-8")) as SupplierEditData;
}
