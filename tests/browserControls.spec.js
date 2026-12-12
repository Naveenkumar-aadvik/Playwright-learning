// syntax to run this code - npx playwright test browserControls.spec.js --headed

import { chromium, firefox, test, webkit } from "@playwright/test";
import { channel } from "node:diagnostics_channel";

test("login page",async()=>{

    // Browser type method
    // launch() - launches the browser
    let Browser = await chromium.launch({channel:"chrome",headless:false}) 
    let Browser2 = await webkit.launch()


    // Browser methods
    // newContext() - creates a context/profile in a browser
    let context = await Browser.newContext() 

    // version()
    let ver = Browser.version(); // version method is used to check the current version of the browser
    console.log(ver)

    // close()
    await Browser.close()
    console.log("browser is closed")


    // Browser Context methods
    // newPage() - creates new page
    let page = await context.newPage()

    // cookies()
    let cookies = await context.cookies()
    console.log(cookies)
    console.log("cookies generated")

    // clearCookies()
    await context.clearCookies()
    console.log("cookies cleared")

    // setDefaultTimeout()
    context.setDefaultTimeout(10000)

    // close()
    await context.close()
    console.log("context is closed")
    

    // Page methods
    // goto() - goto method redirects to url
    await page.goto("https://www.flipkart.com")
    console.log("Flipkart is launced")

    // goBack()
    await page.goBack("https://www.amazon.in/")
    console.log("current application is amazon")

    // goForward()
    await page.goForward("https://www.flipkart.com")
    console.log("current page is flipkart")

    // reload()
    await page.waitForTimeout(5000)
    await page.reload();

    // screenshot()
    await page.screenshot({path:"image.png"})

    // url()
    let url = await page.url()
    console.log(url)

    // title()
    let title = await page.title()
    console.log(title)

    // waitForTimeout() - not a standard practice to use this line of code, we only use it to see if browser opens
    await page.waitForTimeout(10000)

    // viewportSize()
    let view = page.viewportSize()
    console.log(view)
    console.log(view.height)
    console.log(view.width)

    // setViewportSize()
    await page.setViewportSize({width:1000, height:600})
    let newView = await page.viewportSize()
    console.log(newView)

    // close()
    await page.close()
    console.log("page is closed")
    
    
})  