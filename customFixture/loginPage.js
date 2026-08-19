import { test as base } from "@playwright/test"
import generalUtilities from "../utilities/generalUtilities"
import welcomePage from "../pageObjectModel/Welcome.page"
import data from "../dataDrivenTesting/data.json"
import loginPage from "../pageObjectModel/login.page"

export const test = base.extend({
    
    loginFixture: async ({ page }, use) => {
         const GeneralUtilities = new generalUtilities(page)
         const WelcomePage = new welcomePage(page)
        const LoginPage = new loginPage(page)


           //await GeneralUtilities.navigation()
            await WelcomePage.clickOnLogin()
           // await LoginPage.clickOnLogin()
            await LoginPage.EnterEmail(data.userData.email)
            await LoginPage.EnterPassword(data.userData.password)
            await LoginPage.ClickOnRememberMe()
            await LoginPage.clickOnLoginBtn()

        await use(page) 
            
    }
});