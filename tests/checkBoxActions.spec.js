import { expect, test } from "@playwright/test";

test("checkbox actions",async ({page}) => {
    await page.goto("https://demoapps.qspiders.com/ui/checkbox?sublist=0")
    let checkbox = page.locator("#domain_a")

    // check()
    await checkbox.check()
    await page.waitForTimeout(2000)

    // toBeChecked
    await expect(checkbox).toBeChecked()
    console.log("checkbox is checked")

    // isChecked()
    let status = await checkbox.isChecked()
    console.log(status)

    // uncheck()
    await checkbox.uncheck()
    await page.waitForTimeout(2000)

})