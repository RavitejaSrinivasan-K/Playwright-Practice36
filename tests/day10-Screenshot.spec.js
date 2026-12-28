
import {test , expect} from "@playwright/test"


test("Handling Visible Page" , async ({page}) => {

    //browser
    await page.goto('https://testautomationpractice.blogspot.com/')

    //wait
    await page.waitForTimeout(5000)

    //screenshot
    await page.screenshot({path : "images/" + "visiblePage.png"})

})


test("Handling Particular Element" , async ({page}) => {

    //browser
    await page.goto('https://testautomationpractice.blogspot.com/')

    //wait
    await page.waitForTimeout(5000)

    //screenshot
    await page.locator('[id="pagination"]').screenshot({path : "images/" + "specificElement.jpg"})

})


test("Handling FullPage" , async ({page}) => {

    //browser
    await page.goto('https://testautomationpractice.blogspot.com/')

    //wait
    await page.waitForTimeout(5000)

    //screenshot
    await page.screenshot({path : "images/" + "fullPage.jpeg" , fullPage : true})

})


test("Handling Video Record" , async ({page}) => {

    //browser
    await page.goto('https://testautomationpractice.blogspot.com/')

    //wait
    await page.waitForTimeout(2000)

    //Name
    await page.locator('[id="name"]').fill("Raviteja")
    await page.waitForTimeout(2000)

    //Email
    await page.locator('[id="email"]').fill("raviteja786@gmail.com")
    await page.waitForTimeout(2000)

    //Close the browser
    await page.close()

    //Video Record
    await page.video().saveAs("images/" + "testAutomation.webm")


})

