import generalUtilities from "../utilities/generalUtilities"
export default class logOutPage {
    constructor(page) {
        this.GeneralUtilities = new generalUtilities(page)
        this.page = page
        this.logOutBtn = page.locator("//a[text()='Log out']")


    }
    async navigateHomePage(){
        await this.GeneralUtilities.navigation()
    }
    async clickOnLogOut() {
        await this.GeneralUtilities.clickOnElement(this.logOutBtn)
    }
}