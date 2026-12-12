import { expect, test } from "@playwright/test";

// test("navigating through web pages", async ({page}) => {
//     await page.goto("https://www.google.com/")
//     await expect(page).toHaveTitle("Google")
//     await page.goto("https://demoapps.qspiders.com/")
//     await expect(page).toHaveURL("https://demoapps.qspiders.com/")
//     await page.goBack("https://www.google.com/")
// })

// test("navigate through web pages", async ({browser}) => {
//     let context = await browser.newContext()
//     let page1 = await context.newPage()
//     let page2 = await context.newPage()
//     await page1.goto("https://www.google.com/")
//     await expect(page1).toHaveTitle("Google")
//     await page2.goto("https://demoapps.qspiders.com/")
//     await expect(page2).toHaveURL("https://demoapps.qspiders.com/")
//     await page1.goBack("https://www.google.com/")
// })

// test("page count", async ({browser}) => {
//     let context = await browser.newContext()

//     let page1 = await context.newPage()
//     await page1.goto("https://www.youtube.com/")

//     let page2 = await context.newPage()
//     await page2.goto("https://x.com/")

//     let page3 = await context.newPage()
//     await page3.goto("https://www.facebook.com")

//     let totalPages = context.pages().length

//     console.log("total no of pages: ", totalPages)
    
//     expect(totalPages).toBe(3)
// })


test("fetch cookies", async ({browser}) => {
    let context = await browser.newContext()
    let page = await context.newPage()
    await page.goto("https://www.amazon.in/")

    await page.waitForTimeout(5000)

    let cookies1 = await context.cookies()
    console.log(cookies1)
    // console.log("cookies fetched")

    let clearCookies = await context.clearCookies()
    console.log("Cookies Cleared") 

    let cookies2 = await context.cookies()
    console.log(cookies2)
    // // console.log("Cookies fetched sucessfully")
})