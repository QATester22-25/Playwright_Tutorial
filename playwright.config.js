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
    timeout: 10 * 1000,
  },
  reporter: "html",

  use: {
    browserName: "chromium",
    headless: false,
    screenshot: 'only-on-failure',
    trace: "on-first-retry",
  },
});

