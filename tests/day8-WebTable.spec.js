

import {test , expect} from "@playwright/test"


test("Handling Pagination Web Table" , async ({page}) => {

    //browser
    await page.goto('https://testautomationpractice.blogspot.com/')

    //scroll
    await page.locator('[id="productTable"]').scrollIntoViewIfNeeded()
    await page.waitForTimeout(2000)

    //Count of Columns
    const tableColumns = page.locator('[id="productTable"] thead tr th')
    console.log(await tableColumns.count())    //4

    //Count of Rows
    const tableRows = page.locator('[id="productTable"]>tbody>tr')
    console.log(await tableRows.count())       //5


    //1 Select a Product
    const selectProd = await tableRows.filter( {
            has : page.locator('td') ,
            hasText : "Tablet"
        } )

    await selectProd.locator('input').click()


    //Hard Wait
    await page.waitForTimeout(2000)


    //2 Select Multiple products
    async function multiProd(prodName){

    const selectProd = await tableRows.filter( {
            has : page.locator('td') ,
            hasText : prodName
        } )

    await selectProd.locator('input').click()
    }

    await multiProd("Smartphone")
    await multiProd("Wireless Earbuds")

    //Hard Wait
    await page.waitForTimeout(2000)


    //3 Print the products

    for(let i=0; i < await tableRows.count() ; i++){   //i=0; i<5; i++   (row)

        const tds = await tableRows.nth(i).locator('td')

    for(let j=0; j < await tds.count() ; j++){     //j=0; j<20; j++   (column)

        const txt = await tds.nth(j).textContent()
        console.log(txt)

    }    
    }

    console.log("---- ALL Products ----")

    //4 Print all products
    const pagesCount = page.locator('[id="pagination"] li a')

    for(let k=0; k < await pagesCount.count() ; k++){

        if( k > 0 ){
            await pagesCount.nth(k).click()
        }

    const productsList = await page.$$('[id="productTable"]>tbody>tr>td')

    for (const element of productsList) {

      const txt = await element.textContent()
      console.log(txt)      
    }

    }




})




















 




























