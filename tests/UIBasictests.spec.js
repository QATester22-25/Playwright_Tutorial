const {test, expect} = require('@playwright/test');

test("Browser context testCase", async function ({ browser }) {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto("https://rahulshettyacademy.com/LoginPagePractise/");
  console.log(await page.title());

});

test("playwright test with invalid credentials", async function ({browser}) {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto("https://rahulshettyacademy.com/LoginPagePractise/");
  console.log(await page.title());
  await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");
  await page.locator("#username").fill("rahulshettyacademy");
  await page.locator("[name ='password']").fill("Learning@830$3mK");
  await page.locator("#signInBtn").click();
  console.log(await page.locator("[style*='block']").textContent());
  await expect(page.locator("[style*='block']")).toContainText("Incorrect username");
});

test.only("playwright test with valid credentials", async ({ page }) => {
  const cardTitles = page.locator(".card-body a");
  await page.goto("https://rahulshettyacademy.com/LoginPagePractise/");
  console.log(await page.title());
  await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");
  await page.locator("#username").fill("rahulshettyacademy");
  await page.locator("[name ='password']").fill("Learning@830$3mK2");
  await page.locator("input.btn.btn-info.btn-md").click();
  await expect(page).toHaveTitle("ProtoCommerce");
  await expect(page.locator(".card-body a").first()).toContainText("iphone X");
  const titles = await cardTitles.allTextContents();
  console.log(titles)
});
