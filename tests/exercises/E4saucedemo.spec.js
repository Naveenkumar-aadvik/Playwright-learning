import { test } from "@playwright/test";

test("SauceDemo using GetBy methods",async ({page}) => {
    await page.goto("https://www.saucedemo.com/")
    await page.locator("//input[@id='user-name']").fill("hello");
    // await page.getByPlaceholder("Username",{exact:false}).fill("standard_user");
    await page.waitForTimeout(2000)
})