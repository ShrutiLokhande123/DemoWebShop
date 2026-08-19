import generalUtilities from "../utilities/generalUtilities";

export default class listOfProduct{
    constructor(page){

        this.GeneralUtilities = new generalUtilities(page)
        this.page = page

        this.shoppingCart = page.getByText("Shopping cart").first()
    }

    async ShoppingCartList(){

        await this.GeneralUtilities.clickOnElement(this.shoppingCart)

    }
}