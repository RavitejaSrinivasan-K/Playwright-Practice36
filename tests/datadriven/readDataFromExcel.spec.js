

import {test , expect} from "@playwright/test"
import { readExcel } from "../../utils/excelReader"
import { LoginPage } from "../../pages/LoginPage"

// test("Read Data From Excel" , async ({page}) => {

//     try {
//     const data = await readExcel("Sheet1")
//     const login = new LoginPage(page)
    
//     await login.navigate()
//     await login.loginUser(data[0].USERNAME, data[0].PASSWORD)

//         if(data[0].STATUS == "success"){
//             await login.verifyURL()
//         }
//         else if(data[0].STATUS == "error"){
//             await login.verifyError()
//         }
//     }catch(err){
//         await page.screenshot({path : "images/"+ data[0].USERNAME + ".png"})
//     }

// })



const userdata =  readExcel("Sheet1")


userdata.forEach( (data) => {

    
test(`Read Data From Excel ${data.USERNAME}`  , async ({page}) => {

 try {
    const login = new LoginPage(page)
    
    await login.navigate()
    await login.loginUser(data.USERNAME, data.PASSWORD)

   
        if(data.STATUS == "success"){
            await login.verifyURL()
        }
        else if(data.STATUS == "error"){
            await login.verifyError()
        }
    }catch(err){
        await page.screenshot({path : "images/"+ data.USERNAME + ".png"})
    }

})

})





































