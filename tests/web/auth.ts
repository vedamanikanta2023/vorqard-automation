import fs from "fs";
import path from "path";
import { Browser, expect, Page, request as playwrightRequest } from "@playwright/test";
import { DashboardPage } from "../../src/web/pages/DashboardPage";
import { LoginPage } from "../../src/web/pages/LoginPage";

export const AUTH_STATE_PATH = path.resolve(
  process.cwd(),
  "playwright/.auth/user.json",
);
const AUTH_LOCK_PATH = path.resolve(
  process.cwd(),
  "playwright/.auth/.lock",
);

interface StoredCookie {
  name: string;
  value: string;
  domain: string;
  path: string;
  expires: number;
  httpOnly: boolean;
  secure: boolean;
  sameSite: "Strict" | "Lax" | "None";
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

function resolveApiBaseUrl(baseURL?: string): string {
  if (process.env.VORQARD_API_URL) {
    return process.env.VORQARD_API_URL.replace(/\/$/, "");
  }
  const appUrl = baseURL || process.env.VORQARD_BASE_URL || "https://app.vorqard.com";
  const parsed = new URL(appUrl);
  if (parsed.hostname.startsWith("app.")) {
    parsed.hostname = `api.${parsed.hostname.slice(4)}`;
  }
  return parsed.origin;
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

async function isSavedSessionActive(baseURL?: string): Promise<boolean> {
  const apiBaseUrl = resolveApiBaseUrl(baseURL);
  const apiContext = await playwrightRequest.newContext({
    storageState: AUTH_STATE_PATH,
  });

  try {
    const meResponse = await apiContext.get(`${apiBaseUrl}/auth/me`);
    if (meResponse.ok()) {
      return true;
    }

    if (meResponse.status() === 401) {
      const refreshResponse = await apiContext.post(`${apiBaseUrl}/auth/refresh`);
      if (refreshResponse.ok()) {
        const refreshedState = await apiContext.storageState();
        const existingState = JSON.parse(
          fs.readFileSync(AUTH_STATE_PATH, "utf-8"),
        ) as StoredAuthState;
        fs.writeFileSync(
          AUTH_STATE_PATH,
          JSON.stringify(
            {
              cookies: refreshedState.cookies,
              origins: existingState.origins ?? [],
            },
            null,
            2,
          ),
        );
        return true;
      }
    }

    return false;
  } catch {
    return false;
  } finally {
    await apiContext.dispose();
  }
}

async function withAuthLock<T>(work: () => Promise<T>): Promise<T> {
  fs.mkdirSync(path.dirname(AUTH_LOCK_PATH), { recursive: true });
  const deadline = Date.now() + 60_000;

  while (true) {
    try {
      const fd = fs.openSync(AUTH_LOCK_PATH, "wx");
      fs.closeSync(fd);
      break;
    } catch (error) {
      const code = (error as NodeJS.ErrnoException).code;
      if (code !== "EEXIST") {
        throw error;
      }
      // Recover from stale lock files left behind by interrupted runs.
      try {
        const stats = fs.statSync(AUTH_LOCK_PATH);
        if (Date.now() - stats.mtimeMs > 90_000) {
          fs.unlinkSync(AUTH_LOCK_PATH);
          continue;
        }
      } catch {
        continue;
      }
      if (Date.now() > deadline) {
        throw new Error("Timed out waiting for authentication lock.");
      }
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }

  try {
    return await work();
  } finally {
    try {
      fs.unlinkSync(AUTH_LOCK_PATH);
    } catch {
      // Ignore missing lock file on cleanup.
    }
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

export async function saveAuthenticatedState(page: Page): Promise<void> {
  fs.mkdirSync(path.dirname(AUTH_STATE_PATH), { recursive: true });
  await expect(new DashboardPage(page).getWelcomeHeading()).toBeVisible();
  await page.context().storageState({ path: AUTH_STATE_PATH });
}

export async function reauthenticateAndSave(page: Page): Promise<void> {
  await withAuthLock(async () => {
    await signInWithConfiguredCredentials(page);
    await saveAuthenticatedState(page);
  });
}

export async function ensureAuthenticatedSession(
  browser: Browser,
  baseURL?: string,
  existingPage?: Page,
): Promise<void> {
  const { email } = getConfiguredCredentials();

  if (
    process.env.FORCE_REAUTH !== "true" &&
    hasSavedSessionForUser(email) &&
    (await isSavedSessionActive(baseURL))
  ) {
    return;
  }

  await withAuthLock(async () => {
    if (
      process.env.FORCE_REAUTH !== "true" &&
      hasSavedSessionForUser(email) &&
      (await isSavedSessionActive(baseURL))
    ) {
      return;
    }

    if (existingPage) {
      await signInWithConfiguredCredentials(existingPage);
      await saveAuthenticatedState(existingPage);
      return;
    }

    const context = await browser.newContext({
      baseURL: baseURL || process.env.VORQARD_BASE_URL || "https://app.vorqard.com",
    });
    try {
      const page = await context.newPage();
      await signInWithConfiguredCredentials(page);
      await saveAuthenticatedState(page);
    } finally {
      await context.close();
    }
  });
}
