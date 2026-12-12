import { test as base, expect, Page } from "@playwright/test";
import {
  AUTH_STATE_PATH,
  ensureAuthenticatedSession,
  reauthenticateAndSave,
} from "../../tests/web/auth";

function isLoginPath(urlString: string): boolean {
  try {
    return new URL(urlString).pathname === "/login";
  } catch {
    return /\/login(?:$|\?)/.test(urlString);
  }
}

function isLoginTarget(target: string, baseURL?: string): boolean {
  try {
    const resolved = baseURL ? new URL(target, baseURL) : new URL(target);
    return resolved.pathname === "/login";
  } catch {
    return /^\/login(?:$|\?)/.test(target);
  }
}

function installAuthRecovery(page: Page, baseURL?: string): void {
  const originalGoto = page.goto.bind(page);
  const originalReload = page.reload.bind(page);

  async function runWithAuthCheck<T>(
    targetUrlForRecovery: string | null,
    action: () => Promise<T>,
  ): Promise<T> {
    let authMeStatus: number | null = null;
    const onResponse = (response: { url(): string; status(): number }) => {
      try {
        if (new URL(response.url()).pathname === "/auth/me") {
          authMeStatus = response.status();
        }
      } catch {
        // Ignore malformed URLs.
      }
    };

    page.on("response", onResponse);
    let result: T;
    try {
      result = await action();
      if (!isLoginPath(page.url()) && authMeStatus !== 200) {
        await Promise.race([
          page.waitForURL(/\/login(?:$|\?)/, { timeout: 2500 }).catch(() => {}),
          page
            .waitForResponse(
              (response) => {
                try {
                  return (
                    new URL(response.url()).pathname === "/auth/me" &&
                    response.ok()
                  );
                } catch {
                  return false;
                }
              },
              { timeout: 2500 },
            )
            .catch(() => {}),
        ]);
      }
    } finally {
      page.off("response", onResponse);
    }

    if (targetUrlForRecovery !== null && isLoginPath(page.url())) {
      await reauthenticateAndSave(page);
      return (await originalGoto(targetUrlForRecovery)) as T;
    }

    return result;
  }

  page.goto = (async (
    url: string,
    options?: Parameters<Page["goto"]>[1],
  ) => {
    if (isLoginTarget(url, baseURL)) {
      return originalGoto(url, options);
    }
    return runWithAuthCheck(url, () => originalGoto(url, options));
  }) as Page["goto"];

  page.reload = (async (options?: Parameters<Page["reload"]>[0]) => {
    const currentUrl = page.url();
    const recoveryUrl = isLoginPath(currentUrl) ? null : currentUrl;
    return runWithAuthCheck(recoveryUrl, () => originalReload(options));
  }) as Page["reload"];
}

export const test = base.extend({
  storageState: async ({ browser, baseURL }, use) => {
    await ensureAuthenticatedSession(browser, baseURL);
    await use(AUTH_STATE_PATH);
  },

  page: async ({ page, baseURL }, use) => {
    installAuthRecovery(page, baseURL);
    await use(page);
  },
});

export { expect };
export type { Page, TestInfo } from "@playwright/test";
