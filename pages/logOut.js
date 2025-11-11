class LogOut {

    constructor(page) {
        this.page = page
        this.openMenu = page.locator('#react-burger-menu-btn')
        this.Logout = page.locator('#logout_sidebar_link')
    }

    async logout() {
        await this.openMenu.click()
        await this.Logout.click()
    }
}
module.exports = LogOut