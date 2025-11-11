class Checkout {

    constructor(page) {
        this.page = page
        this.clickCart = page.locator('#shopping_cart_container')
        this.checkout = page.locator('#checkout')
        this.firstName = page.locator('#first-name')
        this.lastName = page.locator('#last-name')
        this.postalCode = page.locator('#postal-code')
        this.continue = page.locator('#continue')
        this.Finish = page.locator('#finish')
        this.backHome = page.locator('#back-to-products')
    }

    async doCheckout() {
        await this.clickCart.click()
        await this.checkout.click()
    }

    async addInformation(fName, lName, zipCode) {
        await this.firstName.type(fName)
        await this.lastName.type(lName)
        await this.postalCode.type(zipCode)
        await this.continue.click()
    }
    async finish() {
        await this.Finish.click()
    }

    async backToHome() {
        await this.backHome.click()
    }
}
module.exports = Checkout