import { test } from "@playwright/test";

test("handling multiple tabs in one page",async ({page}) => {
    
    // // check no of frames
    // await page.goto("https://ui.vision/demo/webtest/frames/")
    // let allFrames = page.frames();
    // console.log("total number of frames", allFrames.length)

    // // print all frame titles one by one
    // for(let frame of allFrames){
    //     console.log("title of all frames", await frame.title())
    // }

    // // verify main frame title
    // let title = await page.title()
    // console.log("title of main page", title)

    // multiframes
    await page.goto("https://ui.vision/demo/webtest/frames/")
    let frame1 = page.frame({url:"https://ui.vision/demo/webtest/frames/frame_1"})
    await frame1.locator("//input[@name='mytext1']").fill("Hola")
    await page.waitForTimeout(2000)

    let frame2 = page.frame({url:"https://ui.vision/demo/webtest/frames/frame_2"})
    await frame2.locator("//input[@name='mytext2']").fill("moshi mosh..")
    await page.waitForTimeout(2000)

    let frame3 = page.frame({url:"https://ui.vision/demo/webtest/frames/frame_3"})
    await frame3.locator("//input[@name='mytext3']").fill("Namaskara")
    await page.waitForTimeout(2000)
    
    // nested frames
    // let frame3a = page.frame({url:"https://ui.vision/demo/webtest/frames/frame_3"})
    // await frame3a.frameLocator("//iframe").locator("//span[text()='I am a human']").click()
    // await frame3a.frameLocator("//iframe").locator("//span[text()='Form Autofilling']").click()
    // await frame3a.frameLocator("//iframe").locator("//span[text()='Next']").click()
    // await frame3a.frameLocator("//iframe").locator("//input[@class='whsOnd zHQkBf']").fill("Brief")
    // await frame3a.frameLocator("//iframe").locator("//textarea[@class='KHxj8b tL9Q4c']").fill("explain")
    // await frame3a.frameLocator("//iframe").locator("//span[text()='Submit']").click()
    // await page.waitForTimeout(2000)
    
})