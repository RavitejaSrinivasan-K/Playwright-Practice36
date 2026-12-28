/**
 * // BROWSER
 * A Browser represents a single instance of a browser application
 *  (Chromium, Firefox, or WebKit)
 * 
 * // CONTEXT
 * A BrowserContext is an isolated, incognito-like session within a Browser instance.
 * Isolates cookies, cache, storage, and permissions
 * 
 * // PAGE
 * A Page represents a single tab or popup window inside a BrowserContext.
 * 
 */



import { test, expect, chromium, firefox, webkit } from "@playwright/test"


test("Handling Multiple Windows", async ({ }) => {

    //browser
    const browser = await chromium.launch({ headless: false, channel: 'msedge', slowMo: 1500 })

    //context
    const context = await browser.newContext({ permissions: [] })

    //page 
    const page1 = await context.newPage()

    await page1.goto("https://practicetestautomation.com/practice-test-login/")

    await page1.locator('[id="username"]').fill('student')
    await page1.locator('[name="password"]').fill('Password123')
    await page1.locator('[class="btn"]').click()

    await expect(page1.locator('h1')).toHaveText('Logged In Successfully')


    //page 
    const page2 = await context.newPage()

    await page2.goto('https://www.saucedemo.com/')

    await page2.locator('[id="user-name"]').fill('standard_user')
    await page2.locator('[id="password"]').fill('secret_sauce')
    await page2.locator('[name="login-button"]').click()

    await expect(page2).toHaveURL(/inventory/)


})




test("Handle Multiple Tabs", async ({ browser }) => {

    //context
    const context = await browser.newContext()

    //page
    const page = await context.newPage()

    //browser launch
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')


    //Handle event
    const [newPage] = await Promise.all([
        page.waitForEvent('popup'),
        page.locator('text=OrangeHRM, Inc').click()
    ])

    //wait 
    await newPage.waitForLoadState()

    //Agree / Dis agree
    await newPage.locator('text=Deny').click()

    //fill the email
    await newPage.locator('[name="EmailHomePage"]').fill('raviteja786@gmail.com')

    //click
    await newPage.locator('[onclick="buttonClick()"]').click()

    //wait 
    await newPage.waitForTimeout(3000)

    //Backward
    await newPage.goBack()

    //Fordward
    await newPage.goForward()

    //Refresh
    await newPage.reload()

    //switch one tab to another tab
    await page.bringToFront()

    //Perform action
    //Placeholder
    await page.getByPlaceholder('Username').fill('Admin')
    await page.getByPlaceholder('Password').fill('admin123')

    //Login
    await page.getByRole('button', { name: " Login " }).click()

    //Label
    await expect(page.getByLabel('Sidepanel')).toBeHidden()


})

































