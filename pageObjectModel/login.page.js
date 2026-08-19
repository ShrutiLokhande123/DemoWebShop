import generalUtilities from "../utilities/generalUtilities";
 import data from "../dataDrivenTesting/data.json"

export default class loginPage{
    constructor(page)
    {   this.GeneralUtilities = new generalUtilities(page)
        this.page=page;
        this.loginLink = page.getByRole('link',{name:'Log in'})
        this.email= page.locator("#Email")
        this.password = page.locator("#Password")
        this.rememberMe = page.locator("#RememberMe")
        this.loginButton = page.locator('//input[@class="button-1 login-button"]')

    }
    async clickOnLogin(){
        await this.GeneralUtilities.clickOnElement(this.loginLink)
    }
    async EnterEmail(){
        await this.GeneralUtilities.FillTheTextBox(this.email,data.userData.email)
    }
    async EnterPassword(){
        await this.GeneralUtilities.FillTheTextBox(this.password,data.userData.password)
    }
    async ClickOnRememberMe(){
        await this.GeneralUtilities.clickOnElement(this.rememberMe)
    }
    async clickOnLoginBtn(){
        await this.GeneralUtilities.clickOnElement(this.loginButton)
    }
}
