import { chromium, test } from "@playwright/test";
import { channel } from "node:diagnostics_channel";

test("browser creation", async () => {
    let browser = await chromium.launch({channel:"chrome",headless:false})  

    let context1 = await browser.newContext()

    let page1 = await context1.newPage()
    await page1.goto("https://www.flipkart.com")

    // let page2 = await context1.newPage()
    // await page2.goto("https://www.amazon.in/")

    let context2 = await browser.newContext()

    let page3 = await context2.newPage()
    await page3.goto("https://www.instagram.com")

    // let page4 = await context2.newPage()
    // await page4.goto("https://x.com")

    // let context3 = await browser.newContext()

    // let page5 = await context3.newPage()
    // await page5.goto("https://in.linkedin.com")

    // let page6 = await context3.newPage()
    // await page6.goto("https://demoapps.qspiders.com")

})