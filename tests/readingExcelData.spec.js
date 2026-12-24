import { test } from "@playwright/test";
import excel from "exceljs";
import path from "node:path";

test("Reading Single value from excel file",async ({page}) => {
    let book = new excel.Workbook();
    await book.xlsx.readFile(path.join(__dirname,"../TestData/DDT sample file.xlsx"));
    let sheet1 = book.getWorksheet("Sheet1");
    let data = sheet1.getRow(1).getCell(1).toString();
    console.log(data);

}) 

test("Reading multiple value from excel file",async ({page}) => {
    let book = new excel.Workbook()
    await book.xlsx.readFile(path.join(__dirname,"../TestData/DDT sample file.xlsx"))
    let sheet2 = book.getWorksheet("Sheet2")
    for(let r=1;r<=sheet2.actualRowCount;r++){
        for(let c=1;c<=sheet2.actualColumnCount;c++){
            let data = sheet2.getRow(r).getCell(c).toString()
            console.log(data)
        }
    }
})