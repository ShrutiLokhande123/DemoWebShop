import{test} from "@playwright/test"
import path from "path"
import readExcelData from "../utilities/excelUtilities"

test("print excel value", async()=>{
    //const filePath = path.join(process.cwd(), "../dataDrivenTesting/exceldata.xlsx")

    const value = await readExcelData(path.join(process.cwd(), "dataDrivenTesting", "exceldata.xlsx"), "Sheet1",2,2
)
    console.log(value);
    
})
//npx playwright test test/printexcelvalue.spec.js --headed 