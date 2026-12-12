import { test } from "@playwright/test";
import { AsyncLocalStorage } from "node:async_hooks";

// css selectors
test("Locating elements", async ({page}) => {
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
    // page.waitForTimeout(3000)
    await page.locator("#name").fill("Aadvik")
    await page.locator("#email").fill("Aadvik@gmail.com")
    await page.locator("#password").fill("Aadivk@123")
    await page.locator("button[type='submit']").click()
    await page.waitForTimeout(2000)
})

test("instagram locator", async ({page}) => {
    await page.goto("https://www.instagram.com/")    
    await page.locator("[type=text]").fill("AadvikIG")
    await page.locator("[type=password]").fill("NaveenAadvik")
    await page.locator("//span[text()='Log in']").click()
    await page.waitForTimeout(2000)
})
