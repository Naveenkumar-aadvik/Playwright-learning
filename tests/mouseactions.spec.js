import { test } from "@playwright/test";

test("mouse actions",async ({page}) => {

    // click()
    await page.goto("https://demoapps.qspiders.com/ui/button?sublist=0")
    await page.getByText("Yes").click()
    await page.waitForTimeout(2000)
    
    // dblclick()
    await page.goto("https://demoapps.qspiders.com/ui/button/buttonDouble?sublist=2")
    await page.locator("//button[@id='btn_a']").dblclick()
    await page.waitForTimeout(2000)

    // hover()
    await page.goto("https://demowebshop.tricentis.com/")
    await page.getByText("Computers").first().hover()
    await page.waitForTimeout(2000)

    // click({button:right})
    await page.goto("https://demoapps.qspiders.com/ui/button/buttonRight?sublist=1")
    await page.locator("#btn_a").click({button:"right"})
    await page.getByText("Yes").click()
    await page.waitForTimeout(2000)

    // click({force:true}) & dispatchEvent("click")
    await page.goto("https://demoapps.qspiders.com/ui/button/buttonDisabled?sublist=4")
    await page.getByText("Yes").click()
     // await page.locator("#submit").click({force:true}) - this method did not work
    await page.locator("#submit").dispatchEvent("click")
    await page.waitForTimeout(3000)
    await page.locator("#submitButton").click()
    await page.waitForTimeout(2000)

    // mouse.move(x,y)
    await page.goto("https://demoapps.qspiders.com/ui/dragDrop?sublist=0")
    let x = 200;
    let y = 300;
    await page.mouse.move(x,y)
    console.log(x);
    console.log(y);
    await page.waitForTimeout(2000)
    
    // mouse.down() and mouse.up()
    await page.goto("https://demoapps.qspiders.com/ui/clickHold?sublist=0")
    await page.locator("#circle").hover()
    await page.mouse.down() // to hold the click in mouse action
    await page.waitForTimeout(3000)
    await page.mouse.up() // to relese the click in mouse action
    await page.waitForTimeout(3000)

    // dragTo()
    await page.goto("https://seleniumbase.io/other/drag_and_drop")
    let src = page.locator("#drag1")
    let target = page.locator("//div[@id='div1']")
    await src.dragTo(target);

})