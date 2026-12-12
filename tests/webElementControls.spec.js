import { test } from "@playwright/test";

test("Web element controls", async ({page}) => {
    
    // fill()
    await page.goto("https://qapracticehub.com/#forms")
    await page.getByTestId("login-username").fill("Aadvik")
    await page.waitForTimeout(2000)

    // type()
    await page.goto("https://qapracticehub.com/#forms")
    await page.getByTestId("login-password").type("AadvikPasskey",{delay:1000})
    await page.waitForTimeout(2000)

    // pressSequentially()
    await page.goto("https://qapracticehub.com/#forms")
    await page.getByTestId("login-password").pressSequentially("AadvikPasskey",{delay:1000})
    await page.waitForTimeout(2000)

    // innerText()
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1")    
    let page1 = await page.locator("//section[text()='Dropdown']").innerText()
    console.log(page1)

    // allInnerTexts()
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1")    
    let page2 = await page.locator("//section[@class='poppins text-[14px]']").allInnerTexts()
    console.log(page2)

    // allTextContents()
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1")    
    let text = await page.locator("//section[@class='poppins text-[14px]']").allTextContents()
    console.log(text)

    await page.goto("https://www.saucedemo.com/")    
    let alltext = await page.locator("//div[@class='login_credentials']").allTextContents()
    console.log(alltext)

    // textContent()
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1")    
    let textinfo = await page.locator("//section[text()='Text Field']").textContent()
    console.log(textinfo)

    // all()
    await page.goto("https://www.flipkart.com/")
    await page.getByPlaceholder("Search for Products, Brands and More").first().fill("tablet")
    await page.waitForTimeout(2000)
    let output = await page.locator("//li[@class='Swx5kP']").all()
    console.log(output)

    // getAttribute()
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
    let value = await page.getByPlaceholder("Enter your name").getAttribute("id")
    console.log(value)

    // isVisible()
    await page.goto("https://demoapps.qspiders.com/ui/image/linkImage?sublist=1")
    await page.waitForTimeout(2000)
    let result = await page.locator("//img[@alt='broken image']").first().isVisible();
    console.log(value)

    // isEnabled()
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
    await page.getByText("Multiline Text Area").click()
    let enabled = await page.locator("//textarea[@id='name']").isEnabled()
    await page.waitForTimeout(2000)
    console.log(enabled)

    await page.goto("https://demoapps.qspiders.com/ui/toggle?sublist=0")
    let enabled1 = await page.locator("//label[@class='inline-flex items-center cursor-pointer']").last().isEnabled()
    console.log(enabled1)

    await page.goto("https://demoapps.qspiders.com/ui/toggle?sublist=0")
    await page.getByText("Disabled").click()
    await page.waitForTimeout(2000)
    let enabled2 = await page.locator("//input[@type='checkbox']").last().isEnabled()
    console.log(enabled2)

    // isDisabled()
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
    await page.locator("//li[text()='Disabled']").click()
    await page.waitForTimeout(2000)
    let disabled = await page.locator("//input[@id='name']").isDisabled()
    console.log(disabled)

    await page.goto("https://demoapps.qspiders.com/ui/toggle/disabled?sublist=1")
    let toggle = await page.locator("//input[@type='checkbox']").last().isDisabled()
    console.log(toggle)

    // check()
    await page.goto("https://demoapps.qspiders.com/ui/radio?sublist=0")
    await page.locator("//input[@id='attended']").check()
    await page.locator("//input[@id='willing_a']").check()
    await page.getByText("Continue").click()
    // await page.waitForTimeout(2000)

    await page.locator("//input[@id='domain_a']").check()
    await page.locator("//input[@id='mode_a']").check()
    await page.locator("//input[@id='mode_e']").check()
    await page.locator("//input[@id='mode_g']").click()
    // await page.waitForTimeout(2000)

    // isChecked() & first() & last() & nth()
    await page.goto("https://demoapps.qspiders.com/ui/toggle?sublist=0")
    await page.locator("//label[@class='inline-flex items-center cursor-pointer']").first().check()
    await page.locator("//label[@class='inline-flex items-center cursor-pointer']").nth(1).check()
    await page.locator("//label[@class='inline-flex items-center cursor-pointer']").nth(2).check()
    await page.locator("//label[@class='inline-flex items-center cursor-pointer']").last().check()
    await page.waitForTimeout(2000)
    let checked = await page.locator("//label[@class='inline-flex items-center cursor-pointer']").first().isChecked()
    console.log(checked)
    await page.waitForTimeout(2000)
    await page.getByText("Place Order").click()
    await page.waitForTimeout(3000)

    // selectOption() - it works only on select tag
    await page.goto("https://demoapps.qspiders.com/ui/dropdown?sublist=0")
    await page.locator("//select[@id='country_code']").selectOption("+92")
    await page.locator("//input[@id='phone']").fill("9284384353")
    await page.locator("//input[@id='male']").check()
    await page.locator("//select[@id='select3']").selectOption("India")
    await page.locator("//select[@id='select5']").selectOption("Tamil Nadu")
    await page.locator("//label[text()='City']/following-sibling::select").selectOption("Kanchipuram")
    await page.locator("//button[@id='continuebtn']").click()
    await page.waitForTimeout(4000)

    /*await page.goto("https://www.facebook.com/reg/?entry_point=login")
    await page.getByText("First name").fill("Naveen")
    await page.getByText("Surname").fill("Aadvik")
    await page.waitForTimeout(2000)
    await page.getByLabel("Day").selectOption("14")
    await page.waitForTimeout(4000)*/ //facebook exercise did not work since html tags did not have select tag in it

    // click()
    await page.locator("//input[@id='_R_6ad8p4jikacppb6amH1_']").fill("Naveen@gmail.com")
    await page.locator("//input[@id='_R_clap4jikacppb6amH1_']").fill("PasskeyReq")
    await page.locator("//span[text()='Submit']").last().click()
})
