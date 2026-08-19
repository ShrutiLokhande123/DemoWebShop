import data from "../dataDrivenTesting/data.json"
export default class generalUtilities{
    constructor(page){

    this.page=page
}

async navigation(){

    await this.page.goto(data.navigationUrl.url)
}


async clickOnElement(element){

    await element.click()
}

async FillTheTextBox(element,text){

    await element.fill(text)
}

async hover(element){
    await element.hover()
}



}
