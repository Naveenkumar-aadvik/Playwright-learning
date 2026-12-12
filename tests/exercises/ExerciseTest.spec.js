import { expect, test } from "@playwright/test";

test("Sample test", async ({page}) => {
    
    // loadstate

    // await page.goto("https://www.flipkart.com/")
    // await page.waitForLoadState("load")
    // console.log("status is loaded")

    // Scroll

    // await page.goto("https://www.myntra.com/")
    // await page.mouse.wheel(0,7000)
    // await page.waitForTimeout(2000)


    // // Drag & Drop

    // await page.goto("https://seleniumbase.io/other/drag_and_drop")
    // await page.locator("#drag1").hover()
    // await page.mouse.down()
    // await page.waitForTimeout(2000)
    // await page.locator("//div[@id='div1']").hover()
    // await page.mouse.up()
    // await page.waitForTimeout(2000)

    // dragTo()

    // await page.goto("https://seleniumbase.io/other/drag_and_drop")
    // let src = page.locator("#drag1")
    // let target = page.locator("//div[@id='div1']")
    // await src.dragTo(target);

    // enabled
    // await page.goto("https://www.instagram.com/accounts/login/?hl=en")
    // await page.getByLabel("Mobile number, username or email").fill("jsdaufji")
    // await page.getByLabel("Password").fill("djnfsuf")
    // let element = page.locator("//span[text()='Log in']")
    // await expect(element).toBeEnabled()
    // await element.click()
    

})