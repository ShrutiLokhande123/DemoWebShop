import generalUtilities from "../utilities/generalUtilities";
import data from "../dataDrivenTesting/data.json"

export default class registrationPage{
    constructor(page){
        this.GeneralUtilities = new generalUtilities(page)
        this.page = page

        this.register=page.getByRole('link',{name:"Register"});
        this.page = page;
        this.gender = page.getByRole('radio',{name:'Female'});
        this.firstName = page.locator("#FirstName");
        this.lastName = page.locator("#LastName");
        this.email = page.locator("#Email");
        this.password = page.locator("#Password");
        this.confirmPassword = page.locator("#ConfirmPassword");
        this.registerButton = page.locator("#register-button");
        
    }
    
    async ClickOnGeneder(){
        await this.GeneralUtilities.clickOnElement(this.gender)
    }
    async EnterFirstName(){
        await this.GeneralUtilities.FillTheTextBox(this.firstName,data.userData.firstname)
    }
    async EnterLastName(){
        await this.GeneralUtilities.FillTheTextBox(this.lastName,data.userData.lastname)
    }
    async EnterEmail(){
        await this.GeneralUtilities.FillTheTextBox(this.email,data.userData.email)
    }
    async EnterPassword(){
        await this.GeneralUtilities.FillTheTextBox(this.password,data.userData.password)
    }
    async EterConfirmPassword(){
        await this.GeneralUtilities.FillTheTextBox(this.confirmPassword,data.userData.confirmPass)
    }
    async ClickOnRegistrationBtn(){
        await this.GeneralUtilities.clickOnElement(this.registerButton)
    }
}
 