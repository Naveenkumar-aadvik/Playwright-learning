import { test } from "@playwright/test";

test("navigating to Register page", async ({page}) => {
    await page.goto("https://demowebshop.tricentis.com/")
    await page.locator("//a[text()='Register']").click()
    await page.locator("//input[@id='gender-male']").click()
    await page.locator("//input[@name='FirstName']").fill("Naveen")
    await page.locator("//input[@name='LastName']").fill("Aadvik")
    await page.locator("//input[@id='Email']").fill("naveenaadvik1001@gmail.com")
    await page.locator("//input[@id='Password']").fill("PassKey1@")
    await page.locator("//input[@name='ConfirmPassword']").fill("PassKey1@")
    await page.locator("//div[@class='buttons']/child::input[@value='Register']").click()
    await page.waitForTimeout(2000)
})