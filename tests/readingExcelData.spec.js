import { test } from "@playwright/test";
import excel from "exceljs";
import path from "node:path";

// // reading single data from excel
// test("Reading Single value from excel file",async ({page}) => {
//     let book = new excel.Workbook();
//     await book.xlsx.readFile(path.join(__dirname,"../TestData/DDT sample file.xlsx"));
//     let sheet1 = book.getWorksheet("Sheet1");
//     let data = sheet1.getRow(1).getCell(1).toString();
//     console.log(data);

// }) 

// // reading multiple data from excel
// test("Reading multiple value from excel file",async ({page}) => {
//     let book = new excel.Workbook()
//     await book.xlsx.readFile(path.join(__dirname,"../TestData/DDT sample file.xlsx"))
//     let sheet2 = book.getWorksheet("Sheet2")
//     for(let r=1;r<=sheet2.actualRowCount;r++){
//         for(let c=1;c<=sheet2.actualColumnCount;c++){
//             let data = sheet2.getRow(r).getCell(c).toString()
//             console.log(data)
//         }
//     }
// })

// // using testData directly from excel to automate login page
// test("Passing TestData from excel to webpage",async ({page}) => {
//     let book1 = new excel.Workbook();
//     await book1.xlsx.readFile(path.join(__dirname,"../TestData/DDT sample file.xlsx"))
//     let sheet1 = book1.getWorksheet("Sheet3")

//     let allData = [];
//     for(let row=1;row<=sheet1.actualRowCount;row++){
//         let row2 = sheet1.getRow(2)
//         let url = row2.getCell(1).toString()
//         let userName = row2.getCell(2).toString()
//         let email = row2.getCell(3).toString()
//         let password = row2.getCell(4).toString()
//         allData.push({URL:url,UserName:userName,Email:email,Password:password})
//     }
//     console.log(allData);

//     for(let data of allData){
//         await page.goto(data.URL)
//         await page.locator("#name").fill(data.UserName)
//         await page.locator("#email").fill(data.Email)
//         await page.locator("#password").fill(data.Password)
//         await page.waitForTimeout(2000)
//         await page.getByRole("button",{name:"Register"}).click()
//         await page.waitForTimeout(2000)
//     }
// })

// writing data into excel file
test("writing test data",async ({page}) => {
    let book2 = new excel.Workbook()
    await book2.xlsx.readFile(path.join(__dirname,"../TestData/DDT sample file.xlsx"));
    let sheet3 = book2.getWorksheet("Sheet4");
    if(!sheet3){
        sheet3 = book2.addWorksheet("Sheet4")
        sheet3.getRow(1).getCell(1).value = "Success";
        await book2.xlsx.writeFile(path.join(__dirname,"../TestData/DDT sample file.xlsx"))
    }
})