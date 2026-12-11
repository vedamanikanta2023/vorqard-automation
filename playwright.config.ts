import { defineConfig } from "@playwright/test";
import dotenv from "dotenv";
import { AUTH_STATE_PATH } from "./tests/web/auth";

dotenv.config();

const UNAUTHENTICATED_WEB_SPECS = [
  "web/login.spec.ts",
  "web/signup*.spec.ts",
  "web/forgot-password.spec.ts",
];

export default defineConfig({
  testDir: "./tests",
  timeout: 60000,
  expect: { timeout: 10000 },
  fullyParallel: false,
  workers: 3,
  reporter: [
    ["list"],
    ["allure-playwright", { resultsDir: "allure-results", detail: true }],
  ],
  use: {
    baseURL: process.env.VORQARD_BASE_URL || "https://app.vorqard.com",
    headless: false,
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
    video: "retain-on-failure",
    launchOptions: {
      slowMo: 1000,
    },
  },
  projects: [
    {
      name: "api",
      testMatch: "api/**/*.spec.ts",
    },
    {
      name: "auth-setup",
      testMatch: "web/auth.setup.ts",
      dependencies: ["api"],
      use: {
        storageState: { cookies: [], origins: [] },
      },
    },
    {
      name: "web",
      testMatch: "web/**/*.spec.ts",
      testIgnore: ["web/auth.setup.ts", ...UNAUTHENTICATED_WEB_SPECS],
      dependencies: ["auth-setup"],
      use: {
        storageState: AUTH_STATE_PATH,
      },
    },
    {
      name: "web-public",
      testMatch: UNAUTHENTICATED_WEB_SPECS,
      dependencies: ["api"],
      use: {
        storageState: { cookies: [], origins: [] },
      },
    },
  ],
});
