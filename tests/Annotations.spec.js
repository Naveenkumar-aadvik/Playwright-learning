import { expect, test } from "@playwright/test";

// 1 - Only Annotation
test("login to flipkart", async({page})=>{
    await page.goto("https://www.flipkart.com")
    await expect(page).toHaveTitle("Online Shopping Site for Mobiles, Electronics, Furniture, Grocery, Lifestyle, Books &amp; More. Best Offers!")
})

test.only("login to amazon",async({page})=>{
    await page.goto("https://www.amazon.in/")
    await expect(page).toHaveURL("https://www.amazon.in/")
})


// 2 - skip annotation
test("login test",async ({page}) => {
    console.log("login test")
})

test.skip("Payment test",async ({page}) => {
    console.log("Payment test")
})

test("Homepage test",async ({page}) => {
    console.log("Homepage test")
})


// 3 - fail annotation  -- use fail annotation only when the test script is sure to fail, if you use it in correct script case it will show result as fail
test.fail("login fail test", async ({page}) => {
    await page.goto("https://in.linkedin.com") 
    let title = await page.title()
    console.log(title)   
    await expect(page).toHaveTitle("LinkedIn India: Log In or Sign Up")
})


// 4 - fixme annotation - 
test.fixme("login fixme test", async ({page}) => {
    await page.goto("https://in.linkedi.com") 
    let title = await page.title()
    console.log(title)   
    await expect(page).toHaveTitle("LinkedIn India: Log In or Sign Up")
})


// 5 - slow annotation
test.slow("slow test", async ({page}) => {
    await page.goto("https://www.instagram.com")
    console.log("welcome to instagram")
})

test("test 2", async ({page}) => {
    await page.goto("https://x.com/")
    console.log("welcome to X")
})


// 6 - test.setTimeout
test("setTimeout", async ({page}) => {
    test.setTimeout(5000)
    await page.goto("https://x.com/")
})


// 7 - test.describe
test.describe("login module",async () => {
    test("valid login",async () => {
        console.log("valid login")
    })
    test("invalid login",async () => {
        console.log("invalid login")
    })
    test("password",async () => {
        console.log("valid password")
    })
})