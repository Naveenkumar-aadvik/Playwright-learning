import { expect, test } from "@playwright/test";
import { time } from "node:console";

test("Dialogs",async ({page}) => {
    // example for dialog/alert/popup
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.locator("#alertBtn").click()
    await page.waitForTimeout(2000)
    await page.locator("#confirmBtn").click()
    await expect(page.locator("#demo")).toContainText("Cancel!")
    await page.waitForTimeout(2000)
    await page.locator("#promptBtn").click()
    await expect(page.locator("#demo")).toContainText("cancelled")
    await page.waitForTimeout(2000)
    // by default playwright will cancel the dialogs

    // handling dialogs
    // page.on
    await page.goto("https://testautomationpractice.blogspot.com/")
    page.on("dialog",async (dialog) => {
        if(dialog.type() == "alert"){
            console.log(dialog.message())
            await dialog.accept()
        }else if(dialog.type() == "confirm"){
            await dialog.accept()
        }else if(dialog.type() == "prompt"){
            if(dialog.defaultValue() == "Aadvik"){
                console.log(dialog.defaultValue())                
            }else{
                await dialog.accept("Aadvik")
            }
        }
    })
    await page.locator("#alertBtn").click()
    await page.waitForTimeout(2000)
    await page.locator("#confirmBtn").click()
    await page.waitForTimeout(2000)
    await page.locator("#promptBtn").click()
    await page.waitForTimeout(2000)

    // page.once
    await page.goto("https://testautomationpractice.blogspot.com/")
    page.once("dialog",async (dialog) => {
        console.log(dialog.message());
        await dialog.accept()
    })
    await page.locator("#alertBtn").click()
    await page.waitForTimeout(2000)
    await page.locator("#confirmBtn").click()
    await page.waitForTimeout(2000)
    await page.locator("#promptBtn").click()
    await page.waitForTimeout(2000)

})