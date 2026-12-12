import { expect, test } from "@playwright/test";

test("Radio button actions", async ({page}) => {

    // check()
    await page.goto("https://demoapps.qspiders.com/ui/radio?sublist=0")
    let button = page.locator("#attended")
    await button.check()

    // toBeChecked()
    await expect(button).toBeChecked()
    await page.waitForTimeout(2000)
    
    // isChecked()
    let result = await button.isChecked()
    console.log(result)
    
    // click()
    await button.click()
    await page.waitForTimeout(2000)

    // uncheck() - uncheck can't be performed on radio button
    await page.locator("#attended_d").check()
    await page.waitForTimeout(2000)
    await page.locator("#attended_d").uncheck()
    await page.waitForTimeout(2000)

    // isvisible()
    let visibility = await button.isVisible()
    console.log(visibility)

    // isEnabled()
    let status =  await button.isEnabled()
    console.log(status)
    
})