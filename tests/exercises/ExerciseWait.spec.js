import { test } from "@playwright/test";
import { waitForDebugger } from "node:inspector";

test("wait for visible",async ({page}) => {
    
    await page.goto("https://www.instagram.com/accounts/login/?hl=en")
    await page.locator("//label[text()='Mobile number, username or email']").fill("Aadvik")
    await page.locator("//label[text()='Password']").fill("PassKey")

    // let element = page.locator("//span[text()='Log in']")

    // await element.
    // waitFor({state:"visible"})
    // console.log("element is visible")

    // await element.click()
    // await page.waitForTimeout(2000)

    await page.locator("//span[text()='Log in']").waitFor({state:"visible"}).click()
    await page.waitForTimeout(2000)

})