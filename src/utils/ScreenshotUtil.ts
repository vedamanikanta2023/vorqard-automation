import { Page, TestInfo } from "@playwright/test";
import * as fs from "fs";
import * as path from "path";

export class ScreenshotUtil {
  static async takeScreenshot(
    page: Page,
    screenshotName: string,
    testInfo: TestInfo,
  ): Promise<string> {
    const screenshotDirectory = path.resolve(process.cwd(), "screenshots");
    fs.mkdirSync(screenshotDirectory, { recursive: true });

    const screenshotPath = path.join(
      screenshotDirectory,
      `${screenshotName}.png`,
    );
    await page.screenshot({ path: screenshotPath, fullPage: true });
    await testInfo.attach(screenshotName, {
      path: screenshotPath,
      contentType: "image/png",
    });

    return screenshotPath;
  }
}
