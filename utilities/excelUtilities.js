import Excel from  "exceljs"
import path from "path"

 
 export default async function readExcelData(filepath,sheetName,rowNumber,columnNumber){
         const workbook = new Excel.Workbook();
          
         console.log(filepath);
         await workbook.xlsx.readFile(filepath);


         const worksheet = workbook.getWorksheet(sheetName);
         const data =worksheet.getRow(rowNumber).getCell(columnNumber).value;

        return data;

    } 
    
    
