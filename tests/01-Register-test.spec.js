const { test, expect } = require("@playwright/test");
const { setTimeout } = require("timers/promises");
const fs = require('fs');

test("register test", async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/client/#/auth/register");
  await expect(page).toHaveTitle("Let's Shop");

  //Register variables declaration
  const firstNameLoc = page.locator("#firstName");
  const lastNameLoc = page.locator("#lastName");
  const email = page.locator("#userEmail");
  const phoneNumber = page.locator("#userMobile");
  const password = page.locator("#userPassword");
  const confirmPassword = page.locator("#confirmPassword");
  const checkBox = page.locator(".ng-untouched.ng-pristine.ng-invalid");
  const registerBtn = page.locator("#login");
  const loginBtn = page.locator(".login-section-wrapper button");
  const login = page.locator("#login");

  //test data
  const user = {
    email: `user${Date.now()}@test.test`,
    password: "12345tE.",
  };
  const firstName = "test";
  const lastName = "user";
  const phone = "1234567890";

  //register
  await firstNameLoc.fill(firstName);
  await lastNameLoc.fill(lastName);
  await email.fill(user.email);
  await phoneNumber.fill(phone);
  await password.fill(user.password);
  await confirmPassword.fill(user.password);
  await checkBox.check();
  await registerBtn.click();
  expect(await page.locator(".login-wrapper.my-auto.p-5.ng-star-inserted h1").textContent()).toContain("Account Created Successfully");

  fs.writeFileSync(
    'tests/userData.json', JSON.stringify(user, null, 2)
  );
});
