import { expect, Page } from "@playwright/test";
import { LoginPage } from "../../src/web/pages/LoginPage";

export async function signInWithConfiguredCredentials(
  page: Page,
): Promise<void> {
  const { EMAIL, PASSWORD } = process.env;
  if (!EMAIL || !PASSWORD) {
    throw new Error(
      "Set EMAIL and PASSWORD in .env to run authenticated web tests.",
    );
  }

  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.signIn(EMAIL, PASSWORD);
  await expect(page).toHaveURL((url) => url.pathname === "/");
}
