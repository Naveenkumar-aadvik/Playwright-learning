import { test } from "@playwright/test";

/*test("Handling Multiple Tabs",async ({context}) => {
    
    // let page1 = await context.newPage()
    // await page1.goto("https://demoapps.qspiders.com/ui/browser?sublist=0")
    
    // let [page2] =await Promise.all([
    //     page1.waitForEvent("popup"),
    //     page1.locator("(//button[text()='view more'])[1]").click()
    // ])
    
    // await page2.waitForLoadState()
    // await page2.getByText("Add to Cart").click()
    // console.log(page2.url())

    // redbus
    // let page1 = await context.newPage()
    // await page1.goto("https://www.redbus.in/")

    // let[page2] = await Promise.all([
    //     page1.waitForEvent("popup"),
    //     page1.locator("//a[text()='Careers']").click()
    // ])

    // await page2.waitForLoadState("domcontentloaded");
    // await page2.locator("//span[text()='Explore open roles']").click()
    // console.log(page2.url())

    // // demo web shop
    // let page1 = await context.newPage()
    // await page1.goto("https://demowebshop.tricentis.com/")

    // let [page2] = await Promise.all([
    //     page1.waitForEvent("popup"),
    //     page1.locator("//a[text()='YouTube']").click()
    // ])

    // await page2.waitForLoadState("domcontentloaded");
    // await page2.screenshot({path:"youtube.png"})

    // flipkart

    // let page1 = await context.newPage()
    // await page1.goto("https://www.flipkart.com/search?q=shoes&otracker=search&otracker1=search&marketplace=FLIPKART&as-show=on&as=off")

    // let [page2] = await Promise.all([
    //     page1.waitForEvent("popup"),
    //     page1.locator("(//img[@class='MZeksS'])[1]").click()
    // ])

    // await page2.waitForLoadState()
    // console.log(page2.url())

    // await page2.locator("//div[text()='Show all reviews']").click()
    // await page2.screenshot({path:"reviews.png"})
})*/

test("Handling iFrame",async ({page}) => {

    // // handling & intracting with single iframe
    // await page.goto("https://demoapps.qspiders.com/ui/frames?sublist=0")
    // let frame = page.frameLocator("//iframe")
    // await frame.locator("#username").fill("Naveen")
    // await frame.locator("#password").fill("student")
    // await frame.locator("#submitButton").click()
    // await page1.waitForTimeout(2000)


    // // handling & intracting with multiple iframes
    // await page.goto("https://demoapps.qspiders.com/ui/frames/multiple?sublist=2")
    // let frame1 = page.frameLocator("(//iframe)[1]") //one way to intract with iframes
    // // let frame1 = page.locator("(//iframe[@class='w-full h-96'])[1]").contentFrame() //another way to intract with iframes
    // await frame1.locator("#email").fill("naveen123@gmail.com")
    // await frame1.locator("#password").fill("NoPasskey")
    // await frame1.locator("#confirm-password").fill("NoPasskey")
    // await frame1.locator("//button[text()='Sign Up']").click()

    // let frame2 = page.frameLocator("(//iframe)[2]")
    // await frame2.locator("#username").fill("Aadvik")
    // await frame2.locator("#password").fill("Passkey")
    // await frame2.locator("//button[text()='Login']").click()

    // // handling & intracting with nested iframe
    // await page.goto("https://demoapps.qspiders.com/ui/frames/nested?sublist=1")
    // let NestedFrame = page.frameLocator("")
    })