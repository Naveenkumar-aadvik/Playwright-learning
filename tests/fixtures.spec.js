import { expect, test } from "@playwright/test";
import { AsyncLocalStorage } from "node:async_hooks";


// page fixture
test ("Page Fixture", async({page})=>{
    await page.goto("https://www.flipkart.com")
})

// context fixture
test ("Context Fixture",async({context})=>{
    let page = await context.newPage();
    await page.goto("https://demoapps.qspiders.com/")   
    console.log(await page.title())

    await expect(page).toHaveTitle("DemoApps | Qspiders");
})

// Browser fixture
test("Browser Fixture",async ({browser}) => {
    let context = await browser.newContext()
    let page = await context.newPage()
    await page.goto("https://demoapps.qspiders.com/")

    await expect(page).toHaveURL("https://demoapps.qspiders.com/")
})

// Browsername Fixture
test("browserName Fixture", async({browserName})=>{
    console.log(browserName)
})

// request Fixture
test("request Fixture get method", async({request})=>{
    let response = await request.get("https://jsonplaceholder.typicode.com/users/1")
    console.log(response.status())
    expect(response.status()).toBe(200)
})

test("request fixture post method",async({request})=>{
    let response = await request.post("https://jsonplaceholder.typicode.com/users/1",
        {data:{
            name:"playwright"
            }
        })
        expect(response.status()).toBe(200)
})

