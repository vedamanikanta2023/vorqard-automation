import fs from "fs";
import path from "path";
import { Browser, expect, Page } from "@playwright/test";
import { DashboardPage } from "../../src/web/pages/DashboardPage";
import { LoginPage } from "../../src/web/pages/LoginPage";

export const AUTH_STATE_PATH = path.resolve(
  process.cwd(),
  "playwright/.auth/user.json",
);

interface StoredCookie {
  name: string;
  expires: number;
}

interface StoredOrigin {
  origin: string;
  localStorage: Array<{ name: string; value: string }>;
}

interface StoredAuthState {
  cookies?: StoredCookie[];
  origins?: StoredOrigin[];
}

function getConfiguredCredentials(): { email: string; password: string } {
  const { EMAIL, PASSWORD } = process.env;
  if (!EMAIL || !PASSWORD) {
    throw new Error(
      "Set EMAIL and PASSWORD in .env to run authenticated web tests.",
    );
  }
  return { email: EMAIL, password: PASSWORD };
}

function hasSavedSessionForUser(email: string): boolean {
  if (!fs.existsSync(AUTH_STATE_PATH)) {
    return false;
  }

  try {
    const raw = fs.readFileSync(AUTH_STATE_PATH, "utf-8");
    const state = JSON.parse(raw) as StoredAuthState;
    const nowSeconds = Date.now() / 1000;

    const refreshToken = state.cookies?.find(
      (cookie) => cookie.name === "refresh_token",
    );
    if (
      !refreshToken ||
      (refreshToken.expires > 0 && refreshToken.expires <= nowSeconds + 60)
    ) {
      return false;
    }

    const userInfoEntry = state.origins
      ?.flatMap((origin) => origin.localStorage ?? [])
      .find((item) => item.name === "userInfo");
    if (!userInfoEntry) {
      return false;
    }

    const userInfo = JSON.parse(userInfoEntry.value) as { email?: string };
    return (
      typeof userInfo.email === "string" &&
      userInfo.email.trim().toLowerCase() === email.trim().toLowerCase()
    );
  } catch {
    return false;
  }
}

async function isSavedSessionActive(
  browser: Browser,
  baseURL?: string,
): Promise<boolean> {
  const verifyContext = await browser.newContext({
    baseURL,
    storageState: AUTH_STATE_PATH,
  });

  try {
    const verifyPage = await verifyContext.newPage();
    const dashboardPage = new DashboardPage(verifyPage);
    await dashboardPage.open();

    await Promise.race([
      dashboardPage.getWelcomeHeading().waitFor({ state: "visible", timeout: 10000 }),
      verifyPage.waitForURL(/\/login(?:$|\?)/, { timeout: 10000 }),
    ]);

    const currentPath = new URL(verifyPage.url()).pathname;
    if (currentPath === "/" && (await dashboardPage.getWelcomeHeading().isVisible())) {
      await verifyContext.storageState({ path: AUTH_STATE_PATH });
      return true;
    }

    return false;
  } catch {
    return false;
  } finally {
    await verifyContext.close();
  }
}

export async function signInWithConfiguredCredentials(
  page: Page,
): Promise<void> {
  const { email, password } = getConfiguredCredentials();

  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.signIn(email, password);
  await expect(page).toHaveURL((url) => url.pathname === "/");
}

export async function ensureAuthenticatedSession(
  page: Page,
  browser: Browser,
  baseURL?: string,
): Promise<void> {
  const { email } = getConfiguredCredentials();

  if (
    process.env.FORCE_REAUTH !== "true" &&
    hasSavedSessionForUser(email) &&
    (await isSavedSessionActive(browser, baseURL))
  ) {
    return;
  }

  fs.mkdirSync(path.dirname(AUTH_STATE_PATH), { recursive: true });
  await signInWithConfiguredCredentials(page);
  await expect(new DashboardPage(page).getWelcomeHeading()).toBeVisible();
  await page.context().storageState({ path: AUTH_STATE_PATH });
}
