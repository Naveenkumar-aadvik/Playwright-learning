import { expect, test } from "@playwright/test";

test("DropDown actions",async ({page}) => {
    // await page.goto("https://demoapps.qspiders.com/ui/dropdown?sublist=0")

    // // selectOption() using value
    // await page.locator("#country_code").selectOption({value:"+92"})
    // // await page.waitForTimeout(2000)

    // // selectOption() using label
    // await page.locator("#select3").selectOption({label:"India"})
    // // await page.waitForTimeout(2000)

    // // selectOption() using index
    // await page.locator("#select5").selectOption({index:33})
    // await page.waitForTimeout(2000)

    // // inputValue() 
    // let val1 = page.locator("//label[text()='City']/following-sibling::select")
    // await val1.selectOption({value:"Karur"})
    // let returnval = await val1.inputValue()
    // console.log(returnval)

    // // toHaveValue()
    // await expect(val1).toHaveValue("Karur")
    // console.log("expected value confirmed")

    // // selectOption() to select multiple actions
    // await page.goto("https://demoapps.qspiders.com/ui/dropdown/multiSelect?sublist=1")
    // let multioption = page.locator("#select-multiple-native")
    // await multioption.selectOption([
    //     "Fjallraven - Foldsac...",
    //     "Mens Casual Premium ...",
    //     "Mens Cotton Jacket..."
    // ])
    // await page.locator("//button[text()='Add']").click()
    // await page.waitForTimeout(3000)

    // // custom dropdown
    // await page.goto("https://www.amazon.in")
    // await page.locator("//input[@id='twotabsearchtextbox']").fill("shoe")
    // await page.locator("//div[@role='row']").nth(4).click()
    // await page.locator("//span[@id='a-autoid-0-announce']").click({force:true})
    // await page.locator(".a-dropdown-link").first().waitFor()
    // let options = await page.locator(".a-dropdown-link").all()
    // for(let option of options){
    //     let value = await option.textContent()
    //     console.log(value)
    //     if(value.includes("Best")){
    //         await option.click
    //     }
    // }
    // await page.waitForTimeout(2000)

    // // Autosuggest
    // await page.goto("https://www.amazon.in/")
    // await page.locator("//input[@id='twotabsearchtextbox']").fill("mobile")
    // await page.waitForSelector("(//div[@class='s-suggestion s-suggestion-ellipsis-direction'])[1]")
    // let allValues = await page.locator("(//div[@class='s-suggestion s-suggestion-ellipsis-direction'])[1]").all();
    // for(let value of allValues){
    //     let text = await value.textContent();
    //     if(text.includes("bike")){
    //         await value.click()
    //     }
    // }
    // await page.waitForTimeout(3000)


})
