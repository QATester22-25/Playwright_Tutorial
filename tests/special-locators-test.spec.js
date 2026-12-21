const { test, expect } = require('@playwright/test');

test('special locators test', async ({page}) => {
  await page.goto("https://rahulshettyacademy.com/angularpractice/");
  await expect(page).toHaveTitle('ProtoCommerce');
  await page.getByLabel("Check me out if you Love IceCreams!").check();
  await page.getByLabel("Gender").selectOption('Male');
  await page.getByPlaceholder("Password").fill('test123');
  await page.getByRole("button", { name: 'Submit' }).click();
  expect(await page.getByText('Success!').isVisible()).toBeTruthy(); 
  await page.getByRole('link', { name: 'Shop' }).click();

  expect(await page.locator("app-card").filter({ hasText: "iphone X" })).toBeVisible();
  await page.locator("app-card").filter({ hasText: "iphone X" }).getByRole('button').click();
  await page.locator(".nav-link.btn.btn-primary").click();
  
  expect(await page.getByRole('link').filter({ hasText: "iphone X" }).isVisible()).toBeTruthy();
  expect(await page.locator(".text-right h3").textContent()).toEqual(
    "₹. 100000",
  );
})


test('step level timeout', async ({ page }) => {
  
  await page.goto("https://rahulshettyacademy.com/angularpractice/");
  await expect(page).toHaveTitle('ProtoCommerce');
  await page.getByLabel("Check me out if you Love IceCreams!").check();
  await page.getByLabel("Gender").selectOption('Male');
  await page.getByPlaceholder("Password").fill('test123');
  await page.getByRole("button", { name: 'Submit' }).click();
  expect(await page.getByText('Success!').isVisible()).toBeTruthy(); 
  await page.getByRole('link', { name: 'Shop' }).click();

  //force --step level-- timeout assertion to 10 seconds
  expect(await page.locator("app-card").filter({ hasText: "iphone X" })).toBeVisible({timeout: 10000});
  await page.locator("app-card").filter({ hasText: "iphone X" }).getByRole('button').click();
  await page.locator(".nav-link.btn.btn-primary").click();

  //force --step level-- timeout assertion to 10 seconds
  expect(await page.getByRole('link').filter({ hasText: "iphone X" }).isVisible({timeout: 10000})).toBeTruthy();
  expect(await page.locator(".text-right h3").textContent()).toEqual(
    "₹. 100000",
  );
})
test('test level timeout', async ({ page }) => {
  
  test.setTimeout(60000);
  await page.goto("https://rahulshettyacademy.com/angularpractice/");
  await expect(page).toHaveTitle('ProtoCommerce');
  await page.getByLabel("Check me out if you Love IceCreams!").check();
  await page.getByLabel("Gender").selectOption('Male');
  await page.getByPlaceholder("Password").fill('test123');
  await page.getByRole("button", { name: 'Submit' }).click();
  expect(await page.getByText('Success!').isVisible()).toBeTruthy(); 
  await page.getByRole('link', { name: 'Shop' }).click();

  //force --step level-- timeout assertion to 10 seconds
  expect(await page.locator("app-card").filter({ hasText: "iphone X" })).toBeVisible({timeout: 10000});
  await page.locator("app-card").filter({ hasText: "iphone X" }).getByRole('button').click();
  await page.locator(".nav-link.btn.btn-primary").click();

  //force --step level-- timeout assertion to 10 seconds
  expect(await page.getByRole('link').filter({ hasText: "iphone X" }).isVisible({timeout: 10000})).toBeTruthy();
  expect(await page.locator(".text-right h3").textContent()).toEqual(
    "₹. 100000",
  );
})

test.only("global level timeout", async ({ page }) => {

  const slowExpect = expect.configure({ timeout: 10000 });

  await page.goto("https://rahulshettyacademy.com/angularpractice/");
  await slowExpect(page).toHaveTitle("ProtoCommerce");
  await page.getByLabel("Check me out if you Love IceCreams!").check();
  await page.getByLabel("Gender").selectOption("Male");
  await page.getByPlaceholder("Password").fill("test123");
  await page.getByRole("button", { name: "Submit" }).click();
  await slowExpect(page.getByText("Success!").isVisible()).toBeTruthy();
  await page.getByRole("link", { name: "Shop" }).click();

  await slowExpect(
    page.locator("app-card").filter({ hasText: "iphone X" }),
  ).toBeVisible();
  await page
    .locator("app-card")
    .filter({ hasText: "iphone X" })
    .getByRole("button")
    .click();
  await page.locator(".nav-link.btn.btn-primary").click();

  await slowExpect(
    page.getByRole("link").filter({ hasText: "iphone X" }).isVisible(),
  ).toBeTruthy();
  slowExpect(await page.locator(".text-right h3").textContent()).toEqual(
    "₹. 100000",
  );
});