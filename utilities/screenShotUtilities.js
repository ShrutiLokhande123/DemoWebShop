
export default class screenShortUtilities{
    constructor(page){
        this.page = page
    }
     
    async takeScreenShot(name){
        await this.page.screenshot({path:`screenshort/${name}.png`,
        fullPage:true
    })
    }
}