
//import  {test} from "../customFixture/loginPage"
import { test } from "@playwright/test"
import welcomePage from "../pageObjectModel/Welcome.page"
import registrationPage from "../pageObjectModel/registation.page"
import loginPage from "../pageObjectModel/login.page"
//import searchPage from "../pageObjectModel/search.page"
import screenShortUtilities from "../utilities/screenShotUtilities"
import electronics from "../pageObjectModel/electronics"
import cellPhones from "../pageObjectModel/cellPhone"
import addToCart from "../pageObjectModel/addToCart"
import listOfProduct from "../pageObjectModel/listOfCartProduct"


test("demo Web Shop",async({page},testInfo)=>{

    const WelcomePage = new welcomePage(page)
    const RegistrationPage = new registrationPage(page)
    const ScreenShortUtilities = new screenShortUtilities(page)
    const LoginPage = new loginPage(page)
    const Electronics = new electronics(page)
    const CellPhones = new cellPhones(page)
    const AddToCart = new addToCart(page)
    const ListOfCartProduct = new listOfProduct(page)

    await WelcomePage.navigateHomePage()
    await WelcomePage.clickOnRegistration()
    await WelcomePage.clickOnLogin()

    //registration
    await RegistrationPage.ClickOnGeneder()
    await RegistrationPage.EnterFirstName()
    await RegistrationPage.EnterLastName()
    await RegistrationPage.EnterEmail()
    await RegistrationPage.EnterPassword()
    await RegistrationPage.EterConfirmPassword()
    await RegistrationPage.ClickOnRegistrationBtn()

    //login
    //await loginFixture
     //await LoginPage.clickOnLogin()
     await LoginPage.EnterEmail()
     await LoginPage.EnterPassword()
     await LoginPage.ClickOnRememberMe()
     await LoginPage.clickOnLogin()

     //click on electronic itaem and add to cart
     await Electronics.clickOnElectronics()

     //click on cellPhone

     await CellPhones.clickOnCellPhone()

     //add celphone in cart
     await AddToCart.addToCart()

     // take Screenshot of cart product
     await ScreenShortUtilities.takeScreenShot("addedProductInCart")
      
     await testInfo.attach("addedProductInCart", {path: "screenshort/addedProductInCart.png", contentType: "image/png"})

     //list Of shoppig Product
      await ListOfCartProduct.ShoppingCartList()

      await page.pause()


})//npx playwright test test/demoWebShop.spec.js --debug