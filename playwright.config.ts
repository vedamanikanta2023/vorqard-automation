import { defineConfig } from "@playwright/test";
import dotenv from "dotenv";

dotenv.config();

export default defineConfig({
  testDir: "./tests",
  timeout: 60000,
  expect: { timeout: 10000 },
  fullyParallel: false,
  workers: process.env.CI ? 2 : 1,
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
      name: "web",
      testMatch: "web/**/*.spec.ts",
      dependencies: ["api"],
    },
  ],
});
