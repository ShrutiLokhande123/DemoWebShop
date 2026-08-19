import generalUtilities from "../utilities/generalUtilities";

export default class cellPhones{
    constructor(page){

        this.GeneralUtilities = new generalUtilities(page)
        this.page = page
        this.cellPhones = page.locator('//a[@href="/cell-phones"]').first()
    }
        
    async clickOnCellPhone(){
        await this.GeneralUtilities.clickOnElement(this.cellPhones)
    }
}  