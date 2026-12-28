# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api\API.spec.js >> Add new User
- Location: tests\api\API.spec.js:58:6

# Error details

```
TypeError: expect(received).toBeInstanceOf(expected)

Matcher error: expected value must be a function

Expected has type:  string
Expected has value: "string"
```

# Test source

```ts
  1   | 
  2   | import {test, expect, request} from "@playwright/test"
  3   | import { apiEndpoint } from "../../test-data/endPoints"
  4   | 
  5   | test("Get all users" , async ()=> {
  6   | 
  7   |     const apiRequest = await request.newContext()
  8   | 
  9   |     const response = await apiRequest.get(process.env.API_BASEURL + apiEndpoint.allUsers)
  10  | 
  11  |     //Serialization
  12  |     const body = await response.json()
  13  | 
  14  |     console.log(body)
  15  | 
  16  |     //Assert
  17  |     await expect(response.status()).toBe(200)
  18  | 
  19  | })
  20  | 
  21  | 
  22  | let token 
  23  | 
  24  | test("Post Login User - Auth User" , async ()=>{
  25  | 
  26  |     const apiRequest = await request.newContext()
  27  | 
  28  |     const response = await apiRequest.post(process.env.API_BASEURL + apiEndpoint.loginEndpoint , 
  29  |         {
  30  |             data : {
  31  |                 "username" :  process.env.API_USERNAME ,
  32  |                 "password" : process.env.API_PASSWORD
  33  |             } , 
  34  |             headers : {
  35  |                 "Content-Type" : "application/json"
  36  |             }
  37  |         }
  38  |     );
  39  | 
  40  |     const body = await response.json()
  41  |     console.log(body)
  42  | 
  43  |     expect(response.status()).toBe(200)
  44  | 
  45  |     token = await body.accessToken
  46  | 
  47  |     const res = await apiRequest.get(process.env.API_BASEURL + apiEndpoint.authEndpoint)
  48  | 
  49  |     const bd = await res.json()
  50  |     console.log(bd)
  51  | 
  52  |     await expect( res.status()).toBe(200)
  53  | 
  54  | })
  55  | 
  56  | 
  57  | 
  58  | test.only("Add new User" , async ()=> {
  59  | 
  60  |     const apiRequest = await request.newContext()
  61  | 
  62  |     const response = await apiRequest.post(process.env.API_BASEURL + apiEndpoint.addEndpoint , 
  63  |         {
  64  |             data : {
  65  |                 "firstName" : "Ravi" , 
  66  |                 "lastName" : "Teja", 
  67  |                 "age" : 24 , 
  68  |                 "gender" : "male"
  69  | 
  70  |             } , 
  71  |             headers : {
  72  |                 "Content-Type" : "application/json"
  73  |             }
  74  |         }
  75  |     );
  76  | 
  77  |     const body = await response.json()
  78  |     console.log(body)
  79  | 
  80  |     expect(response.status()).toBe(201)
  81  | 
  82  |     //Schema Validation
  83  |     expect(body.firstName).toBe("Ravi")
  84  |     expect(body.age).toBe(24)
  85  | 
  86  |     //Property Validation
  87  |     expect(body).toHaveProperty("gender")
  88  | 
  89  |     //DataType validation
> 90  |     expect(body.lastName).toBeInstanceOf("string")
      |                           ^ TypeError: expect(received).toBeInstanceOf(expected)
  91  | 
  92  | })
  93  | 
  94  | 
  95  | 
  96  | 
  97  | 
  98  | 
  99  | 
  100 | 
  101 | 
```