

import {test , expect} from "@playwright/test"


test("Handling SauceDemo Login" , async function({page}){   

    //browser
    await page.goto('https://www.saucedemo.com/')

    //verify the title logo
    await expect(page.locator('[class="login_logo"]')).toHaveText('Swag Labs')

    //username & password
    await page.locator('css=[id="user-name"]').fill('standard_user')
    await page.locator('[name="password"]').fill('secret_sauce')

    //Login 
    await page.locator('.submit-button.btn_action').click()
    
    //verify url
    await expect(page).toHaveURL(/inventory/)

    //print products
    const productList1 = await page.$$('//div//a//div')

    for (const element of productList1) {
        const txt = await element.textContent()
        console.log(txt)
    }

    console.log('-----***-----')

    //Appraoch - 2
    const productList2 = await page.locator('//div//a//div').allTextContents()
    // console.log(productList2)

    productList2.forEach( function (v, i){
        console.log( i+1, v)
    })

    //logout


})





































