const {test, expect} = require('@playwright/test');
const { log } = require('node:console');

test.only("Browser context testCase", async function ({ browser }) {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto("https://rahulshettyacademy.com/LoginPagePractise/");
  console.log(await page.title());
  await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");
  await page.locator("#username").fill("rahulshettyacademy");
  await page.locator("[name ='password']").fill("Learning@830$3mK2");
  await page.locator('input.btn.btn-info.btn-md').click();
  await expect(page).toHaveTitle('ProtoCommerce');
   console.log(await page.title());

});

test('Page testCase', async function ({page}) {
  await page.goto("https://google.com");
  console.log(await page.title());  
  await expect(page).toHaveTitle('Google');
});

