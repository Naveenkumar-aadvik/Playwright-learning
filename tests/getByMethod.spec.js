import { test } from "@playwright/test";

test("GetBy methods", async ({page}) => {
    // 1 - getByRole()
    await page.goto("https://demowebshop.tricentis.com/login")
    await page.getByRole("button",{name:"Subscribe"}).click()
    await page.waitForTimeout(2000)

    await page.getByRole("t",{name:"Email"}).click()
    await page.waitForTimeout(2000)

    await page.getByRole("link",{name:"News"}).click()
    await page.waitForTimeout(2000)

    await page.getByRole("CheckBox",{type:"checkbox"}).check() // when type or name is not unique use xpath instead od getBy method
    await page.waitForTimeout(2000)

    // 2 - getByAltText()
    await page.goto("https://demoapps.qspiders.com/ui/image?sublist=0")
    await page.getByAltText("ORDER PLACED").screenshot({path:"Image.png"})
    await page.waitForTimeout(2000)

    // 3 - getByText()
    await page.goto("https://demoapps.qspiders.com/ui/button?sublist=0")
    await page.getByText("No").click()
    await page.waitForTimeout(2000)

    await page.goto("https://demoapps.qspiders.com/ui/link?sublist=0")
    await page.getByText("Contact Us").click()
    await page.waitForTimeout(2000)

    // 4 - getByLabel()
    await page.goto("https://demowebshop.tricentis.com/login")
    await page.getByLabel("Email:",{exact:true}).fill("Aadvik@gmail.com")
    await page.getByLabel("Password:").fill("Aadvikgnf")
    await page.waitForTimeout(2000)

    // 5 - getByPlaceholder()
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
    await page.getByPlaceholder("Enter your name",{exact:true}).fill("Aadvik")
    await page.getByPlaceholder("Enter Your Email",{exact:false}).fill("Aadvik@gmail.com")
    await page.getByPlaceholder("Enter your password",{exact:true}).fill("Aadvikpasskey")
    await page.waitForTimeout(2000)

    // 6 - getByTitle()
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
    await page.getByText("With ToolTip").click()
    await page.getByTitle("Enter your Name").fill("aadvik")
    await page.getByTitle("Enter Your Email").fill("Aadvikmail@gmail.com")
    await page.getByTitle("Enter Your Password").fill("passkeyAad")
    await page.getByText("Register").last().click()
    await page.waitForTimeout(2000)

    // 7 - getByTestId()
    await page.goto("https://qapracticehub.com/#forms")
    await page.getByTestId("login-username").fill("aadvik")
    await page.waitForTimeout(2000)

    await page.goto("https://www.saucedemo.com/");
    await page.waitForTimeout(2000);
    await page.getByTestId("username").fill("standard_user");
    await page.getByTestId("password").fill("secret_sauce");
    await page.getByTestId("login-button").click();
    await page.waitForTimeout(2000);
})

