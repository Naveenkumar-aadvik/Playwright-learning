import { test } from "@playwright/test";

test("keyboard action", async ({page}) => {
    
    // press() - Enter
    await page.goto("https://demowebshop.tricentis.com/")
    await page.locator("#small-searchterms").fill("laptop")
    await page.keyboard.press("Enter")
    await page.waitForTimeout(2000)

    // press() - tab & type() & insertText()
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
    await page.locator("#name").fill("Aadvik")
    await page.keyboard.press("Tab")
    await page.keyboard.type("Aadvikmail@gmail.com")
    await page.keyboard.press("Tab")
    await page.keyboard.type("Passkey1")
    await page.locator("#name").click()
    await page.keyboard.insertText(" N")
    await page.waitForTimeout(3000)
    await page.locator("//button[text()='Register']").click()
    await page.waitForTimeout(2000)

    // press() - Control+A, Control+C, Control+X, Control+V
    await page.goto("https://www.youtube.com/")
    await page.getByPlaceholder("Search").click()
    await page.keyboard.type("fa fa fa song")
    await page.waitForTimeout(2000)
    await page.keyboard.press("Control+A")
    await page.waitForTimeout(2000)
    await page.keyboard.press("Control+C")
    await page.waitForTimeout(2000)
    await page.keyboard.press("Control+X")
    await page.waitForTimeout(2000)
    await page.keyboard.press("Control+V")
    await page.waitForTimeout(2000)
    await page.keyboard.press("Enter")
    await page.waitForTimeout(2000)

    // press() - PageDown & PageUp
    await page.goto("https://demoapps.qspiders.com/")
    await page.waitForTimeout(2000)
    await page.keyboard.press("PageDown")
    await page.waitForTimeout(2000)
    await page.keyboard.press("PageUp")
    await page.waitForTimeout(2000)

    // press() - Home & End
    await page.goto("https://demoapps.qspiders.com/")
    await page.waitForTimeout(2000)
    await page.keyboard.press("Home")
    await page.waitForTimeout(2000)
    await page.keyboard.press("End")
    await page.waitForTimeout(2000)

    // press() - ArrowDown
    await page.goto("https://amazon.in/")
    await page.locator("#twotabsearchtextbox").fill("phone")
    await page.waitForTimeout(2000)

    for(let i=1;i<=5;i++){
        await page.keyboard.press("ArrowDown")
    }
    await page.keyboard.press("Enter")
    await page.waitForTimeout(2000)

    // down() & up()
    /*await page.goto("https://www.youtube.com/")
    await page.getByPlaceholder("Search").click()
    await page.keyboard.down(Shift)
    await page.keyboard.press("f")
    await page.keyboard.press("a")
    await page.keyboard.up(Shift)
    await page.waitForTimeout(3000) */ //code did not work

    await page.goto("https://www.amazon.in/")
    await page.locator("#twotabsearchtextbox").click()
    await page.keyboard.down("w")
    await page.keyboard.up("w")
    await page.waitForTimeout(2000)
    await page.keyboard.down("a")
    await page.keyboard.up("a")
    await page.waitForTimeout(2000)
    await page.keyboard.down("t")
    await page.keyboard.up("t")
    await page.waitForTimeout(2000)
    await page.keyboard.down("c")
    await page.keyboard.up("c")
    await page.waitForTimeout(2000)
    await page.keyboard.down("h")
    await page.keyboard.up("h")
    await page.waitForTimeout(2000)

})