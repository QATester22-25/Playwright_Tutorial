const {test, expect} = require('@playwright/test');
const { log } = require('node:console');

test("Browser context testCase", async function ({ browser }) {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto("https://rahulshettyacademy.com/LoginPagePractise/");
  console.log(await page.title());
  await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");
});

test('Page testCase', async function ({page}) {
  await page.goto("https://google.com");
  console.log(await page.title());  
  await expect(page).toHaveTitle('Google');
});

