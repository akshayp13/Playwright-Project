class Login {

    constructor(page) {
        this.page = page
        this.username = page.locator('#user-name')
        this.password = page.locator('#password')
        this.loginButton = page.locator('#login-button')
    }

    async logInToApplication(uname, pass) {
        await this.page.goto("https://www.saucedemo.com/")
        await this.username.type(uname)
        await this.password.type(pass)
        await this.loginButton.click()
    }

}
module.exports = Login