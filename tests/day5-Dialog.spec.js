

import {test , expect} from "@playwright/test"


test("Handling Simple Alert" , async function ({page}){

    //browser
    await page.goto('https://testautomationpractice.blogspot.com/')

    //scroll
    await page.locator('[id="confirmBtn"]').scrollIntoViewIfNeeded()

    //Hard wait
    await page.waitForTimeout(2000)

    //Event Handle
    await page.on('dialog' , async (a) => {
        expect(a.type()).toEqual('alert')
        expect(a.message()).toContain('I am an alert box!')
        await page.waitForTimeout(1500)
        await a.accept()
    })

    //Click
    await page.locator('[id="alertBtn"]').click()

    //Hard wait
    await page.waitForTimeout(2000)

})




test("Handling Confrim Alert" , async function ({page}){

    //browser
    await page.goto('https://testautomationpractice.blogspot.com/')

    //scroll
    await page.locator('[id="confirmBtn"]').scrollIntoViewIfNeeded()

    //Hard wait
    await page.waitForTimeout(2000)

    //Event Handle
    await page.once('dialog' , async (b) => {
        expect(b.type()).toEqual('confirm')
        expect(b.message()).toContain('Press a button!')
        await page.waitForTimeout(1500)
        await b.dismiss()
    })

    //Click
    await page.locator('[id="confirmBtn"]').click()

    //Click
    await page.locator('[id="confirmBtn"]').click()

    //Click
    await page.locator('[id="confirmBtn"]').click()

    //Hard wait
    await page.waitForTimeout(2000)

})



//Task 1 : Prompt Alert 26-11-26

