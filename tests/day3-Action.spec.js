
import {test , expect} from "@playwright/test"


test("Handling Fill & Radio Box" , async function ({page}){

    //browser
    await page.goto('https://testautomationpractice.blogspot.com/')

    //wait
    await page.locator('text=Data Entry Form').waitFor()
    await page.waitForTimeout(3000)

    //fill
    await page.locator('[id="name"]').fill('Raviteja')
    await page.waitForTimeout(3000)

    //press Sequence
    await page.locator('[id="email"]').pressSequentially("raviteja786@gmail.com")
    await page.waitForTimeout(3000)

    //Radio box
    await page.locator('[id="male"]').check()
    await page.waitForTimeout(3000)

    //Assert
    await expect(page.locator('[id="male"]')).toBeChecked()

})


test("Handling Check Boxes", async ({page}) => {

    //browser
    await page.goto('https://testautomationpractice.blogspot.com/')

    //single checkbox
    await page.locator('[id="sunday"]').check()
    await page.waitForTimeout(1000)

    //Multiple CheckBoxes
    const multiChecks = [
        page.locator('[id="tuesday"]') , 
        page.locator('[id="thursday"]') ,
        page.locator('[id="saturday"]')
    ] 

    //Select multiple checkboxes
    for (const element of multiChecks) {
        await element.check()
        await expect(element).toBeChecked()
        await page.waitForTimeout(1000)
    }


    //Un Select Multiple Checkboxes
    for (const element of multiChecks) {
        await element.check()
        await expect(element).toBeChecked()
        await page.waitForTimeout(1000)
    }


})








