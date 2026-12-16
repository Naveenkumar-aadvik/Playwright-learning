import { test } from "@playwright/test";

test("Handling Multiple Tabs",async ({context}) => {
    
    let demoPage1 = await context.newPage()
    await demoPage1.goto("https://demoapps.qspiders.com/ui/browser?sublist=0")
    
    let [demoPage2] =await Promise.all([
        demoPage1.waitForEvent("popup"),
        demoPage1.locator("(//button[text()='view more'])[1]").click()
    ])
    
    await demoPage2.waitForLoadState()
    await demoPage2.getByText("Add to Cart").click()
    console.log(demoPage2.url())

    // redbus
    let redbusPage1 = await context.newPage()
    await redbusPage1.goto("https://www.redbus.in/")

    let[redbusPage2] = await Promise.all([
        redbusPage1.waitForEvent("popup"),
        redbusPage1.locator("//a[text()='Careers']").click()
    ])

    await redbusPage2.waitForLoadState("domcontentloaded");
    await redbusPage2.locator("//span[text()='Explore open roles']").click()
    console.log(redbusPage2.url())

    // demo web shop
    let webshopPage1 = await context.newPage()
    await webshopPage1.goto("https://demowebshop.tricentis.com/")

    let [webshopPage2] = await Promise.all([
        webshopPage1.waitForEvent("popup"),
        webshopPage1.locator("//a[text()='YouTube']").click()
    ])

    await webshopPage2.waitForLoadState("domcontentloaded");
    await webshopPage2.screenshot({path:"youtube.png"})

    // flipkart
    let flipkartPage1 = await context.newPage()
    await flipkartPage1.goto("https://www.flipkart.com/search?q=shoes&otracker=search&otracker1=search&marketplace=FLIPKART&as-show=on&as=off")

    let [flipkartPage2] = await Promise.all([
        flipkartPage1.waitForEvent("popup"),
        flipkartPage1.locator("(//img[@class='MZeksS'])[1]").click()
    ])

    await flipkartPage2.waitForLoadState()
    console.log(flipkartPage2.url())

    await flipkartPage2.locator("//div[text()='Show all reviews']").click()
    await flipkartPage2.screenshot({path:"reviews.png"})
})

test("Handling iFrame",async ({page}) => {

    // handling & intracting with single iframe
    await page.goto("https://demoapps.qspiders.com/ui/frames?sublist=0")
    let demoframe = page.frameLocator("//iframe")
    await demoframe.locator("#username").fill("Naveen")
    await demoframe.locator("#password").fill("student")
    await demoframe.locator("#submitButton").click()
    await page.waitForTimeout(2000)


    // handling & intracting with multiple iframes
    await page.goto("https://demoapps.qspiders.com/ui/frames/multiple?sublist=2")
    let multiframe1 = page.frameLocator("(//iframe)[1]") //one way to intract with iframes
    // let multiframe1 = page.locator("(//iframe[@class='w-full h-96'])[1]").contentFrame() //another way to intract with iframes
    await multiframe1.locator("#email").fill("naveen123@gmail.com")
    await multiframe1.locator("#password").fill("NoPasskey")
    await multiframe1.locator("#confirm-password").fill("NoPasskey")
    await multiframe1.locator("//button[text()='Sign Up']").click()

    let multiframe2 = page.frameLocator("(//iframe)[2]")
    await multiframe2.locator("#username").fill("Aadvik")
    await multiframe2.locator("#password").fill("Passkey")
    await multiframe2.locator("//button[text()='Login']").click()

    // handling & intracting with nested iframe
    await page.goto("https://demoapps.qspiders.com/ui/frames/nested?sublist=1")
    let nestedframe1 = page.frameLocator("//iframe[@class='w-full h-96']")
    let nestedframe2 = nestedframe1.frameLocator("(//div[@class='form_container'])[2]/child::iframe")
    await nestedframe2.locator("#email").fill("Admin@gmail.com")
    await nestedframe2.locator("#password").fill("Admin@1234")
    await nestedframe2.locator("#confirm-password").fill("Admin@1234")
    await nestedframe2.locator("//button[text()='Sign Up']").click()
    await page.waitForTimeout(2000)

    // page.frame() - one of three ways to handle frames
    await page.goto("https://ui.vision/demo/webtest/frames/")
    let frame1 = page.frame({url:"https://ui.vision/demo/webtest/frames/frame_1"})
    await frame1.locator("//input[@name='mytext1']").fill("Hola")
    await page.waitForTimeout(2000)

    })