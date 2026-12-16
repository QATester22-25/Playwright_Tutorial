const { test, expect } = require("@playwright/test");
const { setTimeout } = require("timers/promises");

test("register and login test", async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/client/#/auth/register");
  await expect(page).toHaveTitle("Let's Shop");

  //Register and Login variables declaration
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
  const firstName = "test";
  const lastName = "user";
  const dataEmail = "ay7@test.test";
  const dataPassword = "12345tE.";
  const phone = "1234567890";
  //register
  await firstNameLoc.fill(firstName);
  await lastNameLoc.fill(lastName);
  await email.fill(dataEmail);
  await phoneNumber.fill(phone);
  await password.fill(dataPassword);
  await confirmPassword.fill(dataPassword);
  await checkBox.check();
  await registerBtn.click();
  //login
  await loginBtn.click();
  await email.fill(dataEmail);
  await password.fill(dataPassword);
  await login.click();
  //Assertion
  await page.locator(".card-body").first().waitFor();
  const products = page.locator(".card-body");
  const productName = "ZARA COAT 3";
  const count = await products.count();
  for (let i = 0; i < count; i++) {
    if ((await products.nth(i).locator("b").textContent()) === productName) {
      await page.locator(".btn.w-10.rounded").nth(i).click();
    }
  }
  await page.locator("[routerlink*='/dashboard/cart']").click();
  expect(await page.locator(".cartSection h3").textContent()).toContain(productName);
  await page.locator(".cartSection.removeWrap button").nth(0).click();
  expect(await page.locator(".item__title").textContent()).toContain(productName);
  await page.locator(".row .field .input.txt.text-validated").fill("");
  await page.locator(".row .field .input.txt.text-validated").fill("6378612309567834");
  await page.locator(".input.ddl").first().selectOption("07");
  await page.locator(".input.ddl").last().selectOption("27");
  await page.locator(".field.small .input.txt").first().fill("566");
  await page.locator(".form__cc .row .field .input.txt").nth(2).fill("tester");
  await page.locator("input[name='coupon']").fill("rahulshettyacademy");
  await page.locator(".btn.btn-primary.mt-1").click();
  expect(await page.locator(".mt-1.ng-star-inserted").textContent()).toEqual("* Coupon Applied");
  expect(await page.locator(".input.txt.text-validated.ng-untouched.ng-pristine.ng-valid").inputValue()).toEqual(dataEmail);
  await page.locator('.form-group input[placeholder="Select Country"]').fill("tunisia");
  await page.waitForLoadState("domcontentloaded");
  await expect(page.locator(".ta-results.list-group.ng-star-inserted")).toBeVisible();
  //await page.locator("section .ta-results.list-group.ng-star-inserted").click();
  //await page.locator(".actions a").click();
  await setTimeout(4000);
});

test.only("end to end test", async ({ page }) => {
  page.goto("https://rahulshettyacademy.com/client/#/auth/login");
  const email = page.locator("#userEmail");
  const password = page.locator("#userPassword");
  const login = page.locator("#login");
  const dataEmail = "ay7@test.test";
  const dataPassword = "12345tE.";
  await email.fill(dataEmail);
  await password.fill(dataPassword);
  await login.click();
  //Assertion
  await page.locator(".card-body").first().waitFor();
  const products = page.locator(".card-body");
  const productName = "ZARA COAT 3";
  const count = await products.count();
  for (let i = 0; i < count; i++) {
    if ((await products.nth(i).locator("b").textContent()) === productName) {
      await page.locator(".btn.w-10.rounded").nth(i).click();
      break;
    }
  }
  await page.locator("[routerlink*='/dashboard/cart']").click();
  expect(await page.locator(".cartSection h3").textContent()).toContain(productName);
  await page.locator(".cartSection.removeWrap button").nth(0).click();
  expect(await page.locator(".item__title").textContent()).toContain(productName);
  expect(await page.locator(".user__name.mt-5 label").textContent()).toEqual(dataEmail);
  await page.locator(".row .field .input.txt.text-validated").fill("");
  await page.locator(".row .field .input.txt.text-validated").fill("6378612309567834");
  await page.locator(".input.ddl").first().selectOption("07");
  await page.locator(".input.ddl").last().selectOption("27");
  await page.locator(".field.small .input.txt").first().fill("566");
  await page.locator(".form__cc .row .field .input.txt").nth(2).fill("tester");
  await page.locator("input[name='coupon']").fill("rahulshettyacademy");
  await page.locator(".btn.btn-primary.mt-1").click();
  expect(await page.locator(".mt-1.ng-star-inserted").textContent()).toEqual("* Coupon Applied");
  expect(await page.locator(".input.txt.text-validated.ng-untouched.ng-pristine.ng-valid").inputValue()).toEqual(dataEmail);
  await page.locator('.form-group input[placeholder="Select Country"]').pressSequentially("tun", { delay: 100 });
  const countryName = " Tunisia";
  await page.waitForLoadState("domcontentloaded");
  await expect( page.locator(".ta-results.list-group.ng-star-inserted")).toBeVisible();
  const dropd = page.locator(".ta-item.list-group-item.ng-star-inserted");
  const countryButton =  dropd.locator('span');
  const optionsCount = await dropd.count();
  const suggestedCountry = await dropd.locator('span').allTextContents();
 
  for (let i = 0; i < optionsCount; i++){
    if (suggestedCountry[i] === countryName) {
       await countryButton.nth(i).click();
    }
  }
  await page.locator(".actions a").click();
  expect(await page.locator(".line-item.product-info-column.m-3 .title").textContent()).toEqual(productName);
  const code = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
  expect(await page.locator(".line-item.product-info-column.m-3 .sub").textContent()).toEqual("Qty: 1");
  await page.locator('label[routerlink="/dashboard/myorders"]').click();
  await page.locator("tbody").waitFor();
  expect(await page.locator(".container.table-responsive.py-5 h1")).toBeVisible();
  const normalizedCode =  code.replace(/\|/g, " ").trim();
  const rows =  page.locator('tbody tr');
  for (let i = 0; i < await rows.count(); i++){
   
    const rowOrderId = await rows.nth(i).locator('th').textContent();
    
    if ( rowOrderId.includes(normalizedCode)) {
      await rows.nth(i).locator('button').first().click();
    }
  }
  
   expect( await page.locator(".col-md-12 .content-title.-centered").textContent()).toContain("Product Ordered");
});
