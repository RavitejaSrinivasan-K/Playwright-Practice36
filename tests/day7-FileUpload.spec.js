

import {test , expect} from "@playwright/test"


test("Handling File Upload" , async ({page}) => {

    //browser 
    await page.goto('https://testautomationpractice.blogspot.com/')

    //scroll
    await page.locator('text=Upload Files').scrollIntoViewIfNeeded()

    //wait
    await page.waitForTimeout(3000)

    //Single file upload
    await page.locator('[id="singleFileInput"]')
    .setInputFiles('C:/Users/rebel/Downloads/API Testing.pptx')

    //wait
    await page.waitForTimeout(3000)

    //Multiple file upload
    await page.locator('[id="multipleFilesInput"]')
    .setInputFiles( [
            "C:/Users/rebel/Downloads/API Docs.txt" ,
            "C:/Users/rebel/Downloads/Kayalvizhi_Resume.pdf"
        ] )

    //wait
    await page.waitForTimeout(3000)

})


test.only("Handling Download A File" , async ({page}) => {

    //browser 
    await page.goto('https://demoqa.com/upload-download')

    //wait
    await page.waitForTimeout(3000)

    //promise
    const [downloadFile] = await Promise.all( [
        //Event
        page.waitForEvent('download')  , 

        //click 
        page.locator('[id="downloadButton"]').click()
    ] )

    //download
    const fileName = await downloadFile.suggestedFilename()
    console.log(fileName)

    expect(fileName).toContain('.jpeg')

    await downloadFile.saveAs('C:/Users/rebel/Downloads/' + fileName)

    //wait
    await page.waitForTimeout(3000)

})










