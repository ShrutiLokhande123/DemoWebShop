import generalUtilities from "../utilities/generalUtilities";

export default class electronics{
    constructor(page){
        this.GeneralUtilities = new generalUtilities(page)
        this.page = page
        this.electronic = page.locator('//a[@href="/electronics"]').first()
        
    }
    async clickOnElectronics(){

    await this.GeneralUtilities.hover(this.electronic)
}

}
 