// @ts-check
import { defineConfig,devices } from '@playwright/test';

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: "./tests",

  projects: [
    {
      name: "register",
      workers: 1,
      testMatch: "tests/01-Register-test.spec.js",
    },
    {
      name: "login",
      testMatch: "tests/02-Login-test.spec.js",
      dependencies: ["register"],
      workers: 1,
    },
    {
      name: "end-to-end",
      testMatch: "tests/03-End-to-end-tests.spec.js",
      dependencies : ['login'],
      workers: 1,
    },
  ],

  //Component timeOut
  timeout: 20 * 1000,

  //Assertion timeOut
  expect: {
    timeout: 10 * 1000,
  },
  reporter: "html",

  use: {
    browserName: "chromium",
    launchOptions: {
      args: ['--start-maximized']
    },
    viewport: null,
    headless: false,
    screenshot: "only-on-failure",
    trace: "on-first-retry",
  },
});

