import { test } from "@playwright/test";
import path from "node:path";

test("file upload and download",async ({page}) => {

    // File Upload using absolute path
    // setInputFiles()
    await page.goto("https://demoapps.qspiders.com/ui/fileUpload?sublist=0")
    await page.locator("#fullName").fill("NaveenAadvik")
    await page.locator("#emailId").fill("NaveenAadvik123@gmail.com")
    await page.locator("#password").fill("PassKey12")
    await page.locator("#mobile").fill("7429373832")
    await page.locator("#city").selectOption("Chennai")
    let multiselect = page.locator("//select[contains(@class,'MuiNativeSelect')]")
    await multiselect.selectOption([
        "HTML",
        "Javascript",
        "Express"
    ])
    await page.locator("#resume").setInputFiles("C:/Users/navee/OneDrive/Desktop/Playwright_Learning/FolderFile/file.xlsx")
    await page.locator("#alert").check()
    await page.locator("//button[text()='Create Profile']").click()
    await page.waitForTimeout(2000)

    
    // Relative path
    await page.goto("https://demoapps.qspiders.com/ui/fileUpload?sublist=0")
    console.log(__dirname)
    await page.locator("#resume").setInputFiles(path.join(__dirname,"../FolderFile/file1.txt"))
    await page.waitForTimeout(2000)


    // uploading file from desktop instead of project directory
    await page.goto("https://demoapps.qspiders.com/ui/fileUpload?sublist=0")
    console.log(__dirname)
    await page.locator("#resume").setInputFiles(path.join(__dirname,"../../filesample.txt")) // relative path & project directory
    // await page.locator("#resume").setInputFiles("C:/Users/navee/OneDrive/Desktop/filesample.txt") //absolute path
    await page.waitForTimeout(2000)
    // removing uploaded files
    await page.locator("#resume").setInputFiles([]) //empty array will remove the uploaded file from the path
    await page.waitForTimeout(3000)


    // multiple files upload method
    await page.goto("https://testautomationpractice.blogspot.com/")
    console.log(__dirname)
    await page.locator("#singleFileInput").setInputFiles(path.join(__dirname,"../FolderFile/file1.txt"))
    await page.locator("//button[text()='Upload Single File']").click()
    await page.waitForTimeout(2000)
    let multifiles = page.locator("#multipleFilesInput")
    await multifiles.setInputFiles([
        path.join(__dirname,"../FolderFile/file1.txt"),
        path.join(__dirname,"../FolderFile/file.xlsx")
    ])
    await page.locator("//button[text()='Upload Multiple Files']").click()
    await page.waitForTimeout(3000)

})