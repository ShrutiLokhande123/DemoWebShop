import generalUtilities  from "../utilities/generalUtilities";
import excelUtilities from "../utilities/excelUtilities";
import readExcelData from "../utilities/excelUtilities"

export default class searchPage{
    constructor(page){
        this.generalUtilities = new generalUtilities(page)
        this.excelUtilities = new excelUtilities(page)
        this.page = page

        this.searchBox = page.locator('//input[@id="small-searchterms"]');
        this.searchButton = page.locator('//input[@type="submit"]').first();
        this.advancedSearch = page.locator('//input[@id="As"]');
        this.searchCategory = page.locator('(//input[@type="submit"])[2]');
        
    }

    async EnterSearchText(){
const value = await readExcelData(path.join(process.cwd(), "dataDrivenTesting", "exceldata.xlsx"), "Sheet1",2,2
        )
        await this.generalUtilities.FillTheTextBox(this.searchBox,value)

    }
    async clickOnSearchButton(){
        await this.generalUtilities.clickOnElement(this.searchButton)
    }
    async clickOnAdvancedSearch(){
        await this.generalUtilities.clickOnElement(this.advancedSearch)
    }
    async clickOnSearchCategory(){
        await this.generalUtilities.clickOnElement(this.searchCategory)
    }
}