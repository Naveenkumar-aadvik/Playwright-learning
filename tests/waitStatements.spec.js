import { test } from "@playwright/test";

test("wait statements",async ({page}) => {

    // hard coded wait
    await page.goto("https://www.demoblaze.com/")
    await page.waitForTimeout(3000)
    await page.locator("//a[text()='Log in']").click()
    await page.waitForTimeout(3000)
    await page.locator("//input[@id='loginusername']").pressSequentially("NaveenAadvik")
    await page.waitForTimeout(3000)
    await page.locator("//input[@id='loginpassword']").fill("passkeyNavvik")
    await page.waitForTimeout(3000)
    await page.locator("//button[text()='Log in']").click()
    await page.waitForTimeout(3000)

    // explicit wait
    // element based explicit wait

    // waitFor() - visible
    await page.goto("https://www.demoblaze.com/")
    let mainLogin = page.locator("//a[text()='Log in']");
    await mainLogin.waitFor({state:"visible"});
    await mainLogin.click();

    let username = page.locator("//input[@id='loginusername']");
    await username.waitFor({state:"visible"})
    await username.fill("Aadvik")

    let password = page.locator("//input[@id='loginpassword']");
    await password.waitFor({state:"visible"})
    await password.fill("passKey")

    await page.locator("//button[text()='Log in']").click()

    // waitFor() - attached
    await page.goto("https://the-internet.herokuapp.com/")
    let firstLink = page.getByText("Add/Remove Elements");
    await firstLink.waitFor({state:"visible"})
    await firstLink.click()

    let addElement = page.getByText("Add Element");
    await addElement.waitFor({state:"visible"})
    await addElement.click()

    let deleteElement = page.getByText("Delete")
    await deleteElement.waitFor({state:"attached"})
    let elementStatus = await deleteElement.isVisible()
    console.log(elementStatus)
    await page.waitForTimeout(3000)
    await deleteElement.click()
    await page.waitForTimeout(2000) 

    // waitFor() - attached
    await page.goto("https://the-internet.herokuapp.com/add_remove_elements/")
    await page.getByText("Add Element").click()

    let element = await page.getByText("Delete")
    await element.waitFor({state:"attached"})
    console.log("element is attached")

    let element1 = await page.getByText("Delete").waitFor({state:"attached"})
    console.log("element is attached")    

    await element.waitFor({state:"visible"})
    console.log("element is visible")

    await page.getByText("Delete").click()

    // Hidden()
    await element.evaluate(ele=>{
        ele.style.display = "none"
    })

    await element.waitFor({state:"hidden"})
    console.log("element is hidden")

    // Detached()
    await element.evaluate(ele=>{
        ele.remove();
    })

    await element.waitFor({state:"detached"})
    console.log("element is detached")


    // waitForSelector()
    await page.goto("https://www.jio.com/")
    await page.locator("//div[@aria-label='Open search']").click();
    (await page.waitForSelector("//input[@placeholder='Search']")).fill("plan")
    await page.locator("//div[@role='option']",{hasText:"My plans"}).waitFor();

    let content = await page.locator("//div[@role='option']").allTextContents();
    console.log(content)

    await page.waitForTimeout(2000)

    //? example
    // await page.goto("https://www.amazon.in/")
    
    // (await page.waitForSelector("//input[@placeholder='Search Amazon.in']")).fill("laptop")
    // await page.locator("//div[@role='gridcell']",{hasText:"tablet"}).waitFor();

    // let content = await page.locator("//div[@role='gridcell']").allTextContents()
    // console.log(content)
    // await page.waitForTimeout(2000)


    // Page based explicit wait

    // waitForLoadState()
    await page.goto("https://www.amazon.in/")
    await page.waitForLoadState("domcontentloaded");
    console.log("Dom is loaded")
    await page.locator("//input[@id='twotabsearchtextbox']").fill("iphone")

    await page.waitForLoadState("load");
    console.log("page is loaded")
    await page.locator("//a[@id='nav-logo-sprites']").screenshot({path:"amazon.png"})

    await page.goto("https://www.saucedemo.com/")
    await page.waitForLoadState("networkidle");
    console.log("network idle is waiting")
    await page.getByPlaceholder("Username").fill("standard_user")

    // waitForNavigation()
    await page.goto("https://www.saucedemo.com/")
    await page.getByPlaceholder("Username").fill("standard_user")
    await page.getByPlaceholder("Password").fill("secret_sauce")
    await Promise.all([
        page.waitForNavigation(),
        page.locator("//input[@id='login-button']").click()
    ])
    console.log("navigated successfully")

    // waitForURL()

    await page.goto("https://www.saucedemo.com/")
    await page.getByPlaceholder("Username").fill("standard_user")
    await page.getByPlaceholder("Password").fill("secret_sauce")
    await page.locator("//input[@id='login-button']").click()
    await page.waitForURL("https://www.saucedemo.com/inventory.html")
    console.log("URl navigated")

    // waitForFunction()
    // example 1
    await page.goto("https://www.amazon.in/")
    let title = await page.waitForFunction(()=>{
        return document.title.includes("Amazon");
    })
    console.log(`${title} is present`)

    // example 2
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
    await page.waitForFunction(()=>{
        return document.querySelector("#name") ==null
    })
    await page.locator("//input[@id='name']").fill("Aadvik")

    // example 3
    await page.goto("https://www.amazon.in/")
    await page.waitForFunction(()=>{
        return document.readyState =="interactive"
    })
    await page.locator("#twotabsearchtextbox").fill("tablet")

});

test("page based explicit wait",async ({context}) => {

    // waitForEvent()
    let page1 = await context.newPage()
    await page1.goto("https://demoapps.qspiders.com/ui/browser?sublist=0")
    
    await Promise.all([
        page1.waitForEvent("popup"),
        page1.locator("(//button[text()='view more'])[1]").click()
    ])
    
})