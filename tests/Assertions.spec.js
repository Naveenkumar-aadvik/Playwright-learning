import { expect, test } from "@playwright/test";

test("Web Assertions",async ({page}) => {
    // // toHaveURL()
    // await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
    // await expect(page).toHaveURL("https://demoapps.qspiders.com/ui?scenario=1")

    // // toBeVisible()
    // await expect(page.locator("#name")).toBeVisible()

    // toBeHidden()
    // await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
    // await page.locator("//li[text()='Disabled']").click()
    // await expect(page.locator("#name")).toBeHidden()

    // // toBeEnabled()
    // await page.goto("https://www.instagram.com/")
    // await expect(page.locator("//span[text()='Log in']")).toBeEnabled()

    // // toBeChecked()
    // await page.goto("https://demoapps.qspiders.com/ui/checkbox?sublist=0")
    // await page.locator("#domain_a").check()
    // await expect(page.locator("#domain_a")).toBeChecked()

    // // toHaveText()
    // await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
    // await expect(page.locator("//button[text()='Register']")).toHaveText("Register")

    // // toContainText()
    // await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
    // await expect(page.locator("//button[text()='Register']")).toContainText("Regis")

    // // toHavevalue()
    // await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
    // await page.locator("#name").fill("Aadvik")h
    // toHaveCount()
    await page.goto("https://demoapps.qspiders.com/ui/frames?sublist=0")
    await expect(page.locator("//iframe[@class='w-full h-96']")).toHaveCount(3)

    // // toHaveClass()
    // await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
    // await expect(page.locator("//label[text()='Name']")).toHaveClass("block mb-2 text-sm font-medium text-gray-900 ")

    // // toHaveAttribute()
    // await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
    // await expect(page.locator("#name")).toHaveAttribute("placeholder")
})