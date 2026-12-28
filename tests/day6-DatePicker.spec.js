

import {test , expect} from "@playwright/test"
import {getFutureDate} from "../utils/dates"


test.only("Handling Date Picker" , async ({page}) =>{

    //browser
    await page.goto('https://testautomationpractice.blogspot.com/')

    //scroll
    await page.locator('[id="datepicker"]').scrollIntoViewIfNeeded()

    //hardwait
    await page.waitForTimeout(3000)

    //date fill
    await page.locator('[id="datepicker"]').fill(getFutureDate(4))

    //hardwait
    await page.waitForTimeout(3000)


})



test("Handling Target Date" , async ({page}) => {

    //browser
    await page.goto('https://testautomationpractice.blogspot.com/')

    //scroll
    await page.locator('[id="datepicker"]').scrollIntoViewIfNeeded()

    //click
    await page.locator('[id="datepicker"]').click()

    //hardwait
    await page.waitForTimeout(3000)

    //Targets
    let date = "18"
    let month = "July" 
    let year = "2030"


    while(true) {
        const cMonth = await page.locator('[class="ui-datepicker-month"]').textContent()
        const cYear  = await page.locator('[class="ui-datepicker-year"]').innerText()

        if( month === cMonth && year === cYear ) {
            break
        }

        await page.locator('//span[text()="Next"]').click()
        // await page.locator('//span[text()="Prev"]').click()

    }

    //hardwait
    await page.waitForTimeout(3000)

    //Date
    await page.locator(`//a[@class="ui-state-default"  and  @data-date="${date}"]`).click()

    //hardwait
    await page.waitForTimeout(3000)
})
















