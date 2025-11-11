import { test, expect } from '@playwright/test';
const Login = require("../pages/login")
const AddCart = require("../pages/addToCart")
const Checkout = require("../pages/checkOut")
const LogOut = require("../pages/logOut")

test('Complete purchase flow and logout', async function ({ page }) {
    // Log In to app
    const login = new Login(page)
    const addCart = new AddCart(page)
    const checkOut = new Checkout(page)
    const logOut = new LogOut(page)
    await login.logInToApplication('standard_user', 'secret_sauce')
    expect(await page.locator("#shopping_cart_container").isVisible()).toBeTruthy()
    expect(await page.locator('.title', { hasText: 'Products' }).isVisible()).toBeTruthy();

    // Add items to cart
    await addCart.addBackpackBag()
    await addCart.addBikeLight()
    await addCart.addTShirt()
    // await page.pause()
    expect(await page.locator('.shopping_cart_badge', { hasText: '3' })).toBeTruthy()

    // Checkout
    await checkOut.doCheckout()
    await checkOut.addInformation('Akshay', 'Test', '12345')
    const summaryTotalText = await page.locator('.summary_total_label').textContent();
    expect(summaryTotalText, { hasText: '60.45' }).toBeTruthy()
    expect(await page.locator('.complete-header', { hasText: 'Thank you for your order!' })).toBeTruthy()
    await checkOut.finish()
    await checkOut.backToHome()

    // Logout
    await logOut.logout()
    expect(await page.locator('#login_button_container').isVisible()).toBeTruthy();
})
