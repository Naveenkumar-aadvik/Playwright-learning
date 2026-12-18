import { expect, test } from "@playwright/test";

test("Dialogs",async ({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.locator("#alertBtn").click()
    await page.waitForTimeout(2000)
    await page.locator("#confirmBtn").click()
    await expect(page.locator("#demo")).toContainText("Cancel!")
    await page.waitForTimeout(2000)
    await page.locator("#promptBtn").click()
    await expect(page.locator("#demo")).toContainText("cancelled")
    await page.waitForTimeout(2000)
})