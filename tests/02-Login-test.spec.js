const { test, expect } = require("@playwright/test");
const { setTimeout } = require("timers/promises");
const fs = require('fs');
const { json } = require("stream/consumers");

test("login test", async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

  //Login variables declaration
  const email = page.locator("#userEmail");
  const password = page.locator("#userPassword");
  const login = page.locator("#login");

  //test data
  const user = JSON.parse(fs.readFileSync('tests/userData.json', fs.Utf8Stream));

  const dataEmail = user.email;
  const dataPassword = user.password;
  
  //login
  await email.fill(dataEmail);
  await password.fill(dataPassword);
  await login.click();

  //Assertion
  await page.locator(".card-body").first().waitFor();
  expect(await page.locator(".card-body b").first().textContent()).toContain("ADIDAS ORIGINAL");
});
