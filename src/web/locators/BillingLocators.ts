import { Locator, Page } from "@playwright/test";

export class BillingLocators {
  constructor(private readonly page: Page) {}

  customerHeading(): Locator {
    return this.page.getByRole("heading", {
      name: "Walk-in / Search",
      exact: true,
    });
  }

  billingCartHeading(): Locator {
    return this.page.getByRole("heading", { name: "Billing / Cart", exact: true });
  }

  billSummaryHeading(): Locator {
    return this.page.getByRole("heading", { name: "Bill Summary", exact: true });
  }

  paymentDetailsHeading(): Locator {
    return this.page.getByRole("heading", {
      name: "Payment Details",
      exact: true,
    });
  }

  patientNameInput(): Locator {
    return this.page.getByRole("textbox", { name: "Patient Name" });
  }

  mobileNumberInput(): Locator {
    return this.page.getByRole("textbox", { name: "10-digit Mobile No." });
  }

  medicineSearchInput(): Locator {
    return this.page.getByRole("textbox", {
      name: "Search Medicine (Name, Batch, Barcode) (F2)...",
    });
  }

  cashPaymentButton(): Locator {
    return this.page.getByRole("button", { name: "Cash", exact: true });
  }
}
