import { test } from "@playwright/test";
import path from "node:path";

test("file download",async ({page}) => {

    // await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0")
    // await page.locator("#writeArea").fill("This is a sample/dummy file for demo purpose")
    // await page.locator("#fileName").fill("dummyFile.txt")
    // await page.getByRole("button",{name:"Download"}).click()
    // await page.waitForTimeout(2000)

    // // handling file download with delay
    // await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0")
    // await page.locator("#writeArea").fill("This is a sample/dummy file for demo purpose")
    // await page.locator("#fileName").fill("dummyFile.txt")
    // let [fileDownload] = await Promise.all([
    //     page.waitForEvent("download"),
    //     page.getByRole("button",{name:"Download"}).click()
    // ])
    // // saving file in suggested path
    // await fileDownload.saveAs(fileDownload.suggestedFilename())
    // console.log(await fileDownload.path())
    // await page.waitForTimeout(2000)

    // // saving file in local or in the path we need it to be
    // await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0")
    // await page.locator("#writeArea").fill("This is a sample/dummy file for demo purpose")
    // await page.locator("#fileName").fill("dummyFile.txt")
    // let [downloadFile] = await Promise.all([
    //     page.waitForEvent("download"),
    //     page.getByRole("button",{name:"Download"}).click()
    // ])
    // let downloadFolder = "C:/Users/navee/OneDrive/Desktop/Playwright_Learning/FolderFile"
    // let fileName = downloadFile.suggestedFilename()
    // await downloadFile.saveAs(path.join(downloadFolder,fileName))
    // await page.waitForTimeout(2000)

    // // automating directory path
    // await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0")
    // await page.locator("#writeArea").fill("This is a sample/dummy file for demo purpose")
    // await page.locator("#fileName").fill("dummyFile1.txt")
    // let [downloadFile] = await Promise.all([
    //     page.waitForEvent("download"),
    //     page.getByRole("button",{name:"Download"}).click()
    // ])
    // let fileName = downloadFile.suggestedFilename()
    // await downloadFile.saveAs(path.join(__dirname,"../FolderFile", fileName))
    // await page.waitForTimeout(2000)

    // 
    await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0")
    await page.locator("#writeArea").fill("This is a sample/dummy file for demo purpose")
    await page.locator("#fileName").fill("dummyFile1.txt")
    let [downloadFile] = await Promise.all([
        page.waitForEvent("download"),
        page.getByRole("button",{name:"Download"}).click()
    ])
    await downloadFile.saveAs(path.join(__dirname,"../FolderFile","newFile.txt"))
    await page.waitForTimeout(2000)

})