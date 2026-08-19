import generalUtilities from "../utilities/generalUtilities";

export default class addToCart{
    constructor(page){
        this.GeneralUtilities = new generalUtilities(page)
        this.page = page
        this.cart = page.locator('//input[@value="Add to cart"]').first()
    }

    async addToCart(){
        await this.GeneralUtilities.clickOnElement(this.cart)
    }
}