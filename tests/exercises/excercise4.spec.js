import { test } from "@playwright/test";

test("wait statements",async ({page}) => {
    
    await page.goto("https://www.demoblaze.com/")
    await page.waitForTimeout(3000)
    await page.locator("//a[text()='Log in']").click()
    await page.waitForTimeout(3000)
    await page.locator("//input[@id='loginusername']").pressSequentially("NaveenAadvik")
    await page.waitForTimeout(3000)
    await page.locator("//input[@id='loginpassword']").fill("passkeyNavvik")
    await page.waitForTimeout(3000)
    await page.locator("//button[text()='Log in']").click()
    await page.waitForTimeout(3000)
})