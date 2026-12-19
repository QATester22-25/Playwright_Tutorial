const { test, expect } = require("@playwright/test");

test("Browser context testCase", async function ({ browser }) {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto("https://rahulshettyacademy.com/LoginPagePractise/");
  console.log(await page.title());
});

test("playwright test with invalid credentials", async function ({ browser }) {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto("https://rahulshettyacademy.com/LoginPagePractise/");
  console.log(await page.title());
  await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");
  await page.locator("#username").fill("rahulshettyacademy");
  await page.locator("[name ='password']").fill("Learning@830$3mK");
  await page.locator("#signInBtn").click();
  console.log(await page.locator("[style*='block']").textContent());
  await expect(page.locator("[style*='block']")).toContainText(
    "Incorrect username",
  );
});

test("playwright test with valid credentials", async ({ page }) => {
  const cardTitles = page.locator(".card-body a");
  await page.goto("https://rahulshettyacademy.com/LoginPagePractise/");
  console.log(await page.title());
  await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");
  await page.locator("#username").fill("rahulshettyacademy");
  await page.locator("[name ='password']").fill("Learning@830$3mK2");
  await page.locator("input.btn.btn-info.btn-md").click();
  await expect(page).toHaveTitle("ProtoCommerce");
  await cardTitles.first().waitFor();
  const titles = await cardTitles.allTextContents();
  console.log(titles);
});

test("dropdown test", async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/LoginPagePractise/");
  const firstBlinkingText = page.locator('[href*="documents-request"]');
  await expect(firstBlinkingText).toHaveAttribute("class", "blinkingText");
  await page.locator("#username").fill("rahulshettyacademy");
  await page.locator("[name ='password']").fill("Learning@830$3mK2");
  const secondRadioBtn = page.locator(".checkmark").nth(1);
  await secondRadioBtn.click();
  await expect(secondRadioBtn).toBeChecked();
  const firstRadioBtn = page.locator(".checkmark").nth(0);
  expect(await firstRadioBtn.isChecked()).toBeFalsy();
  console.log(
    `User radio button is checked: ${await secondRadioBtn.isChecked()}`,
  );
  await page.locator("#okayBtn").click();
  const dropdown = page.locator("select.form-control");
  await dropdown.selectOption("consult");
  await page.locator("input#terms").check();
  await expect(page.locator("input#terms").isChecked()).toBeTruthy();
  await page.locator("input.btn.btn-info.btn-md").click();
  const cardTitles = page.locator(".card-body a");
  await cardTitles.first().waitFor();
  const titles = await cardTitles.allTextContents();
  console.log(titles);
});

test("child window handling", async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto("https://rahulshettyacademy.com/LoginPagePractise/");
  const firstBlinkingText = page.locator('[href*="documents-request"]');
  const [newPage] = await Promise.all([
    context.waitForEvent("page"),
    firstBlinkingText.click(),
  ]);
  await newPage.waitForLoadState("domcontentloaded");
  const text = await newPage.locator(".im-para.red").textContent();
  expect(await text).toContain("mentor@rahulshettyacademy.com");
  const arrayText = text.split("@");
  const domain = arrayText[1].split(".")[0];
  await newPage.close();
  await page.locator("#username").fill(domain);
  console.log(await page.locator("#username").inputValue());
  await page.locator("[name ='password']").fill("Learning@830$3mK2");
  await page.locator("input.btn.btn-info.btn-md").click();
  await expect(page).toHaveTitle("ProtoCommerce");
  const cardTitles = page.locator(".card-body a");
  await cardTitles.first().waitFor();
  const titles = await cardTitles.allTextContents();
  console.log(titles);
});

