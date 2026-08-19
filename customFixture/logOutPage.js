import {test as base} from "@playwright/test"
import logOutPage from "../pageObjectModel/logOutPage"

  export const test = base.extend({
logOutFixture: async ({ page }, use) => {
    
    
    const LogOutPage = new logOutPage(page)
    
     await logOutPage.navigateHomePage()
     await LogOutPage.clickOnLogOut()
    


    await use()
}
 })