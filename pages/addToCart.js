class AddCart {

    constructor(page) {
        this.page = page
        this.addLight = page.locator('#add-to-cart-sauce-labs-bike-light')
        this.addTshirt = page.locator('#add-to-cart-sauce-labs-bolt-t-shirt')
        this.addBag = page.locator('#add-to-cart-sauce-labs-backpack')
    }

    async addBikeLight() {
        await this.addLight.click()

    }

    async addTShirt() {
        await this.addTshirt.click()
    }

    async addBackpackBag() {
        await this.addBag.click()
    }

}
module.exports = AddCart