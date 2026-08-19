import generalUtilities  from "../utilities/generalUtilities"
import data from "../dataDrivenTesting/data.json"

export default class welcomePage{
    constructor(page){
        this.GeneralUtilities = new generalUtilities(page)
        this.page=page
        this.registration=page.getByRole("link",{name:"Register"})
        this.loginLink = page.getByRole('link',{name:'Log in'})
     
    }
    async navigateHomePage(){
        await this.GeneralUtilities.navigation()

    }
    async clickOnRegistration(){
        await this.GeneralUtilities.clickOnElement(this.registration)
    }
    async clickOnLogin(){
        await this.GeneralUtilities.clickOnElement(this.loginLink)
    }
} 