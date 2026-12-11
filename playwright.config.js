// @ts-check
import { defineConfig } from '@playwright/test';

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: "./tests",

  //Component timeOut
  timeout: 20 * 1000,

  //Assertion timeOut
  expect: {
    timeout: 30 * 1000,
  },
  reporter: "html",

  use: {
    browserName: "chromium",
    headless: false /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */,
    trace: "on-first-retry",
  },
});

