import { chromium, firefox, test, webkit } from "@playwright/test";

test("sample test Script", async ({page}) => {

     await page.goto("https://www.flipkart.com/")
    await page.getByPlaceholder("Search for Products, Brands and More").first().fill("tablet")
    await page.waitForTimeout(2000)
    let output = await page.locator("//li[@class='Swx5kP']").all()
    console.log(output)
    

})

// // 1 - to run all test files  in a project
// npx playwright test

// // 2 - to open HTML report in a browser
// npx playwright show-report

// // 3 - to run all test cases with browser visible
// npx playwright test --headed

// // 4 - to run only the specified test file
// npx playwright test example.spec.js

// // 5 - to execute a specific test file with browser visible
// npx playwright test example.spec.js --headed

// // 6 - to run a test based on its title
// npx playwright test -g "test title"

// // 7 - to execute only the test that failed during previous run
// npx playwright test --last-failed

// // 8 - to execute test cases only in chromium browser
// npx playwright test --project=chromium

// // 9 - to execute test cases only in firefox browser
// npx playwright test --project=firefox

// // 10 - to execute test cases only in webkit browser
// npx playwright test --project=webkit

// // 11 - to execute test cases only in two browsers
// npx playwright test --project=firefox --project=webkit

// // 12 - to execute a test in debugging mode
// npx playwright test --debug
