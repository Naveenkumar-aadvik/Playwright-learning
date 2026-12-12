import { expect, test } from "@playwright/test";

const loginScenarios = [
    {caseName:'valid user', user:'student', pass:'Password123',shouldPass:true},
    {caseName:'wrong password', user:'student', pass:'incorrectPassword',shouldPass:false},
    {caseName:'empty username', user:'', pass:'Password123',shouldPass:false}
];

test.describe("data driven test program",() => {
    for(const data of loginScenarios){
        test(`login check: ${data.caseName}`,async ({page}) => {
            await page.goto("https://practicetestautomation.com/practice-test-login/")
            await page.fill('#username',data.user)
            await page.fill('#password',data.pass)
            await page.click('#submit')

            if(data.shouldPass){
                await expect(page).toHaveURL("https://practicetestautomation.com/logged-in-successfully/")
            }else{
                await expect(page.locator("#error")).toBeVisible()
            }
        })
    }
})